"""Small reusable audit helper for changes that users must be able to trace."""
from .models import AuditLog


def log_action(user, action, resource_type, resource_id, snapshot):
    """Store a readable copy of a removed item before it is hidden/cancelled."""
    return AuditLog.objects.create(
        user=user,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id),
        snapshot=snapshot,
    )
