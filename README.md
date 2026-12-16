# 📚 Bookshelf Studio

Composez une vraie étagère : livres rangés, fond au choix, book nooks insérés
entre les livres, et un mode « rendu » pour visualiser le résultat final.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- framer-motion (`Reorder` pour le glisser-déposer tactile)
- Vitest pour les tests

## Commandes

```bash
npm install
npm run dev     # serveur de développement
npm run build   # build de production
npm test        # tests Vitest (utils couleur + tris)
```

## Fonctionnalités

- Ajout de livres (dos colorés aléatoires, tailles variées, penchant occasionnel)
- « Ranger » redresse les livres, tri arc-en-ciel par teinte, tri par hauteur, mélange
- Glisser-déposer horizontal (pointeur + tactile)
- 6 fonds d'étagère (salon, chêne, nuit, coucher de soleil, forêt, néon)
- 6 book nooks insérables en plusieurs exemplaires, lueur chaude en mode rendu
- Mode rendu : vignettage + halo lumineux
- Persistance automatique en `localStorage` (clé `bookshelf-studio`)

Les images des nooks et objets sont des assets locaux (`src/assets/`).
