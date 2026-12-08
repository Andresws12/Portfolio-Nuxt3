<script lang="ts" setup>
const { works } = useWorks()
</script>

<template>
  <section id="experience-data" aria-labelledby="experience-title" class="experience-list">
    <h2 id="experience-title" class="experience-list__title is-subtitle is-strong">
      {{ $t('views.home.homeWorkExperience.title') }}
    </h2>
    <div class="experience-list__cards">
      <ExperienceCard
        v-for="work in works"
        :key="work.id"
        :to="work.path"
        :name="work.name"
        :role="work.role"
        :period="work.period"
        :logo="work.logo"
        :logo-alt="work.logoAlt"
        :current="work.current"
        :technologies="work.technologies"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.experience-list {
  &__title {
    margin: var(--space-5);
  }

  &__cards {
    flex-wrap: wrap;
    display: flex;
    gap: var(--space-4);
    padding: var(--space-2);
  }
}
</style>
