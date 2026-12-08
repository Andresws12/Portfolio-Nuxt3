<script lang="ts" setup>
const { works } = useWorks()
</script>

<template>
  <section id="experience-data" aria-labelledby="experience-title" class="home-section">
    <div class="home-section__head">
      <h2 id="experience-title">{{ $t('views.home.homeWorkExperience.title') }}</h2>
      <span class="is-muted">
        {{ works.length }} {{ $t('views.home.facts.companies', works.length) }}
      </span>
    </div>
    <ul class="experience-list plain-list">
      <ExperienceCard
        v-for="work in works"
        :key="work.id"
        :to="work.path"
        :name="work.name"
        :role="work.role"
        :period="work.period"
        :logo="work.logo"
        :current="work.current"
        :technologies="work.technologies"
      />
    </ul>
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

// Asymmetric tiles: wide and narrow alternate, row by row (7 + 5, then 5 + 7).
.experience-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);

  @include mixins.desktop {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: var(--space-5);

    > :nth-child(4n + 1),
    > :nth-child(4n) {
      grid-column: span 7;
    }

    > :nth-child(4n + 2),
    > :nth-child(4n + 3) {
      grid-column: span 5;
    }
  }
}
</style>
