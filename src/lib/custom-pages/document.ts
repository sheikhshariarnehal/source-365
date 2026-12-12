/**
 * Builds the HTML document served for a Custom Page, applying the optional SEO overrides
 * set in the admin. Pure string transform, safe to import from both server and client
 * (the admin Live Preview renders the exact same document).
 */

export interface CustomPageSeo {
  metaTitle?: string | null;
  metaDescription?: string | null;
  noIndex?: boolean | null;
}

const HEAD_OPEN = /<head(?:\s[^>]*)?>/i;
const HEAD_CLOSE = /<\/head\s*>/i;
const HTML_OPEN = /<html(?:\s[^>]*)?>/i;
const TITLE_TAG = /<title(?:\s[^>]*)?>[\s\S]*?<\/title\s*>/i;
const DESCRIPTION_META = /<meta\s[^>]*\bname\s*=\s*(?:"description"|'description'|description(?=[\s/>]))[^>]*>/i;
const ROBOTS_META = /<meta\s[^>]*\bname\s*=\s*(?:"robots"|'robots'|robots(?=[\s/>]))[^>]*>/gi;
const BODY_OPEN = /<body(?:\s[^>]*)?>/i;

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ensureDocument(html: string): string {
  if (HEAD_OPEN.test(html)) {
    return html;
  }
  const htmlOpen = html.match(HTML_OPEN);
  if (htmlOpen && htmlOpen.index !== undefined) {
    const at = htmlOpen.index + htmlOpen[0].length;
    return `${html.slice(0, at)}<head></head>${html.slice(at)}`;
  }
  return [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '</head>',
    '<body>',
    html,
    '</body>',
    '</html>',
  ].join('\n');
}

export function buildCustomPageDocument(html: string, seo: CustomPageSeo): string {
  const metaTitle = seo.metaTitle?.trim();
  const metaDescription = seo.metaDescription?.trim();
  const noIndex = Boolean(seo.noIndex);

  const doc = ensureDocument(html);
  if (!metaTitle && !metaDescription && !noIndex) {
    return doc;
  }

  const headOpen = doc.match(HEAD_OPEN);
  if (!headOpen || headOpen.index === undefined) {
    return doc;
  }
  const headStart = headOpen.index + headOpen[0].length;
  const afterHead = doc.slice(headStart);
  const closeMatch = afterHead.match(HEAD_CLOSE) ?? afterHead.match(BODY_OPEN);
  const headEnd = closeMatch && closeMatch.index !== undefined ? headStart + closeMatch.index : doc.length;

  let head = doc.slice(headStart, headEnd);
  const inserts: string[] = [];

  if (metaTitle) {
    const tag = `<title>${escapeHtml(metaTitle)}</title>`;
    if (TITLE_TAG.test(head)) {
      head = head.replace(TITLE_TAG, () => tag);
    } else {
      inserts.push(tag);
    }
  }

  if (metaDescription) {
    const tag = `<meta name="description" content="${escapeHtml(metaDescription)}">`;
    if (DESCRIPTION_META.test(head)) {
      head = head.replace(DESCRIPTION_META, () => tag);
    } else {
      inserts.push(tag);
    }
  }

  if (noIndex) {
    head = head.replace(ROBOTS_META, '');
    inserts.push('<meta name="robots" content="noindex, nofollow">');
  }

  return `${doc.slice(0, headStart)}${inserts.join('')}${head}${doc.slice(headEnd)}`;
}
