# Global Builders — full-stack Next.js CMS

This single TypeScript project contains the complete Global Builders website and backend. Next.js serves the original HTML/CSS design, the protected administration interface, and all `/api` route handlers. Server-only CQRS handlers connect directly to PostgreSQL; production media is stored in Supabase Storage.

- Public website: `http://localhost:3000`
- Administration login: `http://localhost:3000/admin/login`
- Health check: `http://localhost:3000/api/health`
- API description: `http://localhost:3000/api/docs`
- Public routes: `/`, `/about`, `/sectors`, `/projects`, `/capabilities`, `/digital`, `/hse`, `/contact`

SEO includes route metadata, canonicals, Open Graph/X images, JSON-LD, sitemap, robots, and the web manifest.

## Local setup

1. Copy `.env.example` to `.env.local` and provide PostgreSQL and administrator values.
2. Run `npm run db:setup` to migrate and seed the database.
3. Run `npm run dev` and open `http://localhost:3000`.

The initial seed creates one administrator using `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Change the production password and JWT secret before deployment.

## Supabase and Vercel

Import this `frontend` folder as one Vercel project. Add the values from `.env.example` to Vercel. Use the Supabase transaction-pooler URL for `DATABASE_URL`, then run migrations from your machine with the direct or session-pooler `MIGRATION_DATABASE_URL`:

- `DATABASE_URL` — Supabase PostgreSQL transaction pooler used by Next.js on Vercel
- `JWT_SECRET` — a random secret of at least 32 characters
- `NEXT_PUBLIC_API_URL` — keep `/api`; the backend is part of Next.js
- `NEXT_PUBLIC_SITE_URL` — production Vercel or custom domain
- `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_STORAGE_BUCKET` — server-only media storage configuration

Create `global-builders-media` as a public bucket in Supabase Storage. Never expose `SUPABASE_SECRET_KEY` through a `NEXT_PUBLIC_` variable.

Useful commands:

- `npm run db:migrate` — apply pending PostgreSQL migrations
- `npm run db:seed` — create/update the single administrator and add missing starter content
- `npm test` — run UI-preservation, CQRS, and validation tests
- `npm run build` — verify the production Vercel build

The browser favicon is the exact 64×64 PNG embedded in the original HTML. Running `npm run import:legacy` refreshes it together with the preserved pages and assets.
