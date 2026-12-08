// Inserta el HTML de React en index.html (Google y los navegadores ven todo sin esperar JS)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outDir = path.resolve(process.argv[2] || 'dist');
const { render, head } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);
const file = path.join(outDir, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const assets = fs.readdirSync(path.join(outDir, 'assets'));
const preload = ['fraunces-latin-soft-normal', 'manrope-latin-wght-normal']
  .map((n) => assets.find((f) => f.startsWith(n) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="${process.env.VITE_PREVIEW ? './' : '/'}assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');
html = html.replace('<!--app-head-->', preload + '\n    ' + head()).replace('<!--app-html-->', render());
fs.writeFileSync(file, html);
fs.rmSync(path.resolve('.ssr'), { recursive: true, force: true });
console.log('prerender ok →', path.relative(process.cwd(), file), `(${(html.length / 1024).toFixed(1)} KB)`);
