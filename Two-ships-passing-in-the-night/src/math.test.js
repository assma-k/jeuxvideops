import { expect, test } from "vitest";
import { randFloatSpread, mapLinear, lerp } from "./math";

test('randFloatSpread', () => {
    expect(randFloatSpread(1)<= 1).toBe(true);

    expect(randFloatSpread(1)>= -1).toBe(true);
})

test('mapLinear', () => {
    expect(mapLinear(1, 2, 3, 4, 5)).toEqual(3);

    expect(mapLinear(1, 20, 3, 40, 5)).toEqual(0.882352941176471);
})

test('lerp', () => {
    expect(lerp(1, 3, 20)).toEqual(41);

    expect(lerp(1.3, -7, 2)).toEqual(-15.3);
})
