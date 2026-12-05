from django.conf import settings
from django.db import models


class Event(models.Model):
    class Category(models.TextChoices):
        WEDDING = "WEDDING", "Wedding"
        BIRTHDAY = "BIRTHDAY", "Birthday"
        CONCERT = "CONCERT", "Concert"
        CORPORATE = "CORPORATE", "Corporate"
        FESTIVAL = "FESTIVAL", "Festival"

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=20, choices=Category.choices)
    date = models.DateTimeField()
    location = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    image = models.URLField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    artist_or_vendor = models.CharField(max_length=150, blank=True)
    available_seats = models.PositiveIntegerField(default=100)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="events")
    created_at = models.DateTimeField(auto_now_add=True)
    is_deleted = models.BooleanField(default=False)
    deleted_at = models.DateTimeField(null=True, blank=True)
    deleted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL,
        related_name="deleted_events"
    )

    class Meta:
        ordering = ["date"]

    def __str__(self):
        return self.title
