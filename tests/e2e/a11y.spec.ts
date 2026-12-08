import { expect, test } from '@playwright/test'
import { open, routes, setTheme, THEMES, wcagViolations } from './support/site'

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  for (const route of routes) {
    for (const theme of THEMES) {
      test(`${route} in the ${theme} theme has no violations`, async ({ page }) => {
        await open(page, route, { freeze: true })
        await setTheme(page, theme)
        const violations = await wcagViolations(page)
        expect(
          violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
        ).toEqual([])
      })
    }
  }
})
