from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('empinfo/', views.empinfo, name='empinfo'),
    path('api/register', views.Register, name='register'),
    path('api/getregisterdata', views.getregisterdata, name='getregisterdata')
]