import { technologies } from '~/data/technologies'
import { works as worksData } from '~/data/works'

export function useWorks() {
  const { t, locale } = useI18n()
  const localePath = useLocalePath()
  const { buildDate } = useRuntimeConfig().public

  const duration = (start: string, end: string) => {
    const { years, months } = splitMonths(monthsBetween(start, end))
    const parts = [
      years > 0 && t('duration.years', { count: years }),
      (months > 0 || years === 0) && t('duration.months', { count: months }),
    ]
    return parts.filter(Boolean).join(' ')
  }

  const works = computed(() =>
    worksData.map((work) => {
      const text = `works.${work.id}`
      const current = work.end === null
      const endText = current
        ? t('views.home.homeWorkExperience.activeButtonText')
        : formatMonthYear(work.end!, locale.value)
      return {
        id: work.id,
        slug: work.slug,
        // Pages serves every route with a trailing slash; linking to it avoids a 308 redirect.
        path: `${localePath(`/works/${work.slug}`)}/`,
        logo: work.logo,
        logoAlt: t(`${text}.logoAlt`),
        name: t(`${text}.name`),
        role: t(`${text}.role`),
        current,
        period: `${formatMonthYear(work.start, locale.value)} - ${endText} · ${duration(work.start, work.end ?? buildDate)}`,
        technologies: work.technologies.map((id) => technologies[id]),
        pageTitle: t(`${text}.pageTitle`),
        intro: t(`${text}.intro`),
        projectsHeading: t(`${text}.projectsHeading`),
        highlights: work.highlights.map((key) => ({
          key,
          title: t(`${text}.highlights.${key}.title`),
          text: t(`${text}.highlights.${key}.text`),
        })),
        seo: {
          title: t(`${text}.seo.title`),
          description: t(`${text}.seo.description`),
          keywords: t(`${text}.seo.keywords`),
        },
      }
    }),
  )

  const findWork = (slug: string) => works.value.find((work) => work.slug === slug)

  return { works, findWork }
}
