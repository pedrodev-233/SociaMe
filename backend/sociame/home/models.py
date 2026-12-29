from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class ProfileDeveloper(models.Model):
    countries = [('br', 'Brasil'), ('pt', 'Portugal'), ('es', 'Espanha'), ('eu', 'EUA'), ('in', 'Inglaterra'), ('al', 'Alemanha')]
    skills = [('tec', 'Desenvolvedor de Software'), ('music', 'Musico'), ('cine', 'Cinema'), ('adm', 'Administração'), ('--', 'O5utro')]

    owner = models.ForeignKey(User, related_name='profile_developer', on_delete=models.CASCADE)
    name = models.CharField(max_length=200, default="")
    description = models.CharField(max_length=500)
    skill = models.CharField(max_length=120, choices=skills)
    country = models.CharField(max_length=120, choices=countries)

    def __str__(self):
       return self.description

    class meta:
        ordering = ('description')



class Post(models.Model):   # Caracteristicas do Post
    owner = models.ForeignKey(User, related_name='posts', on_delete=models.CASCADE)
    content = models.TextField(max_length=2000, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Post de {self.owner.username}"




# àrea de Posts
class PostLike(models.Model): # Armazena os Likes dos Posts
    post = models.ForeignKey(Post, related_name='likes', on_delete=models.CASCADE)
    owner = models.ForeignKey(User, related_name='post_likes', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['post', 'owner'], name='unique_post_like_owner')
        ]


class PostComment(models.Model): # Armazena os comentários dos Posts
    post = models.ForeignKey(Post, related_name='comments', on_delete=models.CASCADE)
    owner = models.ForeignKey(User, related_name='post_comments', on_delete=models.CASCADE)
    content = models.TextField(max_length=1000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']


class PostPhoto(models.Model):  # Armazena as imagens dos Posts
    post = models.ForeignKey(Post, related_name='photos', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='posts/%Y/%m/')

    def __str__(self):
        return f"Foto do post {self.post_id}"


class UserFollow(models.Model):  # Armazena os seguidores dos usuários
    follower = models.ForeignKey(
        User,
        related_name='following',
        on_delete=models.CASCADE,
    )
    following = models.ForeignKey(
        User,
        related_name='followers',
        on_delete=models.CASCADE,
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['follower', 'following'],
                name='unique_user_follow',
            ),
        ]