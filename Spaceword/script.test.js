import { expect, test } from 'vitest'

import {getRandomInt, rectIntersect, circleIntersect, timeToString} from './script.js'

test('getRandomInt', () => {
    expect(getRandomInt(-42, 42)< 43).toBe(true);

    expect(getRandomInt(42, 42)).toEqual(42);
})

test('rectIntersect', () => {
    expect(rectIntersect(1, 1, 2, 1, 4, 1, 1, 2)).toBe(false);

    expect(rectIntersect(1, 1, 5, 2, 4, 1, 1, 2)).toBe(true);
})

test('circleIntersect', () => {
    expect(circleIntersect(3, 2, 1, 6, 1, 1.5)).toBe(false);

    expect(circleIntersect(3, 2, 1, 3, -2, 4)).toBe(true);
})

test('timeToString', () => {
    expect(timeToString(123456789)).toEqual("17:36:78");

    expect(timeToString("toto")).toEqual("NaN:NaN:NaN");
})