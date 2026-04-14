import { expect, test } from 'vitest'
import { createEnemy, advanceEnemy, Type } from './enemy';

test('ennemi mouvement verif', () => {
    const enemy = createEnemy(Type.Basic, { radius: 1000, angle: 0 } );
    advanceEnemy({ enemy, deltaTime: 1 });
    expect(enemy.position.radius).toBe(900);
});

test('ennemi age verif', () => {

  expect(createEnemy(Type.Basic, { angle: 0, radius: 1000 }).age).toBe(0);
});

test('ennemi verif type', () => {
 
  expect(createEnemy(Type.Basic, { angle: 0, radius: 1000 }).type).toBe(Type.Basic);
});
