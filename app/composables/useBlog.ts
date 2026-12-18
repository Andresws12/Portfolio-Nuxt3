const metas = Object.values(
  import.meta.glob<PostMeta>('~~/content/blog/*/*.md', {
    query: '?meta',
    import: 'default',
    eager: true,
  }),
)
const bodies = import.meta.glob<string>('~~/content/blog/*/*.md', { import: 'default' })

/** Posts of the active language, newest first; their HTML is loaded only by the page of each post. */
export function useBlog() {
  const { locale } = useI18n()
  const localePath = useLocalePath()

  const blogPath = computed(() => withTrailingSlash(localePath('/blog')))
  const feedPath = computed(() => `${blogPath.value}feed.xml`)

  const posts = computed(() =>
    metas
      .filter((post) => post.locale === locale.value)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((post) => ({
        ...post,
        path: `${blogPath.value}${post.slug}/`,
        dateText: formatDay(post.date, locale.value),
        updatedText: post.updated === post.date ? '' : formatDay(post.updated, locale.value),
      })),
  )

  const findPost = (slug: string) => posts.value.find((post) => post.slug === slug)

  /** Path of the post with this slug in another language; `undefined` when the slug is not a post. */
  const translatedPath = (slug: string, target: PostLocale) => {
    const id = findPost(slug)?.id
    const twin = metas.find((post) => post.id === id && post.locale === target)
    return twin && withTrailingSlash(localePath(`/blog/${twin.slug}`, target))
  }

  const loadBody = (post: Pick<PostMeta, 'id' | 'locale'>) => {
    const key = Object.keys(bodies).find((path) => path.endsWith(`/${post.id}/${post.locale}.md`))
    return bodies[key!]!()
  }

  return { posts, blogPath, feedPath, findPost, translatedPath, loadBody }
}
