<script lang="ts" setup>
defineProps<{
  to: string
  name: string
  role: string
  period: string
  logo: WorkLogo
  current: boolean
  technologies: Technology[]
}>()
</script>

<template>
  <li class="experience-card tile tile--link reveal">
    <CompanyLogo :logo="logo" class="experience-card__logo" />
    <span v-if="current" class="badge">
      {{ $t('views.home.homeWorkExperience.activeButtonText') }}
    </span>
    <h3>
      <NuxtLink :to="to" class="stretch">{{ name }}</NuxtLink>
    </h3>
    <p class="is-muted">{{ role }} · {{ period }}</p>
    <TechStack :technologies="technologies" class="experience-card__technologies" />
  </li>
</template>

<style lang="scss" scoped>
.experience-card {
  &__logo {
    margin-block-end: var(--space-3);
  }

  &__technologies {
    margin-block-start: auto;
    padding-block-start: var(--space-3);
  }
}
</style>
