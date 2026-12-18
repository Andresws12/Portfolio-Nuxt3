<script setup lang="ts">
import { technologies } from '~/data/technologies'
import bricolageFont from '@/assets/fonts/Bricolage.woff2?url'
import familjenFont from '@/assets/fonts/FamiljenGrotesk.woff2?url'

const i18n = useI18n()

// Browser chrome in the page background of the system theme (--color-bg of the light and dark themes).
const THEME_COLORS = [
  { name: 'theme-color', content: '#ebf1f4', media: '(prefers-color-scheme: light)' },
  { name: 'theme-color', content: '#1b2236', media: '(prefers-color-scheme: dark)' },
]

// Beyond the technology catalog: what the CV (`cv/`) lists as core skills.
const OTHER_SKILLS = [
  'Nuxt',
  'JavaScript',
  'Headless architecture',
  'Design systems',
  'Storybook',
  'Observability',
  'OpenTelemetry',
  'CI/CD',
  'AI-assisted development',
  'Salesforce Commerce Cloud',
  'Technical leadership',
]

const i18nHead = useLocaleHead()
const siteUrl = useSiteConfig().url
const alternatePath = useAlternatePath()
// `x-default` is the Spanish page; the other alternates name their language (`en`, `en-US`).
const localeOf = (hreflang: string) => (hreflang.startsWith('en') ? 'en' : 'es')

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang || 'es' },
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    // On the client the import is an absolute URL: without the same path as the server, the link is added
    // twice and each font is downloaded twice.
    ...[bricolageFont, familjenFont].map((href) => ({
      rel: 'preload' as const,
      as: 'font' as const,
      type: 'font/woff2',
      href: new URL(href, siteUrl).pathname,
      crossorigin: 'anonymous' as const,
    })),
    ...(i18nHead.value.link || []).map((link) => ({
      ...link,
      href:
        'hreflang' in link
          ? new URL(alternatePath(localeOf(link.hreflang)), siteUrl).href
          : withTrailingSlash(link.href),
    })),
  ],
  meta: [
    ...THEME_COLORS,
    ...(i18nHead.value.meta || []).map((meta) =>
      meta.property === 'og:url' ? { ...meta, content: withTrailingSlash(meta.content) } : meta,
    ),
  ],
}))

useSchemaOrg([
  definePerson({
    name: () => i18n.t('common.seo.author'),
    url: siteUrl,
    image: '/img/andres-front-programador.webp',
    jobTitle: () => i18n.t('views.home.homeDescription.subtitle'),
    worksFor: { '@type': 'Organization', name: () => i18n.t('works.iskaypet.name') },
    knowsAbout: [...Object.values(technologies).map((tech) => tech.name), ...OTHER_SKILLS],
    knowsLanguage: ['es', 'en'],
    address: { '@type': 'PostalAddress', addressLocality: 'Málaga', addressCountry: 'ES' },
    sameAs: ['https://github.com/Andresws12', 'https://www.linkedin.com/in/andreshernandez1995/'],
  }),
])

useSeoMeta({
  author: () => i18n.t('common.seo.author'),
  publisher: () => i18n.t('common.seo.author'),
  robots: 'index, follow',
  googleSiteVerification: 'wd0T2xFbSwhH9Pv08VAGT59eyVVSXjlkEL1_sckqUBY',
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style lang="scss">
.app-container {
  height: 100%;
}
</style>
