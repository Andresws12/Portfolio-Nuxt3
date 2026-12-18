<script lang="ts" setup>
const { theme } = useTheme()

useSpotlight()
</script>

<template>
  <div :class="theme" class="app-container site">
    <SkipLinks />
    <header class="site__header wrap">
      <SiteNav />
      <LanguageSwitch />
      <ThemeToggle />
    </header>
    <main id="main" tabindex="-1" class="site__main wrap">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style lang="scss" scoped>
.site {
  &__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-3);
    padding-block: var(--space-4);
  }

  &__main {
    flex: 1;
  }
}
</style>
