from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Register


#### method 1 to serialize the data from the model
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Register
        fields = [ 'username', 'email', 'password', 'confirm_password']; 

class registerdata(serializers.ModelSerializer):
    class Meta:
        model = Register
        fields = '__all__'

### method 2 to serialize the data from the model
'''class RegisterSerializer2(serializers.Serializer):
    class Meta:
        model = Register
        fields = '__all__ '   '''

#### method 3 to serialize the data from the model using serializers.Serializer with 
### custom create method and **arguments to create the object in the database
### we use serializers.Serializer when we want to customize the serialization process and have more control over how the data is validated and saved. This method allows us to define our own create method, which can be useful if we need to perform additional logic before saving the object to the database.
'''class RegisterSerializer3(serializers.Serializer):
    username = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    password = serializers.CharField(max_length=100)
    confirm_password = serializers.CharField(max_length=100)
    
    def create(self, validated_data):
        return Register.objects.create(**validated_data) '''