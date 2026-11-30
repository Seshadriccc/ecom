from django.shortcuts import render
from django.http import HttpResponse,request
from rest_framework.decorators import api_view  
from rest_framework.response import Response
# Create your views here.

def home(request):
    return HttpResponse("Welcome")

@api_view(['GET'])
def empinfo(request):
    datas=[
        {   "id":1,
            "name":"Sesha",
            "age":22,
            "gender":"Male"
        },
        {
            "id":2,
            "name":"Ravi",
            "age":23,
            "gender":"Male"
        },
        {
            "id":3,
            "name":"Rani",
            "age":21,
            "gender":"Female"
        }
    ]
    return Response(datas)

from .models import Register
from .serializer import RegisterSerializer
from rest_framework import status
@api_view(['POST'])
def Register_user(request):
    myserializer = RegisterSerializer(data=request.data)

    if myserializer.is_valid():
        userRegister = myserializer.save()

        return Response({
            "status": 201,
            "user": userRegister.username,
            "message": "User Registered Successfully",
            "data": RegisterSerializer(userRegister).data
        }, status=status.HTTP_201_CREATED)

    return Response({
        "status": 400,
        "message": "User Registration Failed",
        "data": myserializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


from .serializer import registerdata
@api_view(['GET'])
def getregisterdata(request):
    myuser = Register.objects.all()
    myuserserializer = registerdata(myuser, many=True)
    return Response(myuserserializer.data)