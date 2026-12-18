<script lang="ts" setup>
const localePath = useLocalePath()
const links = computed(() => [
  { key: 'home', to: withTrailingSlash(localePath('/')) },
  { key: 'blog', to: withTrailingSlash(localePath('/blog')) },
])
</script>

<template>
  <nav :aria-label="$t('common.nav.label')" class="site-nav">
    <NuxtLink v-for="link in links" :key="link.key" :to="link.to" class="site-nav__link">
      {{ $t(`common.nav.${link.key}`) }}
    </NuxtLink>
  </nav>
</template>

<style lang="scss" scoped>
.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-inline-end: auto;

  &__link {
    display: inline-flex;
    min-block-size: var(--target-size);
    align-items: center;
    font-size: var(--font-size-sm);
    font-weight: 700;
    text-decoration: none;

    &:hover,
    &[aria-current='page'] {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }
  }
}
</style>
