import { describe, expect, it } from 'vitest'
import { buildFeed } from './feed'
import { parsePost, slugify } from './parse'

const FILE = '/repo/content/blog/first-post/es.md'
const post = (
  overrides: Record<string, string> = {},
  body = 'Hola.\n\n## Una sección\n\nTexto.',
) => {
  const fields = {
    title: 'Un título de prueba',
    description: 'Una descripción de prueba que tiene la longitud mínima que pide el validador.',
    slug: 'un-titulo-de-prueba',
    date: '2026-12-18',
    tags: 'IA, Nuxt',
    ...overrides,
  }
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`)
  return `---\n${lines.join('\n')}\n---\n\n${body}\n`
}

describe('parsePost', () => {
  it('reads the front matter and takes id and language from the path', () => {
    const { meta } = parsePost(post(), FILE)
    expect(meta).toMatchObject({
      id: 'first-post',
      locale: 'es',
      slug: 'un-titulo-de-prueba',
      date: '2026-12-18',
      updated: '2026-12-18',
      tags: ['IA', 'Nuxt'],
      minutes: 1,
    })
  })

  it('renders Markdown with anchors on the headings', () => {
    expect(parsePost(post(), FILE).html).toContain('<h2 id="una-seccion">Una sección</h2>')
  })

  it.each([
    ['a title over 60 characters', { title: 'x'.repeat(61) }],
    ['a description under 70 characters', { description: 'Corta.' }],
    ['a slug with capitals or accents', { slug: 'Título' }],
    ['a date that is not a day', { date: '18/12/2026' }],
    ['an update before the publication', { updated: '2026-12-01' }],
  ])('rejects %s', (_case, overrides) => {
    expect(() => parsePost(post(overrides), FILE)).toThrow(/first-post\/es\.md/)
  })

  it('rejects a second h1 and images without dimensions', () => {
    expect(() => parsePost(post({}, '# Otro título'), FILE)).toThrow(/only h1/)
    expect(() => parsePost(post({}, '![alt](/img/x.webp)'), FILE)).toThrow(/images/)
  })

  it('rejects a file that is not a language', () => {
    expect(() => parsePost(post(), FILE.replace('es.md', 'fr.md'))).toThrow(/es\.md or en\.md/)
  })
})

describe('slugify', () => {
  it('drops accents and punctuation', () => {
    expect(slugify('¿Qué mejoró y qué no?')).toBe('que-mejoro-y-que-no')
  })
})

describe('buildFeed', () => {
  it('lists the posts of one language with absolute links', () => {
    const { meta } = parsePost(post(), FILE)
    const site = { url: 'https://example.com/', name: 'A & B' }
    const feed = buildFeed([meta, { ...meta, locale: 'en', slug: 'a-test-title' }], 'en', site)
    expect(feed).toContain('<link>https://example.com/en/blog/a-test-title/</link>')
    expect(feed).not.toContain('un-titulo-de-prueba')
    expect(feed).toContain('A &amp; B')
  })
})
