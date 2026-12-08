// Prototype only. Real site: useTheme (theme cycle) + a tiny client-only enhancement for pointer effects.
const THEMES = ['light', 'dark', 'multicolor']
const NAMES = { light: 'Claro', dark: 'Oscuro', multicolor: 'Multicolor' }
const root = document.documentElement
const button = document.getElementById('theme')
const calm = matchMedia('(prefers-reduced-motion: reduce)')

function apply(theme) {
  root.className = theme
  button.querySelector('span').textContent = NAMES[theme]
  button.dataset.theme = theme
}

apply(new URLSearchParams(location.search).get('theme') ?? 'dark')

button.addEventListener('click', () => {
  const next = THEMES[(THEMES.indexOf(button.dataset.theme) + 1) % THEMES.length]
  const box = button.getBoundingClientRect()
  root.style.setProperty('--tx', `${box.left + box.width / 2}px`)
  root.style.setProperty('--ty', `${box.top + box.height / 2}px`)
  if (!calm.matches && document.startViewTransition) document.startViewTransition(() => apply(next))
  else apply(next)
})

// Spotlight on tiles and a soft parallax on the hero; both off with reduced motion.
if (!calm.matches) {
  document.addEventListener('pointermove', (event) => {
    const tile = event.target.closest?.('.tile')
    if (tile) {
      const box = tile.getBoundingClientRect()
      tile.style.setProperty('--mx', `${event.clientX - box.left}px`)
      tile.style.setProperty('--my', `${event.clientY - box.top}px`)
    }
    root.style.setProperty('--px', (event.clientX / innerWidth - 0.5).toFixed(3))
    root.style.setProperty('--py', (event.clientY / innerHeight - 0.5).toFixed(3))
  })
}
