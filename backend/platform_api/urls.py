from django.urls import path
from .views import AIRequestListCreateView, ActivityLogView, AssistantView, CheckoutView, ContactCreateView, ManagerDashboardView, MyPaymentsView, NotificationListView, NotificationReadAllView, NotificationReadView, UserDashboardView, VendorBookingListCreateView, VendorBookingPaymentView, WishlistDeleteView, WishlistView

urlpatterns = [
 path("checkout/", CheckoutView.as_view()), path("my-payments/", MyPaymentsView.as_view()),
 path("wishlist/", WishlistView.as_view()), path("wishlist/<int:pk>/", WishlistDeleteView.as_view()),
 path("ai-decoration/", AIRequestListCreateView.as_view()), path("assistant/", AssistantView.as_view()), path("contact/", ContactCreateView.as_view()),
 path("dashboard/user/", UserDashboardView.as_view()), path("dashboard/manager/", ManagerDashboardView.as_view()),
 path("activity/", ActivityLogView.as_view()),
 path("vendor-bookings/", VendorBookingListCreateView.as_view()),
 path("vendor-bookings/<int:pk>/pay/", VendorBookingPaymentView.as_view()),
 path("notifications/", NotificationListView.as_view()),
 path("notifications/<int:pk>/read/", NotificationReadView.as_view()),
 path("notifications/read-all/", NotificationReadAllView.as_view()),
]
