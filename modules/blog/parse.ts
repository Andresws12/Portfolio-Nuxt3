import { Marked, type RendererObject } from 'marked'
import type { PostLocale, PostMeta } from '../../shared/types/blog'

const LOCALES: PostLocale[] = ['es', 'en']
const WORDS_PER_MINUTE = 200
const DAY = /^\d{4}-\d{2}-\d{2}$/
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
// The same limits the generated HTML is tested against (ADR 0005).
const LENGTHS = { title: [10, 60], description: [70, 155] } as const

/** `Título de sección` → `titulo-de-seccion`, for heading anchors. */
export const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const renderer: RendererObject = {
  heading({ tokens, depth }) {
    if (depth === 1) throw new Error('the title is the only h1: start headings at ##')
    const html = this.parser.parseInline(tokens)
    return `<h${depth} id="${slugify(html.replace(/<[^>]+>/g, ''))}">${html}</h${depth}>\n`
  },
  image() {
    throw new Error('images are not supported yet: they need width and height (ADR 0009)')
  },
}
const markdown = new Marked({ gfm: true, renderer })

function frontMatter(source: string) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, '\n'))
  if (!match) throw new Error('missing front matter (--- … ---)')
  const fields = Object.fromEntries(
    match[1]!.split('\n').map((line) => {
      const colon = line.indexOf(':')
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    }),
  )
  return { fields, body: match[2]! }
}

function checked(fields: Record<string, string>) {
  for (const [key, [min, max]] of Object.entries(LENGTHS)) {
    const length = (fields[key] ?? '').length
    if (length < min || length > max) {
      throw new Error(`${key} has ${length} characters; it needs ${min} to ${max}`)
    }
  }
  if (!SLUG.test(fields.slug ?? '')) throw new Error('slug must be lowercase words joined by -')
  for (const key of ['date', 'updated']) {
    if (fields[key] && !DAY.test(fields[key])) throw new Error(`${key} must be YYYY-MM-DD`)
  }
  if (!fields.date) throw new Error('date is required')
  if ((fields.updated ?? fields.date) < fields.date) throw new Error('updated is before date')
  return fields
}

/** Reads `content/blog/<id>/<locale>.md`; throws (and so fails the build) on anything that would hurt SEO. */
export function parsePost(source: string, file: string): { meta: PostMeta; html: string } {
  const [id = '', name = ''] = file.replace(/\\/g, '/').split('/').slice(-2)
  const locale = name.replace(/\.md$/, '') as PostLocale
  try {
    if (!LOCALES.includes(locale))
      throw new Error(`file name must be ${LOCALES.join('.md or ')}.md`)
    const { fields, body } = frontMatter(source)
    const { title, description, slug, date, updated, tags = '' } = checked(fields)
    const html = markdown.parse(body, { async: false })
    const words = body.split(/\s+/).filter(Boolean).length
    return {
      meta: {
        id,
        locale,
        slug: slug!,
        title: title!,
        description: description!,
        date: date!,
        updated: updated ?? date!,
        tags: tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      },
      html,
    }
  } catch (error) {
    throw new Error(`${id}/${name}: ${(error as Error).message}`, { cause: error })
  }
}
