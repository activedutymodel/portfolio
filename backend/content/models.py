from django.db import models
from django.core.validators import FileExtensionValidator 


class Project(models.Model):
    """One project card on the portfolio."""

    title = models.CharField(max_length=100)
    tag = models.CharField(max_length=50, blank=True)          # e.g. "Featured project"
    audience = models.TextField()                               # "Who it's for"
    built = models.TextField()                                  # "What I built"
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


