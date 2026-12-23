from rest_framework import generics, permissions
from .models import Project
from .serializers import ProjectSerializer


class ProjectList(generics.ListAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Project.objects.filter(is_published=True)