from rest_framework import generics, permissions, status
from rest_framework.response import Response
from events.models import Event
from events.serializers import EventSerializer
from registrations.models import Registration
from registrations.serializers import RegistrationSerializer
from users.serializers import UserSerializer
from .audit import log_action
from .models import AIDecorationRequest, AssistantMessage, AuditLog, ContactMessage, Notification, Payment, VendorBooking, Wishlist
from .serializers import AIRequestSerializer, AssistantSerializer, AuditLogSerializer, ContactSerializer, NotificationSerializer, PaymentSerializer, VendorBookingSerializer, WishlistSerializer


class CheckoutView(generics.CreateAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    def create(self, request, *args, **kwargs):
        event = generics.get_object_or_404(Event, pk=request.data.get("event_id"))
        quantity = max(1, int(request.data.get("quantity", 1)))
        booking, _ = Registration.objects.get_or_create(user=request.user, event=event, defaults={"status": "CONFIRMED"})
        # A booking made before checkout becomes confirmed once payment succeeds.
        if booking.status != "CONFIRMED":
            booking.status = "CONFIRMED"
            booking.save(update_fields=["status"])
        payment, _ = Payment.objects.get_or_create(booking=booking, defaults={"method": request.data.get("method", "UPI"), "amount": event.price * quantity})
        return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)


class MyPaymentsView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Payment.objects.filter(booking__user=self.request.user).select_related("booking", "booking__event")


class WishlistView(generics.ListCreateAPIView):
    serializer_class = WishlistSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Wishlist.objects.filter(user=self.request.user)
    def create(self, request, *args, **kwargs):
        item, _ = Wishlist.objects.get_or_create(user=request.user, event_id=request.data.get("event_id"))
        return Response(WishlistSerializer(item).data, status=status.HTTP_201_CREATED)


class WishlistDeleteView(generics.DestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Wishlist.objects.filter(user=self.request.user)

    def perform_destroy(self, instance):
        log_action(self.request.user, "WISHLIST_REMOVED", "Wishlist", instance.id, {
            "event_id": instance.event_id, "event_title": instance.event.title,
        })
        instance.delete()


def decoration_suggestion(data):
    return f"For your {data['event_type']} with {data.get('guest_count', 0)} guests, use a {data.get('theme') or 'elegant'} theme. Add warm lighting, floral centrepieces, photo corner, coordinated table decor, and stay within the budget of ₹{data.get('budget', 0)}."


class AIRequestListCreateView(generics.ListCreateAPIView):
    serializer_class = AIRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return AIDecorationRequest.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        request = serializer.save(user=self.request.user)
        request.suggestion = decoration_suggestion(AIRequestSerializer(request).data)
        request.save()


class AssistantView(generics.ListCreateAPIView):
    serializer_class = AssistantSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return AssistantMessage.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        question = serializer.validated_data["message"].lower()
        reply = "I can help you choose an event, package, decoration theme, vendor, or payment method."
        if "payment" in question: reply = "You can pay using UPI, card, or net banking. Your payment receipt is saved after checkout."
        elif "decor" in question: reply = "Tell me the event type, guest count, budget, and theme; I will suggest decoration ideas."
        elif "book" in question: reply = "Choose an event or package, confirm guest details, then complete payment to save your booking."
        serializer.save(user=self.request.user, reply=reply)


class ContactCreateView(generics.CreateAPIView):
    serializer_class = ContactSerializer
    permission_classes = [permissions.AllowAny]


class UserDashboardView(generics.GenericAPIView):
    """One API for the frontend User/Profile page."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        bookings = Registration.objects.filter(user=request.user).select_related("event", "event__created_by")
        payments = Payment.objects.filter(booking__user=request.user).select_related("booking", "booking__event")
        return Response({
            "profile": UserSerializer(request.user).data,
            "counts": {
                "total_bookings": bookings.count(),
                "confirmed_bookings": bookings.filter(status="CONFIRMED").count(),
                "cancelled_bookings": bookings.filter(status="CANCELLED").count(),
                "wishlist_items": Wishlist.objects.filter(user=request.user).count(),
                "ai_requests": AIDecorationRequest.objects.filter(user=request.user).count(),
            },
            "bookings": RegistrationSerializer(bookings[:10], many=True).data,
            "payments": PaymentSerializer(payments[:10], many=True).data,
            "recent_activity": AuditLogSerializer(AuditLog.objects.filter(user=request.user)[:10], many=True).data,
        })


class ManagerDashboardView(generics.GenericAPIView):
    """Protected data for the Event Manager/Admin frontend page."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if request.user.role != "EVENT_MANAGER" and not request.user.is_staff:
            return Response({"detail": "Event Manager or admin access required."}, status=status.HTTP_403_FORBIDDEN)
        events = Event.objects.select_related("created_by").all() if request.user.is_staff else Event.objects.filter(created_by=request.user)
        bookings = Registration.objects.filter(event__in=events).select_related("event", "user")
        payments = Payment.objects.filter(booking__in=bookings).select_related("booking", "booking__event")
        return Response({
            "manager": UserSerializer(request.user).data,
            "counts": {
                "events": events.filter(is_deleted=False).count(),
                "deleted_events": events.filter(is_deleted=True).count(),
                "bookings": bookings.count(),
                "confirmed_bookings": bookings.filter(status="CONFIRMED").count(),
                "payments": payments.filter(status="SUCCESS").count(),
            },
            "events": EventSerializer(events.order_by("-created_at")[:20], many=True).data,
            "bookings": RegistrationSerializer(bookings.order_by("-booking_date")[:20], many=True).data,
            "payments": PaymentSerializer(payments.order_by("-paid_at")[:20], many=True).data,
            "recent_activity": AuditLogSerializer(AuditLog.objects.filter(user=request.user)[:20], many=True).data,
        })


class ActivityLogView(generics.ListAPIView):
    serializer_class = AuditLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Customers see only their own history; Django admin can inspect all history.
        if self.request.user.is_staff:
            return AuditLog.objects.select_related("user").all()
        return AuditLog.objects.filter(user=self.request.user).select_related("user")


class VendorBookingListCreateView(generics.ListCreateAPIView):
    serializer_class = VendorBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return VendorBooking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        booking = serializer.save(user=self.request.user)
        Notification.objects.create(
            user=self.request.user, icon="📝", title="Vendor booking saved",
            message=f"Your {booking.event_type} vendor request has been saved.",
        )


class VendorBookingPaymentView(generics.UpdateAPIView):
    serializer_class = VendorBookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = VendorBooking.objects.all()

    def get_queryset(self):
        return VendorBooking.objects.filter(user=self.request.user)

    def update(self, request, *args, **kwargs):
        booking = self.get_object()
        method = request.data.get("payment_method", "UPI")
        booking.payment_method = method
        booking.payment_status = VendorBooking.PaymentStatus.PAID
        booking.save(update_fields=("payment_method", "payment_status"))
        Notification.objects.create(
            user=request.user, icon="✅", title="Vendor payment successful",
            message=f"Booking {booking.booking_code} is confirmed and payment is recorded.",
        )
        return Response(VendorBookingSerializer(booking).data)


class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Notification.objects.filter(user=self.request.user)


class NotificationReadView(generics.UpdateAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Notification.objects.filter(user=self.request.user)
    def perform_update(self, serializer): serializer.save(is_read=True)


class NotificationReadAllView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request):
        Notification.objects.filter(user=request.user, is_read=False).update(is_read=True)
        return Response({"detail": "All notifications marked as read."})
