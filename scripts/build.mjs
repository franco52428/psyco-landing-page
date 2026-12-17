import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { publicLinks } from './public-links.mjs';
import { renderPages } from './pages.mjs';
import { checkCoverage } from './coverage.mjs';

const checkout = '/* Checkout ilustrativo aprobado */';

function compact(code, loader) {
  const result = transformSync(code, {
    loader,
    charset: 'utf8',
    legalComments: 'inline',
    minifyWhitespace: true,
    minifyIdentifiers: loader === 'js',
    minifySyntax: loader === 'js',
  });
  if (result.warnings.length) throw new Error(result.warnings.map(w => w.text).join('\n'));
  return result.code.trim();
}

function compactStyles(css) {
  // El bloque aprobado del checkout se conserva literalmente hasta el fin del style.
  const start = css.indexOf(checkout);
  if (start === -1) return compact(css, 'css');
  return compact(css.slice(0, start), 'css') + '\n' + css.slice(start);
}

function publicPage(file, source) {
  const html = source
    .replace(/<(template|script) data-local-only\b[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/<style>([\s\S]*?)<\/style>/g, (_, css) => '<style>' + compactStyles(css) + '</style>')
    .replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => '<script>' + compact(js, 'js') + '</script>');
  if (/data-local-only|contacto-oculto|francisco|download-vcard/i.test(html)) {
    throw new Error('Hay contenido interno en ' + file);
  }
  return html;
}

const review = process.argv.includes('--review');
const output = review ? 'revision' : 'dist';
const read = file => readFileSync(file, 'utf8');
const home = read('index.html');
const pages = {
  'contact.html': read('contact.html'),
  'error.html': read('error.html'),
  ...renderPages(home, review),
};
const compiled = {};
for (const [file, source] of Object.entries(pages)) {
  compiled[file] = publicPage(file, publicLinks(file, source, review));
}
checkCoverage(compiled, review);
mkdirSync(output, { recursive: true });
// Extraer el símbolo de la cabecera para no mantener dos versiones de la marca.
const symbol = home.match(/<svg class="logo-icon"[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/);
if (!symbol) throw Error('Falta el símbolo de Verdme');
writeFileSync(output + '/verdme-logo.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="${symbol[1]}"><title>Verdme</title>${symbol[2]}</svg>`);
for (const [file, html] of Object.entries(compiled)) {
  writeFileSync(output + '/' + file, html);
}
for (const asset of ['favicon.ico', 'robots.txt', 'sitemap.xml', 'verdme-social.png', 'acciones.json', '0f0c80fd3c38156ae0a577f957a33e2e.txt']) {
  copyFileSync(asset, output + '/' + asset);
}
