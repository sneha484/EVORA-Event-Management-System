from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path
from django.views.generic import TemplateView

urlpatterns = [
    path("", TemplateView.as_view(template_name="dashboard.html"), name="dashboard"),
    path("api/health/", lambda request: JsonResponse({"status": "ok", "service": "Evora Backend"}), name="health"),
    path("admin/", admin.site.urls),
    path("api/", include("users.urls")),
    path("api/", include("events.urls")),
    path("api/", include("registrations.urls")),
    path("api/", include("platform_api.urls")),
]
