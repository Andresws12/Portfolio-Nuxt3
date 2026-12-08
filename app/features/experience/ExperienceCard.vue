<script lang="ts" setup>
defineProps<{
  to: string
  name: string
  role: string
  period: string
  logo: WorkLogo
  logoAlt: string
  current: boolean
  technologies: Technology[]
}>()
</script>

<template>
  <article class="experience-card card">
    <div class="experience-card__image-container">
      <NuxtImg
        :src="logo.src"
        :alt="logoAlt"
        :width="logo.width"
        :height="logo.height"
        densities="x1 x2"
        loading="lazy"
      />
      <span v-if="current" class="experience-card__image-label is-extra is-strong">
        {{ $t('views.home.homeWorkExperience.activeButtonText') }}
      </span>
    </div>
    <div class="experience-card__text-container">
      <h3 class="experience-card__title is-subtitle is-strong">{{ name }}</h3>
      <p class="experience-card__subtitle is-light">{{ role }}</p>
      <p class="experience-card__description is-extra">{{ period }}</p>
    </div>
    <div class="experience-card__technologies-container">
      <TechStack :technologies="technologies" />
    </div>
    <div class="experience-card__button-container">
      <NuxtLink :to="to" class="button">
        {{ $t('views.home.homeWorkExperience.callToActionButton') }}
        <span class="experience-card__hidden-name">{{ name }}</span>
      </NuxtLink>
    </div>
  </article>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.experience-card {
  display: flex;
  flex-direction: column;
  margin: 10px;
  width: 300px;
  position: relative;

  @include mixins.mobile {
    width: 100%;
  }

  &__image-container {
    height: 180px;
    padding: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }

  &__subtitle {
    margin: 0;
  }

  &__description {
    margin-bottom: 0;
  }

  &__text-container,
  &__button-container {
    padding: 0 15px 15px;
  }

  &__button-container {
    font-size: 0.8333rem;
    line-height: normal;
    position: absolute;
    right: 0;
    bottom: 5px;
  }

  &__technologies-container {
    padding-left: 15px;
  }

  &__image-label {
    position: absolute;
    left: 15px;
    top: 15px;
  }

  &__hidden-name {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}
</style>
