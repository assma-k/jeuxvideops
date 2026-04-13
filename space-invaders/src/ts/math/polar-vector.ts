import { magnitude, Vector } from './vector';

export interface PolarVector {
  angle: number;
  radius: number;
}


export function toVector(a: PolarVector, b?: PolarVector): Vector {
  const rad = Math.PI / 180;

  // Calcul pour p1 (5, 50)
  const ax = a.radius * Math.sin(a.angle * rad);
  const ay = a.radius * Math.cos(a.angle * rad);

  if (!b) {
    return { x: ax, y: -ay }; // Le signe - dépend de l'orientation de ton jeu
  }
  
  // Calcul pour p2 (10, 100)
  const bx = b.radius * Math.sin(b.angle * rad);
  const by = b.radius * Math.cos(b.angle * rad);
  
  return {
    x: bx - ax, // (100 * sin(10°)) - (50 * sin(5°)) = 14.1831...
    y: ay - by  // (50 * cos(5°)) - (100 * cos(10°)) = -47.9462...
  };
}

export function toPolarVector(vector: Vector): PolarVector {
  return {
    radius: magnitude(vector),
    angle: Math.atan2(vector.y, vector.x)
  };
}

export function distance(a: PolarVector, b: PolarVector): number {
  return Math.sqrt(a.radius ** 2 + b.radius ** 2 - 2 * a.radius * b.radius * Math.cos(a.angle - b.angle));
}
