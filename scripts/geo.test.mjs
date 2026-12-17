import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { verify } from './geo-live.mjs';
import { sources } from './public-links.mjs';

test('comparar entrega, detectar caché antigua y cabeceras de exclusión', () => {
  const headers = new Headers({'content-type':'text/html'});
  for (const file of Object.keys(sources)) {
    const html = readFileSync('dist/' + file, 'utf8');
    verify(file, html, headers);
    assert.throws(() => verify(file, html.replace('<title>', '<title>Viejo'), headers), /diferentes/);
    assert.throws(() => verify(file, html.replace('rel="canonical"', ''), headers), /canónica/);
  }
  headers.set('X-Robots-Tag', 'noindex');
  assert.throws(() => verify('index.html', '', headers), /exclusión/);
});

test('orígenes agregados, sin duplicados por señal ni salida de parámetros privados', () => {
  const head = '#Fields: date cs-method cs-uri-stem sc-status cs-uri-query cs(Referer)';
  const row = '2026-12-17\tGET\t/\t200\tutm_source=chatgpt.com&privado=1\thttps://chatgpt.com/privado';
  const input = [head, row, row.replace('utm_source','otra'), row.replace('200','404'),
    row.replaceAll('chatgpt.com','chatgpt.com.ejemplo.org'), row.replace('/\t','/privado\t')].join('\n');
  const csv = execFileSync(process.execPath, ['scripts/geo-referrals.mjs'], {input, encoding:'utf8'});
  assert.equal(csv, 'fecha_utc,pagina,origen,evidencia,solicitudes\n2026-12-17,index.html,ChatGPT,referente,1\n2026-12-17,index.html,ChatGPT,utm,1\n');
});

test('solo se ofrece el WhatsApp corporativo, sin destinatarios personales', () => {
  for (const file of [...Object.keys(sources), 'error.html']) {
    const html = readFileSync('dist/' + file, 'utf8');
    assert.doesNotMatch(html, /mailto:|tel:\+|@verdme\.com|data-phone=|data-save-contact|573116436966|573105249108/i, file);
    const links = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)];
    assert.ok(links.length, file);
    for (const [, href] of links) {
      const url = new URL(href);
      assert.equal(url.pathname, '/573156269673', file);
      const text = url.searchParams.get('text');
      assert.ok(text?.trim(), file);
      assert.doesNotMatch(text, /didier|victoria|francisco/i, file);
    }
    for (const [action] of html.matchAll(/<(a|button)\b[^>]*>[\s\S]*?<\/\1>/g)) {
      assert.doesNotMatch(action, /\b(?:didier|victoria|francisco)\b/i, file);
    }
  }
});

test('Contacto y la guía usan el mismo mensaje para solicitar una demostración', () => {
  for (const file of ['contact.html', 'como-elegir-software-para-psicologos.html']) {
    const html = readFileSync('dist/' + file, 'utf8');
    const link = html.match(/<a [^>]*href="(https:\/\/wa\.me\/[^"]*demostraci[^"]*)"/);
    assert.match(link[0], /data-action="whatsapp"/);
    assert.equal(new URL(link[1]).searchParams.get('text'), 'Hola, quiero solicitar una demostración de Verdme.');
  }
});
