import { expect, test } from '@playwright/test'
import { open, routes, setTheme } from './support/site'

test.describe('security headers and CSP', () => {
  test('every page is served with the security headers', async ({ request }) => {
    for (const route of routes) {
      const headers = (await request.get(route)).headers()
      expect(headers['content-security-policy'], route).toContain("script-src 'self'")
      expect(headers['x-frame-options'], route).toBe('DENY')
      expect(headers['strict-transport-security'], route).toBeTruthy()
    }
  })

  for (const route of routes) {
    test(`${route} loads and toggles themes without CSP violations or console errors`, async ({
      page,
    }) => {
      const problems: string[] = []
      page.on('console', (message) => {
        if (['error', 'warning'].includes(message.type())) problems.push(message.text())
      })
      page.on('pageerror', (error) => problems.push(error.message))
      await open(page, route)
      await setTheme(page, 'multicolor')
      await setTheme(page, 'light')
      expect(problems).toEqual([])
    })
  }
})
