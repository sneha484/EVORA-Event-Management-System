import uuid
from django.conf import settings
from django.db import models
from events.models import Event
from registrations.models import Registration


class Payment(models.Model):
    class Method(models.TextChoices):
        UPI = "UPI", "UPI"
        CARD = "CARD", "Credit / Debit Card"
        NET_BANKING = "NET_BANKING", "Net Banking"
    class Status(models.TextChoices):
        PENDING = "PENDING", "Pending"
        SUCCESS = "SUCCESS", "Success"
        FAILED = "FAILED", "Failed"
    booking = models.OneToOneField(Registration, on_delete=models.CASCADE, related_name="payment")
    method = models.CharField(max_length=20, choices=Method.choices)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.SUCCESS)
    transaction_id = models.CharField(max_length=30, unique=True, default=uuid.uuid4, editable=False)
    paid_at = models.DateTimeField(auto_now_add=True)


class Wishlist(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="wishlist_items")
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="wishlisted_by")
    class Meta: constraints = [models.UniqueConstraint(fields=["user", "event"], name="one_wishlist_item")]


class AIDecorationRequest(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="ai_decorations")
    event_type = models.CharField(max_length=60)
    venue_description = models.TextField()
    theme = models.CharField(max_length=120, blank=True)
    guest_count = models.PositiveIntegerField(default=0)
    budget = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    venue_image = models.URLField(blank=True)
    suggestion = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class AssistantMessage(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="assistant_messages")
    message = models.TextField()
    reply = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class ContactMessage(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class AuditLog(models.Model):
    """Permanent history for deletions and cancellations in the project."""
    class Action(models.TextChoices):
        EVENT_DELETED = "EVENT_DELETED", "Event deleted"
        BOOKING_CANCELLED = "BOOKING_CANCELLED", "Booking cancelled"
        WISHLIST_REMOVED = "WISHLIST_REMOVED", "Wishlist item removed"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL, related_name="audit_logs")
    action = models.CharField(max_length=30, choices=Action.choices)
    resource_type = models.CharField(max_length=60)
    resource_id = models.CharField(max_length=60)
    snapshot = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]


class VendorBooking(models.Model):
    """Saved vendor-service booking requested by the connected React frontend."""
    class PaymentStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        PAID = "PAID", "Paid"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="vendor_bookings")
    vendor_id = models.PositiveIntegerField()
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    event_type = models.CharField(max_length=80)
    event_date = models.DateField()
    location = models.CharField(max_length=200)
    guests = models.PositiveIntegerField(default=0)
    requirements = models.TextField(blank=True)
    payment_method = models.CharField(max_length=20, blank=True)
    payment_status = models.CharField(max_length=10, choices=PaymentStatus.choices, default=PaymentStatus.PENDING)
    booking_code = models.CharField(max_length=40, unique=True, default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]


class Notification(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="notifications")
    icon = models.CharField(max_length=10, default="🔔")
    title = models.CharField(max_length=160)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
