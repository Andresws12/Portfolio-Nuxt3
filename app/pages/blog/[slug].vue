<script lang="ts" setup>
const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { findPost, loadBody, blogPath, feedPath } = useBlog()

const post = findPost(String(route.params.slug))

if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', fatal: true })
}

const html = await loadBody(post)
// Google rejects a bare date in `datePublished` and `dateModified`: full date-time with time zone.
const published = `${post.date}T00:00:00+00:00`
const modified = `${post.updated}T00:00:00+00:00`

usePageSeo({
  title: post.title,
  description: post.description,
  type: 'article',
  article: { published, modified, tags: post.tags },
})

useHead({
  link: [
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: () => t('views.blog.feed'),
      href: feedPath,
    },
  ],
})

useSchemaOrg([
  defineWebPage(),
  defineArticle({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: published,
    dateModified: modified,
    image: '/img/og-image.jpg',
    keywords: post.tags,
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: () => t('common.breadcrumb.home'), item: withTrailingSlash(localePath('/')) },
      { name: () => t('common.breadcrumb.blog'), item: blogPath.value },
      { name: post.title },
    ],
  }),
])
</script>

<template>
  <PostArticle
    :title="post.title"
    :date="post.date"
    :date-text="post.dateText"
    :updated="post.updated"
    :updated-text="post.updatedText"
    :minutes="post.minutes"
    :tags="post.tags"
    :html="html"
  />
</template>
