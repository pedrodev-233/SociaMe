from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from .models import ProfileDeveloper, UserFollow


class UserFollowTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='ana', password='senha')
        self.other = User.objects.create_user(username='bruno', password='senha')
        ProfileDeveloper.objects.create(
            owner=self.user,
            description='',
            skill='--',
            country='br',
        )
        ProfileDeveloper.objects.create(
            owner=self.other,
            description='',
            skill='--',
            country='br',
        )
        self.client.force_login(self.user)

    def test_follow_and_unfollow_user(self):
        url = reverse('follow-user', kwargs={'username': self.other.username})

        response = self.client.post(url)
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['is_following'])
        self.assertEqual(response.json()['followers_count'], 1)
        self.assertTrue(
            UserFollow.objects.filter(
                follower=self.user,
                following=self.other,
            ).exists()
        )

        response = self.client.post(url)
        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()['is_following'])
        self.assertEqual(response.json()['followers_count'], 0)

    def test_user_cannot_follow_self(self):
        url = reverse('follow-user', kwargs={'username': self.user.username})
        response = self.client.post(url)
        self.assertEqual(response.status_code, 400)
        self.assertFalse(UserFollow.objects.exists())

    def test_profile_returns_follower_count(self):
        UserFollow.objects.create(follower=self.other, following=self.user)
        response = self.client.get(reverse('profile'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['followers_count'], 1)
