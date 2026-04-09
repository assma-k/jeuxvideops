import { expect, test } from 'vitest'
import{vec,getTimeStr} from './main.js'

test('vec 1', () =>{
    expect(new vec(1, 2)).toEqual({x:1, y:2})
})