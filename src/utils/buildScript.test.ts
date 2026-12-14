import { describe, expect, it } from 'vitest'
import { buildScript } from './buildScript'

describe('buildScript', () => {
  it('finds the hashed script of a build', () => {
    expect(buildScript('<script type="module" crossorigin src="/assets/index-WEUWA8f4.js"></script>')).toBe('/assets/index-WEUWA8f4.js')
    expect(buildScript('<script type="module" src="/assets/index-a_b-C1.js"></script>')).toBe('/assets/index-a_b-C1.js')
  })
  it('gives null for other pages', () => {
    expect(buildScript('<h1>429 Too Many Requests</h1>')).toBeNull()
  })
})
