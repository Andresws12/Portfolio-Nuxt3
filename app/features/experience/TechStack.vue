<script lang="ts" setup>
defineProps<{ technologies: Technology[] }>()
</script>

<template>
  <ul class="tech-stack" :aria-label="$t('common.ariaLabel.technologies')">
    <li v-for="tech in technologies" :key="tech.id" class="tech-stack__item">
      <img
        :src="tech.icon"
        :alt="tech.name"
        width="20"
        height="20"
        loading="lazy"
        decoding="async"
        class="tech-stack__image"
      />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;

  &__item {
    display: flex;
  }

  &__image:hover {
    transform: scale(1.1);
  }
}
</style>
