import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const pages = [
  'index',
  'comparatif/index',
  'guide-debutant/index',
  'guide-prix/index',
  'cadeaux/index',
  'a-propos/index',
  'contact/index',
  'mentions-legales/index',
  'politique-de-confidentialite/index',
  '404'
];

export default defineConfig({
  base: '/booknook/',
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [
          page.replaceAll('/', '-'),
          fileURLToPath(new URL(`${page}.html`, import.meta.url))
        ])
      )
    }
  }
});
