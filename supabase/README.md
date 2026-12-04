# Supabase setup — Wapgudys Enterprise

The application intentionally ships without project credentials. Configure a dedicated Supabase project for the rebuild preview; do not reuse production credentials until the migration has been reviewed.

## 1. Configure environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`: Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Publishable/anon key only.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only secret. Never prefix it with `NEXT_PUBLIC_`, expose it to client components, or commit it.
- `NEXT_PUBLIC_SITE_URL`: Preview URL for the rebuild deployment.
- `PAYSTACK_SECRET_KEY`: Paystack secret key, server-side only; configure webhook URL `/api/commerce/paystack-webhook` in the Paystack dashboard.
- `RATE_LIMIT_SECRET`: long random secret used to HMAC client network identifiers for public form throttling.
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL`: optional transactional email provider credentials; use a verified sender domain.

## 2. Apply the schema

In the Supabase SQL Editor, review and run these migrations in order, once each: `0001_integrated_platform.sql`, `0002_learning_access_hardening.sql`, `0003_retail_checkout_payments.sql`, `0004_manual_bank_transfer.sql`, and `0005_learning_admin_tools.sql`. They create the integrated platform schema, scoped Learning Hub access, atomic inventory/order checkout, Paystack payment verification, public-form rate limiting, private bank-transfer receipt storage and staff verification.

The migration enables row-level security on all application tables. Transactional writes for orders, order items and payment records are intentionally reserved for trusted server routes; never accept client-submitted totals as authoritative.

## 3. Create the first administrator

1. Create the first account using Supabase Auth (or the configured signup flow).
2. In the SQL Editor, find that user's UUID in Authentication → Users.
3. Assign the role manually using the SQL below, replacing the UUID:

```sql
insert into public.user_roles (user_id, role)
values ('00000000-0000-0000-0000-000000000000', 'super_admin')
on conflict do nothing;
```

Do not add a public administrator-registration route. Only an existing super administrator should be able to grant privileged roles after the initial bootstrap.

## 4. Authentication and policies

Email/password login is provided at `/login`. The middleware refreshes Supabase sessions, while admin pages also verify the authenticated user and role on the server. RLS remains the final data-access boundary.

Configure allowed redirect URLs in Supabase Auth for the local and Vercel preview origins. Enable email confirmation and configure SMTP before inviting real users.

## 5. Before enabling transactions

- Verify the implemented inventory reservation and authoritative order totals in preview.
- Test Paystack webhook signatures, provider verification and idempotency.
- Keep provider secret keys server-side.
- Treat bank-transfer proof as pending until an authorised staff member verifies it.
- Review audit events for privileged changes and payment verification.
- Test customer/staff access with separate accounts before production cutover.


## 6. Retail and payment configuration
- Add products from Admin → Commerce.
- Add courses, modules and lessons from Admin → Learning Hub. Assign an instructor using that instructor account's Supabase Auth user UUID. Student enrolment is staff-approved only; the approver must explicitly attest that course payment was verified or the course is free. Set a real price, currency, stock quantity and approved image URLs. Only publish products ready to sell.
- Configure Paystack test keys first. Set the webhook endpoint to `/api/commerce/paystack-webhook`. The server verifies the webhook signature and independently verifies the transaction reference, amount and currency before marking an order confirmed.
- Configure `SUPABASE_SERVICE_ROLE_KEY` only in server-side Vercel environment variables for webhook processing. Never expose it to client-side code.
- Manual transfer is disabled until a super administrator saves and enables the verified business bank details in Admin → Commerce. Customers can then upload a JPG, PNG or PDF receipt (up to 5 MB); the payment remains pending until commerce staff review and verify it.
- The `payment-proofs` storage bucket is private. Customers can upload/read only their own receipt; authorised commerce staff can generate short-lived review links.
- A paid order cannot be cancelled from the ordinary order-status control. Refunds must be handled through a separately verified provider process before the order record is changed.
- The checkout currently supports NGN product catalogues. Delivery fee is set to zero pending confirmed delivery zones and pricing; do not advertise delivery as free until those settings are approved.

## 7. Public form abuse protection and notifications
- Set `RATE_LIMIT_SECRET` before enabling public enquiry or wholesale forms. Limits are five general enquiries and four wholesale quote requests per 15-minute network bucket.
- Optional email notifications use `RESEND_API_KEY` and `RESEND_FROM_EMAIL`; configure a verified sender domain and test delivery before enabling customer-facing transactional mail.

## 8. Preview acceptance tests
1. Register a customer, confirm email and sign in.
2. Create a product as commerce staff; verify draft products are not public and published products with stock appear in the shop.
3. Attempt a checkout while signed out; confirm it requires sign-in.
4. Attempt quantity greater than stock and duplicate product lines; confirm server validation rejects them.
5. Complete a Paystack test transaction; verify webhook signature, provider transaction, amount and currency, then confirm order and payment status.
6. Send invalid webhook signatures and duplicate webhook events; verify they cannot create duplicate confirmations.
7. Submit a bank transfer proof; verify the customer cannot mark it paid and the order remains pending until staff review.
8. Reject a transfer proof; verify the order is cancelled and stock restored. Approve a proof; verify the order is confirmed.
9. Verify a customer cannot view another customer's order or payment receipt.
10. Verify instructors cannot read or edit courses they are not assigned to.
11. Test rate limits, email notifications, mobile layouts, keyboard navigation and reduced-motion settings.
12. Confirm backups, monitoring, privacy/cookie disclosures, refund and delivery terms before production launch.
