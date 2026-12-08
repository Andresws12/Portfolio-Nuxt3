// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/hints',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    'nuxt-schema-org',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
  ],
  devtools: { enabled: true },
  features: { inlineStyles: true },
  experimental: { payloadExtraction: false },
  nitro: {
    preset: 'cloudflare-pages-static',
    compressPublicAssets: true,
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en-US', '/robots.txt', '/sitemap_index.xml'],
    },
  },
  routeRules: {
    // Image files have no content hash in their name: 30 days instead of immutable.
    '/img/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/_ipx/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['assets/styles/main.scss'],
  site: {
    baseURL: 'https://andres-hernandez.com/',
    url: 'https://andres-hernandez.com/',
    name: 'Andres Felipe Hernandez Galindo - Website',
    autoI18n: true,
    trailingSlash: true,
  },
  compatibilityDate: '2025-07-15',
  eslint: {
    config: {
      stylistic: false,
    },
  },
  i18n: {
    baseUrl: 'https://andres-hernandez.com',
    defaultLocale: 'es-ES',
    strategy: 'prefix_and_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
    locales: [
      {
        code: 'en-US',
        iso: 'en-US',
        language: 'en-US',
        name: 'English',
        file: 'en-US.json',
      },
      {
        code: 'es-ES',
        iso: 'es-ES',
        language: 'es-ES',
        name: 'Español',
        file: 'es-ES.json',
      },
    ],
    langDir: 'locales/',
  },
  image: {
    densities: [1, 2],
    format: ['webp'],
    quality: 80,
  },
})
