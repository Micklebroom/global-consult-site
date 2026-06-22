# Global Consult — Production Deployment (GitHub + Vercel)

## Goal
Get one stable public URL for demos and client sharing.

---

## 1) Push project to GitHub

1. Create a new GitHub repo.
2. Commit and push this project.
3. Confirm these files exist:
   - `.env.example`
   - `vercel.json`
   - `.github/workflows/ci.yml`
   - `public/chatbot/*`

---

## 2) Create production database

Use a managed PostgreSQL provider (Neon/Supabase/Railway/Aiven).

You need one connection string for Vercel:

- `DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME`

---

## 3) Deploy on Vercel from GitHub

1. Go to Vercel → **New Project**.
2. Import your GitHub repository.
3. Framework should be detected as **Next.js**.
4. Add environment variables in Vercel Project Settings:
   - `DATABASE_URL`
   - `NEXT_PUBLIC_SITE_URL` (your final domain, e.g. `https://kantora.eu`)
5. Deploy.

After first deploy, Vercel gives a stable project URL (`*.vercel.app`).

---

## 4) Apply database schema in production

From local machine (or CI runner) with production `DATABASE_URL`:

```bash
npx drizzle-kit push
```

This creates/updates required tables (including leads).

---

## 5) Point domain for stable public link

In Vercel → Project → Domains:

- Add your domain (e.g. `kantora.eu` or `demo.kantora.eu`)
- Configure DNS records as instructed by Vercel
- Wait for SSL issuance

Set:

- `NEXT_PUBLIC_SITE_URL=https://YOUR_DOMAIN`

Redeploy once after domain setup.

---

## 6) Production verification checklist

- [ ] `https://YOUR_DOMAIN/api/health` returns `{ ok: true }`
- [ ] `/bg`, `/en`, `/ru`, `/uk` open correctly
- [ ] Chatbot launcher appears bottom-right on all pages
- [ ] Lead form submits successfully
- [ ] `/sitemap.xml` and `/robots.txt` are reachable
- [ ] Risk Monitor page renders and Perplexity button opens external link

---

## 7) Stable link policy

- GitHub URL is stable for source code.
- Stable demo/app URL comes from Vercel project domain.
- Unlike sandbox previews, Vercel URL does not expire with session lifecycle.

---

## 8) Optional hardening

- Add uptime monitoring for `/api/health`
- Connect analytics (GA4 / Plausible)
- Configure alerts for failed deployments
- Add backup/restore policy for PostgreSQL
