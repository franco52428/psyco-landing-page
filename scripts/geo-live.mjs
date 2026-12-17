// Compara señales de la entrega sin depender de la reescritura de correos de Cloudflare.
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { sources } from './public-links.mjs';

const origin = 'https://verdme.com/';
const local = name => readFileSync('dist/' + name, 'utf8');
function metadata(html) {
  return {
    title: html.match(/<title>(.*?)<\/title>/)?.[1],
    headings: [...html.matchAll(/<h[12]\b[^>]*>(.*?)<\/h[12]>/gs)].map(m => m[1]),
    blocks: [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1])),
  };
}

export function verify(file, html, headers) {
  const expected = local(file);
  if (!file.endsWith('.html')) {
    assert.equal(html.trim(), expected.trim(), 'El contenido difiere de dist');
    return;
  }
  const url = file === 'index.html' ? origin : origin + file;
  assert.match(headers.get('content-type') || '', /^text\/html/i, 'Tipo de contenido incorrecto');
  assert.ok(!/noindex|\bnone\b/i.test(headers.get('x-robots-tag') || ''), 'Cabecera de exclusión');
  assert.ok(!/<meta[^>]+(?:noindex|content="none")/i.test(html), 'Meta de exclusión');
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), 'Revisar canónica');
  assert.deepEqual(metadata(html), metadata(expected), 'Título, encabezados o JSON-LD diferentes');
  const marker = '/acciones.json?p=';
  assert.ok(html.includes(marker), 'Falta medición');
  if (expected.includes('href="como-elegir-')) assert.ok(html.includes('href="como-elegir-'), 'Falta enlace a la guía');
  assert.ok(!/data-local-only|francisco|download-vcard/i.test(html), 'Revisar contenido interno');
}

async function inspect(file) {
  const url = origin + (file === 'index.html' ? '' : file);
  try {
    const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
    assert.equal(res.status, 200, 'HTTP ' + res.status);
    verify(file, await res.text(), res.headers);
    console.log('OK', url);
  } catch (e) {
    console.error('REVISAR', url, e.cause?.code || e.message.slice(0,120));
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = ['robots.txt', 'sitemap.xml', ...Object.keys(sources)];
  await Promise.all(files.map(inspect));
  if (!process.exitCode) console.log('Entrega pública verificada. La indexación se comprueba en cada buscador.');
}
