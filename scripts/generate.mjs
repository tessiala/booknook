import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url), 'utf8'));
const products = data.products;
const featuredIds = ['rolife-sakura-wine-alley', 'cutebee-antique-bookery-kyoto', 'rolife-librairie-tgb07'];
const siteUrl = data.site.url;

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const formatDate = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('fr-FR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC'
});

const productCard = (product) => {
  const specs = Object.values(product.specs).map((spec) => `<span>${escapeHtml(spec)}</span>`).join('');
  return `<article class="product-card" id="${product.id}" data-product-card data-name="${escapeHtml(product.name)}" data-brand="${product.brand.toLowerCase()}" data-difficulty="${product.specs.difficulty.charAt(0)}" data-price="${product.price.amount}">
  <a class="product-image-link" href="${siteUrl}comparatif/#${product.id}" aria-label="Voir ${escapeHtml(product.name)} dans le comparatif">
    <img class="product-image" src="/booknook/images/products/${product.id}-400.webp" srcset="/booknook/images/products/${product.id}-400.webp 400w, /booknook/images/products/${product.id}-800.webp 800w" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" width="400" height="400" loading="lazy" decoding="async" alt="${escapeHtml(product.imageAlt)}">
  </a>
  <div class="product-body">
    <div class="product-meta"><span class="badge">${escapeHtml(product.brand)}</span><span class="badge badge-amber">${escapeHtml(product.category)}</span></div>
    <h3><a href="${siteUrl}comparatif/#${product.id}">${escapeHtml(product.name)}</a></h3>
    <p class="product-summary">${escapeHtml(product.summary)}</p>
    <div class="product-specs">${specs}</div>
    <p class="product-price">${escapeHtml(product.price.label)}<span class="price-date">Prix officiel constaté le ${formatDate(product.priceDate)}</span></p>
    <div class="card-actions">
      <button class="button button-primary" type="button" disabled data-affiliate-product="${product.id}">Lien affilié à configurer</button>
      <a class="button button-secondary" href="${escapeHtml(product.officialUrl)}" target="_blank" rel="noopener">Source officielle</a>
    </div>
  </div>
</article>`;
};

const productRow = (product) => `<tr>
  <td><a href="${escapeHtml(product.officialUrl)}" target="_blank" rel="noopener">${escapeHtml(product.name)}</a><br><small>Source officielle</small></td>
  <td>${escapeHtml(product.brand)}</td>
  <td>${escapeHtml(product.category)}</td>
  <td>${escapeHtml(product.specs.pieces)}</td>
  <td>${escapeHtml(product.specs.time)}</td>
  <td>${escapeHtml(product.specs.difficulty)}</td>
  <td><strong>${escapeHtml(product.price.label)}</strong><br><small>Constaté le ${formatDate(product.priceDate)}</small></td>
</tr>`;

const productJsonLd = () => {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Book nooks comparés par TomBookNook',
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.officialName,
        description: product.description,
        image: `${siteUrl}images/products/${product.id}-800.webp`,
        url: product.officialUrl,
        sku: product.sku,
        brand: { '@type': 'Brand', name: product.brand },
        offers: {
          '@type': 'Offer',
          url: product.officialUrl,
          price: product.price.amount.toFixed(2),
          priceCurrency: product.price.currency,
          availability: 'https://schema.org/InStock'
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Nombre de pièces', value: product.specs.pieces },
          { '@type': 'PropertyValue', name: 'Temps de montage', value: product.specs.time },
          { '@type': 'PropertyValue', name: 'Difficulté', value: product.specs.difficulty },
          { '@type': 'PropertyValue', name: 'Dimensions assemblées', value: product.specs.size }
        ]
      }
    }))
  };
  return `<script type="application/ld+json">${JSON.stringify(itemList)}</script>`;
};

const replaceSection = (relativePath, startMarker, endMarker, content) => {
  const path = new URL(`../${relativePath}`, import.meta.url);
  const source = readFileSync(path, 'utf8');
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker);
  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Markers missing in ${relativePath}: ${startMarker}`);
  }
  const updated = `${source.slice(0, start + startMarker.length)}\n${content}\n${source.slice(end)}`;
  if (updated !== source) writeFileSync(path, updated);
};

replaceSection(
  'index.html',
  '<!-- PRODUCT_CARDS:featured:start -->',
  '<!-- PRODUCT_CARDS:featured:end -->',
  products.filter((product) => featuredIds.includes(product.id)).map(productCard).join('\n')
);
replaceSection(
  'comparatif/index.html',
  '<!-- PRODUCT_CARDS:all:start -->',
  '<!-- PRODUCT_CARDS:all:end -->',
  products.map(productCard).join('\n')
);
replaceSection(
  'comparatif/index.html',
  '<!-- PRODUCT_JSONLD:start -->',
  '<!-- PRODUCT_JSONLD:end -->',
  productJsonLd()
);
replaceSection(
  'comparatif/index.html',
  '<!-- PRODUCT_ROWS:start -->',
  '<!-- PRODUCT_ROWS:end -->',
  products.map(productRow).join('\n')
);
replaceSection(
  'guide-prix/index.html',
  '<!-- PRODUCT_ROWS:start -->',
  '<!-- PRODUCT_ROWS:end -->',
  products.map(productRow).join('\n')
);
replaceSection(
  'guide-prix/index.html',
  '<!-- PRODUCT_JSONLD:start -->',
  '<!-- PRODUCT_JSONLD:end -->',
  productJsonLd()
);
