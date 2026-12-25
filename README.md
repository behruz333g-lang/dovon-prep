# Dovon Prep

Digital practice for the SAT® exam, a classroom LMS for tutors and learning centers, and live quiz battles. UI in English and Uzbek (Latin); prices in UZS.

The product name lives only in `src/lib/brand.ts`. Never write it as a literal anywhere else.

> SAT® is a trademark of the College Board, which is not affiliated with and does not endorse this product.

## Stack

Next.js 15 (App Router, React 19, Server Actions) · TypeScript strict · Tailwind CSS v4 · shadcn/ui (Radix) · lucide-react · framer-motion · sonner · recharts · Supabase (`@supabase/ssr`, `@supabase/supabase-js`) · zod + react-hook-form · zustand · KaTeX (`react-katex`).

## Getting started

```bash
npm install
cp .env.example .env.local      # fill in the Supabase URL and keys
npx supabase start              # local Supabase (Docker); prints the URL and keys
npx supabase db reset           # applies supabase/migrations and supabase/seed.sql
npm run dev                     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (Next.js rules) |
| `npm run typecheck` | `tsc --noEmit` |

Regenerate database types after a schema change: `npx supabase gen types typescript --local > src/types/database.ts`.

## Folders

```
src/
  app/                 routes; root layout, loading, error, not-found, global-error
  components/ui/       shadcn/ui primitives (add more with `npx shadcn@latest add <name>`)
  components/brand/    logo mark
  components/          shared app pieces (site header/footer, locale toggle, status screen)
  lib/brand.ts         product name + College Board notice
  lib/env.ts           environment access
  lib/i18n/            dictionaries (en.ts, uz.ts), server + client helpers
  lib/supabase/        client.ts, server.ts, middleware.ts, admin.ts
  middleware.ts        refreshes the Supabase session on every request
  types/database.ts    generated Supabase types
supabase/              config, migrations 001–003, seed
```

Feature code goes in `src/components/<feature>/` (e.g. `bluebook/`, `live-battle/`) and `src/lib/<feature>/` (e.g. `scoring/`).

## Supabase helpers

| Where | Import |
| --- | --- |
| Client Component | `createClient` from `@/lib/supabase/client` |
| Server Component, Server Action, Route Handler | `await createClient()` from `@/lib/supabase/server` (acts as the user; RLS applies) |
| Trusted server code after its own role check | `createAdminClient()` from `@/lib/supabase/admin` (service role, bypasses RLS) |
| `src/middleware.ts` | `updateSession(request)` returns `{ response, user }` |

`questions.correct_option` and `explanation` are readable only with the service role. Signed-in reads of `questions` must list columns; `select('*')` fails.

## i18n

UI text lives in `src/lib/i18n/en.ts` (the source of keys) and `uz.ts` (typed against it, so a missing key fails `tsc`). SAT questions, passages and official College Board domain names are never translated.

- Server: `const { t, locale } = await getI18n()` from `@/lib/i18n/server`.
- Client: `const { t, locale, setLocale } = useI18n()` from `@/lib/i18n/provider`.
- Placeholders: `format(t.footer.copyright, { year, brand })` from `@/lib/i18n`.

The choice is stored in the `locale` cookie (read on the server) and mirrored in localStorage. Without a cookie, the server picks Uzbek when the browser's `Accept-Language` asks for it, otherwise English. Uzbek uses `‘` (U+2018) in o‘ and g‘ and `’` (U+2019) as the tutuq belgisi.

## Design tokens

Direction: "the pass". Warm stone paper, deep ink text, pine green for actions, sunrise apricot (`summit`) only for progress (XP, streaks, targets). Use the semantic Tailwind classes, never raw colours:

| Token | Use |
| --- | --- |
| `background` / `foreground` / `card` / `muted` | surfaces and text |
| `primary` | main actions, links, focus |
| `secondary` / `accent` | soft pine tints |
| `summit` | progress and achievement only |
| `success` / `warning` / `destructive` | states; timer amber under 5:00 is `warning`, red under 1:00 is `destructive` |
| `battle-a` … `battle-d` | live battle tiles (A red, B blue, C amber, D emerald) |
| `highlight-yellow/blue/pink` | test-screen highlighter |
| `chart-1` … `chart-5` | recharts series |

Fonts: Bricolage Grotesque (`font-heading`, h1–h4 by default), Onest (`font-sans`, body), JetBrains Mono (`font-mono`, timers, PINs, scores).

## Wording rules

- Never show the word "Bluebook" to users; say "test screen" or "digital test". `components/bluebook/` as a code folder is fine.
- Say "for the SAT® exam" only descriptively. Public pages render `SiteFooter`, which carries the College Board notice.
