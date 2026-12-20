import { siteConfig } from './config.js';

document.documentElement.classList.add('js');

const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

if (navToggle && nav) {
  const closeNav = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  };

  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    document.body.classList.toggle('nav-open', !open);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });
}

function activateAffiliateLinks() {
  const { affiliate } = siteConfig;
  if (!affiliate.enabled) return;

  document.querySelectorAll('[data-affiliate-product]').forEach((button) => {
    const url = affiliate.links[button.dataset.affiliateProduct];
    if (!url) return;

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'sponsored nofollow noopener';
    link.className = 'button button-primary';
    link.textContent = 'Voir le prix';

    const label = document.createElement('span');
    label.className = 'affiliate-label';
    label.textContent = 'Lien affilié';
    link.append(label);
    button.replaceWith(link);
  });

  document.querySelectorAll('[data-affiliate-status]').forEach((element) => {
    element.textContent = 'Liens affiliés actifs pour les produits configurés : nous pouvons percevoir une commission, sans surcoût pour vous.';
  });
}

activateAffiliateLinks();

const filterSearch = document.querySelector('[data-filter-search]');
const filterBrand = document.querySelector('[data-filter-brand]');
const filterDifficulty = document.querySelector('[data-filter-difficulty]');
const filterSort = document.querySelector('[data-filter-sort]');
const productGrid = document.querySelector('[data-product-grid]');

if (productGrid) {
  const cards = [...productGrid.querySelectorAll('[data-product-card]')];
  const count = document.querySelector('[data-product-count]');
  const empty = document.querySelector('[data-empty-state]');
  const reset = document.querySelector('[data-filter-reset]');

  const applyFilters = () => {
    const query = filterSearch?.value.trim().toLocaleLowerCase('fr') ?? '';
    const brand = filterBrand?.value ?? '';
    const difficulty = filterDifficulty?.value ?? '';
    let visible = 0;

    cards.forEach((card) => {
      const matchesQuery = !query || card.dataset.name.toLocaleLowerCase('fr').includes(query);
      const matchesBrand = !brand || card.dataset.brand === brand;
      const matchesDifficulty = !difficulty || card.dataset.difficulty === difficulty;
      const show = matchesQuery && matchesBrand && matchesDifficulty;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (filterSort?.value === 'price-asc') {
      cards.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price)).forEach((card) => productGrid.append(card));
    } else if (filterSort?.value === 'price-desc') {
      cards.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price)).forEach((card) => productGrid.append(card));
    } else if (filterSort?.value === 'name') {
      cards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name, 'fr')).forEach((card) => productGrid.append(card));
    }

    if (count) count.textContent = `${visible} modèle${visible > 1 ? 's' : ''} affiché${visible > 1 ? 's' : ''}`;
    if (empty) empty.hidden = visible !== 0;
  };

  [filterSearch, filterBrand, filterDifficulty, filterSort].forEach((control) => {
    control?.addEventListener('input', applyFilters);
    control?.addEventListener('change', applyFilters);
  });

  reset?.addEventListener('click', () => {
    if (filterSearch) filterSearch.value = '';
    if (filterBrand) filterBrand.value = '';
    if (filterDifficulty) filterDifficulty.value = '';
    if (filterSort) filterSort.value = 'featured';
    applyFilters();
  });

  applyFilters();
}

const revealItems = document.querySelectorAll('[data-reveal]');
if (revealItems.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
