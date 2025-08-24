from django.db import models
from django.contrib.auth.models import User

DEPARTMENTS = [
    ("कृषी विभाग", "कृषी विभाग"),
    ("आरोग्य विभाग", "आरोग्य विभाग"),
    ("शिक्षण विभाग", "शिक्षण विभाग"),
    ("पाणीपुरवठा विभाग", "पाणीपुरवठा विभाग"),
    ("महसूल विभाग", "महसूल विभाग"),
    ("गृहनिर्माण विभाग", "गृहनिर्माण विभाग"),
]

class DepartmentData(models.Model):
    department = models.CharField(max_length=50, choices=DEPARTMENTS)
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    title = models.CharField(max_length=200)
    value = models.FloatField()
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.department} - {self.title} ({self.value})"
