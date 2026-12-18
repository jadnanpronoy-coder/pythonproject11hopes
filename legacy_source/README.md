# 11HOPES — Custom PHP Corporate Website

A custom-coded PHP 8.2+ application for the 11HOPES corporate service website. The supplied REV4 website and complete build package are preserved under `reference/`; the new PHP app uses their verified content, imagery, design assets, page scope and Supabase reference integrations without replacing the original sources.

## Run in GitHub Codespaces

1. Open this repository in Codespaces.
2. Copy `.env.example` to `.env` and adjust values if required.
3. Run `php -S 0.0.0.0:8000 -t public public/index.php`.
4. Open port 8000 in the Codespaces Ports panel.

PHP 8.2+ is required. PDO_SQLite is used when available. If it is not installed, inquiry submissions use a locked JSON file in `storage/` so the preview can still run. Ensure `storage/` is writable by the PHP process.

## Routes

- `/` — Home
- `/about` — About 11HOPES
- `/leadership` — Founder / Leadership
- `/solutions` — Service catalogue
- `/solutions/{slug}` — Each of the 11 sector pages
- `/products` — Product directory status
- `/ventures` — Portfolio / ventures
- `/brand` — Brand information
- `/contact` — Contact and inquiry form
- `/consultation` — Consultation request
- `/privacy`, `/terms` — Legal information
- `/login` — Preserved Supabase account UI (requires owner configuration)
- `/admin/login` — Private admin login (disabled until configured)
- `/admin` — Inquiry dashboard with search and status management
- `/admin/content` — Custom CMS editor for brand/contact settings, homepage copy and all 11 service introductions

## Inquiry system

The form validates input server-side, uses CSRF protection and a honeypot, and persists requests to SQLite or the JSON fallback. Email notification is attempted only when server mail delivery is configured. A success acknowledgement means the request was saved locally; it is not an appointment confirmation or quotation.

Configure `ADMIN_PASSWORD_HASH` with a PHP `password_hash()` value and set a strong `ADMIN_USERNAME` to enable the dashboard. Do not commit `.env`, credentials, private keys or customer inquiry data.

## Supabase / account integration

The original Supabase SQL, browser integration, and setup documentation are preserved under `reference/cloudflare-pages-rev4/` and `database/supabase-reference/`. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env`; `public/js/supabase-config.php` exposes only the public anon/publishable key to the login module at runtime. Never expose a service-role key. Authentication remains dependent on owner-side Supabase and OAuth configuration.

## Cloudflare Pages compatibility

Cloudflare Pages static hosting does not execute PHP. The original Cloudflare Pages static site is preserved in `reference/cloudflare-pages-rev4/`. Deploy this PHP application to a PHP-capable host or Codespaces. If Cloudflare is used, use a PHP-compatible origin or build a separately designed Workers/Pages Functions backend; do not upload this PHP app to static Pages and expect PHP execution.

## Source preservation

- `reference/cloudflare-pages-rev4/` — exact supplied Cloudflare Pages REV4 package.
- `reference/complete-build-rev4/` — exact supplied complete REV4 build archive contents, including source materials and documentation.
- `app/content/` — page-body extracts used by the PHP renderer; originals remain untouched in `reference/`.
- `public/assets/`, `public/css/`, `public/js/` — working copies of the provided assets and frontend systems.

## Important production tasks

- Configure `.env` and PHP mail/SMTP transport or a mail provider.
- Configure admin password hash and hosting access controls.
- Use HTTPS, backups, log rotation, rate limiting / CAPTCHA and a data-retention policy.
- Test the complete website on the actual PHP host and mobile devices.
- Review legal pages with qualified counsel before publication.
- Complete human-reviewed Bengali copy for every legacy content block before marking bilingual content fully accepted.
- Configure and test Supabase/OAuth separately if the account pages are enabled.
