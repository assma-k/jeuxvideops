import { expect, test } from 'vitest';
import { getRange, inFront, RANGE_MELEE, RANGE_FAR } from './ai.js';

test('melee', () => {
    //enemie assez proche pour attaquer
  const enemy = { position: { x: 0, y: 0, z: 0 } };
  const target = { position: { x: 10, y: 0, z: 0 } };
  
  expect(getRange(enemy, target)).toBe(RANGE_MELEE);
});

test('loin', () => {
    //cible trop loin donc attente
  const enemy = { position: { x: 0, y: 0, z: 0 } };
  const target = { position: { x: 2000, y: 0, z: 0 } };
  
  expect(getRange(enemy, target)).toBe(RANGE_FAR);
});

test('ia_voit_devant_elle', () => {
  const enemy = { 
    position: { x: 0, y: 0, z: 0 },
    quaternion: { x: 0, y: 0, z: 0, w: 1 } 
  };
  // On place la cible bien en face sur l'axe Z
  const target = { position: { x: 0, y: 0, z: 100 } };
  
  // On vérifie que c'est VRAI
  expect(inFront(enemy, target)).toBe(true);
});