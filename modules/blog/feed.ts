import type { PostLocale, PostMeta } from '../../shared/types/blog'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const blogPath = (locale: PostLocale) => (locale === 'es' ? '/blog/' : `/${locale}/blog/`)

/** RSS 2.0 of the posts of one language, newest first. */
export function buildFeed(
  posts: PostMeta[],
  locale: PostLocale,
  site: { url: string; name: string },
) {
  const origin = site.url.replace(/\/$/, '')
  const home = `${origin}${blogPath(locale)}`
  const items = posts
    .filter((post) => post.locale === locale)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) =>
      [
        '<item>',
        `<title>${escape(post.title)}</title>`,
        `<link>${home}${post.slug}/</link>`,
        `<guid isPermaLink="true">${home}${post.slug}/</guid>`,
        `<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `<description>${escape(post.description)}</description>`,
        ...post.tags.map((tag) => `<category>${escape(tag)}</category>`),
        '</item>',
      ].join(''),
    )
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
    `<title>Blog - ${escape(site.name)}</title>`,
    `<link>${home}</link>`,
    `<atom:link href="${home}feed.xml" rel="self" type="application/rss+xml"/>`,
    `<description>Blog - ${escape(site.name)}</description>`,
    `<language>${locale}</language>`,
    ...items,
    '</channel></rss>',
    '',
  ].join('\n')
}
