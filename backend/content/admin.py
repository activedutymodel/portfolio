from django.contrib import admin
from .models import LinkClick, Project, ContactMessage, Resume
from .views import ProjectList, ContactCreate, ClickCreate, CurrentResume


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "tag", "order", "is_published"]
    list_editable = ["order", "is_published"]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["email", "name", "created_at", "is_read"]
    list_editable = ["is_read"]
    readonly_fields = ["name", "email", "message", "created_at"]


@admin.register(LinkClick)
class LinkClickAdmin(admin.ModelAdmin):
    list_display = ["link", "clicked_at"]
    list_filter = ["link"]              # click a link name to see its count
    date_hierarchy = "clicked_at"       # browse by day, month, or year
    readonly_fields = ["link", "clicked_at"]


@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ["kind", "uploaded_at"]
    list_filter = ["kind"]


