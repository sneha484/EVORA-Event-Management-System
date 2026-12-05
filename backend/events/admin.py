from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "category", "date", "location", "created_by", "is_deleted")
    list_filter = ("category", "is_deleted")
    search_fields = ("title", "location")
