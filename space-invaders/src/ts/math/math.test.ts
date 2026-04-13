import { expect, test } from 'vitest'

import { clamp, lerp } from './math'

test('clamp', () => {
    expect(clamp(1, 10, 2)).toEqual(2);

    expect(clamp(1, 10, -12)).toEqual(1);
})

test('lerp', () => {
    expect(lerp(1, 10, 2)).toEqual(19);

    expect(lerp(1, 10, -12)).toEqual(-107);
})