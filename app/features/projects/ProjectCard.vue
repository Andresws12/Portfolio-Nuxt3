<script lang="ts" setup>
defineProps<{
  title: string
  description: string
  link: string
  imageSource: string
}>()
</script>

<template>
  <div class="project-card card">
    <NuxtImg :src="imageSource" alt="" loading="lazy" width="250" class="project-card__image" />
    <div class="project-card__content">
      <h3 class="project-card__title is-subtitle is-strong">
        {{ title }}
      </h3>
      <p class="project-card__description">
        {{ description }}
      </p>
      <a
        class="button project-card__button is-secondary"
        target="_blank"
        rel="noopener noreferrer"
        :href="link"
      >
        {{ $t('views.home.homeTestProjects.callToActionButton') }}
      </a>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.project-card {
  padding: 0;
  margin: var(--space-2);
  width: 550px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @include mixins.desktop {
    flex-direction: row;
    justify-content: normal;
    align-items: normal;
  }

  &__image {
    width: 250px;
    height: 250px;
    object-fit: scale-down;
  }

  &__button {
    display: flex;
    text-align: center;
    justify-content: center;
  }

  &__content {
    padding: var(--space-5);
  }
}
</style>
