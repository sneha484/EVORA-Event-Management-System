from rest_framework.test import APITestCase


class EvoraApiTests(APITestCase):
    def test_manager_can_create_event_and_customer_can_book_it(self):
        manager = {"name": "Test Manager", "email": "manager@example.com", "password": "Password123", "role": "EVENT_MANAGER"}
        customer = {"name": "Test Customer", "email": "customer@example.com", "password": "Password123", "role": "CUSTOMER"}
        self.assertEqual(self.client.post("/api/signup/", manager, format="json").status_code, 201)
        self.assertEqual(self.client.post("/api/signup/", customer, format="json").status_code, 201)

        response = self.client.post("/api/login/", {"email": manager["email"], "password": manager["password"]}, format="json")
        self.assertEqual(response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        event = self.client.post("/api/events/", {"title": "Test Wedding", "category": "WEDDING", "date": "2026-12-20T17:30:00+05:30", "location": "Pune"}, format="json")
        self.assertEqual(event.status_code, 201)

        response = self.client.post("/api/login/", {"email": customer["email"], "password": customer["password"]}, format="json")
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        self.assertEqual(self.client.post("/api/register/", {"event_id": event.data["id"]}, format="json").status_code, 201)
        self.assertEqual(self.client.get("/api/my-bookings/").status_code, 200)
