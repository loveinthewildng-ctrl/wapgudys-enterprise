# Wapgudys Enterprise

Integrated corporate and commercial website rebuild.

## Application stack
- Next.js 15 / React 19 / TypeScript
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
