import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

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

function publicPage(file) {
  const source = readFileSync(file, 'utf8');
  const html = source
    .replace(/<(template|script) data-local-only\b[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/<style>([\s\S]*?)<\/style>/g, (_, css) => '<style>' + compactStyles(css) + '</style>')
    .replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => '<script>' + compact(js, 'js') + '</script>');
  if (/data-local-only|contacto-oculto|francisco|download-vcard/i.test(html)) {
    throw new Error('Hay contenido interno en ' + file);
  }
  return html;
}

mkdirSync('dist', { recursive: true });
for (const page of ['index.html', 'contact.html', 'error.html']) {
  writeFileSync('dist/' + page, publicPage(page));
}
for (const asset of ['favicon.ico', 'robots.txt', 'sitemap.xml']) {
  copyFileSync(asset, 'dist/' + asset);
}
