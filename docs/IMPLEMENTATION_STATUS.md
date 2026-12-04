# Wapgudys Rebuild — Implementation Status
Last updated: 4 December 2026

## Milestone 01 — Repository audit
Status: completed.
- Current static application, routing, deployment configuration and content structures inspected.
- Fresh backup branch created from the current production `main` head.
- Separate rebuild branch created.
- Audit recorded in `docs/REBUILD_AUDIT.md`.

## Milestone 02 — Application foundation and corporate frontend
Status: frontend foundation committed; build verification pending.
- Added Next.js 15, React 19 and TypeScript application configuration.
- Added Tailwind CSS 4 integration and responsive premium charcoal/ivory/champagne design system.
- Added shared header, mobile navigation, footer, section heading and business-division card components.
- Added corporate homepage, About, business division index and dynamic division pages.
- Added Digital Services, Learning Hub, Wholesale, Shop, Partners & Clients, Contact, Legal, Business Opportunities, News & Insights and Corporate Responsibility pages.
- Added SEO metadata, generated sitemap and robots routes, not-found page and redirects for existing `/services`, `/learning`, `/partnerships` and `/products` links.
- Updated Vercel framework configuration to use Next.js routing instead of the old single-page rewrite rules.
- Migrated current company positioning, vision, mission, service areas, learning pathways, product categories, partner/client names and social channel links.
- Retained the current brand mark and used the existing Nigerian yam, eggs and poultry image references in wholesale categories.
- Added a GitHub Actions workflow for TypeScript and production build checks.

## Validation status
- Repository file existence and key configuration were verified through GitHub.
- Production branch remains unchanged.
- GitHub Actions has not yet returned a build run result; no successful production build is claimed at this stage.
- No production deployment or live payment feature has been activated.

## Remaining Milestone 02 tasks
- Verify build and fix any framework/type errors once a preview build is available.
- Recreate the homepage credential/partner slider with the verified CAC document asset and approved partner visuals.
- Complete migration of detailed service packages, course descriptions and wholesale product details from the legacy app data.
- Restore and verify legacy deep links and any remaining content routes.
- Check mobile layouts, image loading, keyboard navigation and reduced-motion behaviour.

## Milestone 03 — Database, authentication and admin foundation
Status: initial foundation committed; Supabase project setup and build verification pending.
- Added the initial PostgreSQL migration for profiles, role assignments, CMS pages, services, partners, courses, modules, lessons, enrolments, lesson progress, wholesale items, quote requests, retail products, orders, order items, payment records, enquiries, audit logs and application settings.
- Enabled row-level security across all application tables, with role-aware access policies for content, commerce, learning and support teams.
- Added Supabase server/browser client utilities, session-refresh middleware and server-side role checks.
- Added email/password registration at `/register`, sign-in at `/login`, a customer account portal at `/account`, a sign-out action, a protected `/admin` workspace and role-gated section routes.
- Added `supabase/README.md` with environment setup, migration instructions and a manual first-super-admin bootstrap procedure.
- Kept privileged order/payment writes server-side; no payment provider integration or live checkout is enabled.
- No Supabase credentials have been committed. The project URL/key and migration application are still required before account features can operate.

## Milestone 04 — Service enquiries and wholesale quotation workflow
Status: initial customer-facing forms, API routes and staff inbox views committed; end-to-end testing pending.
- Added validated public API endpoints for general/service enquiries and wholesale quotation requests.
- Added contact form with service/category prefill, a wholesale request form with multiple product lines, quantities/specifications, business details and delivery location.
- Added honeypot fields to reduce automated form spam. Server-side payload validation is performed with Zod.
- Added staff inbox views for enquiries, wholesale quotations and digital-service records, with server-side role checks and Supabase RLS as the data boundary.
- Wholesale remains enquiry-led: no public wholesale prices, stock promises or automatic order conversion.
- Forms require the Supabase project URL/key and applied migration to persist submissions. No live end-to-end test has been performed; public endpoint rate limiting, email notifications, status-update actions and audit logging remain to be added before production use.

## Next milestones
- Configure a dedicated Supabase preview project, apply the migration, bootstrap the first administrator and test RLS with separate customer/staff accounts.
- Add API rate limiting, abuse monitoring, email notifications and staff status-update/audit actions.
- Milestone 05: complete Learning Hub enrolment, course delivery, lesson progress and instructor tools.
- Milestone 04: structured digital services and wholesale enquiry/quotation management.
- Milestone 05: integrated LMS, student and instructor workflows.
- Milestone 06: retail catalogue, cart, checkout, payments and order management.
- Milestone 07: end-to-end integration, security, accessibility, performance and production migration.


## Milestone 05 — Integrated Learning Hub (implemented in rebuild branch)
- Public Learning Hub now reads published course records from Supabase when configured; otherwise it clearly presents the six existing subject pathways as planned areas, not live courses.
- Added published course detail pages with course description, outcomes, module outline and enquiry CTA. No instructor identities or course inventory are fabricated.
- Added protected student dashboard for active/completed enrolments, lesson counts and progress percentages.
- Added protected enrolled-course room with lesson content/resources and a mark-complete interaction backed by an authenticated API route.
- Added Learning Hub staff views for course records and recent enrolments.
- Added migration `0002_learning_access_hardening.sql` to scope instructor course/module/lesson access to assigned courses, protect lesson access, restrict enrolment visibility and allow progress updates only for enrolled students.
- Enrolment creation remains staff/payment-gated; no public or free enrolment bypass has been introduced. Online payments, course authoring CRUD, quizzes, certificates, instructor assignment UI, email notifications and end-to-end verification remain outstanding.
- Apply `0001_integrated_platform.sql` then `0002_learning_access_hardening.sql` to a fresh preview Supabase project. Existing Supabase environments must be checked for migration state before applying.
- Supabase credentials, migration application, role bootstrap, sample course creation and live RLS tests remain pending. No production deployment or merge was performed.
