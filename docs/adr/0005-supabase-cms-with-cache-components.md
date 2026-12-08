# Supabase CMS Backed by Next.js 16 Cache Components

All 16 dynamic website sections and Consultation Inquiries are persisted in a dedicated Supabase project (`source-365`, Postgres + Auth + Storage) and read on public routes through Next.js 16 Cache Components (`cacheComponents: true`, `'use cache'`, `cacheLife`, and granular `cacheTag` keys). We chose cookie-free public Supabase read functions with on-demand `updateTag()` invalidation from admin Server Actions rather than uncached per-request database queries or client-side fetching.

## Considered Options

- **Client-side Supabase fetching**: Simpler auth wiring, but hurts SEO, LCP, and adds database load on every visitor.
- **Legacy `unstable_cache` without `cacheComponents`**: Works without `<Suspense>` boundaries, but misses Next.js 16 PPR static shells and instant `updateTag()` read-your-own-writes semantics.
- **Next.js 16 Cache Components + Dedicated Supabase Project (Chosen)**: Serves cached static shells instantly to visitors without hitting Supabase per request, while every admin mutation calls `updateTag()` for immediate live updates.

## Consequences

- Public read helpers must use a cookie-free Supabase client (`@supabase/supabase-js`) because `'use cache'` functions cannot access `cookies()` or `headers()`.
- Authenticated `/admin/*` layouts and Server Components must read session cookies inside `<Suspense>` boundaries and never cache private admin data across requests.
- Postgres Row Level Security (RLS) allows public `SELECT` on published content tables, public `INSERT` on `consultation_inquiries`, and full `ALL` access strictly for authenticated admin profiles.
