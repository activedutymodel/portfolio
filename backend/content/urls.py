from django.urls import path
from .views import ClickCreate, ProjectList, ContactCreate

urlpatterns = [
    path("projects/", ProjectList.as_view(), name="project-list"),
    path("contact/", ContactCreate.as_view(), name="contact"),
    path("clicks/", ClickCreate.as_view(), name="clicks"),
]