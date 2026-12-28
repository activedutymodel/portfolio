from django.db import models
from django.core.validators import FileExtensionValidator 
from django.utils import timezone 


class Project(models.Model):
    """One project card on the portfolio."""

    # NEW: which part of the Home page the card goes in
    SECTIONS = [
        ("featured", "Featured"),      # big cards at the top
        ("lab", "The Coding Lab"),     # smaller cards below
    ]

    title = models.CharField(max_length=100)
    tag = models.CharField(max_length=50, blank=True)          # e.g. "Featured project"
    section = models.CharField(                                 # NEW
        max_length=10, choices=SECTIONS, default="featured"
    )
    audience = models.TextField()                               # "Who it's for" (lab: what it does)
    built = models.TextField()                                  # "What I built" (lab: the tech)
    link = models.URLField(blank=True)                          # main button link
    link_text = models.CharField(max_length=100, blank=True)    # button words
    video = models.URLField(blank=True)                         # Vimeo embed URL
    order = models.PositiveIntegerField(default=0)              # lower shows first
    is_published = models.BooleanField(default=True)            # hide without deleting

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.title


class ContactMessage(models.Model):
    """A message sent through the portfolio's contact form."""

    name = models.CharField(max_length=100, blank=True)
    email = models.EmailField()                        # so you can reply
    message = models.TextField(max_length=2000)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)       # tick it off in admin

    class Meta:
        ordering = ["-created_at"]                     # newest first

    def __str__(self):
        return f"{self.email}: {self.message[:40]}"


class LinkClick(models.Model):
    """One click on a tracked link. No personal data is stored."""

    LINKS = [
        ("resume", "Résumé"),
        ("github", "GitHub"),
        ("linkedin", "LinkedIn"),
        ("claim2away", "Claim²Away live"),
    ]
    link = models.CharField(max_length=20, choices=LINKS)  # only these are allowed
    clicked_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.get_link_display()} at {self.clicked_at:%Y-%m-%d %H:%M}"


class Resume(models.Model):
    """An uploaded résumé PDF. The newest of each kind is the one shown."""

    KINDS = [("display", "Display"), ("print", "Printer-friendly")]
    kind = models.CharField(max_length=10, choices=KINDS, default="display")
    file = models.FileField(
        upload_to="resumes/",
        validators=[FileExtensionValidator(["pdf"])],   # PDFs only
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-uploaded_at"]   # newest first

    def __str__(self):
        return f"{self.get_kind_display()} ({self.uploaded_at:%Y-%m-%d})"


class Post(models.Model):
    """A blog or case study post, written in Markdown."""

    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)             # the post's URL, e.g. "building-claim2away"
    summary = models.CharField(max_length=300)       # short preview for the post list
    body = models.TextField()                        # the full post, in Markdown
    published_at = models.DateTimeField(default=timezone.now)
    is_published = models.BooleanField(default=False)  # drafts stay hidden

    class Meta:
        ordering = ["-published_at"]                 # newest first

    def __str__(self):
        return self.title