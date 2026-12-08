// Serves dist/ the way Cloudflare Pages does: _headers, _redirects, trailing-slash redirects and a real 404.
// Usage: node tools/serve-dist.mjs [port]   (default 4173)
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'

const DIST = join(process.cwd(), 'dist')
const PORT = Number(process.argv[2] ?? 4173)
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'text/xml',
  '.txt': 'text/plain',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
}

const readOptional = (name) =>
  existsSync(join(DIST, name)) ? readFileSync(join(DIST, name), 'utf8') : ''

// The catch-all `/* /404.html 404` of Nitro is handled below as the real 404 response.
const rules = (text) =>
  text
    .split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter((parts) => parts.length >= 2 && parts[0].startsWith('/') && parts[0] !== '/*')
    .map(([from, to, status]) => ({
      pattern: new RegExp(
        `^${from
          .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
          .replace('*', '(.*)')
          .replace(':splat', '$1')}$`,
      ),
      to,
      status: Number(status ?? 301),
    }))

const redirects = rules(readOptional('_redirects'))

const globalHeaders = (() => {
  const block = readOptional('_headers')
    .split(/\n(?=\S)/)
    .find((chunk) => chunk.startsWith('/*\n'))
  return (block ?? '')
    .split('\n')
    .slice(1)
    .map((line) => line.trim())
    .filter((line) => line.includes(': '))
    .map((line) => [line.slice(0, line.indexOf(': ')), line.slice(line.indexOf(': ') + 2)])
})()

const redirectFor = (path) => {
  for (const { pattern, to, status } of redirects) {
    if (pattern.test(path))
      return { location: path.replace(pattern, to.replace(':splat', '$1')), status }
  }
  return null
}

const server = createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0])
  const send = (status, body, type = TYPES['.html'], extra = {}) => {
    for (const [name, value] of globalHeaders) res.setHeader(name, value)
    res.writeHead(status, { 'content-type': type, ...extra })
    res.end(body)
  }

  const redirect = redirectFor(path)
  if (redirect) return send(redirect.status, '', TYPES['.html'], { location: redirect.location })

  const file = normalize(join(DIST, path))
  if (!file.startsWith(DIST)) return send(403, 'forbidden')
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return send(308, '', TYPES['.html'], { location: `${path}/` })
    return send(200, readFileSync(join(file, 'index.html')))
  }
  if (existsSync(file))
    return send(200, readFileSync(file), TYPES[extname(file)] ?? 'application/octet-stream')
  return send(404, readOptional('404.html') || 'Not found')
})

server.listen(PORT, '127.0.0.1', () => console.log(`dist served at http://127.0.0.1:${PORT}`))
