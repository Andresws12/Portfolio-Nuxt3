import { Theme } from '@/models/Theme'

const THEME_ORDER = [Theme.Light, Theme.Dark, Theme.Multicolor]

export function useTheme() {
  const theme = useState<Theme>('theme', () => Theme.Dark)

  const toggleTheme = () => {
    const next = (THEME_ORDER.indexOf(theme.value) + 1) % THEME_ORDER.length
    theme.value = THEME_ORDER[next] as Theme
  }

  return { theme, toggleTheme }
}
