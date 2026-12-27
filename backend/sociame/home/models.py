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