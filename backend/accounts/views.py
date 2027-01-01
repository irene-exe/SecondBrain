from django.contrib.auth import get_user_model, login, logout, authenticate
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_protect

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import *

@ensure_csrf_cookie
def csrf(request):
    return JsonResponse({"message": "CSRF cookie set"})

@api_view(["GET"])
def Home(request):
    return Response({"message": "home page endpoint  "})


@csrf_protect
@api_view(["POST"])
@permission_classes([AllowAny])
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

@csrf_protect
@api_view(["POST"])
@permission_classes([AllowAny])
def LoginView(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(request, username=username, password=password)

    if user is None:
        return Response({"error": "Invalid username or password."}, status=400)

    login(request, user)
    return Response({"message": "Login successful.",
                     "user": user.id,
                     "first_name": user.first_name,
                     "last_name": user.last_name,
                     "email": user.email}, 
                     status=200)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def LogoutView(request):
    logout(request)
    return Response({"message": "Logout successful."}, status=200)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def UserProfileView(request):
    user = request.user
    return Response({
        "user": user.id,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email
    }, status=200)
