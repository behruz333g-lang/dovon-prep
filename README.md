# Orbis

Digital SAT® practice, full-length mocks, an AI tutor, and a classroom platform for tutors and learning centers.

> SAT® is a trademark of the College Board, which is not affiliated with and does not endorse this product.

## Stack

Next.js 15 (App Router, React 19, Server Actions) · TypeScript strict · Tailwind CSS v4 · shadcn/ui · Supabase (Postgres, Auth, Storage, Realtime) · Gemini · Polar · KaTeX · Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local      # fill in the Supabase URL and keys
npm run dev                     # http://localhost:3000
```

For a new database, run the files in `supabase/migrations` in number order.

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Where things are

| Path | Contents |
| --- | --- |
| `src/app` | Pages, API routes, server actions |
| `src/components/<feature>` | UI by feature |
| `src/lib` | Scoring, access rules, billing, AI, Supabase clients |
| `src/lib/brand.ts` | Product name and College Board notice |
| `supabase/migrations` | Database changes, applied in order |
| `supabase/seeds` | Question bank, lessons, and mocks |
| `supabase/scripts/verify_full_mocks.sql` | Checks every published mock |
| `content/lessons` | Lesson source, published with `scripts/seed_deep_curriculum.ts` |
| `scripts/assemble_full_sat_mocks.py` | Builds full mocks from the question bank |
| `scripts/extract_sat_exemplars.py` | Counts the free questions and picks style examples |
| `scripts/generate_57_sat_mocks.py` | Writes mocks #13-#57 with Gemini and checks them |
| `scripts/sat_math_proof.py` | Checks Math keys with SymPy |

## Full mocks

A published mock always has 54 Reading and Writing questions (27 + 27) and 44 Math questions (22 + 22). The database refuses to publish anything else.

| Mocks | Plan | Level |
| --- | --- | --- |
| #1-#3 | Free | Exam-Realistic |
| #4-#33 | Pro | Hard |
| #34-#57 | Max | Elite Hard |

#1-#12 come from the question bank. The rest are written in batches as the daily Gemini quota allows:

```
pip install sympy
python scripts/extract_sat_exemplars.py
python scripts/generate_57_sat_mocks.py --resume
python scripts/generate_57_sat_mocks.py --status
```

A finished mock appears as `supabase/seeds/mocks_sat_<NN>.sql`. Run migration 037 first, then that file.

Scores run from 400 to 1600. The conversion is our estimate, because College Board does not publish its own.

## Security

Every table has Row Level Security. Answer keys never reach the browser during an attempt. Roles are read from the database, not from the client. Server keys belong in `.env.local` or Vercel, never in Git.

## First admin

Sign in once with the account, then run this in the Supabase SQL editor (use your own address):

```sql
update public.profiles set role = 'admin', onboarding_completed_at = coalesce(onboarding_completed_at, now()) where email = 'you@example.com';
```

After that, use the Admin Panel for roles and plans. The app itself never contains an admin email.
