<script lang="ts" setup>
import { computed } from 'vue'
import { Theme } from '@/models/Theme'

const mainStore = useMainStore()

const toggleTheme = () => {
  console.log('toggleTheme')
  mainStore.toggleTheme()
}

const currentTheme = computed(() => mainStore.theme)
</script>

<template>
  <div class="toggle-dark-mode" @click="toggleTheme">
    <transition name="fade" mode="out-in">
      <img
        v-if="currentTheme === Theme.Light"
        key="sun"
        alt="Sun icon"
        title="Sun icon"
        src="/img/sun.svg"
        class="toggle-dark-mode__icon-sun"
        height="25"
        width="25"
        loading="lazy"
        decoding="async"
      />
      <img
        v-else-if="currentTheme === Theme.Dark"
        key="moon"
        alt="Moon icon"
        title="Moon icon"
        src="/img/moon.svg"
        class="toggle-dark-mode__icon-moon"
        height="25"
        width="25"
        loading="lazy"
        decoding="async"
      />
      <img
        v-else
        key="multicolor"
        alt="Multicolor icon"
        title="Multicolor icon"
        src="/img/multicolor.svg"
        class="toggle-dark-mode__icon-multicolor"
        height="25"
        width="25"
        loading="lazy"
        decoding="async"
      />
    </transition>
  </div>
</template>

<style scoped lang="scss">
.toggle-dark-mode {
  position: absolute;
  top: 20px;
  right: 80px;
  z-index: 9999;
  cursor: pointer;

  &__icon-sun,
  &__icon-moon,
  &__icon-multicolor {
    cursor: pointer;
  }

  &__icon-moon {
    filter: var(--secondary-filter-color);
  }

  &__icon-multicolor {
    filter: var(--main-filter-color-dark);
  }
}
</style>
