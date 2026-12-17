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
  for (const pages of [preview, published]) {
    for (const [file, html] of Object.entries(pages)) {
      if (html.includes('class="tour-dialog"')) {
        assert.match(html, /class="tour-zoom"><\/div>\s*<\/div>\s*<p class="zoom-caption" aria-live="polite"/, file);
      }
      assert.doesNotMatch(html.split('<body').pop(), /(?:datos(?: son)?|ejemplo) fictici[oa]s?/i, file);
    }
  }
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
  ['historia', /<section class="band tint" id="expediente"[\s\S]*?<\/section>/, /Falta el expediente/],
  ['historia', 'Revisa la copia', /Expediente/],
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

test('cada etapa conserva su vista ampliable', () => {
  const changed = preview['index.html'].replace('class="tour-canvas"', 'class="sin-vista"');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Falta la vista ampliable o la guía de cita/);
});

test('el paso Cobrar conserva el enlace de pago además del plan y el cobro directo', () => {
  const changed = preview['index.html'].replace('data-view="Link de pago"', '');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Falta la vista de cobro Link de pago/);
});

test('Preparar y Atender mantienen sus vistas diferenciadas', () => {
  const changed = preview['index.html'].replace('Ampliar Ficha clínica', 'Ampliar Plan terapéutico');
  assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Vista incorrecta en atencion/);
});

test('Cobrar explica las opciones de la cita y el uso del paquete', () => {
  for (const label of ['Cita gratis', 'sesiones utilizadas']) {
    const changed = preview['index.html'].replaceAll(label, '');
    assert.throws(() => checkCoverage({ ...preview, 'index.html': changed }, true), /Falta el detalle de cobro/);
  }
});

