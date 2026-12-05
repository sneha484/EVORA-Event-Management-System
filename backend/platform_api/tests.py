from datetime import timedelta

from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from events.models import Event
from platform_api.models import AuditLog
from registrations.models import Registration
from users.models import User


class DashboardAndHistoryTests(TestCase):
    def setUp(self):
        self.manager = User.objects.create_user(
            name="Manager", email="manager@test.com", password="DemoPass123", role="EVENT_MANAGER"
        )
        self.customer = User.objects.create_user(
            name="Customer", email="customer@test.com", password="DemoPass123", role="CUSTOMER"
        )
        self.event = Event.objects.create(
            title="Test Concert", category="CONCERT", date=timezone.now() + timedelta(days=1),
            location="Pune", created_by=self.manager
        )

    def test_event_soft_delete_and_manager_dashboard(self):
        client = APIClient()
        client.force_authenticate(self.manager)
        response = client.delete(f"/api/events/{self.event.id}/")
        self.assertEqual(response.status_code, 204)
        self.event.refresh_from_db()
        self.assertTrue(self.event.is_deleted)
        self.assertTrue(AuditLog.objects.filter(action="EVENT_DELETED", resource_id=str(self.event.id)).exists())
        self.assertEqual(client.get("/api/events/").json(), [])
        dashboard = client.get("/api/dashboard/manager/")
        self.assertEqual(dashboard.status_code, 200)
        self.assertEqual(dashboard.json()["counts"]["deleted_events"], 1)

    def test_booking_cancel_keeps_record_and_user_dashboard(self):
        booking = Registration.objects.create(user=self.customer, event=self.event)
        client = APIClient()
        client.force_authenticate(self.customer)
        response = client.delete(f"/api/my-bookings/{booking.id}/cancel/")
        self.assertEqual(response.status_code, 200)
        booking.refresh_from_db()
        self.assertEqual(booking.status, "CANCELLED")
        self.assertTrue(AuditLog.objects.filter(action="BOOKING_CANCELLED", resource_id=str(booking.id)).exists())
        dashboard = client.get("/api/dashboard/user/")
        self.assertEqual(dashboard.status_code, 200)
        self.assertEqual(dashboard.json()["counts"]["cancelled_bookings"], 1)
