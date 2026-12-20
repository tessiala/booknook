import { copyFileSync, existsSync } from 'node:fs';

const source = new URL('../public/.nojekyll', import.meta.url);
const target = new URL('../dist/.nojekyll', import.meta.url);

if (existsSync(source)) copyFileSync(source, target);
