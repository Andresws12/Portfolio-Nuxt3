import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { addVitePlugin, defineNuxtModule } from 'nuxt/kit'
import type { PostLocale } from '../../shared/types/blog'
import { blogPath, buildFeed } from './feed'
import { parsePost } from './parse'

const LOCALES: PostLocale[] = ['es', 'en']

/** Blog posts are Markdown files turned into HTML at build time: no runtime parser, no database (ADR 0009). */
export default defineNuxtModule({
  meta: { name: 'blog' },
  setup(_options, nuxt) {
    const dir = join(nuxt.options.rootDir, 'content/blog').replace(/\\/g, '/')

    // `post.md?meta` is its front matter and `post.md` its HTML, so a list of posts never loads their bodies.
    addVitePlugin({
      name: 'blog-markdown',
      transform(source, id) {
        const [file = '', query] = id.split('?')
        if (!file.startsWith(dir) || !file.endsWith('.md')) return
        const post = parsePost(source, file)
        const value = query === 'meta' ? post.meta : post.html
        return { code: `export default ${JSON.stringify(value)}`, map: null }
      },
    })

    nuxt.hook('nitro:init', (nitro) => {
      nitro.hooks.hook('prerender:done', () => {
        const posts = readdirSync(dir).flatMap((id) =>
          readdirSync(join(dir, id))
            .filter((name) => name.endsWith('.md'))
            .map((name) => {
              const file = join(dir, id, name)
              return parsePost(readFileSync(file, 'utf8'), file).meta
            }),
        )
        const site = nuxt.options.site as { url: string; name: string }
        for (const locale of LOCALES) {
          const target = join(nitro.options.output.publicDir, blogPath(locale))
          mkdirSync(target, { recursive: true })
          writeFileSync(join(target, 'feed.xml'), buildFeed(posts, locale, site))
        }
      })
    })
  },
})
