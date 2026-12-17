import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { publicLinks, sources } from './public-links.mjs';

test('atribución fija por página, sin medición en la revisión y sin confundir soporte con ventas', () => {
  const html = '<head><title>Verdme</title><meta name="description" content="Prueba"></head><body><a href="https://app.verdme.com/signup">Cuenta</a>' +
    '<a href="https://wa.me/573156269673?text=Necesito%20ayuda">Soporte</a></body>';
  assert.equal(new Set(Object.values(sources)).size, 8);
  for (const [file, id] of Object.entries(sources)) {
    const result = publicLinks(file, html, false);
    assert.ok(result.includes('utm_content=' + id + '"'));
    assert.doesNotMatch(result, /data-action="whatsapp"|location.search|document.cookie/);
    assert.doesNotMatch(publicLinks(file, html, true), /acciones.json/);
  }
  assert.equal(publicLinks('error.html', html, false), html);
});

test('el resumen diario de clics excluye valores desconocidos y columnas de visitantes', () => {
  const row = '2026-12-16\tGET\t/acciones.json\t200\tprivado\tp=p3&a=registro';
  const input = ['#Fields: date cs-method cs-uri-stem sc-status c-ip cs-uri-query',
    row, row, row + '&nombre=privado', row.replace('p3', 'p8'), row.replace('200','404')].join('\n');
  const result = execFileSync(process.execPath, ['scripts/clicks.mjs'], { input, encoding: 'utf8' });
  assert.equal(result, 'fecha_utc,pagina,accion,clics\n2026-12-16,agenda-para-psicologos.html,registro,2\n');
});
