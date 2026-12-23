from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase
from .models import Project


class ProjectApiTests(APITestCase):
    def setUp(self):
        self.url = reverse("project-list")
        Project.objects.create(title="Second", audience="a", built="b", order=2)
        Project.objects.create(title="First", audience="a", built="b", order=1)
        Project.objects.create(title="Hidden", audience="a", built="b", is_published=False)

    def test_anyone_can_read_projects(self):
        self.assertEqual(self.client.get(self.url).status_code, 200)

    def test_unpublished_projects_are_hidden(self):
        titles = [p["title"] for p in self.client.get(self.url).data]
        self.assertNotIn("Hidden", titles)

    def test_projects_come_back_in_order(self):
        titles = [p["title"] for p in self.client.get(self.url).data]
        self.assertEqual(titles, ["First", "Second"])

    def test_public_cannot_create_projects(self):
        response = self.client.post(self.url, {"title": "Spam"})
        self.assertEqual(response.status_code, 405)