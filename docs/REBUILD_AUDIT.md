# Wapgudys Enterprise — Rebuild Audit
Date: 4 December 2026
Repository: `loveinthewildng-ctrl/wapgudys-enterprise`
Production baseline: `main` at `575d5c40bef9b9b51c7c9c37a48dc58421bf3b15`

## 1. Repository and deployment baseline
- The repository is accessible and the default branch is `main`.
- The current production implementation is a static single-page application served from the repository root.
- Root application files: `index.html`, `app.js` (~103 KB), `styles.css` (~46 KB), `vercel.json`, `sitemap.xml`, `robots.txt`, and `README.md`.
- There is no root `package.json`, Next.js application structure, server runtime, database schema, or existing application API in the audited baseline.
- `vercel.json` rewrites the public page routes to `/`; the client-side router in `app.js` selects and renders each page.
- The hero animation loads Three.js from a public CDN. Typography loads from Google Fonts.
- The current page forms submit to a Formspree endpoint. This is not a Wapgudys-owned application backend.

## 2. Safety branches created
Two new branches were created from the exact current `main` head:
- `backup/pre-rebuild-2026-12-04` — verified identical to `main` at creation.
- `rebuild/integrated-platform-2026-12-04` — isolated working branch, also identical to `main` at creation.

The older `backup/current-site-2026-12-03` branch is eight commits behind `main`; it is not the current production snapshot. The existing `redesign/bright-corporate-luxury` branch has diverged from `main` and contains a small CSS-only change. Neither branch was merged or overwritten.

## 3. Content and assets identified for migration
- Wapgudys wordmark: `assets/wapgudys-logo.svg`.
- Corporate site metadata and structured organisation data in `index.html`.
- Five main business divisions and their descriptions in `app.js`.
- Digital service catalogue and package/pricing sections in the current frontend.
- Learning Hub course catalogue, course outlines, learning objectives, module lists and course-page content in the current frontend.
- Wholesale categories and product enquiry pages, with enquiry-based presentation.
- Partner and client display records, profile pages and service enquiry forms.
- About, contact, legal, opportunities, insights, responsibility and partnership content.
- Existing sitemap and robots policy.
- CAC certificate is currently referenced through an external image-hosting page in the legal page; it is not stored as a local repository asset in the audited root/assets listing.

Most catalogue content is embedded directly in JavaScript rather than stored in a CMS or database. Image content is predominantly loaded from external URLs, including Unsplash and partner/client websites. Those URLs and their rights/availability need to be checked during migration.

## 4. Functional gaps and risks to address
- No application database, customer account system, role model, admin dashboard, LMS engine, course progress store, cart, order management, inventory system, payment integration or payment webhook is present in the audited static baseline.
- Current course and product catalogues are frontend data, not database-backed records.
- Current enquiry forms use a third-party Formspree endpoint. Confirm ownership, access and retention requirements before deciding whether to keep or replace it.
- Client-side route rewrites and the SPA page renderer must be replaced or deliberately migrated when moving to a server-rendered application.
- The README contact email differs from the email in the live page metadata and application constants. The website currently uses `wapgudysenterprise@gmail.com`; the README lists `wapgudys@gmail.com`. Confirm the authoritative address before updating all references.
- The README says static deployment, which will become outdated after the integrated application migration.
- CAC certificate display should use a direct, stable image/PDF asset or a verified document link; an ordinary image-hosting landing page is not a dependable embedded-document source.
- No secrets or payment credentials should be committed to Git. Use Vercel environment variables and managed service secrets.

## 5. Target rebuild direction
Proceed with the approved corporate + commercial hybrid as one integrated application:
- Public corporate website and business division pages.
- Digital services catalogue and enquiries.
- Integrated Learning Hub/LMS with instructor and student workflows.
- Wholesale catalogue and quote requests.
- Retail catalogue, cart, checkout and order history.
- Customer accounts and role-based custom admin dashboard.
- Online payment plus manually reviewed bank-transfer confirmation.
- Managed PostgreSQL/auth/storage backend, with server-side authorisation and audit logging.
- Vercel preview deployments for review; no production cutover until acceptance tests pass.

Recommended implementation stack from the approved specification: Next.js + TypeScript, Tailwind CSS, Framer Motion, managed PostgreSQL/auth/storage (Supabase), and Vercel. Payment provider integration remains subject to merchant account onboarding and credentials.

## 6. Migration and release rules
1. Keep `main` and the production Vercel deployment unchanged during development.
2. Use `rebuild/integrated-platform-2026-12-04` for all rebuild work.
3. Preserve approved business copy, partner/client identities, logo, certificate, catalogue descriptions and existing public links unless a change is explicitly approved.
4. Do not publish invented instructors, testimonials, stock levels, supplier relationships, course completions, customer counts or transaction metrics.
5. Do not activate live checkout or accept real payments until merchant credentials, fulfilment rules, policies and webhook verification are configured and tested.
6. Validate the preview on mobile and desktop, then request review before merging or changing production deployment settings.

## 7. Immediate next implementation tasks
- Inventory the full existing content/data structures and media references.
- Confirm authoritative company contact details and the canonical CAC certificate file.
- Create the Next.js/TypeScript application foundation on the rebuild branch without removing the static baseline until the new app is ready.
- Configure development/preview environment variables and managed database project.
- Define the schema and content migration map before implementing LMS, wholesale and retail transactions.
