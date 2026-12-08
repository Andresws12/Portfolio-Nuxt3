import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { expect, type Page } from '@playwright/test'

const DIST = join(process.cwd(), 'dist')

export const THEMES = ['light', 'dark', 'multicolor'] as const
export type Theme = (typeof THEMES)[number]

/** Every page of the site, taken from the generated sitemaps (so a new work is tested automatically). */
export const routes: string[] = existsSync(join(DIST, '__sitemap__'))
  ? readdirSync(join(DIST, '__sitemap__'))
      .filter((file) => file.endsWith('.xml'))
      .flatMap((file) =>
        [
          ...readFileSync(join(DIST, '__sitemap__', file), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g),
        ].map((match) => new URL(match[1]!).pathname),
      )
  : []

const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important}'

/** Opens a route and waits until Nuxt has hydrated, so clicks are not lost. */
export async function open(page: Page, path: string, { freeze = false } = {}) {
  await page.goto(path)
  await page.waitForFunction(
    () =>
      (window as unknown as { useNuxtApp?: () => { isHydrating: boolean } }).useNuxtApp?.()
        .isHydrating === false,
  )
  if (freeze) await page.addStyleTag({ content: FREEZE })
}

export const appTheme = (page: Page) =>
  page
    .locator('.app-container')
    .evaluate(
      (el, themes) => themes.find((theme) => el.classList.contains(theme)) ?? '',
      [...THEMES],
    )

/** Cycles the theme button until the requested theme is active. With no click the system decides (no class). */
export async function setTheme(page: Page, theme: Theme) {
  const button = page.getByRole('button', { name: /^(tema|theme)/i })
  for (let i = 0; i < THEMES.length; i++) {
    const current = await appTheme(page)
    if (current === theme) break
    await button.click()
    // The change may run inside a view transition: wait for it before reading the theme again.
    await expect.poll(() => appTheme(page)).not.toBe(current)
  }
  await expect(page.locator('.app-container')).toHaveClass(new RegExp(`\\b${theme}\\b`))
}

export const wcagViolations = async (page: Page) =>
  (
    await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
  ).violations
