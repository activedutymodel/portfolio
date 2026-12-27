from django.conf import settings
from django.contrib import admin
from django.urls import path, include, re_path
from django.views.static import serve

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("content.urls")),
    
    # Serves uploaded files (like your résumé PDF) on your laptop AND on the server.
    # Fine for a small portfolio; big sites hand this job to a CDN instead.
    re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
]