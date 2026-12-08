<script lang="ts" setup>
import { Theme } from '@/models/Theme'

const { toggleTheme } = useTheme()
const themes = Object.values(Theme)
let running: ViewTransition | undefined

/** With View Transitions and motion allowed, the new theme grows as a circle from the button. */
function switchTheme(event: MouseEvent) {
  const root = document.documentElement
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm || !document.startViewTransition) return toggleTheme()

  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  root.style.setProperty('--theme-x', `${box.left + box.width / 2}px`)
  root.style.setProperty('--theme-y', `${box.top + box.height / 2}px`)
  root.classList.add('theme-switch')
  const transition = document.startViewTransition(() => {
    toggleTheme()
    return nextTick()
  })
  running = transition
  // A second click skips the first transition: only the last one may remove the class.
  transition.finished.finally(() => {
    if (running === transition) root.classList.remove('theme-switch')
  })
}
</script>

<template>
  <button type="button" class="button theme-toggle" @click="switchTheme">
    <span class="theme-toggle__dot" aria-hidden="true" />
    {{ $t('common.theme.label') }}
    <!-- Every name is rendered; tokens show the one of the active theme, also when the system decides. -->
    <span
      v-for="name in themes"
      :key="name"
      class="theme-toggle__name"
      :class="`theme-toggle__name--${name}`"
    >
      {{ $t(`common.theme.${name}`) }}
    </span>
  </button>
</template>

<style scoped lang="scss">
.theme-toggle {
  &__dot {
    inline-size: 1em;
    block-size: 1em;
    border-radius: 50%;
    background: conic-gradient(
      var(--color-highlight),
      var(--color-support),
      var(--color-accent),
      var(--color-highlight)
    );
  }

  &__name {
    &--light {
      display: var(--show-light);
    }

    &--dark {
      display: var(--show-dark);
    }

    &--multicolor {
      display: var(--show-multicolor);
    }
  }
}
</style>
