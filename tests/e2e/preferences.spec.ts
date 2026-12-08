import { expect, test } from '@playwright/test'
import { appTheme, open, routes, setTheme, THEMES } from './support/site'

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

  test('decorative animations run by default', async ({ page }) => {
    await open(page, '/')
    await expect.poll(() => infiniteAnimations(page)).toBeGreaterThan(0)
  })

  test('prefers-reduced-motion stops every infinite animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await open(page, '/')
    await page.waitForTimeout(500)
    expect(await infiniteAnimations(page)).toBe(0)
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
