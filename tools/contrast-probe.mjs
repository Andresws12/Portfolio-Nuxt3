// Real text contrast on the generated site, including text over translucent or gradient backgrounds
// (axe reports those as "incomplete"). Hides every glyph, samples the pixels under each text node and
// takes the worst WCAG ratio. Exit 1 if any text is under 4.5:1 (3:1 for large text).
// Usage: node tools/contrast-probe.mjs [--routes /,/en/] [--themes light,dark,multicolor] [--width 1280]
// Needs `pnpm generate` first. Locally it uses Chrome (set CHROME_PATH or install Google Chrome).
import { spawn } from 'node:child_process'
import { chromium } from '@playwright/test'

const arg = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`)
  return at > -1 ? process.argv[at + 1] : fallback
}
const routes = arg('routes', '/,/en/,/works/iskaypet/').split(',')
const themes = arg('themes', 'light,dark,multicolor').split(',')
const width = Number(arg('width', '1280'))
const PORT = 4176

const server = spawn('node', ['tools/serve-dist.mjs', String(PORT)], { stdio: 'ignore' })
await new Promise((resolve) => setTimeout(resolve, 1000))
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: process.env.CI ? undefined : 'chrome' },
)

function collectText() {
  const items = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node; (node = walker.nextNode());) {
    const text = node.textContent.trim()
    const style = node.parentElement && getComputedStyle(node.parentElement)
    if (!text || !style || style.visibility === 'hidden' || style.display === 'none') continue
    // Not painted as visible text: document titles, scripts, SVG titles and visually-hidden labels.
    if (node.parentElement.closest('title, script, style, noscript, svg')) continue
    const hidden = (el) =>
      el && (getComputedStyle(el).clipPath !== 'none' || hidden(el.parentElement))
    if (hidden(node.parentElement)) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    const box = range.getBoundingClientRect()
    // Off-screen text (skip links) and empty boxes cannot be sampled.
    if (box.width < 2 || box.height < 2 || box.bottom < 0 || box.right < 0) continue
    const [r, g, b, a = 1] = style.color.match(/[\d.]+/g).map(Number)
    items.push({
      text: text.slice(0, 30),
      box: { x: box.x + scrollX, y: box.y + scrollY, w: box.width, h: box.height },
      color: [r, g, b],
      alpha: a,
      large:
        parseFloat(style.fontSize) >= 24 ||
        (parseFloat(style.fontSize) >= 18.66 && +style.fontWeight >= 700),
    })
  }
  return items
}

async function worstRatios(page, shot, items) {
  const url = `data:image/png;base64,${shot.toString('base64')}`
  return page.evaluate(
    async ({ url, items }) => {
      const img = new Image()
      img.src = url
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      ctx.drawImage(img, 0, 0)
      const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
      return items.map(({ box, color, alpha }) => {
        const x = Math.max(0, Math.floor(box.x))
        const y = Math.max(0, Math.floor(box.y))
        const w = Math.max(1, Math.min(img.width - x, Math.ceil(box.w)))
        const h = Math.max(1, Math.min(img.height - y, Math.ceil(box.h)))
        const px = ctx.getImageData(x, y, w, h).data
        let worst = Infinity
        for (let i = 0; i < px.length; i += 8) {
          const fg = color.map((c, k) => c * alpha + px[i + k] * (1 - alpha))
          const [hi, lo] = [lum(...fg), lum(px[i], px[i + 1], px[i + 2])].sort((a, b) => b - a)
          worst = Math.min(worst, (hi + 0.05) / (lo + 0.05))
        }
        return worst
      })
    },
    { url, items },
  )
}

let failures = 0
try {
  for (const route of routes) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
      })
      const page = await context.newPage()
      await page.goto(`http://127.0.0.1:${PORT}${route}`)
      await page.waitForFunction(() => window.useNuxtApp?.().isHydrating === false)
      const button = page.getByRole('button', { name: /tema de color|color theme/i })
      for (let i = 0; i < 3 && !(await page.locator(`.app-container.${theme}`).count()); i++)
        await button.click()
      await page.addStyleTag({
        content: '*,*::before,*::after{animation:none!important;transition:none!important}',
      })
      const items = await page.evaluate(collectText)
      await page.addStyleTag({
        content:
          '*{color:transparent!important;text-shadow:none!important}img,svg{visibility:hidden!important}',
      })
      const ratios = await worstRatios(page, await page.screenshot({ fullPage: true }), items)
      const bad = items.filter((item, i) => ratios[i] < (item.large ? 3 : 4.5))
      failures += bad.length
      console.log(`${route} ${theme}: ${items.length} texts, ${bad.length} under the limit`)
      for (const item of bad)
        console.log(`  ${ratios[items.indexOf(item)].toFixed(2)}  "${item.text}"`)
      await context.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
}
process.exit(failures ? 1 : 0)
