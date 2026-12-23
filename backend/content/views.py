from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Project, ContactMessage, Resume, LinkClick
from .serializers import ProjectSerializer, ContactMessageSerializer, LinkClickSerializer, LinkClick


class ProjectList(generics.ListAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Project.objects.filter(is_published=True)


class ContactCreate(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []        # old login tokens can't block the form
    throttle_scope = "contact"         # rate limit, set in settings.py

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        # If the trap field is filled, it's a bot: pretend it worked, save nothing
        if serializer.validated_data.pop("website", ""):
            return Response(status=201)
        serializer.save()
        return Response(status=201)


class ClickCreate(generics.CreateAPIView):
    serializer_class = LinkClickSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    throttle_scope = "clicks"   # stops anyone from inflating the counts


class CurrentResume(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def get(self, request):
        urls = {}
        for kind, _label in Resume.KINDS:
            latest = Resume.objects.filter(kind=kind).first()  # newest, thanks to ordering
            urls[kind] = request.build_absolute_uri(latest.file.url) if latest else None
        return Response(urls)