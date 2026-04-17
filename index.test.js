import { describe, test, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom'; //simmulateur de navigateur
import fs from 'fs'; //file systeme recup text de index pour jsdom
import path from 'path';// gere le chemin du fichier peut importe le pc 

// chargement de mon index 
const html = fs.readFileSync(path.resolve(__dirname, './index.html'), 'utf8');

describe('Tests Fonctionnels - Arcade Hub', () => {
  let dom;
  let document;

  beforeEach(() => {
    // simulation navigateur via jsdom avec mon index
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  test('doit afficher le bon titre', () => {
    const h1 = document.querySelector('h1');
    expect(h1.textContent).toContain('RETRO GAMING');
  });

  test('doit afficher les 4 jeux sur la page', () => {
    // combien de balise <a> dans le index normalement 4
    const links = document.querySelectorAll('a');
    expect(links.length).toBe(4);
  });

  test('doit avoir un lien qui redirige vers Space Invaders', () => {
    const link = document.querySelector('a[href*="Space-invaders"]');
    expect(link).not.toBeNull();
  });
});