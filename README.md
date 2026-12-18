# 11HOPES Django Rebuild

A Python/Django migration project based on the supplied 11HOPES PHP custom build and REV4 references.

## Source preservation

- Original runtime CSS, JavaScript, image assets, and Bengali translation JSON are in `static/`.
- The exact asset mapping and SHA-256 verification are documented in `docs/DESIGN-ASSET-PRESERVATION.md` and `docs/DESIGN-ASSET-PRESERVATION.json`.
- Original page fragments are retained under `legacy_source/app/content/` for comparison; the Django-served fragments are under `website/templates/website/content/`.
- Nested backup ZIPs are not bundled redundantly; required runtime assets have been extracted into the Django project.

## Local setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py check
python manage.py test
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. The Django admin is at `/django-admin/`.

## Source-level verification

Run `python scripts/verify_build.py` for dependency-free checks. Django runtime checks, migrations, tests and browser-based visual parity tests must be run after dependencies are installed. Do not treat a successful source-level check as proof of pixel-perfect parity or production readiness.
