from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.conf import settings
from django.core.mail import EmailMessage
from django.utils import timezone
from django.urls import reverse

from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import *

# Create your views here.
@api_view(["GET"])
def Home(request):
    return Response({"message": "Home endpoint"})
@api_view(["POST"])
def RegisterView(request):
    return Response({"message": "Registration endpoint"})

@api_view(["POST"])
def LoginView(request):
    return Response({"message": "Login endpoint"})