import { describe, expect, it } from 'vitest'
import { formatMonthYear, monthsBetween, splitMonths } from './dates'

describe('monthsBetween', () => {
  it('counts calendar months, ignoring the day', () => {
    expect(monthsBetween('2021-03-01', '2021-11-01')).toBe(8)
    expect(monthsBetween('2019-02-01', '2021-02-28')).toBe(24)
  })
  it('crosses year boundaries', () => {
    expect(monthsBetween('2021-11-01', '2022-02-01')).toBe(3)
  })
  it('is zero in the same month and never negative', () => {
    expect(monthsBetween('2021-03-01', '2021-03-31')).toBe(0)
    expect(monthsBetween('2022-01-01', '2021-01-01')).toBe(0)
  })
})

describe('splitMonths', () => {
  it('splits into years and remaining months', () => {
    expect(splitMonths(0)).toEqual({ years: 0, months: 0 })
    expect(splitMonths(11)).toEqual({ years: 0, months: 11 })
    expect(splitMonths(12)).toEqual({ years: 1, months: 0 })
    expect(splitMonths(29)).toEqual({ years: 2, months: 5 })
  })
})

describe('formatMonthYear', () => {
  it('formats in the requested locale and capitalises', () => {
    expect(formatMonthYear('2021-11-01', 'en-US')).toBe('Nov 2021')
    expect(formatMonthYear('2021-11-01', 'es-ES')).toMatch(/^Nov/)
  })
  it('does not shift to the previous month in negative offsets', () => {
    expect(formatMonthYear('2021-03-01', 'en-US')).toBe('Mar 2021')
  })
})
