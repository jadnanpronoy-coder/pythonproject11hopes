# Uploaded Pages & Assets Integration Audit — 18 December 2026

## Source inventory

- `pages .zip`: 20 HTML pages — About, Privacy Policy, Contact, Products, Login, Terms & Disclaimers, Brand, Solutions, Portfolio and all 11 service-detail pages.
- `Pictures .zip`: 21 image/brand assets — founder portraits, logo variants, 3D logo artwork, favicon, hero/background and social-preview images.
- The archive is a page export, not a self-contained deployable website. It does not include the referenced `css/`, `js/`, `index.html`, or complete `pages/` and `solutions/` directory structure.

## Broken-reference audit

A local-reference scan of the supplied page archive found 759 local references. 463 references point to unresolved targets across 33 unique paths. Common examples include `../css/platform.css`, `../js/11hops-platform.js`, `../index.html`, and `../pages/contact.html`. The service files are also stored under the misspelled `Solooution/` directory while their links point to `solutions/`.

**Decision:** do not copy these standalone HTML files directly into the live Django template tree. Their content and assets must use the existing Django layout, static-file manifest and named routes.

## Django page mapping

| Supplied page | Canonical Django page / handling |
|---|---|
| About Us | `/about` |
| Privacy Policy | `/privacy` |
| Contact | `/contact` |
| Products | `/products` |
| Login / Account Access | `/login` — keep the existing Django authentication flow; do not replace it with the static account mock-up |
| Terms & Disclaimers | `/terms` |
| Brand & 3D Logo | `/brand` |
| Solutions | `/solutions` |
| Portfolio | `/ventures`, with permanent `/portfolio` redirect |
| 11 service pages | `/solutions/<service-slug>` |

The existing 11 service-detail templates and service catalogue are retained. The existing homepage, founder/leadership page, mission and vision page, account routes, and policy pages remain part of the Django site.

## Asset verification

All 21 image and brand assets in `Pictures .zip` already exist in the repository's `static/assets/images/` tree. Their SHA-256 values match the asset-preservation inventory in `docs/DESIGN-ASSET-PRESERVATION.json`. No duplicate copies were added.

The About founder portrait and Brand page artwork now reference the existing static assets instead of embedding large base64 images in HTML. This reduces page payload and allows browser caching and Django's static manifest to work correctly.

## Content and UX alignment

- Portfolio is labelled consistently in the navigation and retains `/ventures` as its canonical route.
- Legacy `/portfolio`, `/privacy-policy` and `/terms-conditions` URLs permanently redirect to the current Django routes.
- Contact links carrying a `?service=<slug>` query now preselect the matching service in the enquiry form.
- The project enquiry form includes name, phone, service, preferred contact method, project brief and privacy consent; email, company, budget and preferred contact time are optional.
- Service-specific guidance is loaded from the existing 11-service JSON catalogue through Django's static manifest URL. Visitors can insert a suggested project-brief outline without losing text they have already entered.
- Live required-field completion, browser-native validation and server-side validation are retained.
- The enquiry is saved before WhatsApp opens. The prepared English message includes the project brief and follow-up preferences and opens the configured 11HOPES WhatsApp number. The visitor must review and press Send; the site does not send the WhatsApp message automatically.
- The Privacy Policy now describes the actual form fields, database storage, WhatsApp hand-off and current cookie/analytics implementation. The duplicated email address was corrected.

## Items still requiring owner / professional review

- Privacy Policy and Terms & Disclaimers remain explicitly marked as drafts for legal review. They should not be treated as final legal advice or approved legal documents.
- Live SMTP email delivery, Google OAuth and other third-party credentials require owner-side configuration and separate end-to-end verification.
- Browser visual QA on desktop, tablet and mobile remains a release gate; automated Django tests and a successful HTTP health check alone do not prove visual parity.

## Deployment boundary

All work is isolated to `audit/navigation-and-bugfixes`. This audit does not authorize merging to `main` or deploying Production. Preview verification may be used for owner review; Production remains pending explicit owner approval.


## Django-native conversion recheck (2026-12-18)

The uploaded page package is not served as a separate static website. Its 20 pages are integrated into the existing Django application:

- 19 public content pages are rendered through `website/views.py` → `page_router` → `website/page.html` → `website/base.html`.
- The uploaded Login page is represented by the real Django authentication view at `/login`; it is not a mock static login page.
- The Portfolio page is served by the canonical Django route `/ventures`, with the legacy `/portfolio` URL permanently redirected.
- The 11 solution pages are Django template fragments under `website/templates/website/content/`, selected from the service registry.
- Shared site styling is served from Django static assets. The common design system and responsive layers are loaded by `website/base.html`; page-specific CSS is loaded only when a matching file exists.
- The original uploaded HTML is retained under `legacy_source/` strictly as a source/reference archive. It is not a runtime route and is not served to visitors.

A regression test now checks all 20 uploaded page routes use the Django template/layout chain and shared site styling. This avoids a future change accidentally reintroducing standalone static pages.
