# Wapgudys Enterprise — Production Cutover Checklist

This checklist is the final release gate for the rebuild branch. Code being present does not mean a database or production workflow has been activated.

## A. Hosting and secrets
- [ ] Create a dedicated Supabase preview project.
- [ ] Add the preview Supabase URL and anon key to Vercel Preview environment variables.
- [ ] Add the Supabase service-role key as a server-only Vercel secret. Never expose it with a NEXT_PUBLIC_ prefix.
- [ ] Add a strong random RATE_LIMIT_SECRET. No online payment provider credentials are required or used.
- [ ] Add NEXT_PUBLIC_SITE_URL for the preview deployment.
- [ ] Configure a verified transactional email sender if email notifications are enabled.
- [ ] Confirm Vercel project points to the rebuild branch for preview only; production remains on main.

## B. Database and roles
- [ ] Apply migrations 0001–0005 in sequence to the preview database.
- [ ] Create the first account and assign super_admin manually.
- [ ] Test customer, commerce manager, learning admin, instructor and super-admin permissions with separate accounts.
- [ ] Verify RLS prevents cross-customer access to orders, payments, enquiries, enrolments and receipts.
- [ ] Confirm instructors can only manage their assigned courses.
- [ ] Configure Supabase Auth redirect URLs, email confirmation and SMTP.

## C. Content and commerce setup
- [ ] Add actual retail products, approved imagery, SKUs, prices, currencies and verified inventory.
- [ ] Keep unpublished/unfinished products in draft.
- [ ] Confirm supported sales currency and delivery coverage.
- [ ] Configure actual delivery fees; checkout currently calculates zero delivery fee pending approved pricing.
- [ ] Enter verified Wapgudys business bank name, account name, account number and instructions in Admin → Commerce, then enable manual bank transfer. The shop checkout remains unavailable until these details are saved.
- [ ] Review public bank details and receipt upload on mobile.
- [ ] Publish only genuine courses, lesson content, learning outcomes and assigned instructor profiles.

## D. Manual payments and confirmation
- [ ] Confirm no online payment gateway credentials or webhook are configured; online checkout is disabled.
- [ ] Submit a manual bank transfer order with receipt and verify it remains pending.
- [ ] Confirm the uploaded receipt is private and visible only to its owner and authorised commerce staff.
- [ ] Approve a transfer only after checking the actual credit alert/bank statement; never rely on a screenshot alone.
- [ ] Verify approval confirms the order and rejection cancels the order and restores reserved stock.
- [ ] Submit a bank transfer proof and confirm it stays pending until staff approval.
- [ ] Reject a transfer proof and verify the order is cancelled and stock restored.
- [ ] Approve a transfer proof and verify the order is confirmed.
- [ ] Define and implement provider refunds before offering customer refunds; paid orders must not be cancelled by ordinary staff status controls.


## E. Operations, legal and quality
- [ ] Configure business email notifications and test delivery.
- [ ] Review privacy, terms, cookie, delivery, cancellation and refund policies with the business.
- [ ] Confirm customer support response process and order fulfilment responsibilities.
- [ ] Configure database backups, error monitoring and alerting.
- [ ] Test mobile navigation, forms, basket, student dashboard and staff workspace.
- [ ] Test keyboard navigation, focus states, image alternatives and reduced-motion preferences.
- [ ] Run npm run lint and npm run build in CI; fix all errors.
- [ ] Perform a security review of server routes, RLS, storage policies, secrets and webhooks.
- [ ] Obtain owner acceptance of the preview deployment and content.

## F. Production cutover
- [ ] Review and approve a pull request from rebuild/integrated-platform-2026-12-04 into main.
- [ ] Take a fresh backup of the production website and database.
- [ ] Apply production migrations only after reviewing production schema and migration state.
- [ ] Configure production-only secrets and payment webhook URLs.
- [ ] Deploy during an agreed maintenance window.
- [ ] Run smoke tests for homepage, divisions, contact, wholesale, login, learning, shop, checkout and admin.
- [ ] Monitor errors and payment events after launch; retain rollback plan and previous deployment.

Current release status: Not approved for production. Database credentials, verified business bank details, live data, acceptance tests and CI build verification are outstanding.
