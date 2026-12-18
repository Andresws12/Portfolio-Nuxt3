import { expect, test } from '@playwright/test'
import { open, routes } from './support/site'

const works = routes.filter((route) => /^\/works\/[^/]+\/$/.test(route))

test.describe('navigation', () => {
  test('the home links to every work through real links', async ({ page }) => {
    await open(page, '/')
    for (const work of works) await expect(page.locator(`main a[href="${work}"]`)).toBeVisible()
  })

  for (const work of works) {
    test(`${work} opens from the home and has its h1`, async ({ page }) => {
      await open(page, '/')
      await page.locator(`main a[href="${work}"]`).click()
      await expect(page).toHaveURL(work)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    })
  }

  test('the language switch goes to the equivalent page and back', async ({ page }) => {
    await open(page, works[0]!)
    await page.getByRole('link', { name: /english/i }).click()
    await expect(page).toHaveURL(`/en${works[0]}`)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
    await page.getByRole('link', { name: /español|spanish/i }).click()
    await expect(page).toHaveURL(works[0]!)
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-ES')
  })

  test('an unknown page answers 404', async ({ page }) => {
    const response = await page.goto('/works/does-not-exist/')
    expect(response?.status()).toBe(404)
  })

  test('former URLs redirect permanently', async ({ request }) => {
    for (const [from, to] of [
      ['/es-ES/', '/'],
      ['/en-US/', '/en/'],
      [`${works[0]!.slice(0, -1)}-view/`, works[0]!],
    ] as const) {
      const response = await request.get(from, { maxRedirects: 0 })
      expect(response.status(), from).toBe(301)
      expect(new URL(response.headers().location!, 'http://x').pathname, from).toBe(to)
    }
  })

  test('the keyboard reaches the content: skip link, then main', async ({ page }) => {
    await open(page, '/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: /ir al contenido|skip to/i }).first()
    await expect(skip).toBeFocused()
    await expect(skip).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
  })

  test('every focused control of the home shows an outline, on itself or on its tile', async ({
    page,
  }) => {
    await open(page, '/')
    const seen = new Set<string>()
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab')
      const focused = await page.evaluate(() => {
        const element = document.activeElement!
        if (element === document.body) return null
        // A stretched link covers its tile, so the ring is drawn around the tile.
        const ringed = [element, element.closest('.tile')].some((candidate) => {
          if (!candidate) return false
          const style = getComputedStyle(candidate)
          return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2
        })
        // Two links may share a destination (the blog, from the header and from its section).
        const name = `${element.getAttribute('href') ?? ''} ${element.textContent!.trim()}`
        return { name, ringed }
      })
      if (!focused || seen.has(focused.name)) break
      seen.add(focused.name)
      expect(focused.ringed, focused.name).toBe(true)
    }
    expect(seen.size).toBeGreaterThan(20)
  })
})
