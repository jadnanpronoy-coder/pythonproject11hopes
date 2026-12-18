# Deployment checklist

1. Choose a host that supports Django WSGI/ASGI and a managed PostgreSQL database. Cloudflare Pages alone is not a traditional Django runtime.
2. Set `DJANGO_SECRET_KEY` to a strong generated secret; set `DJANGO_DEBUG=False`.
3. Set `DJANGO_ALLOWED_HOSTS` to the production hostnames and `DJANGO_CSRF_TRUSTED_ORIGINS` to the HTTPS origins.
4. Set `APP_URL=https://11hopes.com` and `DATABASE_URL` to the provider's PostgreSQL URL. Keep credentials in the host's secret manager, never in source control.
5. Configure SMTP (`EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, `DEFAULT_FROM_EMAIL`) and confirm email verification, password reset and inquiry notification delivery.
6. Install dependencies with `pip install -r requirements.txt`.
7. Run `python manage.py migrate` and `python manage.py createsuperuser`.
8. Run `python manage.py collectstatic --noinput`.
9. Start using the host's supported WSGI command, e.g. `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`; for ASGI use an ASGI server supported by the host.
10. Configure HTTPS, backups, database monitoring, error logging, and Cloudflare DNS/CDN/proxy as appropriate.
11. Test every public route, both language modes, inquiry storage and email, registration/verification/login/reset, admin permissions, mobile layouts and reduced-motion behavior before switching production traffic.
