# NeuroOS — emotional infrastructure (prototype)

A calm, supportive wellness companion. Next.js front-end + FastAPI scaffold +
Supabase schema. **This is a non-clinical prototype.** It does not diagnose,
score risk, or escalate automatically — see [`SAFETY.md`](./SAFETY.md).

```
neuro-os/
├── apps/web/            Next.js 14 (App Router) + Tailwind + Framer Motion
├── backend/             FastAPI scaffold (reflection + test-mode billing)
├── packages/database/   Supabase / PostgreSQL migrations (safe-framed)
├── README.md            ← you are here
└── SAFETY.md            what must happen before real users
```

The deployable piece is `apps/web`. It runs fully on its own (the journaling
demo uses a built-in Next.js API route), so you can ship it to Vercel today. The
FastAPI backend is the scaffold for later, richer features.

---

## 1. Run it locally

**Front-end**
```bash
cd apps/web
npm install
npm run dev            # http://localhost:3000
```

**Back-end (optional for the demo)**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000           # http://localhost:8000/docs
```

**Database (when you're ready to persist data)**
Create a free Supabase project, open the SQL editor, and run
`packages/database/migrations/0001_init.sql`. Turn on Row Level Security before
storing any real user data.

---

## 2. Deploy the front-end to Vercel

1. **Push to GitHub.** From the project root:
   ```bash
   git init && git add . && git commit -m "NeuroOS prototype"
   git branch -M main
   git remote add origin https://github.com/<you>/neuro-os.git
   git push -u origin main
   ```
2. **Import to Vercel.** Sign in at vercel.com with GitHub → **Add New → Project**
   → pick the repo. Because the app lives in a subfolder, set the **Root
   Directory** to `apps/web`. Vercel auto-detects Next.js — leave the build
   settings default.
3. **Environment variables.** None are required for the demo. Add any later
   under **Project → Settings → Environment Variables** (never commit secrets).
4. **Deploy.** Every push to `main` becomes a production deploy; every branch /
   PR gets its own preview URL automatically. HTTPS is on by default.

If the build fails, Vercel shows the exact log — it runs `next build`, the same
command you can run locally to reproduce.

---

## 3. Buy and connect a custom domain

1. **Buy it.** Easiest is to buy directly inside Vercel (**Project → Settings →
   Domains → Buy**), which auto-configures DNS. You can also use Namecheap,
   Cloudflare, or any registrar. (Check current pricing — typical `.com` is
   roughly $10–15/yr; specialty TLDs cost more.)
2. **Add it in Vercel.** **Project → Settings → Domains → Add**, type your
   domain, and Vercel shows the DNS records to create.
3. **Point DNS at Vercel** in your registrar:
   - Apex/root (`yourname.com`): the A / CNAME record Vercel gives you.
   - `www`: a CNAME to `cname.vercel-dns.com`.
   - **If you use Cloudflare**, set the record to **DNS only (grey cloud)** —
     leaving the orange proxy on blocks Vercel's SSL.
4. **Wait for propagation** (minutes to a couple of hours). Vercel issues and
   auto-renews the SSL certificate for you.

---

## 4. Deploy the FastAPI backend (later)

The Next.js demo doesn't need it. When you build real server features, deploy
`backend/` to a host suited to long-running Python (e.g. Railway or Render):
push the repo, set the start command to
`uvicorn app.main:app --host 0.0.0.0 --port $PORT`, add your env vars, and set
`CORS_ORIGINS` to your Vercel domain.

---

## 5. Before real users — read `SAFETY.md`

Keep payments in test mode, leave compliance badges off, and keep the
crisis/diagnosis features in safe-prototype form until you have clinical and
legal sign-off. The checklist is in `SAFETY.md`.
