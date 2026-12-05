from rest_framework import serializers
from .models import AIDecorationRequest, AssistantMessage, AuditLog, ContactMessage, Notification, Payment, VendorBooking, Wishlist


class PaymentSerializer(serializers.ModelSerializer):
    booking_id = serializers.ReadOnlyField(source="booking.id")
    class Meta: model = Payment; fields = "__all__"; read_only_fields = ("transaction_id", "status", "paid_at", "booking")

class WishlistSerializer(serializers.ModelSerializer):
    event_id = serializers.IntegerField(source="event.id", read_only=True)
    class Meta: model = Wishlist; fields = ("id", "event_id")

class AIRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIDecorationRequest
        fields = "__all__"
        read_only_fields = ("user", "suggestion", "created_at")

class AssistantSerializer(serializers.ModelSerializer):
    class Meta:
        model = AssistantMessage
        fields = "__all__"
        read_only_fields = ("user", "reply", "created_at")

class ContactSerializer(serializers.ModelSerializer):
    class Meta: model = ContactMessage; fields = "__all__"; read_only_fields = ("created_at",)


class AuditLogSerializer(serializers.ModelSerializer):
    user_name = serializers.ReadOnlyField(source="user.name")
    class Meta:
        model = AuditLog
        fields = ("id", "action", "resource_type", "resource_id", "snapshot", "created_at", "user_name")


class VendorBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = VendorBooking
        fields = "__all__"
        read_only_fields = ("user", "payment_method", "payment_status", "booking_code", "created_at")


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ("id", "icon", "title", "message", "is_read", "created_at")
        read_only_fields = ("id", "icon", "title", "message", "created_at")
