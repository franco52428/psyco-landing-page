import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { guide } from './pages.mjs';
import { topics } from '../pages/topics.mjs';
import { tours } from '../pages/tours.mjs';
import { checkCoverage } from './coverage.mjs';

const read = file => readFileSync('dist/' + file, 'utf8');
const domain = 'https://verdme.com/';
const files = topics.filter(page => !page.draft).map(page => page.file);
const html = ['index.html', 'contact.html', 'error.html', guide.file, ...files];
const assets = ['favicon.ico', 'robots.txt', 'sitemap.xml', 'verdme-social.png', 'verdme-logo.svg', 'acciones.json', '0f0c80fd3c38156ae0a577f957a33e2e.txt'];
assert.deepEqual(readdirSync('dist').sort(), [...assets, ...html].sort());
assert.equal(read('0f0c80fd3c38156ae0a577f957a33e2e.txt'), '0f0c80fd3c38156ae0a577f957a33e2e');
checkCoverage(Object.fromEntries(html.map(file => [file, read(file)])), false);
const socialImage = readFileSync('dist/verdme-social.png');
assert.equal(socialImage.readUInt32BE(16), 1200);
assert.equal(socialImage.readUInt32BE(20), 630);
assert.deepEqual(JSON.parse(read('acciones.json')), {});
const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(sitemap.sort(), [domain, ...['contact.html', guide.file, ...files].map(file => domain + file)].sort());

