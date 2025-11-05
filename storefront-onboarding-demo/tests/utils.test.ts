import { describe, it, expect } from 'vitest'
import { slugify, lighten } from '../lib/utils'

describe('utils', () => {
  it('slugify basics', () => {
    expect(slugify('Mi Tienda!! 123')).toBe('mi-tienda-123')
    expect(slugify('   PAN   DE   CAMPO   ')).toBe('pan-de-campo')
  })

  it('lighten returns rgb()', () => {
    const out = lighten('#000000', 0.2)
    expect(out.startsWith('rgb(')).toBe(true)
  })

  it('lighten fallback for invalid hex', () => {
    expect(lighten('invalid')).toBe('#e5e5e5')
  })
})
