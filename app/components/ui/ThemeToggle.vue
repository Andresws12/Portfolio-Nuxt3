<script lang="ts" setup>
import { Theme } from '@/models/Theme'

const { theme, toggleTheme } = useTheme()

const icons = {
  [Theme.Light]: '/img/sun.svg',
  [Theme.Dark]: '/img/moon.svg',
  [Theme.Multicolor]: '/img/multicolor.svg',
}
</script>

<template>
  <button
    type="button"
    class="theme-toggle toggle-dark-mode"
    :aria-label="$t('common.ariaLabel.themeToggle')"
    @click="toggleTheme"
  >
    <transition name="fade" mode="out-in">
      <span
        :key="theme"
        class="theme-toggle__icon"
        :style="{ '--icon': `url(${icons[theme]})` }"
        aria-hidden="true"
      />
    </transition>
  </button>
</template>

<style scoped lang="scss">
.theme-toggle {
  position: absolute;
  top: calc(20px - (var(--target-size) - 25px) / 2);
  right: calc(80px - (var(--target-size) - 25px) / 2);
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
    mask: var(--icon) center / contain no-repeat;
  }
}
</style>
