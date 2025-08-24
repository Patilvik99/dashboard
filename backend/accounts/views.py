from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

class HelloUser(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return Response({"message": f"नमस्कार {request.user.username} 🙏"})
