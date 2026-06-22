# Global Consult — Multilingual Fullstack Website

Production-ready Next.js (App Router) website with:

- multilingual pages (BG/EN/RU/UK)
- PostgreSQL + Drizzle ORM
- SEO pages and schema markup
- Risk Monitor dashboard page
- embedded AI chatbot lead funnel

## Quick start

```bash
npm install
cp .env.example .env
# fill DATABASE_URL + NEXT_PUBLIC_SITE_URL
npx drizzle-kit push
npm run build
npm run dev
```

## Project highlights

- `src/app/[lang]/*` — localized pages
- `src/app/api/leads/route.ts` — lead intake endpoint
- `src/db/schema.ts` — Drizzle schema
- `public/chatbot/*` — production chatbot assets
- `chatbot/*` — mirrored chatbot source files/docs
- `DEPLOYMENT.md` — stable deployment guide (GitHub + Vercel)

## Stable deployment

Use GitHub + Vercel for a non-expiring public URL.

See full guide:

- `DEPLOYMENT.md`
