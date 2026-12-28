from rest_framework import serializers
from .models import Project, ContactMessage, LinkClick, Post


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        # NEW: "section" tells the frontend Featured vs. The Coding Lab
        fields = ["id", "title", "tag", "section", "audience", "built",
                  "link", "link_text", "video", "order"]


class ContactMessageSerializer(serializers.ModelSerializer):
    # Hidden "trap" field: people never see it, but bots fill it in
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "message", "website"]


class LinkClickSerializer(serializers.ModelSerializer):
    class Meta:
        model = LinkClick
        fields = ["link"]   # choices= rejects anything not in the list


class PostListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["title", "slug", "summary", "published_at"]   # no body: keeps the list light


class PostDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["title", "slug", "summary", "body", "published_at"]