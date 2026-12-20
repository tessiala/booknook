# TomBookNook

Site statique francophone de book nooks : comparatif de six produits, photos WebP, prix datés, guides SEO/AEO/GEO et emplacements d’affiliation.

## Stack

- HTML statique avec URLs propres
- CSS et JavaScript vanilla
- Vite pour le build multi-pages
- Vitest et un vérificateur de liens pour les contrôles
- Images WebP en 400 px et 800 px

## Commandes

```bash
npm install
npm run dev       # génère les cartes puis lance Vite
npm run generate  # régénère les cartes, tableaux et JSON-LD produits
npm test          # tests des données et de la configuration
npm run build     # build de production dans dist/
npm run check     # vérifie le build, les liens, les images et le JSON-LD
```

## Structure

```text
index.html                      Accueil
comparatif/                     Catalogue filtrable et tableau comparatif
guide-debutant/                 Guide réponse directe et montage
guide-prix/                     Prix datés et coût total
cadeaux/                        Usages et idées cadeaux
a-propos/                       Autorité et méthode éditoriale
contact/                        Contact via GitHub Issues
mentions-legales/               Mentions légales et divulgation affiliée
politique-de-confidentialite/   Confidentialité
404.html                        Page 404 personnalisée
assets/config.js                Configuration de l’affiliation
assets/main.js                  Navigation, filtres et activation affiliée
data/products.json              Source unique des produits
scripts/generate.mjs            Génération des composants produits
scripts/check-site.mjs          Vérification du build
public/                         Images, robots.txt, sitemap.xml, llms.txt
```

## Activer l’affiliation

1. Créez un compte Amazon Associates et obtenez votre tag.
2. Récupérez les URLs de produits déjà taguées pour chaque identifiant de `data/products.json`.
3. Dans `assets/config.js`, renseignez `amazonTag`, collez chaque URL dans `links` et passez `enabled` à `true`.
4. Complétez l’identité juridique dans `mentions-legales/index.html` et mettez à jour la politique de confidentialité si des cookies publicitaires sont utilisés.
5. Exécutez `npm run build && npm run check`.

Les boutons restent désactivés tant que `enabled` est `false` ou que l’URL du produit est vide. Les liens activés utilisent `rel="sponsored nofollow noopener"` et affichent la mention « Lien affilié ».

## Contenu et images

Les prix, disponibilités et caractéristiques ont été relevés le 20/12/2026 sur les fiches officielles des produits. Les images sont des photos des fabricants ou distributeurs, utilisées avec leur source citée ; elles ne sont pas présentées comme des images CC0. Voir `docs/image-sources.md`.

## SEO, AEO et GEO

- HTML statique crawlable sans JavaScript
- URLs propres, canonicals et domaine unique
- `robots.txt`, `sitemap.xml` et `llms.txt`
- JSON-LD Organization, WebSite, Article, FAQPage, BreadcrumbList et Product
- Open Graph et Twitter Cards
- Images WebP avec dimensions, lazy-loading et srcset
- Navigation mobile, filtres et page 404 accessible
- Aucun `noindex` accidentel ; seule la page 404 est exclue

Le détail de la checklist est dans `docs/seo-aeo-geo-checklist.md`.

## Déploiement

Le workflow GitHub Actions publie `dist/` sur GitHub Pages après `main`. La base d’URL est `/booknook/`.

Si vous utilisez un domaine personnalisé, mettez à jour l’URL du site dans `data/products.json`, les canonicals, les métadonnées Open Graph, `robots.txt`, `sitemap.xml`, `llms.txt` et la base Vite.
