<script lang="ts" setup>
import { projects } from '~/data/projects'
import { technologies } from '~/data/technologies'
import { works } from '~/data/works'

const { locale } = useI18n()
const { buildDate } = useRuntimeConfig().public

const firstDay = works.map((work) => work.start).sort()[0]!
const years = splitMonths(monthsBetween(firstDay, buildDate)).years
const since = computed(() =>
  new Intl.DateTimeFormat(locale.value, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(firstDay),
  ),
)

const stats = [
  { key: 'companies', count: works.length },
  { key: 'technologies', count: Object.keys(technologies).length },
  { key: 'projects', count: projects.length },
]
</script>

<template>
  <div class="profile-facts tile">
    <p class="profile-facts__years">
      <strong class="profile-facts__figure">{{ $t('duration.years', { count: years }) }}</strong>
      <span class="profile-facts__since">{{ $t('views.home.facts.since', { date: since }) }}</span>
    </p>
    <ul class="profile-facts__stats plain-list" :aria-label="$t('views.home.facts.label')">
      <li v-for="stat in stats" :key="stat.key" class="profile-facts__stat">
        <b class="profile-facts__count">{{ stat.count }}</b>
        {{ $t(`views.home.facts.${stat.key}`, stat.count) }}
      </li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.profile-facts {
  display: grid;
  gap: var(--space-4);
  align-content: center;

  @include mixins.wide {
    grid-template-columns: 1fr auto;
    align-items: center;
  }

  &__years {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-4);
    align-items: baseline;
    font-family: var(--font-display), var(--font-fallback);
  }

  &__figure {
    color: var(--color-highlight);
    font-size: var(--font-size-figure);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: var(--tracking-hero);
  }

  &__since {
    font-size: var(--font-size-lead);
    font-weight: 600;
    line-height: 1.15;
  }

  &__stats {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);

    @include mixins.wide {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  &__stat {
    padding: var(--space-1) var(--space-4);
    border: var(--border-width) solid var(--color-tile-line);
    border-radius: var(--radius-pill);
    font-size: var(--font-size-sm);
    font-weight: 700;
    white-space: nowrap;
  }

  &__count {
    color: var(--color-support);
  }
}
</style>
