from django.contrib import admin
from .models import AIDecorationRequest, AssistantMessage, AuditLog, ContactMessage, Payment, Wishlist

admin.site.register(Payment)
admin.site.register(Wishlist)
admin.site.register(AIDecorationRequest)
admin.site.register(AssistantMessage)
admin.site.register(ContactMessage)


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "resource_type", "resource_id", "user", "created_at")
    list_filter = ("action", "resource_type")
    search_fields = ("resource_id", "user__email")
    readonly_fields = ("user", "action", "resource_type", "resource_id", "snapshot", "created_at")
