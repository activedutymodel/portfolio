from rest_framework import serializers
from .models import Project
from .models import Project, ContactMessage


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ["id", "title", "tag", "audience", "built",
                  "link", "link_text", "video", "order"]


class ContactMessageSerializer(serializers.ModelSerializer):
    # Hidden "trap" field: people never see it, but bots fill it in
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "message", "website"]


