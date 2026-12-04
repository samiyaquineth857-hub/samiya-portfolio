from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.contrib import messages
from .forms import ContactForm


def home(request):
    """Render the portfolio homepage and handle contact form submissions."""
    if request.method == "POST":
        form = ContactForm(request.POST)
        is_ajax = request.headers.get("X-Requested-With") == "XMLHttpRequest"
        if form.is_valid():
            form.save()
            if is_ajax:
                return JsonResponse(
                    {
                        "success": True,
                        "message": "Thank you for reaching out! Your message has been sent to Samiya.",
                    }
                )
            messages.success(
                request,
                "Thank you for reaching out! Your message has been sent to Samiya.",
            )
            return redirect("showcase:home")
        if is_ajax:
            return JsonResponse(
                {
                    "success": False,
                    "message": "Please check the highlighted fields and try again.",
                    "errors": form.errors,
                },
                status=400,
            )
        messages.error(request, "Please check the highlighted fields and try again.")
    else:
        form = ContactForm()

    return render(request, "showcase/index.html", {"form": form})
