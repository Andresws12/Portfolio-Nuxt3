// Full-page screenshots of the generated site, to review layout by eye (or by an AI that can read images).
// Usage: pnpm shots [--out screenshots] [--widths 320,768,1280] [--themes light,dark,multicolor] [--routes /,/en/]
// Animations are frozen so two runs of the same build are identical (compare them with ImageMagick `compare`).
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from '@playwright/test'

const arg = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`)
  return at > -1 ? process.argv[at + 1] : fallback
}
const out = arg('out', 'screenshots')
const widths = arg('widths', '320,390,768,1280').split(',').map(Number)
const themes = arg('themes', 'light,dark,multicolor').split(',')
const routes = arg('routes', '/,/en/,/works/iskaypet/').split(',')
const PORT = 4175

mkdirSync(out, { recursive: true })
const server = spawn('node', ['tools/serve-dist.mjs', String(PORT)], { stdio: 'ignore' })
await new Promise((resolve) => setTimeout(resolve, 1000))
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' })

try {
  for (const width of widths) {
    for (const route of routes) {
      // Reduced motion: the theme then changes at once, with no circle transition to catch half-way.
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
      })
      await page.goto(`http://127.0.0.1:${PORT}${route}`)
      await page.waitForFunction(() => window.useNuxtApp?.().isHydrating === false)
      await page.addStyleTag({
        content: '*,*::before,*::after{animation:none!important;transition:none!important}',
      })
      const button = page.getByRole('button', { name: /^(tema|theme)/i })
      for (const theme of themes) {
        for (let i = 0; i < 3 && !(await page.locator(`.app-container.${theme}`).count()); i++)
          await button.click()
        const name = `${route.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${theme}-${width}.png`
        await page.screenshot({ path: `${out}/${name}`, fullPage: true })
        console.log(`${out}/${name}`)
      }
      await page.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
}
