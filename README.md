# Charte Projet - DevOps Jeux Vidéo

## 1. Vision et Objectifs

[cite_start]L'objectif est d'automatiser les processus pour livrer des jeux rétro de manière plus sûre et rapide[cite: 3, 13]. Cette charte définit les règles de rigueur imposées pour garantir :

* [cite_start]La qualité et la sécurité du code produit[cite: 12].
* [cite_start]La réduction des erreurs grâce à la détection précoce des bugs [Shift Left](cite: 23, 31).
* [cite_start]Une livraison prévisible et reproductible via Docker[cite: 27, 47].

## 2. Organisation du Travail

[cite_start]Même en développement solo, les outils de suivi sont obligatoires pour structurer le projet[cite: 38]:

* [cite_start]**Issues :** Chaque tâche, bug ou fonctionnalité doit faire l'objet d'une issue pour découper le travail[cite: 51].
* [cite_start]**Tableau de bord :** L'avancement est suivi via un GitHub Project pour générer le rapport de sprint.

## 3. Flux de Travail (Git Workflow)

* **Branches :** Le développement se fait sur des branches dédiées. Aucun "push" direct sur la branche `main`.
* [cite_start]**Pull Requests (PR) :** Le code est intégré uniquement via PR[cite: 51].
* [cite_start]**Lien Issue-PR :** Chaque PR doit mentionner l'issue qu'elle résout (ex: `Fixes #1`) et contenir une description claire des changements[cite: 52].

## 4. Automatisation CI/CD (GitHub Actions)

[cite_start]Le pipeline de CI (Intégration Continue) se déclenche sur chaque push et PR[cite: 42]. Il automatise :

* [cite_start]**Qualité :** Validation du code via un Linter configuré selon le Google JavaScript Style Guide[cite: 44].
* [cite_start]**Tests :** Exécution de 5 tests unitaires et 3 tests fonctionnels minimum[cite: 43].
* [cite_start]**Sécurité :** Audit automatique des dépendances (`npm audit`) à chaque modification[cite: 45].

## 5. Démarche DevSecOps

[cite_start]La sécurité est intégrée dès le début du cycle de développement[cite: 30]:

* [cite_start]**Gestion des Secrets :** Utilisation obligatoire des GitHub Secrets pour toutes les données sensibles [clés, mots de passe](cite: 46).
* [cite_start]**Audit :** Surveillance constante des vulnérabilités dans les dépendances[cite: 32].

## 6. Documentation et Livraison

* [cite_start]**README.md :** Doit contenir le guide de déploiement et la présentation du projet[cite: 49].
* [cite_start]**Conteneurisation :** Chaque composant dispose de son propre Dockerfile pour assurer la portabilité[cite: 47].
* [cite_start]**Promotion :** Les jeux sont mis en ligne via GitHub Pages pour être accessibles aux utilisateurs[cite: 14, 48].




