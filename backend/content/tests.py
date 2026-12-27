from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import SimpleUploadedFile
from django.urls import reverse
from rest_framework.test import APITestCase
from .models import Project, ContactMessage, LinkClick, Resume, Post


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
        self.assertEqual(self.client.post(self.url, {"title": "Spam"}).status_code, 405)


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
        self.assertEqual(self.send(website="spam.com").status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_too_many_messages_are_blocked(self):
        for _ in range(5):
            self.assertEqual(self.send().status_code, 201)
        self.assertEqual(self.send().status_code, 429)

    def test_public_cannot_read_messages(self):
        self.assertEqual(self.client.get(self.url).status_code, 405)


class ClickApiTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.url = reverse("clicks")

    def test_valid_click_is_saved(self):
        self.assertEqual(self.client.post(self.url, {"link": "resume"}).status_code, 201)
        self.assertEqual(LinkClick.objects.get().link, "resume")

    def test_unknown_link_is_rejected(self):
        self.assertEqual(self.client.post(self.url, {"link": "hacker"}).status_code, 400)
        self.assertEqual(LinkClick.objects.count(), 0)

    def test_public_cannot_read_clicks(self):
        self.assertEqual(self.client.get(self.url).status_code, 405)

    def test_too_many_clicks_are_blocked(self):
        for _ in range(60):
            self.client.post(self.url, {"link": "github"})
        self.assertEqual(self.client.post(self.url, {"link": "github"}).status_code, 429)


class ResumeApiTests(APITestCase):
    def setUp(self):
        self.url = reverse("resume")

    def pdf(self, name="resume.pdf"):
        return SimpleUploadedFile(name, b"%PDF-test", content_type="application/pdf")

    def test_nothing_uploaded_gives_nulls(self):
        self.assertEqual(self.client.get(self.url).data, {"display": None, "print": None})

    def test_newest_upload_is_returned(self):
        Resume.objects.create(kind="display", file=self.pdf("old.pdf"))
        Resume.objects.create(kind="display", file=self.pdf("new.pdf"))
        self.assertIn("new", self.client.get(self.url).data["display"])

    def test_only_pdfs_are_allowed(self):
        with self.assertRaises(ValidationError):
            Resume(kind="display", file=self.pdf("resume.exe")).full_clean()


class PostApiTests(APITestCase):
    def setUp(self):
        Post.objects.create(title="Live", slug="live", summary="s", body="Full **text**", is_published=True)
        Post.objects.create(title="Draft", slug="draft", summary="s", body="b")

    def test_list_shows_only_published_posts(self):
        titles = [p["title"] for p in self.client.get(reverse("post-list")).data]
        self.assertEqual(titles, ["Live"])

    def test_list_leaves_out_the_body(self):
        self.assertNotIn("body", self.client.get(reverse("post-list")).data[0])

    def test_detail_includes_the_body(self):
        response = self.client.get(reverse("post-detail", args=["live"]))
        self.assertEqual(response.data["body"], "Full **text**")

    def test_drafts_are_not_found(self):
        self.assertEqual(self.client.get(reverse("post-detail", args=["draft"])).status_code, 404)

    def test_scheduled_posts_stay_hidden(self):
        from datetime import timedelta
        from django.utils import timezone
        Post.objects.create(title="Later", slug="later", summary="s", body="b",
                            is_published=True, published_at=timezone.now() + timedelta(days=1))
        titles = [p["title"] for p in self.client.get(reverse("post-list")).data]
        self.assertNotIn("Later", titles)