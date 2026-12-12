import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildCustomPageDocument } from './document';

const FULL_DOC = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Original Title</title>
  <meta name="description" content="Original description">
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body><h1>Eid Offer</h1><script>console.log('hi')</script></body>
</html>`;

describe('buildCustomPageDocument', () => {
  it('returns the HTML untouched when no SEO overrides are set', () => {
    assert.equal(buildCustomPageDocument(FULL_DOC, {}), FULL_DOC);
  });

  it('replaces the existing <title> with the meta title override', () => {
    const out = buildCustomPageDocument(FULL_DOC, { metaTitle: 'Eid Mega Sale' });
    assert.match(out, /<title>Eid Mega Sale<\/title>/);
    assert.doesNotMatch(out, /Original Title/);
  });

  it('replaces the existing meta description with the override', () => {
    const out = buildCustomPageDocument(FULL_DOC, { metaDescription: 'Save 50% this Eid' });
    assert.match(out, /<meta name="description" content="Save 50% this Eid">/);
    assert.doesNotMatch(out, /Original description/);
  });

  it('adds a robots noindex tag inside <head> when hidden from search', () => {
    const out = buildCustomPageDocument(FULL_DOC, { noIndex: true });
    const head = out.slice(out.indexOf('<head>'), out.indexOf('</head>'));
    assert.match(head, /<meta name="robots" content="noindex, nofollow">/);
  });

  it('escapes override values so they cannot break out of the tag', () => {
    const out = buildCustomPageDocument(FULL_DOC, {
      metaTitle: '</title><script>alert(1)</script>',
      metaDescription: '"><script>alert(2)</script>',
    });
    assert.doesNotMatch(out, /alert\(1\)<\/script>/);
    assert.doesNotMatch(out, /"><script>alert\(2\)/);
    assert.match(out, /<title>&lt;\/title&gt;&lt;script&gt;alert\(1\)&lt;\/script&gt;<\/title>/);
  });

  it('inserts title and description when the HTML has a head without them', () => {
    const html = '<html><head><style>body{color:red}</style></head><body>Hi</body></html>';
    const out = buildCustomPageDocument(html, { metaTitle: 'Promo', metaDescription: 'Deal' });
    assert.match(out, /<head><title>Promo<\/title><meta name="description" content="Deal">/);
    assert.match(out, /<style>body\{color:red\}<\/style>/);
  });

  it('wraps an HTML fragment in a complete document', () => {
    const out = buildCustomPageDocument('<h1>Hello</h1>', { metaTitle: 'Fragment' });
    assert.match(out, /^<!DOCTYPE html>/);
    assert.match(out, /<meta charset="utf-8">/);
    assert.match(out, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
    assert.match(out, /<title>Fragment<\/title>/);
    assert.match(out, /<body>\s*<h1>Hello<\/h1>\s*<\/body>/);
  });

  it('does not confuse a <header> element with <head>', () => {
    const html = '<html><head><title>Real</title></head><body><header>Top</header></body></html>';
    const out = buildCustomPageDocument(html, { metaTitle: 'New' });
    assert.match(out, /<header>Top<\/header>/);
    assert.match(out, /<title>New<\/title>/);
  });

  it('does not overwrite meta tags whose name merely starts with description or robots', () => {
    const html =
      '<html><head><meta name="description-short" content="keep"><meta name=robots-extra content="keep"></head><body>Hi</body></html>';
    const out = buildCustomPageDocument(html, { metaDescription: 'Main desc', noIndex: true });
    assert.match(out, /<meta name="description-short" content="keep">/);
    assert.match(out, /<meta name=robots-extra content="keep">/);
    assert.match(out, /<meta name="description" content="Main desc">/);
    assert.match(out, /<meta name="robots" content="noindex, nofollow">/);
  });

  it('injects tracking head and body-start snippets when provided', () => {
    const out = buildCustomPageDocument(
      FULL_DOC,
      {},
      {
        headHtml: '<script>/* gtm-head */</script>',
        bodyStartHtml: '<noscript>gtm-body</noscript>',
      },
    );
    const head = out.slice(out.indexOf('<head>'), out.indexOf('</head>'));
    const body = out.slice(out.indexOf('<body>'), out.indexOf('</body>'));

    assert.match(head, /<script>\/\* gtm-head \*\/<\/script>/);
    assert.match(body, /^<body><noscript>gtm-body<\/noscript>/);
  });
});
