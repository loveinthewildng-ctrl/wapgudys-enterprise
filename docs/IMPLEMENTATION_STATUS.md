# Wapgudys Enterprise — Implementation Status
Last updated: 5 December 2026

## Development environment
- Production website remains on `main`; all rebuild work is isolated on `rebuild/integrated-platform-2026-12-04`.
- Draft pull request: [#2 — Integrated platform rebuild](https://github.com/loveinthewildng-ctrl/wapgudys-enterprise/pull/2).
- Vercel Preview deployments are temporarily rate-limited by the Free-plan daily deployment allowance. This blocks preview publishing, not GitHub development or CI.
- Do not merge the draft PR or change the Production deployment until the owner approves the preview and release gates are complete.

## Completed application work
- Next.js, React, TypeScript, Tailwind CSS and Framer Motion foundation.
- Responsive corporate website, homepage, company pages and business division pages.
- Digital services, Learning Hub, wholesale, retail, partner references, contact, legal and corporate information sections.
- Authentication routes, customer account area, role-protected admin workspace and sign-in/register navigation.
- Service enquiry and wholesale quotation forms with server-side validation and database-backed rate limiting.
- Learning Hub catalogue, course/module/lesson authoring, instructor assignment, staff-approved enrolment, student dashboard and lesson progress.
- Retail catalogue, basket, authenticated checkout, stock reservation, order history and commerce administration.
- Manual bank transfer only. Online payment checkout and legacy Paystack webhook routes are disabled; receipts remain pending until authorised staff independently confirm funds have arrived.
- Homepage showcase updated to remove generic stock photos that could be mistaken for partner logos or project photography. Business references are now displayed as text until approved brand assets are supplied; the registration record opens its original source link rather than embedding an unreliable hosting page.
- SEO metadata, sitemap, robots route, redirects and responsive navigation.

## Supabase preview setup — owner actions completed
- Dedicated Supabase project created for the rebuild.
- Combined SQL bundle `supabase/preview_setup_all.sql` (migrations 0001–0006) executed successfully.
- First user assigned the `super_admin` role.
- Supabase Auth redirect URL configured for the current Vercel Preview origin.
- Vercel Preview environment variables configured: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable key), `SUPABASE_SERVICE_ROLE_KEY` (server-only secret) and `RATE_LIMIT_SECRET`.
- These variables are Preview-only. Production variables and the production website must remain untouched.
- `NEXT_PUBLIC_SITE_URL` is still to be added for the current Preview origin when Vercel deployments are available again.
- Independently verify the supplied Moniepoint account name and number in the business banking app before enabling production transactions.

## Validation
- Previous GitHub Actions run passed dependency audit, TypeScript checking and Next.js production build on the earlier rebuild commit.
- On commit `2ef6fa645ff6227007f8bd25aa04d166c1b4e379`, the latest GitHub Actions run completed `npm install`, `npm audit` and `npm run lint` successfully; `npm run build` was still running at the last status check.
- Vercel Preview deployment is not yet available because of the daily deployment limit.
- Supabase customer/staff RLS, receipt privacy, order approval/rejection, stock restoration and full mobile end-to-end tests have not yet been completed.

## Remaining work before launch
1. Complete CI production build validation and resolve any reported issues.
2. Redeploy Preview after Vercel's daily limit resets; verify Supabase login and registration.
3. Run customer, instructor, commerce staff and super-admin access tests, including RLS and private receipt storage.
4. Add and verify actual products, prices, inventory, course content and instructor assignments before publishing.
5. Review legacy service packages and course descriptions; confirm that old prices and package terms are still valid before displaying them.
6. Confirm delivery zones and fees, refunds, privacy and legal terms, customer support process, backups and monitoring.
7. Verify the Moniepoint account details and ownership directly before production transactions.
8. Obtain owner acceptance, review the draft PR and schedule a separate production cutover.

## Payment rules
- Manual bank transfer is the only enabled payment method.
- Supplied details seeded by migration 0006: Moniepoint MFB; WAPGUDYS ENTERPRISE; 7040358980.
- Customer receipts are evidence for review, not proof of payment. Staff must independently confirm the credit in the business account before approval.
- Do not configure Paystack, Flutterwave or other online payment credentials. Do not enable Production checkout until all release gates are satisfied.


## Catalogue migration — 5 December 2026
- Migrated the existing digital service catalogue into the rebuild: Social Media Management; Website Design & Development; Digital Marketing & Paid Advertising; Branding & Graphic Design; and Content Creation & Copywriting.
- Preserved the existing 15 package names, prices, billing periods, descriptions and deliverable lists. The service packages are displayed as enquiry-led starting scopes; advertising budgets and third-party costs remain excluded unless agreed in a quotation.
- Migrated seven detailed Learning Hub course outlines: Artificial Intelligence Foundations; AI-Assisted Content Creation; Automated Digital Business Systems; Digital Marketing Essentials; Online Entrepreneurship; Faceless Content Creation; and Digital Brand Development.
- Each course preview includes intended audience, learning outcomes, modules, a practical exercise, expected output and the previous catalogue's self-paced/guided indicative prices. These course prices remain indicative and are not an online payment offer.
- Published-course records in Supabase continue to take precedence in the Learning Hub. Static catalogue previews are shown until actual course records are authored and published by a learning administrator.
- No new database migration is required for this catalogue content. Courses still need to be entered into the integrated LMS admin workflow before enrolment, lessons and student progress can be tested end to end.