for (const file of html) {
  const page = read(file);
  assert.equal((page.match(/<h1\b/g) || []).length, 1, file);
  assert.ok(page.includes('href="/favicon.ico"'), file);
  if (file !== 'error.html') {
    assert.equal(page.match(/property="og:image"/g)?.length, 1, file);
    assert.ok(page.includes('content="https://verdme.com/verdme-social.png"'), file);
    assert.ok(page.includes('content="summary_large_image"'), file);
    assert.ok(page.includes('/acciones.json?p='), file);
    assert.doesNotMatch(page, /data-action="whatsapp"[^>]*href="[^"]*(?:ayuda|soporte|Didier)/i);
  }
  assert.match(page, /data:font\/woff2;base64,/);
  assert.doesNotMatch(page, /francisco|contacto-oculto|download-vcard|data-local-only|tel:\+573156269673|WORK,VOICE:\+573156269673/i);
  for (const draft of topics.filter(topic => topic.draft)) assert.ok(!page.includes(draft.file));
  if (file === 'index.html' || files.includes(file)) {
    const nav = page.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav?.includes('Soluciones'), file);
    const solutions = nav.match(/<div class="nav-group">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(solutions, file);
    assert.deepEqual([...solutions.matchAll(/href="([^"]+)"/g)].map(match => match[1]), files, file);
    assert.equal((solutions.match(/<small>(?!undefined<|null<)[^<]*\S<\/small>/g) || []).length, files.length,
      file + ' · falta la descripción de una solución');
    assert.doesNotMatch(nav, /En la portada|href="(?:index\.html)?#(?:procesos|centros|pacientes|finanzas|datos-rda)"/i);
  }
  if (file !== 'error.html') checkIdentity(file, page);
  if (!files.includes(file)) continue;
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, file + ' · identificadores duplicados');
  for (const [, clip] of page.matchAll(/clip-path="url\(#([^)]+)\)"/g)) {
    assert.ok(ids.includes(clip), file + ' · falta el recorte de ' + clip);
  }
  const { example } = topics.find(topic => topic.file === file);
  const figure = page.match(/<figure class="clinical-network[\s\S]*?<\/figure>/)?.[0];
  assert.ok(figure, file + ' · falta el gráfico');
  if (example === 'historia') {
    assert.match(figure, /Madre e hija/);
    assert.match(figure, /Compañeros de empresa/);
  } else {
    for (const [, node, body] of figure.matchAll(/<button [^>]*data-id="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g)) {
      assert.match(body, /<svg\b/, file + ' · falta la ilustración de ' + node);
      if (node === 'agendaLaura' || node === 'agendaAndres') {
        assert.match(body, /href="#team-a0"/);
        if (node === 'agendaLaura') assert.match(body, /href="#team-a1"/);
      }
    }
  }
  const steps = Object.keys(tours[example].steps);
  const nodes = [...page.matchAll(/<(?:g|button)\b[^>]* data-id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(nodes.sort(), steps.sort(), file);
  assert.match(page, /<h2 id="tour-title">/);
  assert.match(page, /<summary>Leer el recorrido<\/summary>/);
  for (const [, pair] of page.matchAll(/data-links="([^"]+)"/g)) {
    for (const id of pair.split(' ')) assert.ok(nodes.includes(id), file + ' -> ' + id);
  }
  assert.ok(read('index.html').split('<main id="contenido">')[1].includes(`href="${file}"`), file);
  assert.ok(page.includes(`rel="canonical" href="${domain}${file}"`), file);
  assert.doesNotMatch(page, /noindex/);
  assert.ok(page.includes('class="site-footer"') && page.includes('class="nav-mobile"'));
  assert.equal(schemas(page)[0].url, domain + file);
  for (const [, href] of page.matchAll(/href="([^"]+)"/g)) {
    if (/^(https:|mailto:|\/favicon\.ico)/.test(href)) continue;
    const [target, anchor] = href.split('#');
    const destination = target && target !== file ? read(target) : page;
    if (anchor) assert.ok(destination.includes(`id="${anchor}"`), file + ' -> ' + href);
  }
}
function schemas(page) {
  return [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
}
function checkIdentity(file, page) {
  const url = domain + (file === 'index.html' ? '' : file);
  assert.deepEqual([...page.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [url], file);
  assert.doesNotMatch(page, /<meta[^>]+noindex/i);
  const blocks = schemas(page);
  const title = page.match(/<title>([^<]+)<\/title>/)[1];
  const description = page.match(/<meta name="description" content="([^"]+)"/)[1];
  const meta = (key, value) => {
    const matches = [...page.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]+)"/g)];
    assert.deepEqual(matches.filter(m => m[1] === key).map(m => m[2]), [value], file + ' ' + key);
  };
  assert.ok(page.includes('<html lang="es-CO">'));
  meta('og:url', url);
  meta('og:locale', 'es_CO');
  meta('og:site_name', 'Verdme');
  meta('og:type', file === guide.file ? 'article' : 'website');
  for (const prefix of ['og', 'twitter']) {
    meta(prefix + ':title', title);
    meta(prefix + ':description', description);
    meta(prefix + ':image', domain + 'verdme-social.png');
  }
  const org = domain + '#organizacion';
  const software = domain + '#software';
  const site = domain + '#sitio';
  if (file === 'index.html') {
    assert.deepEqual(blocks.map(b => b['@id']), [org, site, software]);
    const [organization, website, app] = blocks;
    assert.equal(organization.logo, domain + 'verdme-logo.svg');
    assert.match(read('verdme-logo.svg'), /<title>Verdme<\/title>/);
    assert.equal(app.description, description);
    assert.equal(app.inLanguage, 'es-CO');
    assert.equal(website.about['@id'], software);
    assert.equal(website.publisher['@id'], org);
    assert.equal(app.publisher['@id'], org);
    assert.equal(app.offers.url, domain + '#planes');
    const price = Number(app.offers.price).toLocaleString('es-CO');
    assert.ok(page.includes('$' + price + '</strong><span>' + app.offers.priceCurrency + ' / mes'));
    assert.ok(page.includes('href="' + guide.file + '"'));
    return;
  }
  const [node, trail] = blocks;
  assert.equal(node.description, description);
  assert.equal(node.name, title);
  assert.equal(trail['@type'], 'BreadcrumbList');
  assert.deepEqual(trail.itemListElement.map(i => [i.position, i.item]), [[1, domain], [2, url]]);
  const contact = file === 'contact.html';
  assert.equal(node['@type'], contact ? 'ContactPage' : 'WebPage');
  assert.equal(node.url, url);
  assert.equal(node.about['@id'], contact ? org : software);
  assert.equal(node.isPartOf['@id'], site);
  assert.equal(node.publisher['@id'], org);
  if (file === guide.file) {
    assert.equal(node.mainEntity.mainEntityOfPage['@id'], node['@id']);
    assert.ok(page.includes('datetime="' + node.mainEntity.datePublished + '"'));
    assert.equal(node.mainEntity.author['@id'], org);
    const article = page.split('<article class="shell comparison"')[1].split('</article>')[0];
    for (const target of files) assert.ok(article.includes('href="' + target), target);
    assert.equal((article.match(/<li><h4>/g) || []).length, 14);
    for (const term of ['RDA · HC', 'RDA si aplica', 'Ver qué debe contener', 'Ley 1090 de 2006',
      'Resolución 1995 de 1999', 'no recibe ni custodia', 'Wompi informa la aprobación']) {
      assert.ok(article.includes(term), 'Falta en la guía: ' + term);
    }
  }
}
const home = read('index.html');
for (const type of ['Organization', 'WebSite', 'SoftwareApplication']) {
  assert.ok(schemas(home).some(item => item['@type'] === type), type);
}
assert.ok(home.includes('href="contact.html"'));
assert.match(read('error.html'), /noindex/);
console.log('Salida pública, enlaces, datos estructurados y mapa verificados.');
