from django.core.cache import cache
from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase
from .models import Project, ContactMessage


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


class ContactApiTests(APITestCase):
    def setUp(self):
        cache.clear()   # the rate limit counts in the cache, so start fresh
        self.url = reverse("contact")

    def send(self, **fields):
        data = {"email": "recruiter@example.com", "message": "Hi Steph!", **fields}
        return self.client.post(self.url, data, format="json")

    def test_anyone_can_send_a_message(self):
        self.assertEqual(self.send().status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_name_is_optional(self):
        self.send(name="")
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_email_and_message_are_required(self):
        self.assertEqual(self.send(email="").status_code, 400)
        self.assertEqual(self.send(message="").status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_bad_email_is_rejected(self):
        self.assertEqual(self.send(email="not-an-email").status_code, 400)

    def test_message_cannot_be_too_long(self):
        self.assertEqual(self.send(message="x" * 2001).status_code, 400)

    def test_bot_trap_saves_nothing(self):
        # Bots get the same "success" answer, so they can't tell
        self.assertEqual(self.send(website="spam.com").status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_too_many_messages_are_blocked(self):
        for _ in range(5):
            self.assertEqual(self.send().status_code, 201)
        self.assertEqual(self.send().status_code, 429)

    def test_public_cannot_read_messages(self):
        self.assertEqual(self.client.get(self.url).status_code, 405)