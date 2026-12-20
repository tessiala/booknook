import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { siteConfig } from '../assets/config.js';

const data = JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url), 'utf8'));
const products = data.products;

describe('product dataset', () => {
  it('contains six products with unique identifiers', () => {
    expect(products).toHaveLength(6);
    expect(new Set(products.map((product) => product.id)).size).toBe(6);
  });

  it('has valid official URLs, prices and specifications for every product', () => {
    products.forEach((product) => {
      expect(product.officialUrl).toMatch(/^https:\/\//);
      expect(product.imageSource).toMatch(/^https:\/\//);
      expect(product.price.amount).toBeGreaterThan(0);
      expect(['EUR', 'USD']).toContain(product.price.currency);
      expect(product.priceDate).toBe('2026-12-20');
      expect(product.specs.pieces).toBeTruthy();
      expect(product.specs.time).toBeTruthy();
      expect(product.specs.difficulty).toMatch(/^[2-4]\/5$/);
      expect(product.sources.length).toBeGreaterThan(0);
    });
  });

  it('has optimized WebP images in both sizes', () => {
    products.forEach((product) => {
      expect(existsSync(new URL(`../public/images/products/${product.id}-400.webp`, import.meta.url))).toBe(true);
      expect(existsSync(new URL(`../public/images/products/${product.id}-800.webp`, import.meta.url))).toBe(true);
    });
  });
});

describe('affiliate configuration', () => {
  it('keeps affiliate links disabled by default', () => {
    expect(siteConfig.affiliate.enabled).toBe(false);
    expect(siteConfig.affiliate.amazonTag).toBe('');
    Object.values(siteConfig.affiliate.links).forEach((url) => expect(url).toBe(''));
  });

  it('has one affiliate entry per product', () => {
    expect(Object.keys(siteConfig.affiliate.links).sort()).toEqual(products.map((product) => product.id).sort());
  });
});

describe('generated pages', () => {
  it('includes every product in the comparison and pricing pages', () => {
    const comparison = readFileSync(new URL('../comparatif/index.html', import.meta.url), 'utf8');
    const pricing = readFileSync(new URL('../guide-prix/index.html', import.meta.url), 'utf8');
    products.forEach((product) => {
      expect(comparison).toContain(product.name);
      expect(pricing).toContain(product.name);
      expect(comparison).toContain(`id="${product.id}"`);
    });
  });

  it('does not contain placeholder links', () => {
    ['index.html', 'comparatif/index.html', 'guide-debutant/index.html', 'guide-prix/index.html', 'cadeaux/index.html'].forEach((path) => {
      const html = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
      expect(html).not.toContain('href="#"');
    });
  });
});

describe('crawler files', () => {
  it('lists all indexable pages in the sitemap', () => {
    const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
    const pages = ['/', '/comparatif/', '/guide-debutant/', '/guide-prix/', '/cadeaux/', '/a-propos/', '/contact/', '/mentions-legales/', '/politique-de-confidentialite/'];
    pages.forEach((page) => expect(sitemap).toContain(`https://tessiala.github.io/booknook${page}`));
    expect(sitemap).not.toContain('404');
  });

  it('allows crawlers and references the sitemap', () => {
    const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://tessiala.github.io/booknook/sitemap.xml');
  });
});
