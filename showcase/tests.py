from django.test import TestCase
from django.urls import reverse
from .models import ContactMessage


class PortfolioTests(TestCase):
    def test_home_page_renders(self):
        response = self.client.get(reverse("showcase:home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Samiya Adicer")
        self.assertContains(response, "Bachelor of Science in Computer Science")

    def test_contact_form_valid_submission_saves_to_sqlite(self):
        response = self.client.post(
            reverse("showcase:home"),
            {
                "name": "Alex Rivera",
                "email": "alex@example.com",
                "subject": "Hello Samiya",
                "message": "Loved your macOS-inspired portfolio website!",
            },
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["success"])
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().name, "Alex Rivera")

    def test_contact_form_invalid_submission_returns_400(self):
        response = self.client.post(
            reverse("showcase:home"),
            {
                "name": "A",
                "email": "not-an-email",
                "subject": "",
                "message": "Short",
            },
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.json()["success"])
        self.assertEqual(ContactMessage.objects.count(), 0)
