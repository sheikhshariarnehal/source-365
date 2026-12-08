# Isolate Modernize MUI Admin via Next.js Route Groups

The public Source 365 website runs on Tailwind CSS v4 with custom global typography, Lenis smooth scrolling, and site chrome (`Navbar`, `Footer`, `WhatsAppWidget`), whereas the admin dashboard must use the Modernize Next.js v11 template built on MUI v7 and Emotion. We keep both inside this single Next.js 16 repository using isolated Route Groups (`src/app/(website)/` and `src/app/(admin)/admin/`) rather than splitting into two repositories or rewriting Modernize into Tailwind.

## Considered Options

- **Separate standalone admin repo**: Clean CSS isolation, but requires cross-repo type duplication and webhook-based cache invalidation instead of in-process `updateTag()`.
- **Rewrite Modernize screens in Tailwind**: Avoids MUI, but violates the requirement to use the Modernize v11 layout and component library directly.
- **Single repo with isolated Route Groups (Chosen)**: Keeps MUI/Emotion providers scoped strictly to `(admin)` and public Tailwind/Lenis chrome scoped strictly to `(website)`, while sharing Supabase schemas, TypeScript types, and instant in-process cache revalidation.

## Consequences

- `src/app/layout.tsx` remains a minimal root `<html><body>` shell with no public Navbar/Footer or MUI providers.
- Public styling (`globals.css`) and admin MUI theme (`AppRouterCacheProvider` + Modernize ThemeProvider branded with Source 365 Red `#E11D48`) never leak across route groups.
