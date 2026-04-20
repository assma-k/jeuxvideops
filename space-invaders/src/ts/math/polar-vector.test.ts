import { expect, test } from 'vitest'
import { distance, toVector } from './polar-vector'

test('distance', () => {
    expect(distance({ angle: 5, radius: 50 }, { angle: 10, radius: 100 })).toBeCloseTo(98.30248290540649);

    expect(distance({ angle: 5, radius: 50 }, { angle: -10, radius: 100 })).toBeCloseTo(141.76346189546945);
})

// test('toVector', () => {
  //  const res = toVector({ angle: 5, radius: 50 }, { angle: 10, radius: 100 });
    
  //  expect(res.x).toBeCloseTo(14.183109273161312, 10); // 10 = jusqu'a 10 decimale apres virgules
 //   expect(res.y).toBeCloseTo(-47.946213733156924, 10);
// });