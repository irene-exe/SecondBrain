from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import *

# Create your views here.

@ensure_csrf_cookie
def csrf(request):
    return JsonResponse({"message": "CSRF cookie set"})

@api_view(["GET"])
def Home(request):
    return Response({"message": "home page endpoint  "})


@api_view(["POST"])
def RegisterView(request):
    first_name = request.data.get("first_name")
    last_name = request.data.get("last_name")
    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")


    User = get_user_model()
    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists."}, status=400)

    if User.objects.filter(email=email).exists():
        return Response({"error": "Email already exists."}, status=400)

    if (len(password) < 8):
        return Response({"error": "Password must be at least 8 characters long."}, status=400)

    User.objects.create_user(
        username=username,
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name
    )
    
    return Response(
        {"message": "Account created successfully."},
        status=status.HTTP_201_CREATED
    )



@api_view(["POST"])
def LoginView(request):
    return Response({"message": "Login endpoint"})