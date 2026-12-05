import uuid
from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    dependencies = [
        ("platform_api", "0002_auditlog"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="VendorBooking",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("vendor_id", models.PositiveIntegerField()), ("name", models.CharField(max_length=150)),
                ("phone", models.CharField(max_length=20)), ("email", models.EmailField(blank=True, max_length=254)),
                ("event_type", models.CharField(max_length=80)), ("event_date", models.DateField()),
                ("location", models.CharField(max_length=200)), ("guests", models.PositiveIntegerField(default=0)),
                ("requirements", models.TextField(blank=True)), ("payment_method", models.CharField(blank=True, max_length=20)),
                ("payment_status", models.CharField(choices=[("PENDING", "Pending"), ("PAID", "Paid")], default="PENDING", max_length=10)),
                ("booking_code", models.CharField(default=uuid.uuid4, editable=False, max_length=40, unique=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="vendor_bookings", to=settings.AUTH_USER_MODEL)),
            ], options={"ordering": ["-created_at"]},
        ),
        migrations.CreateModel(
            name="Notification",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("icon", models.CharField(default="🔔", max_length=10)), ("title", models.CharField(max_length=160)),
                ("message", models.TextField()), ("is_read", models.BooleanField(default=False)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="notifications", to=settings.AUTH_USER_MODEL)),
            ], options={"ordering": ["-created_at"]},
        ),
    ]
