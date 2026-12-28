from django.urls import path
from .views import login_view, register_view, EditProfile, Profile, Posts

urlpatterns = [
    path('register/', register_view, name='register'),
    path('auth/', login_view, name='login'),
    path('EditProfile/', EditProfile, name='EditProfile'),
    path('Profile/', Profile, name='profile'),
    path('Posts/', Posts, name='posts'),
]

    