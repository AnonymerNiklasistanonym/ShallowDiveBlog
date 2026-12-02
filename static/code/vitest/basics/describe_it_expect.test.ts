import { describe, it, expect } from 'vitest'
import { add } from './example'

describe('add (test suite)', () => {
  it('should add two positive numbers (test case)', () => {
    expect(add(2, 3)).toBe(5)
    expect(add(3, 2), '3 + 2 should be 5 (assertion)').toBe(5)
  })
  it('should add two negative numbers (test case)', () => {
    expect(add(-2, -3)).toBe(-5)
  })
})
