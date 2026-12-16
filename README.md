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
- Glisser-déposer horizontal (pointeur + tactile, `Reorder` de framer-motion)
- **Plusieurs étagères** empilées, avec onglets pour passer de l'une à l'autre
- 6 fonds d'étagère (salon, chêne, nuit, coucher de soleil, forêt, néon)
- 6 book nooks insérables en plusieurs exemplaires, lueur chaude en mode rendu
- **22 objets déco** (plante, chat, dragon, lanterne…) posables sur l'étagère, déplaçables au doigt
- Mode rendu : vignettage + halo lumineux
- **Export PNG** de l'étagère (bouton 📸, image 2x)
- **Export / import JSON** de la composition complète
- **Lien de partage** : l'état est encodé en base64 dans le hash de l'URL (`#s=...`)
- Persistance automatique en `localStorage` (clé `bookshelf-studio`, migration auto du format v1)

Les images des nooks et objets sont des assets locaux (`src/assets/`).
