import { buildCustomPageDocument } from '@/lib/custom-pages/document';
import { validateCustomPageSlug } from '@/lib/custom-pages/slug';
import { getPublishedCustomPageBySlug, getTrackingSettings } from '@/lib/data/public';
import { buildCustomPageTrackingSnippets } from '@/lib/tracking/snippets';

/**
 * Serves admin-authored Custom Pages as standalone HTML documents.
 * Rewritten transparently from `/<slug>` by `src/proxy.ts` so unmatched slugs
 * still fall through to the website's styled 404 page.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (!validateCustomPageSlug(slug).ok) {
    return new Response('Not Found', { status: 404 });
  }

  const [page, trackingSettings] = await Promise.all([
    getPublishedCustomPageBySlug(slug),
    getTrackingSettings(),
  ]);
  if (!page) {
    return new Response('Not Found', { status: 404 });
  }

  const trackingSnippets = buildCustomPageTrackingSnippets(trackingSettings, {
    isProduction: process.env.NODE_ENV === 'production',
  });

  const html = buildCustomPageDocument(
    page.html_content,
    {
      metaTitle: page.meta_title,
      metaDescription: page.meta_description,
      noIndex: page.no_index,
    },
    trackingSnippets,
  );

  const headers = new Headers({ 'Content-Type': 'text/html; charset=utf-8' });
  if (page.no_index) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return new Response(html, { status: 200, headers });
}
