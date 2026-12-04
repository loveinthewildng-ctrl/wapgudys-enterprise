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
- Added SEO metadata, generated sitemap and robots routes, not-found page and redirects for existing `/services`, `/learning` and `/partnerships` links; `/products` remains a separate category page.
- Updated Vercel framework configuration to use Next.js routing instead of the old single-page rewrite rules.
- Migrated current company positioning, vision, mission, service areas, learning pathways, product categories, partner/client names and social channel links.
- Retained the current brand mark and used the existing Nigerian yam, eggs and poultry image references in wholesale categories.
- Added a GitHub Actions workflow for TypeScript and production build checks.

## Validation status
- Repository file existence and key configuration were verified through GitHub.
- Production branch remains unchanged.
- GitHub Actions now passes on the latest rebuild commit: TypeScript check and Next.js 16.5 production build both succeeded. Dependency audit returned no reported vulnerable packages after upgrading Next.js and Zod. The earlier workflow setup issue caused by a missing lockfile was corrected by removing the npm cache dependency.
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
- Forms require the Supabase project URL/key and applied migration to persist submissions. No live end-to-end test has been performed; public endpoints now have database-backed throttling and optional Resend email notifications; staff status updates and full audit coverage still require further review.

## Milestone 05 — Integrated Learning Hub (implemented in rebuild branch)
- Public Learning Hub now reads published course records from Supabase when configured; otherwise it clearly presents the six existing subject pathways as planned areas, not live courses.
- Added published course detail pages with course description, outcomes, module outline and enquiry CTA. No instructor identities or course inventory are fabricated.
- Added staff course creation, instructor assignment by verified Supabase user UUID, module and lesson authoring, and staff-approved enrolment with payment/free-course attestation and audit log.
- Added protected student dashboard for active/completed enrolments, lesson counts and progress percentages.
- Added protected enrolled-course room with lesson content/resources and a mark-complete interaction backed by an authenticated API route.
- Added Learning Hub staff views for course records and recent enrolments.
- Added migration `0002_learning_access_hardening.sql` to scope instructor course/module/lesson access to assigned courses, protect lesson access, restrict enrolment visibility and allow progress updates only for enrolled students.
- Enrolment creation remains staff/payment-gated; no public or free enrolment bypass has been introduced. Course editing/update controls, quizzes, certificates, dedicated course payment integration and end-to-end verification remain outstanding.
- Apply migrations `0001_integrated_platform.sql` through `0006_manual_payment_only.sql` in numerical order to a fresh preview Supabase project. Existing Supabase environments must be checked for migration state before applying.
- Supabase credentials, migration application, role bootstrap, sample course creation and live RLS tests remain pending. No production deployment or merge was performed.


## Milestone 06 — Retail, checkout and payment workflows
Status: manual-only payment code committed; verified bank account setup and end-to-end testing pending.
- Added a database-backed shop catalogue for published products with available stock; prices and quantities are sourced from the database, not client input.
- Added shopping basket, delivery details, authenticated checkout and customer order history.
- Added atomic PostgreSQL checkout that locks product rows, validates publication and stock, computes authoritative totals and reserves stock.
- Online payment gateway initialisation and webhook processing have been disabled at the API boundary. The legacy Paystack endpoints return HTTP 410 and cannot create or confirm payments.
- Retail checkout now offers manual bank transfer only, requires a JPG/PNG/PDF receipt upload, keeps the order pending, and exposes staff approve/reject controls. Approval is recorded in the payment ledger; rejection cancels the order and restores reserved stock.
- Added commerce staff product creation, product publication/stock listing, order inbox and payment ledger.
- Added manual bank transfer workflow: super-admin-configured account instructions, private receipt storage, customer submission, pending status and staff verification/rejection. Rejection releases reserved stock; approval confirms the order.
- Paid orders cannot be cancelled through ordinary status controls. A verified provider refund workflow remains necessary before paid-order refunds can be recorded.
- Added database-backed HMAC public-form throttling for general enquiries and wholesale quotations.
- No Paystack credentials or online payment provider setup is used. Supabase project credentials and verified business bank details have not been provided. The supplied Moniepoint MFB account details are preloaded and enabled by migration `0006_manual_payment_only.sql`; verify account ownership and details before production transactions.

## Milestone 07 — Integration, security and production readiness
Status: code and operational checklist committed; live acceptance testing and production cutover remain pending.
- Added private receipt storage policies, staff-only payment verification, customer ownership checks and role-protected commerce endpoints.
- Added audit entries for bank transfer decisions and order status changes.
- Added environment-variable and migration instructions, manual bank transfer setup, rate-limit settings and preview acceptance test plan.
- Production cutover checklist documents customer/staff tests, manual transfer tests, legal policy review, delivery/refund policy, backups, monitoring and accessibility/performance checks.
- GitHub workflow is configured for TypeScript and Next.js build checks, but the latest Actions run has not yet been observed. No successful build or end-to-end test is claimed.
- Supabase preview configuration, migration application, initial super-admin bootstrap, real product and course data, verified business bank account details, verified email sender, delivery rates and privacy/refund policy approval are required before launch.
- A draft pull request (#2) has been opened for review. GitHub reported the Vercel preview deployment was rate-limited and can be retried in 24 hours; no preview URL was generated. Production main remains unchanged; no merge or production deployment was made.

## Remaining launch gates
1. Configure preview Supabase and apply migrations 0001–0005 in order.
2. Set Vercel preview environment variables; set RATE_LIMIT_SECRET; no payment gateway credentials are needed.
3. Bootstrap super-admin and test customer/staff RLS, manual transfer receipt upload, staff confirmation and stock restoration.
4. Enter verified business bank details and actual retail product inventory/prices.
5. Confirm delivery zones/fees, returns/refunds, privacy notice, email sender and operational support.
6. Run the full acceptance checklist and resolve build, accessibility, mobile and security findings.
7. Only after written acceptance, open and review a pull request into main, then schedule production migration and deployment.


## Manual payment configuration update — 4 December 2026
- Business instruction: disable all online payment setup and use manual bank transfer with staff confirmation only.
- Supplied account details are seeded by migration `0006_manual_payment_only.sql`: Moniepoint MFB; WAPGUDYS ENTERPRISE; account number 7040358980.
- Payment ledger defaults to `bank_transfer`; a database check prevents new payment records from using Paystack or Flutterwave. Existing legacy rows, if any, are not rewritten.
- Checkout collects the actual bank transaction reference and transfer receipt. A submitted receipt remains pending; staff must independently confirm funds in the account before approving.
- Online checkout endpoint and Paystack webhook endpoint return HTTP 410. No gateway credentials, gateway initialization or webhook secrets are required.
- The migration must still be applied to the preview database. The supplied account details have not been independently verified by the development process. Do not enable production transfers until the account name and number have been checked directly in Moniepoint.
