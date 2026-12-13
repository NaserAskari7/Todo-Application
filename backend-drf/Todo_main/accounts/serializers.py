from django.contrib.auth.models import User
from rest_framework import serializers

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,style={'input_type':'password'})
    class Meta:
        model = User
        fields = ['username','email','password']

    def create(self,validate_data):
        # user.objects.create=save the passwprd in a plain text
        #  user.objects.create_user = save the passwprd in a hash format
        user = User.objects.create_user(
            validate_data['username'],
            validate_data['email'],
            validate_data['password'],
        )   
        #User.objects.create_user(**validate_data) --> you can use it if and only if there are only 3 fields
        return user 
