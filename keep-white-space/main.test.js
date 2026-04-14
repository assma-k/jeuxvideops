import { expect, test } from 'vitest';
import{Vec,getTimeStr, GAME_MAP, ENEMY_COLORS} from './main.js';

test('vec ', () =>{
  expect(new Vec(1, 2)).toEqual({x:1, y:2});

  expect(new Vec(1, 2).add(new Vec(3, 4))).toEqual({x:4, y:6});

  expect(new Vec(1, 2).mul(-2, 3)).toEqual({x:-2, y:6});

  expect(new Vec(1, 2).dot(new Vec(2, 1))).toEqual(4);

  expect(new Vec(1, 2).cross(new Vec(3, 4).mul(-2, 3))).toEqual(24);

  expect(new Vec(1, 2).dot(new Vec(1, 2).add(new Vec(new Vec(1, 2).dot(new Vec(2, 1)), new Vec(1, 2).cross(new Vec(3, 4).mul(-2, 3)))))).toEqual(57);

  expect(new Vec(1, 2).add(3)).toEqual({x:NaN, y:NaN});

  expect(new Vec(1, 1).cross(new Vec(-42, -42))).toEqual(0);
});

test('time', () =>{
  expect(getTimeStr(424242)).toBe('7:04.24');
  expect(getTimeStr(-123456)).toBe('-3:-4.-4');
});

test('Vérifie la largeur initiale', () => {
  // On vérifie que la map commence bien à 0
  expect(GAME_MAP.MAP_WIDTH).toBe(0);
});

test('Vérifie la taille des blocs', () => {
  expect(GAME_MAP.BLOCK_SIZE).toBeGreaterThanOrEqual(0);
});

test('Vérifie la liste des couleurs', () => {
  // On vérifie que le tableau des couleurs est bien chargé
  expect(ENEMY_COLORS).toContain('#ff0000'); // Le rouge doit être présent
});