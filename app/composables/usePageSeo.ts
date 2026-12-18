import type { MaybeRefOrGetter } from 'vue'

interface PageSeo {
  title: MaybeRefOrGetter<string | undefined>
  description: MaybeRefOrGetter<string | undefined>
  /** Path of a 1200×630 image under `public/`; defaults to the site card. */
  image?: string
  type?: 'website' | 'profile' | 'article'
  /** Only for `type: 'article'`: full date-times with time zone. */
  article?: { published: string; modified: string; tags: string[] }
}

/** One call per page: title, description, Open Graph and Twitter card, reactive to the language. */
export function usePageSeo({
  title,
  description,
  image = '/img/og-image.jpg',
  type = 'website',
  article,
}: PageSeo) {
  const imageUrl = new URL(image, useSiteConfig().url).href
  const { t } = useI18n()
  const imageAlt = () => t('common.seo.imageAlt')

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogImage: imageUrl,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl,
    twitterImageAlt: imageAlt,
    ...(article && {
      articlePublishedTime: article.published,
      articleModifiedTime: article.modified,
      articleTag: article.tags,
    }),
  })
}
