from django.utils import timezone
from rest_framework import viewsets
from .models import Event
from .permissions import IsEventManagerOrReadOnly
from .serializers import EventSerializer
from platform_api.audit import log_action


class EventViewSet(viewsets.ModelViewSet):
    serializer_class = EventSerializer
    permission_classes = [IsEventManagerOrReadOnly]

    def get_queryset(self):
        # Deleted events remain in SQLite and the audit trail, but are hidden from normal users.
        return Event.objects.select_related("created_by").filter(is_deleted=False)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def perform_destroy(self, instance):
        log_action(self.request.user, "EVENT_DELETED", "Event", instance.id, {
            "title": instance.title, "category": instance.category,
            "date": instance.date.isoformat(), "location": instance.location,
        })
        instance.is_deleted = True
        instance.deleted_at = timezone.now()
        instance.deleted_by = self.request.user
        instance.save(update_fields=("is_deleted", "deleted_at", "deleted_by"))
