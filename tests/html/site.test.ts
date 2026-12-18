import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
// @ts-expect-error plain JS build tool without types
import { inlineScriptHashes } from '../../tools/write-csp.mjs'

const DIST = join(process.cwd(), 'dist')
const ORIGIN = 'https://andres-hernandez.com'
const read = (path: string) => readFileSync(join(DIST, path), 'utf8')
const attr = (html: string, pattern: RegExp) => pattern.exec(html)?.[1] ?? ''
const decode = (text: string) => text.replace(/&amp;/g, '&').replace(/&#39;/g, "'")

const sitemapUrls = existsSync(join(DIST, '__sitemap__'))
  ? readdirSync(join(DIST, '__sitemap__'))
      .filter((file) => file.endsWith('.xml'))
      .flatMap((file) =>
        [...read(`__sitemap__/${file}`).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!),
      )
  : []

const htmlOf = (url: string) => read(`${new URL(url).pathname}index.html`)
const hreflangs = (html: string) =>
  Object.fromEntries(
    [...html.matchAll(/<link[^>]*?href="([^"]*)"[^>]*?hreflang="([^"]*)"/g)].map((m) => [
      m[2],
      m[1],
    ]),
  )
const jsonLdTypes = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap((m) => {
      const data = JSON.parse(m[1]!)
      return data['@graph'] ?? [data]
    })
    .flatMap((node: { '@type': string | string[] }) => node['@type'])

// Needs `pnpm generate` first; `pnpm test:html` does both.
describe.runIf(existsSync(join(DIST, 'index.html')))('generated HTML', () => {
  it('lists every page in the sitemap, without duplicates', () => {
    expect(sitemapUrls).toHaveLength(16)
    expect(new Set(sitemapUrls).size).toBe(sitemapUrls.length)
  })

  describe.each(sitemapUrls)('%s', (url) => {
    const html = htmlOf(url)
    const isHome = new URL(url).pathname.replace(/^\/en/, '') === '/'

    it('has one h1, a canonical to itself and the right lang', () => {
      expect(html.match(/<h1[ >]/g)).toHaveLength(1)
      expect(attr(html, /rel="canonical" href="([^"]*)"/)).toBe(url)
      expect(attr(html, /<html[^>]*lang="([^"]*)"/)).toBe(
        new URL(url).pathname.startsWith('/en') ? 'en-US' : 'es-ES',
      )
    })

    it('has a title and description within length, and is indexable', () => {
      const title = decode(attr(html, /<title>([^<]*)/))
      const description = decode(attr(html, /<meta name="description" content="([^"]*)"/))
      expect(title.length).toBeGreaterThan(10)
      expect(title.length).toBeLessThanOrEqual(60)
      expect(description.length).toBeGreaterThanOrEqual(70)
      expect(description.length).toBeLessThanOrEqual(155)
      expect(html).not.toContain('name="keywords"')
      expect(attr(html, /<meta name="robots" content="([^"]*)"/)).not.toContain('noindex')
    })

    it('has a complete and reciprocal hreflang set', () => {
      const alternates = hreflangs(html)
      expect(Object.keys(alternates).sort()).toEqual(['en', 'en-US', 'es', 'es-ES', 'x-default'])
      for (const code of ['es-ES', 'en-US']) {
        expect(sitemapUrls).toContain(alternates[code])
        expect(hreflangs(htmlOf(alternates[code]!))[code]).toBe(alternates[code])
      }
    })

    it('has Open Graph data with an image that exists', () => {
      const image = attr(html, /property="og:image" content="([^"]*)"/)
      expect(image.startsWith(`${ORIGIN}/`)).toBe(true)
      expect(image).not.toContain('//img')
      expect(existsSync(join(DIST, new URL(image).pathname))).toBe(true)
      for (const key of ['og:title', 'og:description', 'og:type', 'og:locale', 'twitter:card']) {
        expect(html).toContain(`"${key}"`)
      }
    })

    it('has the expected JSON-LD graph', () => {
      const types = jsonLdTypes(html)
      expect(types).toContain('Person')
      expect(types.includes('WebSite')).toBe(isHome)
      expect(types.includes('ProfilePage')).toBe(isHome)
      expect(types.includes('BreadcrumbList')).toBe(!isHome)
    })

    it('links only to existing pages, with trailing slash and valid fragments', () => {
      for (const [, path = ''] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) {
        if (/\.\w+$/.test(path)) {
          expect(existsSync(join(DIST, path)), path).toBe(true)
        } else {
          expect(path.endsWith('/'), `${path} needs a trailing slash`).toBe(true)
          expect(existsSync(join(DIST, path, 'index.html')), path).toBe(true)
        }
      }
      for (const [, hash = ''] of html.matchAll(/<a [^>]*href="(#[^"]+)"/g)) {
        expect(html, `fragment ${hash}`).toContain(`id="${hash.slice(1)}"`)
      }
    })

    it('marks own profile links with rel=me and no nofollow', () => {
      const anchors = html.match(/<a [^>]*>/g) ?? []
      expect(anchors.filter((tag) => tag.includes('nofollow'))).toEqual([])
      expect(
        anchors.filter(
          (tag) =>
            /href="https:\/\/(github\.com\/Andresws12|www\.linkedin\.com\/in\/andreshernandez1995)\/?"/.test(
              tag,
            ) && !/rel="me /.test(tag),
        ),
      ).toEqual([])
    })
  })

  it('has unique titles and descriptions', () => {
    const titles = sitemapUrls.map((url) => attr(htmlOf(url), /<title>([^<]*)/))
    const descriptions = sitemapUrls.map((url) =>
      attr(htmlOf(url), /name="description" content="([^"]*)"/),
    )
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
  })

  it('allows every inline script through the Content-Security-Policy', () => {
    const headers = read('_headers')
    const hashes: string[] = inlineScriptHashes(
      sitemapUrls.map((url) => join(DIST, new URL(url).pathname, 'index.html')),
    )
    expect(hashes.length).toBeGreaterThan(0)
    for (const hash of hashes) expect(headers).toContain(hash)
    expect(headers).toMatch(/frame-ancestors 'none'/)
    expect(headers).toMatch(/strict-transport-security/i)
  })
})
