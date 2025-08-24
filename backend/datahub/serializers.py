from rest_framework import serializers
from .models import DepartmentData

class DepartmentDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = DepartmentData
        fields = ['id', 'department', 'title', 'value', 'uploaded_by', 'uploaded_at']
