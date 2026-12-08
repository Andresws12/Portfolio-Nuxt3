// Prints the CV sources (`cv/<locale>.html`) to the PDF files the site offers for download.
// Usage: pnpm cv. The PDFs are committed: the deploy build has no browser to print them.
// Tagged PDF, one column, real text and embedded fonts, so CV parsers and screen readers follow the HTML structure.
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const FILES = {
  es: 'public/AndresHernandezCurriculum.pdf',
  en: 'public/AndresHernandezCurriculumENG.pdf',
}

// The sources are kept as written; printing only moves their margin to every page and keeps a job with its bullets.
const PRINT = `
  @page { size: A4; margin: 1.5cm 1.8cm; }
  body { margin: 0; }
  li, p.org, p.role { break-inside: avoid; }
  p.org, p.role, h2 { break-after: avoid; }
`

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' })

try {
  for (const [locale, path] of Object.entries(FILES)) {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(resolve(`cv/${locale}.html`)).href)
    await page.addStyleTag({ content: PRINT })
    await page.pdf({ path, preferCSSPageSize: true, tagged: true, outline: true })
    await page.close()
    console.log(`cv/${locale}.html → ${path}`)
  }
} finally {
  await browser.close()
}
