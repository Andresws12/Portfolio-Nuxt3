/** Path of the current page in another language. A post has its own slug in each language, which
 * the i18n module cannot know, so the blog answers for its pages and the module for the rest. */
export function useAlternatePath() {
  const route = useRoute()
  const switchLocalePath = useSwitchLocalePath()
  const { translatedPath } = useBlog()

  return (locale: PostLocale) =>
    (String(route.name).startsWith('blog-slug') &&
      translatedPath(String(route.params.slug), locale)) ||
    withTrailingSlash(switchLocalePath(locale))
}
