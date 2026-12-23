from django.db import models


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