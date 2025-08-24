from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # API routes
    path('api/accounts/', include('accounts.urls')),  # optional if you create account-specific APIs
    path('api/datahub/', include('datahub.urls')),   # all department data APIs
]
