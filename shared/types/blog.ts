export type PostLocale = 'es' | 'en'

/** Front matter of a post plus what its path gives: `content/blog/<id>/<locale>.md`. */
export interface PostMeta {
  /** Folder name: the same post in every language. */
  id: string
  locale: PostLocale
  /** URL segment, written in the language of the post. */
  slug: string
  title: string
  description: string
  /** Publication day, ISO `YYYY-MM-DD`. */
  date: string
  /** Day of the last meaningful edit; equals `date` until the post changes. */
  updated: string
  tags: string[]
  /** Reading time in whole minutes. */
  minutes: number
}
