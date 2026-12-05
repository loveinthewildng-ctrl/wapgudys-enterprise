# Wapgudys Enterprise

Integrated corporate and commercial website rebuild.

## Application stack
- Next.js 16.5 / React 19 / TypeScript
- Tailwind CSS 4 and custom design tokens
- Framer Motion for refined interaction work
- Supabase planned for managed PostgreSQL, authentication and storage
- Vercel for preview and production deployment

## Local development
```bash
npm install
npm run dev
```

## Environment configuration
Copy `.env.example` to `.env.local` and supply the relevant values. Never commit secrets or payment credentials.

## Development status
The Next.js corporate frontend is being developed on `rebuild/integrated-platform-2026-12-04`. The original static implementation remains preserved on `main` and will not be replaced until the new platform passes review and acceptance testing.

See `docs/REBUILD_AUDIT.md` for the migration baseline and implementation rules.


## Integrated platform backend setup

The rebuild branch includes a Supabase schema and authentication/admin foundation. Follow [`supabase/README.md`](supabase/README.md) to configure a dedicated preview project, apply the database migration and manually assign the first super-admin role. Keep all secret keys in local environment variables or Vercel project settings; never commit them. Account and admin features remain inactive until the project URL/key and database migration are configured.


## Integrated platform modules
The rebuild branch now includes the corporate website, public enquiry and wholesale quotation flows, account/auth foundation, Learning Hub course catalogue and staff authoring tools, student progress, retail catalogue, authenticated manual bank transfer checkout, staff payment confirmation and commerce administration.

### Preview setup
- Follow [Supabase setup](supabase/README.md) and apply database migrations 0001–0006 in order.
- Use [the implementation status](docs/IMPLEMENTATION_STATUS.md) and [production cutover checklist](docs/PRODUCTION_CUTOVER_CHECKLIST.md) as release gates.
- Configure preview-only environment variables from .env.example. Do not copy production secrets into a preview project.
- Production main remains unchanged until owner acceptance and a separately reviewed pull request.

### Current release limitations
- No live Supabase credentials or bank account details are included. Online payment gateways are disabled. Manual bank transfer is the only checkout method and remains unavailable to customers until verified Wapgudys bank details are entered by a super administrator.
- Course enrolment is staff-approved; course-specific payment processing, quizzes and certificates are not yet implemented.
- Checkout supports NGN only. Delivery fee remains zero until actual delivery rates are configured.
- Paid-order refunds require a separate provider refund process and are not exposed as a self-service feature.
- Do not launch before completing the production cutover checklist.
