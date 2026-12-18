<script lang="ts" setup>
defineProps<{
  to: string
  title: string
  description: string
  date: string
  dateText: string
  minutes: number
  /** Heading level of the title: 2 on the blog page, 3 under the heading of a home section. */
  level: 2 | 3
}>()
</script>

<template>
  <li class="post-card tile tile--link reveal">
    <p class="is-muted">
      <time :datetime="date">{{ dateText }}</time> ·
      {{ $t('views.blog.readingTime', { count: minutes }, minutes) }}
    </p>
    <component :is="`h${level}`" class="post-card__title">
      <NuxtLink :to="to" class="stretch">{{ title }}</NuxtLink>
    </component>
    <p>{{ description }}</p>
  </li>
</template>

<style lang="scss" scoped>
.post-card__title {
  font-size: var(--font-size-lead);
  letter-spacing: normal;
}
</style>
