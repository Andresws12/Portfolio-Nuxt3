<script lang="ts" setup>
defineProps<{
  name: string
  role: string
  period: string
  logo: WorkLogo
  logoAlt: string
  technologies: Technology[]
}>()
</script>

<template>
  <div class="work-detail">
    <article class="work-detail__business-data">
      <NuxtImg
        :src="logo.src"
        :alt="logoAlt"
        :width="logo.width"
        :height="logo.height"
        loading="lazy"
        class="work-detail__business-image"
      />
      <h1 class="work-detail__business-name">{{ name }}</h1>
      <p class="work-detail__business-role">{{ role }}</p>
      <p class="work-detail__business-period">{{ period }}</p>
      <TechStack :technologies="technologies" />
    </article>
    <article class="work-detail__personal-data card">
      <slot />
    </article>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.work-detail {
  display: flex;
  padding: 100px 150px 55px;

  @include mixins.tablet {
    padding: 100px 25px 55px;
  }

  @include mixins.mobile {
    flex-direction: column;
  }

  &__business-data {
    padding: 25px;
    backdrop-filter: blur(5px);
    z-index: 1;

    @include mixins.mobile {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }

  &__personal-data {
    padding: 25px;
    width: -webkit-fill-available;
    border-radius: var(--radius-lg);
    position: relative;
    z-index: 1;
  }

  &__business-name {
    font-size: var(--font-size-lg);
  }

  &__business-role {
    font-size: var(--font-size-md);
    font-weight: bold;
  }

  &__business-period {
    font-size: var(--font-size-sm);
  }
}
</style>
