# Samiya Adicer Quineth — Personal Portfolio

A macOS Liquid Glass-inspired personal portfolio website built with **Python**, **Django 5.0.4**, **SQLite**, **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Features

- **macOS Liquid Glass UI**: Translucent glass panels, floating navigation bar, window chrome, and ambient lighting in Mint Green, Warm White, Cream, Soft Beige, and Light Brown.
- **Light & Dark Mode**: Persistent theme toggle with smooth transitions.
- **Interactive Sections**: Hero with floating widgets, About Me editorial layout, Hobbies with lightbox preview, animated Skills indicators, Project Overview, and Contact section.
- **Django Contact Form**: CSRF-protected form with server-side validation, AJAX submission, toast notifications, and SQLite persistence.

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/samiyaquineth857-hub/samiya-portfolio.git
   cd samiya-portfolio
   ```
2. Create and activate a Python 3.10+ virtual environment:
   ```bash
   python3.12 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `DJANGO_SECRET_KEY` in `.env` with a secure random key.
5. Run migrations and start the development server:
   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

## Running Tests

```bash
python manage.py test
```

## PythonAnywhere Deployment

1. Clone the repository into `/home/samiya44/samiya-portfolio`.
2. Create a virtual environment and install `requirements.txt`.
3. Set `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=False`, and `DJANGO_ALLOWED_HOSTS=samiya44.pythonanywhere.com` in `.env`.
4. Run `python manage.py migrate` and `python manage.py collectstatic --noinput`.
5. Configure the PythonAnywhere WSGI file to point to `config.wsgi` and map `/static/` to `/home/samiya44/samiya-portfolio/staticfiles`.
6. Reload the web app from the PythonAnywhere Web tab.
