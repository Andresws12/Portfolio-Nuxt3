<script setup lang="ts">
import { technologies } from '~/data/technologies'
import bricolageFont from '@/assets/fonts/Bricolage.woff2?url'
import familjenFont from '@/assets/fonts/FamiljenGrotesk.woff2?url'

const i18n = useI18n()

const i18nHead = useLocaleHead()
const siteUrl = useSiteConfig().url

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang || 'es' },
  link: [
    // On the client the import is an absolute URL: without the same path as the server, the link is added
    // twice and each font is downloaded twice.
    ...[bricolageFont, familjenFont].map((href) => ({
      rel: 'preload' as const,
      as: 'font' as const,
      type: 'font/woff2',
      href: new URL(href, siteUrl).pathname,
      crossorigin: 'anonymous' as const,
    })),
    ...(i18nHead.value.link || []).map((link) => ({ ...link, href: withTrailingSlash(link.href) })),
  ],
  meta: (i18nHead.value.meta || []).map((meta) =>
    meta.property === 'og:url' ? { ...meta, content: withTrailingSlash(meta.content) } : meta,
  ),
}))

useSchemaOrg([
  definePerson({
    name: () => i18n.t('common.seo.author'),
    url: siteUrl,
    image: '/img/andres-front-programador.webp',
    jobTitle: () => i18n.t('views.home.homeDescription.subtitle'),
    worksFor: { '@type': 'Organization', name: () => i18n.t('works.iskaypet.name') },
    knowsAbout: Object.values(technologies).map((tech) => tech.name),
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
