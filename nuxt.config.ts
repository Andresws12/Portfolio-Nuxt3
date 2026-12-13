import { works } from './app/data/works'

const builtAt = new Date().toISOString()

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/hints',
    '@nuxtjs/i18n',
    'nuxt-schema-org',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
  ],
  devtools: { enabled: true },
  features: { inlineStyles: true },
  experimental: { payloadExtraction: false, viewTransition: true },
  nitro: {
    preset: 'cloudflare-pages-static',
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en', '/robots.txt', '/sitemap_index.xml'],
      // Former URLs are served as redirects by Cloudflare Pages (`_redirects`), not as pages.
      ignore: ['/es-ES', '/en-US', ...works.map(({ slug }) => `/works/${slug}-view`)],
    },
  },
  routeRules: {
    // Permanent redirects from the former URLs (`/es-ES`, `/en-US`, `-view` slugs) to the current ones.
    '/es-ES': { redirect: { to: '/', statusCode: 301 } },
    '/es-ES/**': { redirect: { to: '/:splat', statusCode: 301 } },
    '/en-US': { redirect: { to: '/en/', statusCode: 301 } },
    '/en-US/**': { redirect: { to: '/en/:splat', statusCode: 301 } },
    // Pages matches `/path` and `/path/` as different rules, so each old URL is listed with and without slash.
    ...Object.fromEntries(
      works.flatMap(({ slug }) =>
        [
          [`/works/${slug}-view`, `/works/${slug}/`],
          [`/es-ES/works/${slug}-view`, `/works/${slug}/`],
          [`/en-US/works/${slug}-view`, `/en/works/${slug}/`],
        ].flatMap(([from, to]) =>
          [from, `${from}/`].map((path) => [path, { redirect: { to, statusCode: 301 } }]),
        ),
      ),
    ),
    // Image files have no content hash in their name: 30 days instead of immutable.
    '/**': {
      headers: {
        'strict-transport-security': 'max-age=31536000',
        'x-frame-options': 'DENY',
        'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        'cross-origin-opener-policy': 'same-origin',
      },
    },
    // Messages are fetched from a path that carries their hash.
    '/_i18n/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/img/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/_ipx/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },
  components: [
    { path: '~/components', pathPrefix: false },
    { path: '~/features', pathPrefix: false },
  ],
  css: ['assets/styles/tokens.css', 'assets/styles/main.scss'],
  site: {
    url: 'https://andres-hernandez.com/',
    name: 'Andrés Felipe Hernández Galindo',
    autoI18n: true,
    trailingSlash: true,
  },
  // Icons and logos are not worth an image entry; every URL carries the build date.
  sitemap: { discoverImages: false, autoLastmod: true },
  // WebSite is declared once, on the home page; every page declares its own WebPage.
  schemaOrg: { defaults: false },
  runtimeConfig: {
    public: {
      // Fixed at build time so server and client agree on «today» (the site is static).
      buildDate: builtAt.slice(0, 10),
      // Full date-time with time zone: Google rejects a bare date in `dateModified`.
      buildTime: builtAt,
    },
  },
  compatibilityDate: '2025-07-15',
  eslint: {
    config: {
      stylistic: false,
    },
  },
  i18n: {
    // Required by @nuxtjs/i18n to emit absolute canonical and hreflang URLs.
    baseUrl: 'https://andres-hernandez.com',
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    langDir: 'locales/',
  },
  image: {
    densities: [1, 2],
    format: ['webp'],
    quality: 80,
  },
})
