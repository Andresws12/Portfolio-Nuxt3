// After `nuxt generate`: add a Content-Security-Policy to dist/_headers whose script-src
// allows only this site's scripts plus the hashes of the inline scripts found in the generated HTML.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = join(process.cwd(), 'dist')
// @nuxt/image renders this exact inline handler on every server-rendered <NuxtImg>.
const NUXT_IMG_ONERROR = "this.setAttribute('data-error', 1)"
const sha256 = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return htmlFiles(path)
    return path.endsWith('.html') ? [path] : []
  })

export function inlineScriptHashes(files) {
  const hashes = new Set()
  for (const file of files) {
    const html = readFileSync(file, 'utf8')
    for (const [, attrs, body] of html.matchAll(
      /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g,
    )) {
      if (/json/.test(attrs)) continue
      hashes.add(sha256(body))
    }
  }
  return [...hashes].sort()
}

export function buildPolicy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')} https://static.cloudflareinsights.com`,
    `script-src-attr 'unsafe-hashes' ${sha256(NUXT_IMG_ONERROR)}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ')
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!existsSync(DIST)) throw new Error('dist/ not found: run `nuxt generate` first')
  const policy = buildPolicy(inlineScriptHashes(htmlFiles(DIST)))
  const file = join(DIST, '_headers')
  const line = `  Content-Security-Policy: ${policy}`
  const headers = readFileSync(file, 'utf8')
  // Pages ignores a repeated `/*` block, so the policy goes inside the existing one.
  writeFileSync(
    file,
    /^\/\*$/m.test(headers)
      ? headers.replace(/^\/\*$/m, `/*\n${line}`)
      : `${headers}\n/*\n${line}\n`,
  )
  console.log(`CSP written to dist/_headers (${policy.length} characters)`)
}
