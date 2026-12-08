// Lighthouse (mobile) against the generated site, with a budget. Fails (exit 1) when any limit is exceeded.
// Usage: node tools/perf-budget.mjs [route ...]   (default routes below). Needs `pnpm generate` first.
import { spawn } from 'node:child_process'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'

const PORT = 4174
const ROUTES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['/', '/en/', '/works/iskaypet/']
const BUDGET = {
  scores: { performance: 0.95, accessibility: 1, 'best-practices': 1, seo: 1 },
  // 2.5 s is the goal (measured 1.7 s in production); CI runners are slower and noisier, so the gate is looser.
  lcpMs: 3500,
  cls: 0.1,
  tbtMs: 200,
  scriptKb: 400,
  imageKb: 600,
}

const server = spawn('node', ['tools/serve-dist.mjs', String(PORT)], { stdio: 'ignore' })
await new Promise((resolve) => setTimeout(resolve, 1000))
const chrome = await launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless=new', '--no-sandbox'],
})

const RUNS = 3
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

async function measure(route) {
  const { lhr } = await lighthouse(`http://127.0.0.1:${PORT}${route}`, {
    port: chrome.port,
    output: 'json',
    onlyCategories: Object.keys(BUDGET.scores),
  })
  const audit = (id) => lhr.audits[id].numericValue
  const kb = (type) =>
    (lhr.audits['resource-summary'].details.items.find((item) => item.resourceType === type)
      ?.transferSize ?? 0) / 1024
  return {
    ...Object.fromEntries(Object.keys(BUDGET.scores).map((id) => [id, lhr.categories[id].score])),
    lcpMs: audit('largest-contentful-paint'),
    cls: audit('cumulative-layout-shift'),
    tbtMs: audit('total-blocking-time'),
    scriptKb: kb('script'),
    imageKb: kb('image'),
  }
}

const failures = []
try {
  for (const route of ROUTES) {
    const runs = []
    // Lighthouse occasionally records no LCP on a slow runner (score null): discard those runs and retry.
    for (let attempt = 0; runs.length < RUNS && attempt < RUNS * 3; attempt++) {
      const run = await measure(route)
      if (run.performance !== null && Number.isFinite(run.lcpMs)) runs.push(run)
    }
    if (runs.length < RUNS)
      failures.push(`${route}: only ${runs.length} valid Lighthouse runs of ${RUNS}`)
    if (!runs.length) continue
    const measured = Object.fromEntries(
      Object.keys(runs[0]).map((id) => [id, median(runs.map((run) => run[id]))]),
    )
    console.log(
      route.padEnd(20),
      JSON.stringify(measured, (_, v) => (typeof v === 'number' ? +v.toFixed(3) : v)),
    )
    for (const [id, min] of Object.entries(BUDGET.scores)) {
      if (measured[id] < min) failures.push(`${route}: ${id} ${measured[id]} < ${min}`)
    }
    for (const id of ['lcpMs', 'cls', 'tbtMs', 'scriptKb', 'imageKb']) {
      if (measured[id] > BUDGET[id])
        failures.push(`${route}: ${id} ${measured[id].toFixed(1)} > ${BUDGET[id]}`)
    }
  }
} finally {
  await chrome.kill()
  server.kill()
}

if (failures.length) {
  console.error(`\nBudget exceeded:\n- ${failures.join('\n- ')}`)
  process.exit(1)
}
console.log('\nBudget respected.')
