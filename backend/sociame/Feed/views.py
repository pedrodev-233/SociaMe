from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Exists, OuterRef
from home.models import Post
from home.models import UserFollow
from home.views import post_response


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def Feed(request):
    posts = (
        Post.objects.select_related('owner')
        .annotate(
            is_following=Exists(
                UserFollow.objects.filter(
                    follower=request.user,
                    following=OuterRef('owner_id'),
                )
            )
        )
        .prefetch_related('photos', 'likes', 'comments', 'comments__owner')
    )
    return Response([post_response(post, request.user) for post in posts])