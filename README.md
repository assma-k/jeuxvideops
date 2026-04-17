# Arcade Hub - DevOps

Ce projet automatise la livraison de jeux rétro (Space Invaders, etc.) pour garantir qualité, sécurité et rapidité.

---

## Charte & Engagements

- **Qualité** : Validation systématique via Linter (Google Style) et tests unitaires  
- **Sécurité** : Approche DevSecOps avec scan de secrets et audit des dépendances  
- **Workflow** : Travail par Issues et Pull Requests uniquement (pas de push sur `main`)  
- **Docker** : Environnement reproductible et isolé pour chaque composant  

---

## Lancement (Docker)

Pour construire et démarrer le hub de jeux :

```bash
docker compose up --build
```

 Accès local : <http://localhost:8080>

---

## Validation Locale

Avant de pousser votre code, vérifiez la conformité :

### Tests

```bash
npm run test
```

(Logique métier avec Vitest)

### Qualité

```bash
npm run lint
```

(Respect des standards JavaScript)

### Sécurité

- Scan Gitleaks pour détecter les secrets oubliés  

---

## Pipeline CI/CD (GitHub Actions)

À chaque modification, le serveur valide automatiquement :

- **Sécurité** : Scan Gitleaks & audit npm  
- **Qualité** : Vérification du style (lint)  
- **Tests** : Exécution de la suite de tests  
- **Build** : Vérification de la création de l'image Docker  
