import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import test from 'node:test';

import {
  APP_STORE_QR_IMAGE_PATH,
  APP_STORE_QR_URL,
  applyAppStoreQrHtml,
} from '../src/app-store-qr.js';
import { RUNTIME_LOCALE_TO_ARTIFACT_LOCALE } from '../src/landing-copy-runtime.js';
import { supplementalTranslations } from '../src/landing-supplement-translations.js';
import { HOMEPAGE_ROUTE_BY_SLUG } from '../src/localized-homepage-routes.js';
import { SEO_PAGE_SLUGS } from '../src/seo-page-routes.js';

// Independently decoded from this exact image. Decode a new image before
// changing either value: docs/analytics-and-attribution.md has the steps.
const DECODED_URL =
  'https://apps.apple.com/app/apple-store/id6753882308?pt=128210308&ct=web-qr&mt=8';
const IMAGE_SHA256 = '577f86ee1b126721774e0a10e88fd913e7fbf5d96534950d1e7f3c28123e84aa';

const EXPERIMENT_SLUGS = [
  'bit-vs-beat',
  'fill-vs-feel',
  'ship-vs-sheep',
  'live-vs-leave',
  'sit-vs-seat',
];

function sourcePath(slug) {
  return slug.includes('/')
    ? `content/locales/${slug}/index.html`
    : `content/pairs/${slug}/index.html`;
}

function render(slug) {
  const html = fs.readFileSync(sourcePath(slug), 'utf8');
  return { html, output: applyAppStoreQrHtml({ html, pathname: `/${sourcePath(slug)}` }) };
}

const FIGURE_PATTERN = /<figure class="store-qr">[\s\S]*?<\/figure>/gu;

test('the committed QR image is the one decoded to the approved campaign URL', () => {
  const image = fs.readFileSync(`public${APP_STORE_QR_IMAGE_PATH}`);

  assert.equal(APP_STORE_QR_URL, DECODED_URL);
  assert.equal(createHash('sha256').update(image).digest('hex'), IMAGE_SHA256);
});

test('every eligible SEO page gains one localized QR and no other change', () => {
  for (const slug of SEO_PAGE_SLUGS.filter((item) => !EXPERIMENT_SLUGS.includes(item))) {
    const { html, output } = render(slug);
    const figures = output.match(FIGURE_PATTERN) || [];
    const locale = slug.includes('/') ? slug.split('/')[0] : null;
    const runtimeLocale = locale ? HOMEPAGE_ROUTE_BY_SLUG[locale].runtimeLocale : 'en';

    assert.equal(figures.length, 1, slug);
    assert.ok(figures[0].includes(supplementalTranslations[runtimeLocale].storeQrCaption), slug);
    assert.ok(!/<a\b/u.test(figures[0]), slug);
    assert.equal(output.replace(figures[0], ''), html, slug);
    // Nested inside a link, a click on the image would send app_store_click.
    const before = output.slice(0, output.indexOf(figures[0]));
    assert.equal(before.match(/<a\b/gu).length, before.match(/<\/a>/gu).length, slug);
  }
});

test('open experiment routes keep their existing page', () => {
  for (const slug of EXPERIMENT_SLUGS) {
    const { html, output } = render(slug);
    assert.equal(output, html, slug);
  }
});

test('localized versions of an experiment pair are not excluded', () => {
  assert.match(render('zh/ship-vs-sheep').output, FIGURE_PATTERN);
});

test('unregistered and non-SEO pages are untouched, and a missing CTA fails the build', () => {
  const html = '<p>No CTA</p>';

  for (const pathname of ['/index.html', '/support.html', '/content/pairs/unknown/index.html']) {
    assert.equal(applyAppStoreQrHtml({ html, pathname }), html);
  }

  assert.throws(
    () => applyAppStoreQrHtml({ html, pathname: '/content/pairs/cap-vs-cup/index.html' }),
    /Expected one App Store CTA section/u
  );
});

test('the homepage QR follows the final CTA and uses the shared caption key', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const figures = html.match(FIGURE_PATTERN) || [];

  assert.equal(figures.length, 1);
  assert.ok(html.indexOf('id="final-app-store-cta"') < html.indexOf(figures[0]));
  assert.ok(figures[0].includes(`src="${APP_STORE_QR_IMAGE_PATH}"`));
  assert.ok(figures[0].includes(
    `<figcaption data-i18n="storeQrCaption">${supplementalTranslations.en.storeQrCaption}</figcaption>`
  ));
});

test('every runtime locale has its own caption naming the device and the store', () => {
  const locales = Object.keys(RUNTIME_LOCALE_TO_ARTIFACT_LOCALE);
  const captions = locales.map((locale) => supplementalTranslations[locale].storeQrCaption);

  assert.equal(new Set(captions).size, locales.length);
  for (const caption of captions) {
    for (const name of ['Soundwise', 'iPhone', 'iPad', 'App Store']) {
      assert.ok(caption.includes(name), caption);
    }
  }
});
