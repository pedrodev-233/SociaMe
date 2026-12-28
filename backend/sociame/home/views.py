from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import ProfileDeveloper, Post, PostPhoto, PostLike, PostComment
from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate, login
from django.views.decorators.csrf import csrf_exempt

# Create your views here.
@csrf_exempt
@api_view(['GET', 'POST'])
def register_view(request):
    email = ''
    username = ''
    password = ''

    if request.method == 'POST':
        email = request.data.get('email')
        username = request.data.get('username')
        password = request.data.get('password')

    
    if not username or not email or not password:
        return Response(
            {'error': 'Preencha todos os campos'},
            status=400
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {'error': 'Username já existe'},
            status=400
        )

    user = User.objects.create_user(username=username, email=email, password=password)
    ProfileDeveloper.objects.create(
        owner=user,
        description='',
        level='es',
        country='br',
    )

    return Response({'message': 'Conta criada com sucesso!'})


@csrf_exempt
@api_view(['GET', 'POST'])
def login_view(request):
    if request.method == 'POST':
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
                return Response(
                    {'error': 'Preencha todos os campos'},
                    status=401
                )

        user = authenticate(request, username=username, password=password)
        if user is not None:    
            login(request, user)
            return Response({'message': 'Login bem-sucedido'})
        else:
            return Response(
                {'error': 'Credenciais inválidas'},
                status=401
            )

    return Response()


@csrf_exempt
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def EditProfile(request):
    profile = ProfileDeveloper.objects.filter(owner=request.user).first()
    if profile is None:
        profile = ProfileDeveloper.objects.create(
            owner=request.user,
            description='',
            skill='--',
            country='br',
        )

    if request.method == 'POST':
        profile.description = request.data.get('description', profile.description)
        profile.skill = request.data.get('skill', profile.skill)
        profile.country = request.data.get('country', profile.country)
        profile.save()

        return Response({
            'message': 'Perfil atualizado com sucesso!',
            'owner': request.user.username,
            'description': profile.description,
            'skill': profile.skill,
            'country': profile.country,
        })

    return Response({
        'owner': request.user.username,
        'description': profile.description,
        'skill': profile.skill,
        'country': profile.country,
    })



@csrf_exempt
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def Profile(request):
    profile = ProfileDeveloper.objects.filter(owner=request.user).first()

    return Response({
        'owner': request.user.username,
        'description': profile.description,
        'skill': profile.skill,
        'country': profile.country,
    })


@csrf_exempt
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def Posts(request):
    if request.method == 'POST':
        content = request.data.get('content', '').strip()
        photos = request.FILES.getlist('photos')

        if not content and not photos:
            return Response({'error': 'Escreva algo ou selecione uma foto.'}, status=400)

        post = Post.objects.create(owner=request.user, content=content)
        for photo in photos[:10]:
            PostPhoto.objects.create(post=post, image=photo)

        post.photos.all()
        return Response(post_response(post, request.user), status=201)

    posts = Post.objects.filter(owner=request.user).prefetch_related('photos', 'likes', 'comments')
    return Response([
        post_response(post, request.user) for post in posts
    ])


def post_response(post, user):
    return {
        'id': post.id,
        'content': post.content,
        'created_at': post.created_at,
        'photos': [photo.image.url for photo in post.photos.all()],
        'likes_count': post.likes.count(),
        'liked_by_me': post.likes.filter(owner=user).exists(),
        'comments': [
            {
                'id': comment.id,
                'content': comment.content,
                'owner': comment.owner.username,
                'created_at': comment.created_at,
            }
            for comment in post.comments.select_related('owner')
        ],
    }


@csrf_exempt
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def TogglePostLike(request, post_id):
    post = get_object_or_404(Post, id=post_id, owner=request.user)
    like = PostLike.objects.filter(post=post, owner=request.user).first()
    if like:
        like.delete()
    else:
        PostLike.objects.create(post=post, owner=request.user)

    return Response({
        'likes_count': post.likes.count(),
        'liked_by_me': post.likes.filter(owner=request.user).exists(),
    })


@csrf_exempt
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def AddPostComment(request, post_id):
    post = get_object_or_404(Post, id=post_id, owner=request.user)
    content = str(request.data.get('content', '')).strip()
    if not content:
        return Response({'error': 'Escreva um comentário.'}, status=400)

    comment = PostComment.objects.create(post=post, owner=request.user, content=content)
    return Response({
        'id': comment.id,
        'content': comment.content,
        'owner': comment.owner.username,
        'created_at': comment.created_at,
        'comments_count': post.comments.count(),
    }, status=201)