import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const errors = [];
const basePath = '/booknook/';
const canonicalBase = 'https://tessiala.github.io/booknook/';

const walk = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});

const htmlFiles = existsSync(dist) ? walk(dist).filter((path) => path.endsWith('.html')) : [];
if (!htmlFiles.length) errors.push('No HTML files found in dist/. Run npm run build first.');

const resolveInternal = (url) => {
  if (!url.startsWith(basePath)) return null;
  const [pathAndQuery, hash = ''] = url.slice(basePath.length).split('#');
  const pathname = pathAndQuery.split('?')[0];
  const filePath = !pathname || pathname.endsWith('/') ? join(dist, pathname, 'index.html') : join(dist, pathname);
  return { filePath, hash };
};

const checkInternal = (url, sourceFile) => {
  const resolved = resolveInternal(url);
  if (!resolved) return;
  if (!existsSync(resolved.filePath)) {
    errors.push(`${relative(dist, sourceFile)}: broken internal URL ${url}`);
    return;
  }
  if (resolved.hash && resolved.filePath.endsWith('.html')) {
    const target = readFileSync(resolved.filePath, 'utf8');
    if (!target.includes(`id="${resolved.hash}"`) && !target.includes(`id='${resolved.hash}'`)) {
      errors.push(`${relative(dist, sourceFile)}: missing anchor #${resolved.hash} in ${url}`);
    }
  }
};

htmlFiles.forEach((file) => {
  const source = readFileSync(file, 'utf8');
  const name = relative(dist, file);
  const h1Count = (source.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`${name}: expected one H1, found ${h1Count}`);
  if (!source.includes('<html lang="fr"')) errors.push(`${name}: missing French lang attribute`);

  const title = source.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
  if (!title) errors.push(`${name}: missing title`);
  if (title.length > 60) errors.push(`${name}: title is ${title.length} characters (maximum 60)`);

  const description = source.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
  if (!description) errors.push(`${name}: missing meta description`);
  if (description.length > 160) errors.push(`${name}: meta description is ${description.length} characters (maximum 160)`);

  if (name === '404.html') {
    if (!source.includes('content="noindex"')) errors.push(`${name}: expected noindex`);
  } else {
    if (!source.includes('rel="canonical"')) errors.push(`${name}: missing canonical URL`);
    if (source.includes('noindex')) errors.push(`${name}: unexpected noindex`);
  }

  const jsonLdBlocks = [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  jsonLdBlocks.forEach((block, index) => {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      errors.push(`${name}: invalid JSON-LD block ${index + 1}: ${error.message}`);
    }
  });

  const images = [...source.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  images.forEach((image) => {
    if (!/alt="[^"]+"/.test(image)) errors.push(`${name}: image missing descriptive alt text`);
    if (!/width="\d+"/.test(image) || !/height="\d+"/.test(image)) errors.push(`${name}: image missing width/height`);
    if (!/\.webp(?:\s|"|$)/.test(image) && !/\.webp\s/.test(image)) errors.push(`${name}: image is not WebP`);
  });

  [...source.matchAll(/(?:href|src)="([^"]+)"/g)].forEach((match) => {
    const url = match[1];
    if (url === '#' || url === '') errors.push(`${name}: placeholder link ${url || '(empty)'}`);
    checkInternal(url, file);
  });

  [...source.matchAll(/srcset="([^"]+)"/g)].forEach((match) => {
    match[1].split(',').forEach((candidate) => {
      const url = candidate.trim().split(/\s+/)[0];
      if (url) checkInternal(url, file);
    });
  });
});

const sitemapPath = join(dist, 'sitemap.xml');
if (existsSync(sitemapPath)) {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].forEach((match) => {
    const url = match[1];
    if (!url.startsWith(canonicalBase)) errors.push(`sitemap.xml: non-canonical URL ${url}`);
    checkInternal(url.replace(canonicalBase, basePath), sitemapPath);
  });
} else {
  errors.push('dist/sitemap.xml is missing');
}

if (!existsSync(join(dist, '.nojekyll'))) errors.push('dist/.nojekyll is missing');

const robotsPath = join(dist, 'robots.txt');
if (existsSync(robotsPath)) {
  const robots = readFileSync(robotsPath, 'utf8');
  if (!robots.includes(`Sitemap: ${canonicalBase}sitemap.xml`)) errors.push('robots.txt: sitemap reference is missing or incorrect');
} else {
  errors.push('dist/robots.txt is missing');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Site check passed: ${htmlFiles.length} HTML pages, internal links, anchors, images, metadata and JSON-LD are valid.`);
