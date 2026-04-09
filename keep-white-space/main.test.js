import { expect, test } from 'vitest'
import{Vec,getTimeStr} from './main.js'

test('vec ', () =>{
    expect(new Vec(1, 2)).toEqual({x:1, y:2});

    expect(new Vec(1, 2).add(new Vec(3, 4))).toEqual({x:4, y:6});

    expect(new Vec(1, 2).mul(-2, 3)).toEqual({x:-2, y:6});

    expect(new Vec(1, 2).dot(new Vec(2, 1))).toEqual(4);

    expect(new Vec(1, 2).cross(new Vec(3, 4).mul(-2, 3))).toEqual(24);

    expect(new Vec(1, 2).dot(new Vec(1, 2).add(new Vec(new Vec(1, 2).dot(new Vec(2, 1)), new Vec(1, 2).cross(new Vec(3, 4).mul(-2, 3)))))).toEqual(57);

    expect(new Vec(1, 2).add(3)).toEqual({x:NaN, y:NaN});

    expect(new Vec(1, 1).cross(new Vec(-42, -42))).toEqual(0);
})

test('time', () =>{
    expect(getTimeStr(424242)).toBe("7:04.24");
    expect(getTimeStr(-123456)).toBe("-3:-4.-4");
})