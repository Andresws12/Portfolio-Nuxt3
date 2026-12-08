import { works } from '~/data/works'

/** Career figures derived from the jobs; «today» is the build date, so server and client agree. */
export function useExperience() {
  const { buildDate } = useRuntimeConfig().public
  const firstDay = works.map((work) => work.start).sort()[0]!
  return { firstDay, years: splitMonths(monthsBetween(firstDay, buildDate)).years }
}
