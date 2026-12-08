import { describe, expect, it } from 'vitest'
import en from './en.json'
import es from './es.json'

const leaves = (value: unknown, prefix = ''): string[] =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => leaves(child, `${prefix}${key}.`))
    : [prefix.slice(0, -1)]

describe('locales', () => {
  it('have the same keys in every language', () => {
    expect(leaves(en).sort()).toEqual(leaves(es).sort())
  })

  it('have no empty messages', () => {
    for (const messages of [es, en]) {
      const empty = leaves(messages).filter((key) => {
        const text = key.split('.').reduce<unknown>((node, part) => (node as never)[part], messages)
        return typeof text !== 'string' || text.trim() === ''
      })
      expect(empty).toEqual([])
    }
  })
})
