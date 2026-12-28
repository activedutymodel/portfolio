from django.conf import settings
from django.contrib import admin
from django.urls import path, include, re_path
from django.views.decorators.clickjacking import xframe_options_exempt
from django.views.static import serve

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("content.urls")),
    # Serves uploaded files (like your résumé PDF) on your laptop AND on the server.
    # xframe_options_exempt: Django normally blocks every page from being shown
    # inside another site (protection against "clickjacking"). Your PDFs are public
    # and harmless, so we allow it here, and ONLY here, so cybersnail.dev can
    # display the résumé on its /resume page. The admin stays protected.
    re_path(r"^media/(?P<path>.*)$", xframe_options_exempt(serve), {"document_root": settings.MEDIA_ROOT}),
]