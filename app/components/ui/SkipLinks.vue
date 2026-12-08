<template>
  <a href="#main" class="skip-link">{{ $t('common.skips.skipToMainContent') }}</a>
</template>

<style lang="scss" scoped>
.skip-link {
  position: absolute;
  inset-block-start: var(--space-2);
  inset-inline-start: -9999px;
  z-index: 10;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: var(--color-on-accent);

  &:focus {
    inset-inline-start: var(--space-2);
  }
}
</style>
