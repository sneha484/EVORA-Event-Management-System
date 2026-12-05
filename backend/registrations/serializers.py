from rest_framework import serializers
from events.models import Event
from events.serializers import EventSerializer
from .models import Registration


class RegistrationSerializer(serializers.ModelSerializer):
    event = EventSerializer(read_only=True)
    event_id = serializers.PrimaryKeyRelatedField(source="event", queryset=Event.objects.all(), write_only=True)

    class Meta:
        model = Registration
        fields = ("id", "event", "event_id", "booking_date", "status")
        read_only_fields = ("id", "booking_date", "status")
