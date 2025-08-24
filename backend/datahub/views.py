from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
import pandas as pd
from django.core.files.storage import default_storage

class DepartmentExcelUpload(APIView):
    permission_classes = [permissions.IsAdminUser]  # Only admin can upload

    def post(self, request, *args, **kwargs):
        excel_file = request.FILES.get("file")
        if not excel_file:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Save temporarily
        file_path = default_storage.save(excel_file.name, excel_file)

        # Read Excel into pandas
        df = pd.read_excel(default_storage.path(file_path))
        
        # Convert data to JSON for frontend
        data = df.to_dict(orient="records")
        
        # Delete temp file
        default_storage.delete(file_path)
        
        return Response({"data": data}, status=status.HTTP_200_OK)
