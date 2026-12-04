from django import forms
from .models import ContactMessage


class ContactForm(forms.ModelForm):
    """Validated contact form for Samiya Adicer Quineth's portfolio."""

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message"]
        widgets = {
            "name": forms.TextInput(
                attrs={
                    "placeholder": "Your full name",
                    "autocomplete": "name",
                    "required": True,
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "placeholder": "you@example.com",
                    "autocomplete": "email",
                    "required": True,
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "placeholder": "What is this about?",
                    "required": True,
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "placeholder": "Write your message here...",
                    "rows": 4,
                    "required": True,
                }
            ),
        }

    def clean_name(self) -> str:
        name = self.cleaned_data.get("name", "").strip()
        if len(name) < 2:
            raise forms.ValidationError("Please enter at least 2 characters for your name.")
        return name

    def clean_message(self) -> str:
        message = self.cleaned_data.get("message", "").strip()
        if len(message) < 10:
            raise forms.ValidationError("Please write a message of at least 10 characters.")
        return message
