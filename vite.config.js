import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { LOCALIZED_HOMEPAGE_ROUTES } from './src/localized-homepage-routes.js'
import { applyContentVariantHtml } from './src/analytics-content-variants.js'
import { alignSeoPageCtaHtml } from './src/seo-capability-cta.js'
import { renderSeoContrastJourneyHtml } from './src/seo-contrast-journey.js'
import { applyAppleCampaignLinksHtml } from './src/apple-campaign-links.js'
import { applyAppStoreQrHtml } from './src/app-store-qr.js'
import { SEO_PAGE_SLUGS } from './src/seo-page-routes.js'

const legalLocales = [
  'ja',
  'zh',
  'yue',
  'es',
  'th',
  'ko',
  'pt',
  'ru',
  'ar',
  'fa',
  'vi',
  'hi-ur',
  'tr',
  'id',
]

function getSeoPageSourcePath(slug) {
  return slug.includes('/')
    ? `content/locales/${slug}/index.html`
    : `content/pairs/${slug}/index.html`
}

function getLocalizedHomepageSourcePath(slug) {
  return `content/locales/${slug}/index.html`
}

function getLegacyLegalSourcePath(kind, locale) {
  return `legal/${kind}/${kind}-${locale}.html`
}

const seoPageEntries = Object.fromEntries(
  SEO_PAGE_SLUGS.map((slug) => [slug, getSeoPageSourcePath(slug)]),
)

const localizedHomepageEntries = Object.fromEntries(
  LOCALIZED_HOMEPAGE_ROUTES.map((route) => [
    `homepage-${route.slug}`,
    getLocalizedHomepageSourcePath(route.slug),
  ]),
)

// English legal pages have clean primary URLs while legacy .html URLs and
// translated legal .html URLs remain built for existing public links.
const legalPageEntries = {
  privacy: 'legal/privacy/index.html',
  terms: 'legal/terms/index.html',
  privacyLegacy: 'legal/privacy/privacy.html',
  termsLegacy: 'legal/terms/terms.html',
  ...Object.fromEntries(
    legalLocales.map((locale) => [`privacy-${locale}`, getLegacyLegalSourcePath('privacy', locale)]),
  ),
  ...Object.fromEntries(
    legalLocales.map((locale) => [`terms-${locale}`, getLegacyLegalSourcePath('terms', locale)]),
  ),
}

const htmlOutputFileNames = new Map([
  ...SEO_PAGE_SLUGS.map((slug) => [getSeoPageSourcePath(slug), `${slug}/index.html`]),
  ...LOCALIZED_HOMEPAGE_ROUTES.map((route) => [
    getLocalizedHomepageSourcePath(route.slug),
    `${route.slug}/index.html`,
  ]),
  ['legal/privacy/index.html', 'privacy/index.html'],
  ['legal/terms/index.html', 'terms/index.html'],
  ['legal/privacy/privacy.html', 'privacy.html'],
  ['legal/terms/terms.html', 'terms.html'],
  ...legalLocales.map((locale) => [
    getLegacyLegalSourcePath('privacy', locale),
    `privacy-${locale}.html`,
  ]),
  ...legalLocales.map((locale) => [
    getLegacyLegalSourcePath('terms', locale),
    `terms-${locale}.html`,
  ]),
])

