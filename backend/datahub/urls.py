from django.urls import path
from .views import DepartmentExcelUpload

urlpatterns = [
    path('upload/', DepartmentExcelUpload.as_view(), name='department-upload'),
]
