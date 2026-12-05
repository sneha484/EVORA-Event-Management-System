from rest_framework import generics, permissions
from rest_framework.response import Response
from .models import Registration
from .serializers import RegistrationSerializer
from platform_api.audit import log_action


class RegisterView(generics.CreateAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class MyBookingsView(generics.ListAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Registration.objects.filter(user=self.request.user).select_related("event", "event__created_by")


class CancelBookingView(generics.DestroyAPIView):
    """Cancels a booking but intentionally keeps it in the database for reports."""
    serializer_class = RegistrationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Registration.objects.filter(user=self.request.user).select_related("event")

    def destroy(self, request, *args, **kwargs):
        booking = self.get_object()
        log_action(request.user, "BOOKING_CANCELLED", "Registration", booking.id, {
            "event_id": booking.event_id, "event_title": booking.event.title,
            "booking_date": booking.booking_date.isoformat(), "previous_status": booking.status,
        })
        booking.status = Registration.Status.CANCELLED
        booking.save(update_fields=["status"])
        return Response({"message": "Booking cancelled. Its data is retained in history.", "booking": RegistrationSerializer(booking).data})
