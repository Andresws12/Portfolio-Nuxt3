<script lang="ts" setup>
const props = defineProps<{
  title: string
  date: string
  dateText: string
  updated: string
  updatedText: string
  minutes: number
  tags: string[]
  html: string
}>()

const { blogPath } = useBlog()
// A render function, not `v-html`: hydration would write the same markup again and repaint it (see cv.vue).
const PostBody = () => h('div', { class: 'post__body', innerHTML: props.html })
</script>

<template>
  <div class="post">
    <NuxtLink :to="blogPath" class="button post__back">
      <span aria-hidden="true">←</span>
      {{ $t('views.blog.back') }}
    </NuxtLink>
    <article class="post__article tile enter">
      <header class="post__header">
        <h1 class="post__title">{{ title }}</h1>
        <p class="is-muted">
          <time :datetime="date">{{ dateText }}</time> ·
          {{ $t('views.blog.readingTime', { count: minutes }, minutes) }}
          <template v-if="updatedText">
            · {{ $t('views.blog.updated') }} <time :datetime="updated">{{ updatedText }}</time>
          </template>
        </p>
        <ul v-if="tags.length" :aria-label="$t('views.blog.tags')" class="post__tags plain-list">
          <li v-for="tag in tags" :key="tag" class="badge">{{ tag }}</li>
        </ul>
      </header>
      <PostBody />
    </article>
  </div>
</template>

<style lang="scss" scoped>
.post {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  margin-block-start: var(--space-5);

  &__back {
    justify-self: start;
  }

  &__article {
    display: grid;
    gap: var(--space-5);
  }

  &__header {
    display: grid;
    gap: var(--space-3);
  }

  &__title {
    font-size: var(--font-size-title);
    font-weight: 800;
    letter-spacing: var(--tracking-title);
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  // Typography of the HTML that comes from the Markdown (it carries no classes of its own).
  &__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
    max-inline-size: 70ch;

    :deep(h2) {
      margin-block-start: var(--space-4);
      font-size: var(--font-size-lead);
    }

    :deep(h3) {
      font-size: var(--font-size-base);
    }

    :deep(ul),
    :deep(ol) {
      display: grid;
      gap: var(--space-2);
      margin: 0;
      padding-inline-start: var(--space-5);
    }

    :deep(a) {
      font-weight: 700;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }

    :deep(blockquote) {
      margin: 0;
      padding-inline-start: var(--space-4);
      border-inline-start: var(--focus-width) solid var(--color-accent);
      color: var(--color-text-muted);
    }

    // Outlined, not filled: the text keeps the contrast of the tile in the three themes.
    :deep(code) {
      padding: 0 var(--space-1);
      border: var(--border-width) solid var(--color-tile-line);
      border-radius: var(--radius-sm);
      font-size: var(--font-size-sm);
    }

    :deep(pre) {
      margin: 0;
      padding: var(--space-4);
      border: var(--border-width) solid var(--color-tile-line);
      border-radius: var(--radius-sm);
      overflow-x: auto;
    }

    :deep(pre code) {
      padding: 0;
      border: 0;
    }
  }
}
</style>
