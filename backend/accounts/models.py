from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.

# id, username, email, password, first_name, last_name, is_staff, is_active, date_joined, last_login, groups, permissions
class User(AbstractUser):
    # django calculates auto... using timezone.now() separately for each field, which means when they are first created, they technically will have different timestamps of a few microseconds
    #date_created = models.DateTimeField(auto_now_add=True)
    #date_updated = models.DateTimeField(auto_now=True)

    email = models.EmailField(unique=True)

