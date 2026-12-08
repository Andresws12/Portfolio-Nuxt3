import { Theme } from '@/models/Theme'

const THEME_ORDER = [Theme.Light, Theme.Dark, Theme.Multicolor]

/** `null` means «follow the system» (resolved by CSS alone); the toggle overrides it for the visit, nothing is stored. */
export function useTheme() {
  const theme = useState<Theme | null>('theme', () => null)

  const toggleTheme = () => {
    const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches
      ? Theme.Dark
      : Theme.Light
    const next = (THEME_ORDER.indexOf(theme.value ?? systemTheme) + 1) % THEME_ORDER.length
    theme.value = THEME_ORDER[next] as Theme
  }

  return { theme, toggleTheme }
}