function preservePublicHtmlRoutes() {
  let outDir

  function distPath(fileName) {
    return path.join(outDir, ...fileName.split('/'))
  }

  function removeEmptyDirectories(directory) {
    if (!fs.existsSync(directory)) {
      return
    }

    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        removeEmptyDirectories(path.join(directory, entry.name))
      }
    }

    try {
      fs.rmdirSync(directory)
    } catch {
      // Directory still contains non-migrated files.
    }
  }

  function renameBundleAssets(bundle) {
    for (const [bundleKey, item] of Object.entries(bundle)) {
      if (item.type !== 'asset') {
        continue
      }

      const outputFileName = htmlOutputFileNames.get(item.fileName)
      if (!outputFileName || outputFileName === item.fileName) {
        continue
      }

      if (bundle[outputFileName]) {
        this.error(`Cannot emit ${outputFileName}; output path already exists`)
      }

      delete bundle[bundleKey]
      item.fileName = outputFileName
      bundle[outputFileName] = item
    }
  }

  return {
    name: 'preserve-public-html-routes',
    enforce: 'post',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    generateBundle(_, bundle) {
      renameBundleAssets.call(this, bundle)
    },
    writeBundle() {
      for (const [sourceFileName, outputFileName] of htmlOutputFileNames) {
        if (sourceFileName === outputFileName) {
          continue
        }

        const sourcePath = distPath(sourceFileName)
        if (!fs.existsSync(sourcePath)) {
          continue
        }

        const outputPath = distPath(outputFileName)
        if (fs.existsSync(outputPath)) {
          this.error(`Cannot emit ${outputFileName}; output path already exists`)
        }

        fs.mkdirSync(path.dirname(outputPath), { recursive: true })
        fs.renameSync(sourcePath, outputPath)
      }

      removeEmptyDirectories(path.join(outDir, 'content'))
      removeEmptyDirectories(path.join(outDir, 'legal'))
    },
  }
}

function alignSeoCapabilityCtas() {
  return {
    name: 'align-seo-capability-ctas',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        const documentLanguage = html.match(/<html\b[^>]*\blang="([^"]+)"/iu)?.[1] || 'en'

        return alignSeoPageCtaHtml({
          html,
          pathname: context.path,
          documentLanguage,
        })
      },
    },
  }
}

function applyAnalyticsContentVariants() {
  return {
    name: 'apply-analytics-content-variants',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return applyContentVariantHtml({
          html,
          pathname: context.path,
        })
      },
    },
  }
}

function renderSeoContrastJourneys() {
  return {
    name: 'render-seo-contrast-journeys',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return renderSeoContrastJourneyHtml(html, {
          publishedSeoPageSlugs: new Set(SEO_PAGE_SLUGS),
        })
      },
    },
  }
}

function applyAppleCampaignLinks() {
  return {
    name: 'apply-apple-campaign-links',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return applyAppleCampaignLinksHtml({ html, pathname: context.path })
      },
    },
  }
}

function addAppStoreQr() {
  return {
    name: 'add-app-store-qr',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return applyAppStoreQrHtml({ html, pathname: context.path })
      },
    },
  }
}

function addPreferredSourceButton() {
  return {
    name: 'add-preferred-source-button',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const sourcePath = context.filename
          ? path.relative(process.cwd(), context.filename).split(path.sep).join('/')
          : ''
        const route = sourcePath.startsWith('content/pairs/')
          ? sourcePath.slice('content/pairs/'.length).replace(/\/index\.html$/u, '')
          : sourcePath.startsWith('content/locales/')
            ? sourcePath.slice('content/locales/'.length).replace(/\/index\.html$/u, '')
            : ''
        if (!SEO_PAGE_SLUGS.includes(route) || html.includes('google-add-preferred-source-btn')) {
          return html
        }

        const script = '<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>'
        const button = [
          '<aside class="preferred-source-note" aria-label="Google Search source preferences">',
          '<p>Follow Soundwise in Google Search.</p>',
          '<div google-add-preferred-source-btn></div>',
          '</aside>',
        ].join('')

        return html
          .replace('</head>', `${script}</head>`)
          .replace('</article>', `${button}</article>`)
      },
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [
    applyAnalyticsContentVariants(),
    renderSeoContrastJourneys(),
    alignSeoCapabilityCtas(),
    applyAppleCampaignLinks(),
    addAppStoreQr(),
    addPreferredSourceButton(),
    preservePublicHtmlRoutes(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        support: 'support.html',
        audioCheck: 'audio-check.html',
        ...localizedHomepageEntries,
        ...seoPageEntries,
        ...legalPageEntries,
      }
    }
  }
})
