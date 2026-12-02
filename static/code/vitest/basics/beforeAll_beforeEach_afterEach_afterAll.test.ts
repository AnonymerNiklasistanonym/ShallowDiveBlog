import { describe, it, expect, beforeAll, beforeEach, afterEach, afterAll } from 'vitest'

describe('shopping list', () => {
  let items: String[];

  beforeAll(() => {
    items = ['apple']; // Reset before all tests
  })

  beforeEach(() => {
    items.push('tomato'); // Add a tomato before each test
  })

  afterEach(() => {
    items.pop() // Remove the last element after each test
  })

  afterAll(() => {
    items = []; // Cleanup list (makes no sense just for the demo)
  })

  it('can add banana', () => {
    items.push('banana')
    expect(items).toHaveLength(3);
    expect(items).toEqual(['apple', 'tomato', 'banana']);
  })

  it('can add orange', () => {
    items.push('orange');
    expect(items).toHaveLength(4);
    expect(items).toEqual(['apple', 'tomato', 'tomato', 'orange']);
  })
})
