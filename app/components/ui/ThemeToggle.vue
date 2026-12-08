<script lang="ts" setup>
import { Theme } from '@/models/Theme'

const { theme, toggleTheme } = useTheme()

const icons = {
  [Theme.Light]: { src: '/img/sun.svg', class: 'theme-toggle__icon-sun' },
  [Theme.Dark]: { src: '/img/moon.svg', class: 'theme-toggle__icon-moon' },
  [Theme.Multicolor]: { src: '/img/multicolor.svg', class: 'theme-toggle__icon-multicolor' },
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
      <img
        :key="theme"
        :src="icons[theme].src"
        :class="icons[theme].class"
        alt=""
        height="25"
        width="25"
        decoding="async"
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

  &__icon-moon {
    filter: var(--filter-moon);
  }

  &__icon-multicolor {
    filter: var(--filter-multicolor);
  }
}
</style>
