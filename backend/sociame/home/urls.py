from django.urls import path
from .views import login_view, register_view, EditProfile, Profile, Posts, TogglePostLike, AddPostComment

urlpatterns = [
    path('register/', register_view, name='register'),
    path('auth/', login_view, name='login'),
    path('EditProfile/', EditProfile, name='EditProfile'),
    path('Profile/', Profile, name='profile'),
    path('Posts/', Posts, name='posts'),
    path('Posts/<int:post_id>/like/', TogglePostLike, name='post-like'),
    path('Posts/<int:post_id>/comments/', AddPostComment, name='post-comment'),
]

    