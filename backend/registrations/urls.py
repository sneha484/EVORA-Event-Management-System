from django.urls import path
from .views import CancelBookingView, MyBookingsView, RegisterView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("my-bookings/", MyBookingsView.as_view(), name="my-bookings"),
    path("my-bookings/<int:pk>/cancel/", CancelBookingView.as_view(), name="cancel-booking"),
]
