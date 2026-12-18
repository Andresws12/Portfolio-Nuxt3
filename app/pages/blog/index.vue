<script lang="ts" setup>
const { t } = useI18n()
const localePath = useLocalePath()
const { posts, feedPath } = useBlog()

usePageSeo({
  title: () => t('views.blog.seo.title'),
  description: () => t('views.blog.seo.description'),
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
  defineWebPage({ '@type': 'CollectionPage' }),
  defineBreadcrumb({
    itemListElement: [
      { name: () => t('common.breadcrumb.home'), item: withTrailingSlash(localePath('/')) },
      { name: () => t('common.breadcrumb.blog') },
    ],
  }),
])
</script>

<template>
  <div class="blog-page">
    <header class="blog-page__head">
      <h1 class="blog-page__title">{{ $t('views.blog.title') }}</h1>
      <p>{{ $t('views.blog.intro') }}</p>
    </header>
    <PostList :posts="posts" :level="2" />
  </div>
</template>

<style lang="scss" scoped>
.blog-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  margin-block-start: var(--space-5);

  &__head {
    display: grid;
    gap: var(--space-3);
  }

  &__title {
    font-size: var(--font-size-hero);
    font-weight: 800;
    letter-spacing: var(--tracking-hero);
  }
}
</style>
