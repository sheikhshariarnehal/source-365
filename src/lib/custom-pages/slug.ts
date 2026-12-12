/**
 * Slug rules for Custom Pages: admin-authored standalone HTML pages served at `/<slug>`.
 * Pure module, safe to import from both server and client code.
 */

export const CUSTOM_PAGE_SLUG_MAX_LENGTH = 100;

/** Max UTF-8 byte size for a Custom Page HTML document. Keep in sync with `next.config.ts` bodySizeLimit. */
export const MAX_CUSTOM_PAGE_HTML_BYTES = 2_000_000;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Root-level paths a Custom Page must never take. `src/proxy.ts` skips these slugs so
 * built-in website, admin, and static routes are never shadowed.
 * `slug.test.ts` checks this list against `src/app/(website)` and `public/`.
 */
export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  // Website routes (src/app/(website))
  'about',
  'blog',
  'business',
  'business-scale-up',
  'career',
  'case-study',
  'contact-us',
  'customer',
  'faq',
  'features',
  'growth-program',
  'our-manifesto',
  'portfolio',
  'press',
  'pricing',
  'privacy-policy',
  'process',
  'refund-policy',
  'services',
  'showcase',
  'success-stories',
  'support',
  'team',
  'terms-conditions',
  'testimonial',
  'why-choose-us',
  // Admin and framework paths
  'admin',
  'api',
  'login',
  'logout',
  'auth',
  // Public folders and metadata files
  'animations',
  'fonts',
  'images',
  'favicon',
  'icon',
  'apple-icon',
  'logo',
  'robots',
  'sitemap',
  'manifest',
]);

export function slugifyPageName(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, CUSTOM_PAGE_SLUG_MAX_LENGTH)
    .replace(/-+$/g, '');
}

export type SlugValidation = { ok: true } | { ok: false; reason: string };

export function validateCustomPageSlug(slug: string): SlugValidation {
  if (!slug) {
    return { ok: false, reason: 'URL slug is required.' };
  }
  if (slug.length > CUSTOM_PAGE_SLUG_MAX_LENGTH) {
    return { ok: false, reason: `URL slug must be at most ${CUSTOM_PAGE_SLUG_MAX_LENGTH} characters.` };
  }
  if (!SLUG_PATTERN.test(slug)) {
    return {
      ok: false,
      reason: 'Use lowercase letters, numbers and single hyphens only (e.g. offer-page).',
    };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { ok: false, reason: `"/${slug}" is already used by the website. Choose another slug.` };
  }
  return { ok: true };
}
