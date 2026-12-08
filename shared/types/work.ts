export type TechId =
  'vue' | 'angular' | 'net' | 'react' | 'nextjs' | 'jquery' | 'typescript' | 'php'

export interface Technology {
  id: TechId
  name: string
  icon: string
}

export interface WorkLogo {
  src: string
  width: number
  height: number
  /** The file has a wide transparent margin, which is cropped away when drawn. */
  padded?: boolean
}

/** Language-independent data of a job; its texts live in `works.<id>` of the locales. */
export interface WorkData {
  id: string
  slug: string
  logo: WorkLogo
  /** First day of the first month, ISO `YYYY-MM-DD`. */
  start: string
  /** First day of the last month, or `null` for a current job. */
  end: string | null
  technologies: TechId[]
  /** Keys of `works.<id>.highlights`, in display order. */
  highlights: string[]
}

/** A personal project; `image` is the file name (no extension) under `public/img/projects/`. */
export interface ProjectData {
  id: string
  link: string
  image: string
}
