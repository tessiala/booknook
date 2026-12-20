# Checklist SEO / AEO / GEO — TomBookNook

Légende : `[x]` implémenté dans le code ou le contenu ; `[ ]` reste à faire, à mesurer ou à vérifier hors du code.

## 01. SEO technique

- [ ] HTTPS — fourni par l’hébergeur, à confirmer sur l’URL de production après déploiement.
- [x] robots.txt — `public/robots.txt`, autorise les crawlers et référence le sitemap.
- [x] sitemap.xml — `public/sitemap.xml`, URLs propres et dates de modification.
- [x] Canonical URLs — une canonical absolue par page indexable.
- [x] SEO-friendly URLs — dossiers avec `index.html` et URLs sans `.html`.
- [x] Permanent redirects — helpers dans `public/_redirects` pour les hébergeurs compatibles ; à adapter si le domaine change.
- [x] Broken links — `npm run check` vérifie les liens et ancres internes du build.
- [x] Custom 404 — `404.html` avec liens de retour.
- [x] No accidental noindex — seule la page 404 est exclue volontairement.
- [x] SSR/SSG — pages HTML statiques générées au build, contenu lisible sans JavaScript.
- [x] Mobile-friendly — CSS responsive et navigation mobile accessible.
- [x] Core Web Vitals — images WebP dimensionnées, lazy-loading, CSS/JS minifiés ; mesurer avec PageSpeed après déploiement.
- [x] Compression and caching — build minifié et règles `public/_headers` ; la compression du serveur reste à vérifier.
- [x] JavaScript and CSS bundles — Vite génère des fichiers optimisés.

## 02. SEO on-page

- [x] Unique page titles — titres distincts et courts.
- [x] Unique meta descriptions — descriptions propres à chaque page.
- [x] Clear H1 — un seul H1 par page.
- [x] Heading hierarchy — H2/H3 sémantiques.
- [x] Keyword research — requêtes françaises conversationnelles ciblées : book nook débutant, comparatif, prix, cadeau.
- [x] Search intent — pages séparées pour comparaison, montage, prix et cadeaux.
- [x] Descriptive image alt text — chaque image produit a un alt décrit.
- [x] WebP or AVIF — images produits en WebP 400/800 px.
- [x] Internal links — navigation, fiches produits, guides et pages légales reliées.
- [x] Descriptive anchor text — liens tels que « Comparer les 6 modèles » et « Guide débutant ».
- [x] Breadcrumbs — fil d’Ariane visible et BreadcrumbList JSON-LD.
- [x] JSON-LD — Organization, WebSite, Article, FAQPage, BreadcrumbList et Product.
- [x] Open Graph — métadonnées et couverture 1200×630.
- [x] X/Twitter cards — `summary_large_image` sur les pages.
- [x] Favicon — `public/favicon.svg`.

## 03. SEO off-page

- [ ] Earn high-quality backlinks — action externe continue.
- [ ] Submit to relevant directories — action externe.
- [ ] Publish useful technical articles — les guides sont prêts ; publication et promotion à faire.
- [ ] Build a consistent brand presence — à développer sur les réseaux et forums pertinents.
- [ ] Encourage genuine product reviews — à mettre en place sans incentive trompeur.
- [ ] Monitor broken backlinks — à suivre dans Search Console et les outils de backlinks.

## 04. AEO — answer-friendly content

- [x] Frequently asked questions — FAQ sur l’accueil et les guides.
- [x] Question-based headings — les guides utilisent des questions comme titres H2.
- [x] Answer immediately — chaque page commence par une réponse directe.
- [x] Concise standalone answers — réponses courtes dans les encadrés et FAQ.
- [x] Start articles with a summary — encadrés « En résumé ».
- [x] Define important terms — définition du book nook et des prix/devises.
- [x] Conversational language — ton français accessible et tutoiement.
- [x] Break down complex topics — Montage, prix total et choix par profil.
- [x] Step-by-step instructions — montage en six étapes.
- [x] Comparison tables — tableau produits et tableau des niveaux débutant.
- [x] Bullet points and numbered lists — caractéristiques, erreurs et frais.
- [x] Practical examples — modèles Rolife et CUTEBEE avec caractéristiques.
- [x] Relevant FAQs — questions d’achat, piles, colle, dimensions et prix.
- [x] Avoid unnecessary introductions — réponses directes en tête de page.
- [x] Factually accurate — sources officielles datées et dataset unique.

## 05. AEO technique

- [x] Semantic HTML — header, nav, main, article, section, table et details.
- [x] Crawlable HTML — aucune donnée produit indispensable n’est rendue uniquement par JavaScript.
- [x] Structured data — JSON-LD valide et généré depuis les données produits.
- [x] Validate structured data — `npm run check` parse chaque bloc JSON-LD.
- [x] Nosnippet restrictions — aucun `nosnippet` ajouté.
- [x] Max-snippet restrictions — aucun `max-snippet` ajouté.
- [ ] Research Google People Also Ask — à faire manuellement pour élargir les FAQ.

## 06. GEO — AI accessibility

- [x] Allow relevant AI search crawlers — `User-agent: *` avec `Allow: /`.
- [x] Googlebot accessibility — autorisé par robots.txt.
- [x] OAI-SearchBot accessibility — autorisé par robots.txt.
- [ ] CDN and firewall restrictions — à vérifier après déploiement.
- [x] Essential content readable as text — HTML statique et llms.txt.
- [x] Public pages without login — aucune page nécessitant une authentification.
- [x] Consistent canonical domain — `https://tessiala.github.io/booknook/`.
- [x] Sitemap updated — neuf URLs indexables dans le sitemap.
- [ ] Monitor crawler activity — à faire dans les logs de l’hébergeur.

## 07. GEO — authority and credibility

- [x] About page — `a-propos/`.
- [x] Contact page — `contact/` via GitHub Issues.
- [x] Author names and bios — signature « Équipe TomBookNook » et méthode éditoriale.
- [ ] Link author profiles — à ajouter si des profils personnels sont publiés.
- [x] Genuine publication dates — 20/12/2026.
- [x] Accurate modification dates — date affichée sur les articles et pages légales.
- [x] Cite authoritative sources — fiches fabricants et distributeurs.
- [ ] Link original research — aucune recherche originale publiée pour le moment.
- [ ] Publish original statistics — les chiffres actuels sont des caractéristiques produit sourcées.
- [ ] Share first-hand experiences — à ajouter après de vrais montages.
- [ ] Publish real case studies — à créer avec des exemples réels validés.
- [x] Evidence for factual claims — sources produit et date de relevé.
- [x] Consistent product information — `data/products.json` alimente les cartes, tableaux et JSON-LD.
- [ ] Earn relevant brand mentions — action externe continue.

## 08. GEO — AI-friendly product information

- [x] Explain what the product does — descriptions et résumés.
- [x] Explain who it is built for — cas d’usage par profil et niveau DIY.
- [x] Explain the problem it solves — décoration d’étagère et projet DIY.
- [x] Dedicated features page — comparatif filtrable avec caractéristiques.
- [x] Transparent pricing page — guide des prix avec devises, date et frais.
- [x] Use-case pages — page cadeaux et suggestions par univers.
- [x] Honest product comparisons — prix, difficulté, temps et dimensions sans note inventée.
- [x] Detailed documentation — guide débutant et guide des prix.
- [x] Tutorials and integration guides — montage étape par étape et vérification des dimensions.
- [x] Changelog — `CHANGELOG.md`.
- [x] Relevant schema markup — Product, Offer, ItemList et Article.
- [x] Consistent product descriptions — génération centralisée depuis le dataset.
