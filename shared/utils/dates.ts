/** Whole calendar months from `start` to `end` (UTC, day of month ignored); never negative. */
export function monthsBetween(start: string, end: string): number {
  const from = new Date(start)
  const to = new Date(end)
  const months =
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth())
  return Math.max(0, months)
}

export function splitMonths(total: number): { years: number; months: number } {
  return { years: Math.floor(total / 12), months: total % 12 }
}

/** «Nov 2021» / «Nov 2021» in the given locale, capitalised, independent of the machine's time zone. */
export function formatMonthYear(date: string, locale: string): string {
  const text = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(date))
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** «18 de diciembre de 2026» / «December 18, 2026» in the given locale, independent of the machine's time zone. */
export function formatDay(date: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(date),
  )
}
