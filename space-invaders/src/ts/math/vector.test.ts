import { expect, test } from 'vitest'
import { normalize, dot, add, subtract } from './vector'

test('normalize', () => {
   const norm = normalize({ x: 5, y: 50 });

   expect(norm.x).toBeCloseTo(0.09950371902099892);
   expect(norm.y).toBeCloseTo(0.9950371902099892);
})

test('dot', () => {
    expect(dot({ x: 5, y: 50 }, { x: 10, y: 100 })).toEqual(5050);
})

test('add', () => {
    expect(add({ x: 5, y: 50 }, { x: 10, y: 100 })).toEqual({x: 15, y: 150});
})

test('substract', () => {
    expect(subtract({ x: 5, y: 50 }, { x: 10, y: 100 })).toEqual({x: -5, y: -50});
})