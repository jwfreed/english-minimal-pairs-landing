import { APPLE_APP_ID, APPLE_PROVIDER_TOKEN } from './apple-campaign-links.js';
import { supplementalTranslations } from './landing-supplement-translations.js';
import { HOMEPAGE_ROUTE_BY_SLUG } from './localized-homepage-routes.js';
import { SEO_EXERCISE_PRESENTATION_FREEZE_ROUTES } from './seo-exercise-presentation-freeze.js';
import { SEO_PAGE_SLUGS } from './seo-page-routes.js';

// One campaign for every QR placement: Apple hides campaigns with fewer than
// five first-time downloaders, so per-page tokens would mostly go unreported.
export const APP_STORE_QR_CAMPAIGN_TOKEN = 'web-qr';
export const APP_STORE_QR_URL =
  `https://apps.apple.com/app/apple-store/id${APPLE_APP_ID}?pt=${APPLE_PROVIDER_TOKEN}&ct=${APP_STORE_QR_CAMPAIGN_TOKEN}&mt=8`;

// public/app-store-qr.svg encodes APP_STORE_QR_URL. It is a static file, so a
// URL change needs a regenerated image: see docs/analytics-and-attribution.md.
export const APP_STORE_QR_IMAGE_PATH = '/app-store-qr.svg';

const CTA_LINK_PATTERN =
  /(<section\b[^>]*\bclass="seo-cta"[^>]*>(?:(?!<\/section>)[\s\S])*?<a\b[^>]*\bhref="[^"]*apps\.apple\.com[^"]*"[^>]*>[\s\S]*?<\/a>)/giu;

// A second store path would change what conversion_serp_cta_v1 measures, so
// its treatment and control routes stay without a QR until it closes.
function isExperimentRoute(slug) {
  return SEO_EXERCISE_PRESENTATION_FREEZE_ROUTES.includes(`/${slug}/`);
}

function getSeoSlugForSourcePath(pathname) {
  const slug = pathname.match(/^\/?content\/(?:pairs|locales)\/(.+)\/index\.html$/u)?.[1];
  return SEO_PAGE_SLUGS.includes(slug) ? slug : null;
}

function getCaption(slug) {
  const routeLocale = slug.includes('/') ? slug.split('/')[0] : null;
  const runtimeLocale = routeLocale ? HOMEPAGE_ROUTE_BY_SLUG[routeLocale]?.runtimeLocale : 'en';
  const caption = supplementalTranslations[runtimeLocale]?.storeQrCaption;

  if (!caption) {
    throw new Error(`Missing App Store QR caption for "${slug}".`);
  }

  return caption;
}

// The homepages carry the same figure in index.html, where data-i18n handles
// localization. It is deliberately not a link: it must not send app_store_click.
export function applyAppStoreQrHtml({ html, pathname }) {
  const slug = getSeoSlugForSourcePath(pathname);

  if (!slug || isExperimentRoute(slug)) {
    return html;
  }

  const figure = `<figure class="store-qr"><img src="${APP_STORE_QR_IMAGE_PATH}" alt="Soundwise" width="148" height="148" loading="lazy" decoding="async"><figcaption dir="auto">${getCaption(slug)}</figcaption></figure>`;
  let insertions = 0;
  const transformed = html.replace(CTA_LINK_PATTERN, (match) => {
    insertions += 1;
    return `${match}${figure}`;
  });

  if (insertions !== 1) {
    throw new Error(`Expected one App Store CTA section on "${slug}"; found ${insertions}.`);
  }

  return transformed;
}
