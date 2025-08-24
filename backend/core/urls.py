from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def home(request):
    return JsonResponse({"status": "ok", "message": "मराठी डॅशबोर्ड बॅकएंड चालू आहे ✅"})

urlpatterns = [
    path("", home),
    path("admin/", admin.site.urls),
    path("api/accounts/", include("accounts.urls")),
    path("api/datahub/", include("datahub.urls")),
]
