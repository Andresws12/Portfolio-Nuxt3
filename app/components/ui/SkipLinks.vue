<script lang="ts" setup>
const route = useRoute()
const getRouteBaseName = useRouteBaseName()
const isHome = computed(() => getRouteBaseName(route) === 'index')
</script>

<template>
  <nav class="skip-links" :aria-label="$t('common.ariaLabel.skipLinks')">
    <a href="#main" class="skip-link">{{ $t('common.skips.skipToMainContent') }}</a>
    <template v-if="isHome">
      <a href="#linkedIn" class="skip-link">{{ $t('common.skips.skipToLinkedin') }}</a>
      <a href="#gitHub" class="skip-link">{{ $t('common.skips.skipToGithub') }}</a>
      <a href="#gmail" class="skip-link">{{ $t('common.skips.skipToGmail') }}</a>
      <a href="#personal-data" class="skip-link">{{ $t('common.skips.skipToPersonalData') }}</a>
    </template>
  </nav>
</template>

<style lang="scss" scoped>
.skip-link {
  position: absolute;
  left: -9999px;
  top: 8px;
  z-index: 10000;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  outline: 3px solid var(--color-focus);

  &:focus {
    left: 8px;
  }
}
</style>
