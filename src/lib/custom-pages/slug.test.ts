import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { RESERVED_SLUGS, slugifyPageName, validateCustomPageSlug } from './slug';

describe('slugifyPageName', () => {
  it('turns a page name into a lowercase hyphenated slug', () => {
    assert.equal(slugifyPageName('Offer Page'), 'offer-page');
  });

  it('collapses punctuation and repeated separators', () => {
    assert.equal(slugifyPageName('  Eid   Mega -- Offer!! 2026 '), 'eid-mega-offer-2026');
  });

  it('strips accents', () => {
    assert.equal(slugifyPageName('Café Promo'), 'cafe-promo');
  });

  it('returns an empty string when nothing latin is left', () => {
    assert.equal(slugifyPageName('অফার পেজ'), '');
  });
});

describe('validateCustomPageSlug', () => {
  it('accepts a simple root-level slug', () => {
    assert.deepEqual(validateCustomPageSlug('offer-page'), { ok: true });
  });

  it('rejects empty, nested, uppercase and malformed slugs', () => {
    for (const bad of ['', 'offers/eid', 'Offer', '-offer', 'offer-', 'offer--page', 'offer page']) {
      assert.equal(validateCustomPageSlug(bad).ok, false, `expected "${bad}" to be rejected`);
    }
  });

  it('rejects slugs longer than 100 characters', () => {
    assert.equal(validateCustomPageSlug('a'.repeat(101)).ok, false);
  });

  it('rejects slugs taken by existing site routes', () => {
    for (const taken of ['admin', 'about', 'blog', 'portfolio', 'api']) {
      assert.equal(validateCustomPageSlug(taken).ok, false, `expected "${taken}" to be reserved`);
    }
  });
});

describe('RESERVED_SLUGS', () => {
  it('covers every top-level website route folder', () => {
    const websiteDir = path.join(process.cwd(), 'src', 'app', '(website)');
    const routeFolders = readdirSync(websiteDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('(') && !entry.name.startsWith('['))
      .map((entry) => entry.name);

    const missing = routeFolders.filter((name) => !RESERVED_SLUGS.has(name));
    assert.deepEqual(missing, []);
  });

  it('covers every top-level public folder', () => {
    const publicDir = path.join(process.cwd(), 'public');
    const folders = readdirSync(publicDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    const missing = folders.filter((name) => !RESERVED_SLUGS.has(name));
    assert.deepEqual(missing, []);
  });
});
