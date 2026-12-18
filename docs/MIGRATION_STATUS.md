# Migration status — 11HOPES Django

## Implemented in this source build
- Django project configuration (WSGI/ASGI), `.env` loading, environment-based settings, SQLite local fallback and PostgreSQL URL support.
- Custom email-based user model and developer access application model, including admin review status.
- Inquiry model with service, budget, preferred contact, status, internal notes, assignee and timestamps.
- Django admin registrations for user accounts, developer applications, site settings and inquiry workflow.
- Django template routing for main public pages and all 11 service slugs.
- Original PHP package page fragments migrated to Django template fragments; original CSS, JS, brand assets and founder imagery copied into static assets.
- CSRF-protected inquiry form, server-side validation, honeypot field and optional email notification.
- Account registration, signed email-verification flow, email/password login, password-reset views, profile editing and developer application submission.
- English/Bengali session language switch and ten configured locale codes.
- Root `robots.txt` and dynamic `sitemap.xml` views.
- Initial migrations and a Django test module for public routes, service pages, inquiry validation and account routes.

## Not yet verified / not complete
- Django runtime checks and migration execution could not be run in this environment because Django was not installed and package-index access failed.
- Production deployment, live DNS/CDN, HTTPS and PostgreSQL service.
- SMTP delivery, Google OAuth, SMS/WhatsApp API, payment/courier integrations.
- Human visual comparison across desktop/tablet/mobile against the supplied REV4 reference.
- Complete Bengali copy coverage and translations for the other eight languages.
- Full end-to-end test suite and real-world form delivery tests.
- The original custom PHP admin CMS is replaced by Django Admin for this migration build; service/page content is still partly sourced from static JSON/HTML fragments rather than a complete dynamic CMS.
- No credentials or third-party secrets were embedded in the source.

## Design and interaction preservation update (2026-12-18)
- Re-copied the complete runtime CSS, JavaScript, image/assets, and Bengali i18n files from the supplied PHP archive into Django static directories.
- SHA-256 verification confirms all 66 copied runtime asset files are byte-for-byte identical to their source files.
- Retained 22 original `app/content/*.html` source fragments in `legacy_source/` for audit/reference alongside Django template copies.
- Restored shared REV4 interaction scripts into the Django base template and added the shared component, animation, and responsive CSS layers.
- The supplied source archive has no standalone MP4, WebM, GIF, GLB, or GLTF files; existing motion is represented by the provided CSS/JavaScript. Remote references, if any, still require browser/source QA.
- The PHP source archive contains nested backup/reference ZIPs, which are not included as nested archives in the Django delivery. Runtime files are extracted directly to avoid bloating the deliverable with redundant backups.
