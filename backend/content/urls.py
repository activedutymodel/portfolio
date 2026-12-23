from django.urls import path
from .views import (
    ProjectList, ContactCreate, ClickCreate, CurrentResume, PostList, PostDetail,
)

urlpatterns = [
    path("projects/", ProjectList.as_view(), name="project-list"),
    path("contact/", ContactCreate.as_view(), name="contact"),
    path("clicks/", ClickCreate.as_view(), name="clicks"),
    path("resume/", CurrentResume.as_view(), name="resume"),
    path("posts/", PostList.as_view(), name="post-list"),
    path("posts/<slug:slug>/", PostDetail.as_view(), name="post-detail"),
]