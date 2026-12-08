<script lang="ts" setup>
const { theme } = useTheme()
const { paused } = useMotion()
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})
</script>

<template>
  <div
    :class="[isMounted ? theme : 'dark', { 'is-motion-paused': paused }]"
    class="app-container site"
  >
    <SkipLinks />
    <header>
      <LanguageSwitch />
      <ThemeToggle />
      <MotionToggle />
    </header>
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <LazyFloatingTechIcons hydrate-on-idle />
    <LazyCharacterMe hydrate-on-idle />
  </div>
</template>