const frameCounts = { agenda: 3, historia: 3, rda: 2, cobros: 7 };
for (const { file, example } of topics) {
  test('vistas ilustrativas y enlaces desde la visita · ' + example, () => {
    const page = published[file];
    if (example === 'centros') {
      assert.doesNotMatch(page, /class="(?:story-frame|tour-dialog|switch team|sheet)"|data-screen="/);
      assert.match(page, /Roles y permisos[\s\S]*Cómo organizar el trabajo de tu centro[\s\S]*proceso familiar/);
      return;
    }
    const gallery = page.match(/<section class="band" id="detalle">[\s\S]*?<div class="topic-answers">/)?.[0];
    assert.doesNotMatch(page, /<section class="product-gallery"/);
    if (example === 'agenda') {
      assert.match(gallery, /id="seguimiento"[\s\S]*Acuerda la próxima sesión[\s\S]*Programar sesión[\s\S]*data-screen="Mis actividades"/);
      assert.doesNotMatch(gallery, /data-screen="(?:Finanzas|Sesión familiar · Registrar pago)/);
    }
    if (example !== 'historia') {
      const groups = gallery.split('<section class="band tint paired"');
      const counts = groups.map(group => group.match(/data-screen="/g)?.length);
      assert.deepEqual(counts, { agenda: [2, 1], cobros: [5, 2], rda: [1, 1] }[example]);
    }
    if (example === 'historia') {
      const [processes, records] = gallery.split('id="expediente"');
      assert.deepEqual([...processes.matchAll(/data-move="(-?1)"/g)].map(m => m[1]), ['-1', '1']);
      assert.match(processes, /data-heading="Familiar · 8 de mayo[\s\S]*<h3>Individual · 4 de mayo[\s\S]*<p data-caption>Lorena identifica[\s\S]*Lorena y Ana acuerdan/);
      assert.doesNotMatch(processes, /<p>Ejemplo con datos ficticios/);
      assert.doesNotMatch(records, /data-move="/);
      assert.match(records, /class="shell split"[\s\S]*class="record-steps"[\s\S]*class="record-preview"/);
      assert.match(processes, /data-screen="Proceso individual[\s\S]*data-screen="Proceso familiar/);
      assert.doesNotMatch(records, /Expedientes de Lorena|Ejemplo con datos ficticios|data-caption/);
      assert.match(records, /data-screen="Historia clínica · Expedientes"/);
    }
    assert.ok(gallery);
    assert.ok(page.includes('#contenido .story-frame article > :is(h3, p:not([hidden]))'));
    assert.equal(gallery.match(/data-screen="/g)?.length, frameCounts[example]);
    const steps = 2;
    assert.equal(gallery.match(/class="tour-canvas" aria-hidden="true" inert/g)?.length, steps);
    assert.equal(gallery.match(/class="story-frame"/g)?.length, steps);
    assert.equal(gallery.match(/class="case-pages"/g)?.length, steps);
    assert.equal(gallery.match(/data-caption/g)?.length, frameCounts[example] - (example === 'historia' ? 1 : 0));
    assert.equal(gallery.match(/<div class="current-product-demo/g)?.length, frameCounts[example]);
    assert.equal(page.match(/<dialog class="tour-dialog"/g)?.length, 1);
    assert.doesNotMatch(page, /product-window|product-stage|product-slot/);
    const homeStep = source.split('<article id="paso-cobro">')[1];
    const toolbar = homeStep.match(/<svg[^>]*>[\s\S]*?<\/svg>Ampliar<\/button>/)[0];
    assert.equal(gallery.split(toolbar).length - 1, steps);
    if (example === 'rda') {
      assert.doesNotMatch(gallery, /data-move="/);
      const session = gallery.split('id="rda-view-session"')[1];
      assert.equal(session.match(/class="tour-chart-card"/g)?.length, 9);
      assert.match(session, />Iniciada<[\s\S]*Información general[\s\S]*Diagnóstico de condición de salud[\s\S]*Examen mental[\s\S]*Pruebas aplicadas[\s\S]*Alergias e intolerancias[\s\S]*Factores de riesgo[\s\S]*Incapacidad[\s\S]*Medicamentos prescritos[\s\S]*Órdenes emitidas/);
      assert.doesNotMatch(session, /class="tour-chart-content"|>Finalizada<|F419/);
      assert.equal(gallery.split('id="rda-view-session"')[0].match(/<dt>/g)?.length, 26);
      assert.match(gallery, /Datos demográficos[\s\S]*Salud y afiliación[\s\S]*Categorías de discapacidad[\s\S]*RDA de consulta externa/);
    } else assert.ok(gallery.includes(homeStep.match(/<div class="billing-nav" hidden>[\s\S]*?<\/div>/)[0].replaceAll('Vista de cobro', 'Vista')));
    assert.doesNotMatch(gallery, /<iframe|<img|diciembre de 2026|\/12\/2026/);
    const stops = [...gallery.matchAll(/data-stops="([^"]+)"/g)].flatMap(m => m[1].split(' '));
    assert.equal(new Set(stops).size, stops.length);
    for (const stop of stops) assert.ok(page.includes('data-id="' + stop + '"'), stop);
    for (const [, id] of gallery.matchAll(/<use href="#([^"]+)"/g)) assert.ok(page.includes('id="' + id + '"'), id);
  });
}

test('el enlace lleva a la cuota pendiente y solo la aprobación cambia el saldo', () => {
  const page = published['cobros-para-psicologos.html'];
  const screen = step => {
    const view = page.split('<div data-screen=').find(html => html.includes('data-stops="' + step + '"'));
    assert.ok(view, step);
    assert.match(view, /2 de 5 sesiones utilizadas[\s\S]*3 disponibles/);
    return view;
  };
  for (const step of ['agreement attended remaining', 'pending', 'link']) {
    const view = screen(step);
    assert.match(view, /Pagado<\/dt><dd>\$ 0</);
    assert.match(view, /Saldo pendiente<\/dt><dd>\$ 500.000</);
    assert.doesNotMatch(view, /<small>Pagado</);
  }
  assert.match(screen('link'), /cuota-1<small>Vence el: 04\/05\/2026/);
  assert.equal(screen('pending').match(/\$ 250.000 pendientes/g).length, 2);
  assert.match(screen('confirmed'), /#1 · 04\/05\/2026[\s\S]*<small>Pagado<[\s\S]*#2 · 04\/06\/2026[\s\S]*250.000 pendientes/);
  for (const step of ['confirmed', 'balance']) {
    assert.match(screen(step), /Pagado<\/dt><dd>\$ 250.000<[\s\S]*Saldo pendiente<\/dt><dd>\$ 250.000</);
  }
});
