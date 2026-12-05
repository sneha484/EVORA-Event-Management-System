from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from events.models import Event
from registrations.models import Registration
from users.models import User


class Command(BaseCommand):
    help = "Create safe demo users, one event, and one booking for Evora presentation screenshots."

    def handle(self, *args, **options):
        manager, manager_created = User.objects.get_or_create(
            email="manager@evora.demo",
            defaults={"name": "Evora Event Manager", "role": User.Role.EVENT_MANAGER},
        )
        if manager_created:
            manager.set_password("DemoPass123")
            manager.save()

        customer, customer_created = User.objects.get_or_create(
            email="customer@evora.demo",
            defaults={"name": "Evora Customer", "role": User.Role.CUSTOMER},
        )
        if customer_created:
            customer.set_password("DemoPass123")
            customer.save()

        event, event_created = Event.objects.get_or_create(
            title="Evora Wedding Celebration",
            created_by=manager,
            defaults={
                "category": Event.Category.WEDDING,
                "date": timezone.now() + timedelta(days=30),
                "location": "Pune, Maharashtra",
                "description": "Demo wedding event for the Evora backend presentation.",
                "image": "https://images.unsplash.com/photo-1519741497674-611481863552",
                "price": 25000,
                "artist_or_vendor": "Evora Premium Decor Team",
                "available_seats": 200,
            },
        )

        registration, registration_created = Registration.objects.get_or_create(
            user=customer, event=event, defaults={"status": Registration.Status.CONFIRMED}
        )

        self.stdout.write(self.style.SUCCESS("Demo data is ready."))
        self.stdout.write("\nDemo Event Manager")
        self.stdout.write("Email: manager@evora.demo")
        self.stdout.write("Password: DemoPass123")
        self.stdout.write("\nDemo Customer")
        self.stdout.write("Email: customer@evora.demo")
        self.stdout.write("Password: DemoPass123")
        self.stdout.write(f"\nEvent: {event.title} ({'created' if event_created else 'already existed'})")
        self.stdout.write(f"Booking: {'created' if registration_created else 'already existed'}")
