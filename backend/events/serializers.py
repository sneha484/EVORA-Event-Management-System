from rest_framework import serializers
from .models import Event


class EventSerializer(serializers.ModelSerializer):
    created_by = serializers.ReadOnlyField(source="created_by.name")
    created_by_id = serializers.ReadOnlyField(source="created_by.id")

    class Meta:
        model = Event
        fields = ("id", "title", "category", "date", "location", "description", "image", "price", "artist_or_vendor", "available_seats", "created_by", "created_by_id", "created_at")
        read_only_fields = ("id", "created_at")
