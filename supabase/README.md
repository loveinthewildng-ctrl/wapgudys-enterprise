# Supabase setup — Wapgudys Enterprise

The application intentionally ships without project credentials. Configure a dedicated Supabase project for the rebuild preview; do not reuse production credentials until the migration has been reviewed.

## 1. Configure environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`: Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Publishable/anon key only.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only secret. Never prefix it with `NEXT_PUBLIC_`, expose it to client components, or commit it.
- `NEXT_PUBLIC_SITE_URL`: Preview URL for the rebuild deployment.

## 2. Apply the schema

In the Supabase SQL Editor, review and run `migrations/0001_integrated_platform.sql`. It creates profiles, roles, CMS content, partner records, Learning Hub structures, wholesale quotations, retail products, orders, payment records, enquiries, audit logs and RLS policies.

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

- Implement server-side inventory reservation and authoritative order totals.
- Validate Paystack/Flutterwave webhook signatures and idempotency.
- Keep provider secret keys server-side.
- Treat bank-transfer proof as pending until an authorised staff member verifies it.
- Add audit events for privileged changes and payment verification.
- Test customer/staff access with separate accounts before production cutover.
