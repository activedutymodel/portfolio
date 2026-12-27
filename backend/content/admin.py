from django.contrib import admin
from .models import Project, ContactMessage, LinkClick, Resume, Post


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    # NEW: section shows in the list, and you can filter by it
    list_display = ["title", "section", "tag", "order", "is_published"]
    list_editable = ["section", "order", "is_published"]
    list_filter = ["section"]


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


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["title", "published_at", "is_published"]
    list_editable = ["is_published"]
    prepopulated_fields = {"slug": ["title"]}   # fills the slug as you type the title