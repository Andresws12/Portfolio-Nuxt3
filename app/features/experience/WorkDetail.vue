<script lang="ts" setup>
defineProps<{
  name: string
  role: string
  period: string
  logo: WorkLogo
  logoAlt: string
  technologies: Technology[]
}>()

const localePath = useLocalePath()
const backPath = `${withTrailingSlash(localePath('/'))}#experience-data`
</script>

<template>
  <div class="work-detail">
    <NuxtLink :to="backPath" class="button work-detail__back">
      <span aria-hidden="true">←</span>
      {{ $t('views.work.back') }}
    </NuxtLink>
    <article class="work-detail__business tile enter">
      <CompanyLogo :logo="logo" :alt="logoAlt" eager />
      <h1 class="work-detail__name">{{ name }}</h1>
      <p class="work-detail__role">{{ role }}</p>
      <p class="is-muted">{{ period }}</p>
      <TechStack :technologies="technologies" />
    </article>
    <article class="work-detail__story tile enter">
      <slot />
    </article>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.work-detail {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  align-items: start;
  margin-block-start: var(--space-5);

  @include mixins.wide {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: var(--space-5);
  }

  &__back {
    justify-self: start;

    @include mixins.wide {
      grid-column: 1 / -1;
    }
  }

  &__business {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  &__name {
    font-size: var(--font-size-title);
    font-weight: 800;
    letter-spacing: var(--tracking-title);
  }

  &__role {
    color: var(--color-support);
    font-family: var(--font-display), var(--font-fallback);
    font-size: var(--font-size-lead);
    font-weight: 600;
  }

  &__story {
    --i: 1;

    display: grid;
    gap: var(--space-4);
  }
}
</style>
