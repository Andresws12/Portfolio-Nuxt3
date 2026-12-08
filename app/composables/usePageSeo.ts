import type { MaybeRefOrGetter } from 'vue'

interface PageSeo {
  title: MaybeRefOrGetter<string | undefined>
  description: MaybeRefOrGetter<string | undefined>
  /** Path of an image under `public/`; defaults to the site card. */
  image?: string
  type?: 'website' | 'profile' | 'article'
}

/** One call per page: title, description, Open Graph and Twitter card, reactive to the language. */
export function usePageSeo({
  title,
  description,
  image = '/img/og-image.jpg',
  type = 'website',
}: PageSeo) {
  const imageUrl = new URL(image, useSiteConfig().url).href

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogImage: imageUrl,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl,
  })
}
