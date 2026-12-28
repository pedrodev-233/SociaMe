from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from home.models import Post
from home.views import post_response


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def Feed(request):
    posts = (
        Post.objects.select_related('owner')
        .prefetch_related('photos', 'likes', 'comments', 'comments__owner')
    )
    return Response([post_response(post, request.user) for post in posts])