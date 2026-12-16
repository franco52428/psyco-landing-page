import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { topics } from '../pages/topics.mjs';
import { checkCoverage } from './coverage.mjs';
import { renderPages } from './pages.mjs';

const source = readFileSync('index.html', 'utf8');
const preview = renderPages(source, true);
const published = renderPages(source, false);

test('la revisión completa y la compilación pública conservan los contenidos', () => {
  checkCoverage(preview, true);
  checkCoverage(published, false);
});

for (const [block, expected] of [
  [/<div class="payment-methods">[\s\S]*?<\/div>/, /Faltan medios de pago/],
  [/<article id="plan-equipos"[\s\S]*?<\/article>/, /Ambos planes a la vista|falta «Equipos»/],
]) {
  test('detecta contenido de portada relegado a un desplegable · ' + expected.source, () => {
    const changed = preview['index.html'].replace(block, '<details><summary>Ver más</summary>$&</details>');
    assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), expected);
  });
}

test('el enlace del menú no sustituye al de preguntas frecuentes', () => {
  const changed = preview['index.html'].replace('href="agenda-para-psicologos.html">agenda de citas', '');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /#preguntas debe enlazar a agenda/);
});

for (const [key, missing, expected] of [
  ['historia', 'hija Ana', /hija Ana/],
  ['historia', /<section class="shell record"[\s\S]*?<\/section>/, /Falta el expediente/],
  ['historia', 'consultar, generar y descargar', /Expediente/],
  ['historia', 'id="detalle"', /falta la explicación/],
  ['agenda', 'sin próxima sesión', /sin próxima sesión/],
  ['centros', /licencias contratadas/g, /licencias contratadas/],
  ['cobros', 'URL de eventos', /URL de eventos/],
  ['cobros', '<li>Nequi</li>', /medios de pago/],
  ['rda', /<li data-rda="antecedentes">[\s\S]*?<\/li>/, /Grupos de RDA/],
  ['rda', 'fecha de inicio', /RDA · diagnosticos/],
  ['rda', 'rel="canonical"', /canónica/],
  ['rda', /<summary>Leer el recorrido<\/summary>/, /versión sin JS/],
]) {
  test('detecta pérdida en ' + key + ' · ' + expected.source, () => {
    const { file } = topics.find(t => t.example === key);
    const changed = preview[file].replace(missing, '');
    assert.notEqual(changed, preview[file], 'Actualizar el caso de prueba si cambió la redacción');
    assert.throws(() => checkCoverage({ ...preview, [file]: changed }, true), expected);
  });
}

test('detecta si la guía pública de RDA vuelve a tener noindex', () => {
  const { file } = topics.find(t => t.example === 'rda');
  const blocked = published[file].replace('</head>', '<meta name="robots" content="noindex"></head>');
  assert.throws(() => checkCoverage({ ...published, [file]: blocked }, false), /noindex/);
});

test('las funciones del equipo deben figurar en la guía y las preguntas', () => {
  const changed = preview['index.html'].replace('Una agenda para todo el equipo', '');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Una agenda para todo el equipo/);
});

test('la visita de RDA sigue disponible desde la portada', () => {
  const changed = preview['index.html'].replace(/(id="datos-rda"[\s\S]*?)class="cycle-map topic-map"/, '$1');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /gráfico de RDA/);
});

test('la guía de Centros conserva las funciones de la pregunta de equipo', () => {
  const { file } = topics.find(t => t.example === 'centros');
  const changed = preview[file].replace('Una agenda para todo el equipo', '');
  assert.throws(() => checkCoverage({ ...preview, [file]: changed }, true), /Faltan funciones del equipo/);
});

test('el botón de cobros se mantiene junto al texto', () => {
  const changed = preview['index.html'].replace('class="action" href="cobros-para-psicologos.html"', '');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Botón de cobros junto al texto/);
});
