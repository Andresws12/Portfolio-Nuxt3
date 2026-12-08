<script lang="ts" setup>
defineProps<{
  title: string
  description: string
  link: string
  imageSource: string
}>()
</script>

<template>
  <li class="project-card tile tile--link reveal">
    <NuxtImg
      class="project-card__image"
      :src="imageSource"
      alt=""
      width="400"
      height="250"
      fit="cover"
      :modifiers="{ position: 'top' }"
      densities="1x 2x"
      loading="lazy"
    />
    <div class="project-card__content">
      <h3>{{ title }}</h3>
      <p class="is-muted">{{ description }}</p>
      <a class="stretch" target="_blank" rel="noopener noreferrer" :href="link">
        {{ $t('views.home.homeTestProjects.callToActionButton') }}
        <span class="visually-hidden">{{ title }} {{ $t('common.newTab') }}</span>
      </a>
    </div>
  </li>
</template>

<style lang="scss" scoped>
.project-card {
  padding: 0;

  &__image {
    inline-size: 100%;
    block-size: auto;
    background: var(--color-plate);
  }

  &__content {
    display: grid;
    gap: var(--space-2);
    padding: var(--space-4) var(--space-5) var(--space-5);
  }
}
</style>
