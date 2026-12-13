# Sillage Paris

> Projet de groupe réalisé dans le cadre du cours **Framework Tailwind CSS**.

## Présentation

**Sillage Paris** est la maquette d'un site e-commerce de parfums en ligne, réalisée avec React, TypeScript et Tailwind CSS v4.

Le site permet de découvrir une sélection de parfums, de consulter le détail de chaque produit (notes olfactives, contenances, prix) et de créer un compte client. L'interface s'adapte aux mobiles, tablettes et ordinateurs.

Le site comprend :

une **page d'accueil** avec les parfums mis en avant, les nouveautés et le catalogue ;
une **page de détails** pour chaque parfum : description, notes olfactives, choix de la contenance et ajout au panier ;
des **pages de connexion et d'inscription** avec formulaires et validation des champs ;
une barre de **navigation** et un **pied de page** communs à toutes les pages ;
un **thème clair / sombre**.

Le projet répond aux exigences du sujet : design responsive, navigation fonctionnelle, composants réutilisables, formulaires avec retour visuel, états interactifs (`hover:`, `focus:`, `active:`), accessibilité de base et gestion du thème.

## Technologies utilisées

| Technologie                                                                                                                   | Version    | Rôle                                                      |
| ----------------------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------- |
| [Node.js](https://nodejs.org/)                                                                                                | 22.x (LTS) | Environnement d'exécution                                 |
| [npm](https://www.npmjs.com/)                                                                                                 | 10.x       | Gestionnaire de paquets                                   |
| [Vite](https://vite.dev/)                                                                                                     | 8.x        | Serveur de développement et build                         |
| [React](https://react.dev/)                                                                                                   | 19.x       | Bibliothèque d'interface                                  |
| [TypeScript](https://www.typescriptlang.org/)                                                                                 | 5.x        | Typage statique                                           |
| [Tailwind CSS](https://tailwindcss.com/)                                                                                      | 4.x        | Framework CSS utilitaire                                  |
| [Prettier](https://prettier.io/) + [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) | 3.x / 0.x  | Formatage du code et tri automatique des classes Tailwind |
| [ESLint](https://eslint.org/)                                                                                                 | 9.x        | Analyse statique du code                                  |

## Installation et lancement

### Prérequis

- **Node.js** version 22 ou plus récente (vérifier avec `node -v`)
- **Git**

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/babyIsk/tailwind_project_esgi.git
cd tailwind_project_esgi

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir ensuite [http://localhost:5173](http://localhost:5173) dans le navigateur.

### Scripts disponibles

| Commande         | Description                                                     |
| ---------------- | --------------------------------------------------------------- |
| `npm run dev`    | Lance le serveur de développement avec rechargement automatique |
| `npm run format` | Formate tout le code avec Prettier                              |

## Structure du projet

```
├── public/              # Fichiers statiques (favicon, icônes)
├── src/
│   ├── _components/     # Composants réutilisables sur plusieurs pages
│   │   ├── Navbar.tsx   # Barre de navigation
│   │   └── Footer.tsx   # Pied de page
│   ├── pages/           # Une page = un fichier
│   │   ├── Home.tsx           # Page d'accueil
│   │   ├── ProductDetail.tsx  # Page de détails d'un parfum
│   │   ├── Login.tsx          # Page de connexion
│   │   └── Register.tsx       # Page d'inscription
│   ├── assets/          # Images et ressources
│   ├── App.tsx          # Composant racine (navbar, footer et pages)
│   ├── main.tsx         # Point d'entrée de l'application
│   └── index.css        # Import de Tailwind et configuration du thème
├── .prettierrc.json     # Configuration Prettier
├── vite.config.ts       # Configuration Vite (plugins React et Tailwind)
└── package.json
```

## Répartition des tâches

| Membre       | Tâches                              |
| ------------ | ----------------------------------- |
| **Aurore**   | Pages de connexion et d'inscription |
| **Corentin** | Page d'accueil, navbar, footer      |
| **Babylone** | Page de détails                     |
