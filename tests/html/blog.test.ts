import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const DIST = join(process.cwd(), 'dist')
const ORIGIN = 'https://andres-hernandez.com'
// Empty without a build: `describe.each` runs its body even when the suite is skipped.
const BLOGS = existsSync(join(DIST, 'blog/index.html')) ? ['/blog/', '/en/blog/'] : []
const read = (path: string) => readFileSync(join(DIST, path), 'utf8')
const postPaths = (blog: string) =>
  readdirSync(join(DIST, blog), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `${blog}${entry.name}/`)
const graph = (html: string) =>
  JSON.parse(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s.exec(html)![1]!)[
    '@graph'
  ] as Record<string, unknown>[]
const typed = (html: string, type: string) =>
  graph(html).find((node) => [node['@type']].flat().includes(type))

// Needs `pnpm generate` first; `pnpm test:html` does both.
describe.runIf(BLOGS.length)('generated blog', () => {
  describe.each(BLOGS)('%s', (blog) => {
    const index = read(`${blog}index.html`)
    const posts = postPaths(blog)

    it('links every post from the blog page, the home page and the feed', () => {
      const home = read(`${blog.replace('blog/', '')}index.html`)
      const feed = read(`${blog}feed.xml`)
      expect(posts.length).toBeGreaterThan(0)
      for (const path of posts) {
        expect(index).toContain(`href="${path}"`)
        expect(feed).toContain(`<link>${ORIGIN}${path}</link>`)
      }
      expect(home).toContain(`href="${blog}"`)
      expect(index).toContain(`type="application/rss+xml"`)
      expect(typed(index, 'CollectionPage')).toBeDefined()
    })

    it.each(posts)('%s is a BlogPosting with full dates, author and article tags', (path) => {
      const html = read(`${path}index.html`)
      const article = typed(html, 'BlogPosting')!
      const zoned = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/
      expect(article.headline).toBe(/<h1[^>]*>([^<]*)</.exec(html)![1])
      expect(article.datePublished).toMatch(zoned)
      expect(article.dateModified).toMatch(zoned)
      expect(article.author).toEqual({ '@id': `${ORIGIN}/#identity` })
      expect(article.inLanguage).toBe(blog === '/blog/' ? 'es-ES' : 'en-US')
      expect(html).toContain('property="og:type" content="article"')
      expect(html).toContain('property="article:published_time"')
      expect(html).toMatch(/<time datetime="\d{4}-\d{2}-\d{2}"/)
    })

    it.each(posts)('%s has a slug of its own in the other language', (path) => {
      const other = blog === '/blog/' ? 'en-US' : 'es-ES'
      const html = read(`${path}index.html`)
      const alternate = new RegExp(`href="${ORIGIN}([^"]*)" hreflang="${other}"`).exec(html)![1]!
      expect(alternate.split('/').at(-2)).not.toBe(path.split('/').at(-2))
      expect(html).toContain(`href="${alternate}" lang=`)
    })
  })
})
