from django.urls import path
from . import views

app_name = "accounts"
urlpatterns = [
    path("", views.Home),
    path("csrf/", views.csrf, name="csrf"),
    path("register/", views.RegisterView, name="register"),
    path("login/", views.LoginView, name="login"),
]