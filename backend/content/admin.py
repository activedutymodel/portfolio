from django.contrib import admin
from .models import Project, ContactMessage


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "tag", "order", "is_published"]
    list_editable = ["order", "is_published"]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["email", "name", "created_at", "is_read"]
    list_editable = ["is_read"]
    readonly_fields = ["name", "email", "message", "created_at"]


