# Build verification record

The dependency-free source verifier (`python scripts/verify_build.py`) checks Python syntax parsing, the 11 service definition/template mapping, the core page template set, static asset references, and accidental PHP snippets in migrated page fragments.

**Environment limitation:** Django was not installed in the build container, and package installation could not reach the Python package index. Therefore `python manage.py check`, migration execution, Django's test runner, and browser QA could not be run here. The package includes Django migrations and automated Django tests for execution after installing `requirements.txt`; these are not reported as passing.

Before production, install dependencies and run:

```bash
python manage.py check
python manage.py migrate --check
python manage.py migrate
python manage.py test
python manage.py collectstatic --noinput
```

Then perform visual comparison and form/email/authentication tests on the target host.
