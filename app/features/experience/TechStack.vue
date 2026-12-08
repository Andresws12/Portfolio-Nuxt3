<script lang="ts" setup>
defineProps<{ technologies: Technology[] }>()
</script>

<template>
  <ul class="tech-stack plain-list" :aria-label="$t('common.ariaLabel.technologies')">
    <li v-for="tech in technologies" :key="tech.id" class="tech-stack__item">
      <img
        :src="tech.icon"
        :alt="tech.name"
        width="24"
        height="24"
        loading="lazy"
        decoding="async"
      />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);

  &__item {
    display: flex;
  }
}
</style>
