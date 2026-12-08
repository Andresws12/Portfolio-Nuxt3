// Mide Lighthouse (móvil) y axe de unas URL con el Chrome del sistema.
// Uso: CHROME_PATH=/usr/bin/google-chrome node tools/baseline-measure.mjs <base> <ruta>...
import { readFileSync } from 'node:fs'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'
import puppeteer from 'puppeteer-core'

const [base, ...paths] = process.argv.slice(2)
if (!base || !paths.length) {
  console.error('Uso: node tools/baseline-measure.mjs <base> <ruta>...')
  process.exit(1)
}

const axeSource = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
const chrome = await launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless=new', '--no-sandbox'],
})

for (const path of paths) {
  const url = base + path
  const { lhr } = await lighthouse(url, { port: chrome.port, output: 'json' })
  const scores = Object.entries(lhr.categories).map(([k, c]) => `${k}=${Math.round(c.score * 100)}`)
  const a = lhr.audits
  console.log(`\n## ${path}`)
  console.log(`Lighthouse móvil: ${scores.join(' ')}`)
  console.log(
    `LCP=${a['largest-contentful-paint'].displayValue} CLS=${a['cumulative-layout-shift'].displayValue} ` +
      `TBT=${a['total-blocking-time'].displayValue} FCP=${a['first-contentful-paint'].displayValue}`,
  )

  const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}` })
  const page = await browser.newPage()
  await page.goto(url, { waitUntil: 'networkidle0' })
  await page.evaluate(axeSource)
  const result = await page.evaluate(() =>
    // eslint-disable-next-line no-undef
    axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }),
  )
  console.log(`axe: ${result.violations.length} violaciones`)
  for (const v of result.violations) {
    console.log(`- [${v.impact}] ${v.id} (${v.nodes.length}): ${v.help}`)
  }
  await page.close()
  await browser.disconnect()
}
await chrome.kill()
