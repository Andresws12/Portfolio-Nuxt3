<script lang="ts" setup>
const { paused, toggleMotion } = useMotion()
</script>

<template>
  <button
    type="button"
    class="motion-toggle"
    :aria-label="$t('common.ariaLabel.motionToggle')"
    :aria-pressed="paused"
    @click="toggleMotion"
  >
    <span class="motion-toggle__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss">
.motion-toggle {
  position: absolute;
  top: calc(20px - (var(--target-size) - 25px) / 2);
  right: calc(140px - (var(--target-size) - 25px) / 2);
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: var(--target-size);
  min-block-size: var(--target-size);
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  line-height: 0;

  &__icon {
    display: block;
    inline-size: 25px;
    block-size: 25px;
    background-color: var(--color-icon);
    mask: url('/img/pause.svg') center / contain no-repeat;
    opacity: 0.6;
  }

  &[aria-pressed='true'] &__icon {
    opacity: 1;
  }
}
</style>
