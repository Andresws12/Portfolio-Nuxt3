import type { Ref } from 'vue'

/** Optional pointer effects: only with a mouse and when motion is allowed. Without them nothing is missing. */
const allowed = () =>
  matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    .matches

function onPointerMove(handler: (event: PointerEvent) => void) {
  onMounted(() => {
    if (allowed()) window.addEventListener('pointermove', handler, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('pointermove', handler))
}

/** Tells the tile under the pointer where the pointer is (`--mx`, `--my`), for its spotlight. */
export function useSpotlight() {
  onPointerMove((event) => {
    const tile = (event.target as Element | null)?.closest<HTMLElement>('.tile')
    if (!tile) return
    const box = tile.getBoundingClientRect()
    tile.style.setProperty('--mx', `${event.clientX - box.left}px`)
    tile.style.setProperty('--my', `${event.clientY - box.top}px`)
  })
}

/** Sets `--px` and `--py` (-0.5 to 0.5, pointer position in the window) on an element, for a soft parallax. */
export function useParallax(target: Ref<HTMLElement | null>) {
  onPointerMove((event) => {
    target.value?.style.setProperty('--px', (event.clientX / innerWidth - 0.5).toFixed(3))
    target.value?.style.setProperty('--py', (event.clientY / innerHeight - 0.5).toFixed(3))
  })
}
