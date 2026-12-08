import { expect, test } from '@playwright/test'
import { appTheme, open, routes, setTheme, THEMES, wcagViolations } from './support/site'

const infiniteAnimations = (page: import('@playwright/test').Page) =>
  page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity)
        .length,
  )

test.describe('user preferences', () => {
  test('the theme button cycles light, dark and multicolor', async ({ page }) => {
    await open(page, '/')
    const seen = new Set<string>()
    for (const theme of THEMES) {
      await setTheme(page, theme)
      seen.add(await appTheme(page))
    }
    expect([...seen].sort()).toEqual([...THEMES].sort())
  })

  test('with no choice the theme follows the system, with the same tokens as the manual one', async ({
    page,
  }) => {
    const tokens = () =>
      page.locator('.app-container').evaluate((el) => {
        const style = getComputedStyle(el)
        return ['--color-bg', '--color-text', '--color-tile', '--show-dark', '--shadow-tile'].map(
          (name) => style.getPropertyValue(name),
        )
      })
    await page.emulateMedia({ colorScheme: 'dark' })
    await open(page, '/', { freeze: true })
    expect(await appTheme(page)).toBe('')
    const system = await tokens()
    expect(await wcagViolations(page)).toEqual([])
    await page.emulateMedia({ colorScheme: 'light' })
    expect(await tokens()).not.toEqual(system)
    await setTheme(page, 'dark')
    expect(await tokens()).toEqual(system)
  })

  test('the hero enters with motion and nothing loops', async ({ page }) => {
    await page.goto('/')
    expect(await page.evaluate(() => document.getAnimations().length)).toBeGreaterThan(0)
    expect(await infiniteAnimations(page)).toBe(0)
  })

  test('prefers-reduced-motion stops every animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page, '/')
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  })

  for (const route of routes) {
    test(`${route} does not scroll sideways at 320 px, nor with text at 200 %`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 800 })
      await open(page, route)
      for (const fontSize of ['100%', '200%']) {
        await page.addStyleTag({ content: `html{font-size:${fontSize}!important}` })
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow, `font-size ${fontSize}`).toBeLessThanOrEqual(0)
      }
    })
  }
})
