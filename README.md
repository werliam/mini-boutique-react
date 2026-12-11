[English](README.en.md)

# Mini-boutique React

Une boutique en ligne avec affichage du catalogue, détail des produits, panier persistant et gestion de navigation.

## Contexte

**Cours** : Cadriciel Web côté client (React)  
**Session** : Automne 2026  
**Établissement** : Collège Ahuntsic (AEC Programmation web)

**Travail d'équipe** : Implémentation complète par William (60%).  
**Base fournie par le prof** : Structure de base et composants partiels (40%).

## Fonctionnalités

- Page d'accueil
- Catalogue de produits
- Détail d'un produit
- Panier avec stockage local (Context API + localStorage)
- Page 404

## Technologies

- React 19
- Vite
- React Router
- Context API

## Lancer le projet

```bash
npm install
npm run dev
```

Le serveur démarre dans `code/` (le code est à la racine du dépôt).

## Structure

```
├── public/          # Fichiers statiques
├── src/
│   ├── components/  # Composants réutilisables
│   ├── context/     # PanierProvider et logique du panier
│   ├── data/        # Données des produits
│   ├── hooks/       # Hooks personnalisés
│   ├── pages/       # Pages principales (accueil, catalogue, détail, panier)
│   ├── App.jsx      # Composant principal
│   └── main.jsx     # Point d'entrée
└── index.html
```

## Licence

MIT – voir le fichier [LICENSE](LICENSE).

## Auteur

William Duplessis