import assert from 'node:assert/strict';
import { topics } from '../pages/topics.mjs';
import { tours } from '../pages/tours.mjs';

// Criterios independientes de los guiones. La respuesta debe estar en el HTML de lectura.
const required = {
  historia: ['hija Ana', 'grupal', 'pareja', 'propia ficha', 'nota general', 'participante', 'permisos',
    'intervenciones', 'plan terapéutico', 'próxima cita', 'por programar', 'adjuntado'],
  agenda: ['resumen del día', 'sin próxima sesión', 'calendario', 'seguimiento', 'familiar', 'individual',
    'otro profesional', 'permisos', 'sin cobro', 'paquete', 'inasistencia', 'hora'],
  centros: ['independiente', 'cada rol', 'permisos', 'agenda compartida', 'nombre o documento', 'saldos autorizados',
    'antes o después', 'próxima cita', 'notas clínicas', 'licencias contratadas', 'en uso', 'disponibles',
    'para activar', 'desactivar', 'plan equipos', 'cotización', 'expediente en PDF'],
  cobros: ['3 de 5', '$500.000', '$250.000 pendientes', 'segunda cuota', 'abono', 'PSE', 'confirma la aprobación',
    'URL de eventos', 'WhatsApp', 'tu cuenta de Wompi', 'movimientos del mes', 'obligaciones', 'ingresos',
    'pagos y devoluciones', 'registro manual', 'comprobante', 'permisos', 'suscripción'],
  rda: ['guardar avances', 'indicadores', 'historial de revisiones', 'registros clínicos estructurados',
    'permisos', 'por bloque', 'consultar', 'editar', 'no acredita', 'firma', 'envío', 'validación', 'aceptación'],
};

const fields = {
  identificacion: ['documento', 'nombres', 'fecha de nacimiento', 'contacto'],
  demografia: ['lugar de nacimiento', 'residencia', 'caracterización', 'aseguramiento'],
  antecedentes: ['problemas de salud', 'medicamentos', 'familiares'],
  notas: ['participante', 'sesión', 'detalle de la atención', 'por separado', 'hallazgos'],
  diagnosticos: ['principal', 'relacionados', 'código', 'factores de riesgo', 'intolerancia', 'estado', 'fecha de inicio'],
  ordenes: ['incapacidad', 'periodo', 'días', 'medicamento', 'dosis', 'vía', 'duración', 'procedimiento ordenado'],
};

function expectText(html, terms, location) {
  const text = html.replace(/<!--[\s\S]*?-->|<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
  for (const term of terms) assert.ok(text.includes(term.toLowerCase()), location + ' · falta «' + term + '»');
}

function groups(html) {
  const columns = html.match(/<article class="rda-data"[\s\S]*?<\/article>/g) || [];
  assert.equal(columns.length, 2, 'Se necesitan ficha y consulta externa');
  return columns.flatMap((column, index) => {
    const rows = [...column.matchAll(/<li data-rda="([^"]+)">([\s\S]*?)<\/li>/g)];
    assert.equal(rows.length, (column.match(/<li\b/g) || []).length, 'Grupo sin clave de RDA');
    assert.equal(rows.length, 3, 'Grupos de RDA · revisar columna ' + (index + 1));
    return rows;
  });
}

function methods(html) {
  const block = html.match(/<div class="payment-methods">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(block, 'Faltan medios de pago');
  const list = [...block.matchAll(/<li>(.*?)<\/li>/gs)].map(match => match[1].trim());
  assert.ok(new Set(list).size >= 10 && !list.includes(''), 'Revisar los diez medios de pago');
  expectText(block, ['según tu configuración', 'PSE'], 'Wompi');
  return list;
}

// Las guías y las preguntas frecuentes amplían lo que se entiende al hacer scroll.
function checkHome(home, catalog) {
  const main = home.match(/<main id="contenido">([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, 'Portada · falta el contenido principal');
  const sections = Object.fromEntries([...main.matchAll(/<(header|section)\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(([, , id, body]) => [id, body.replace(/<details\b[\s\S]*?<\/details>/g, '')]));
  const terms = {
    inicio: ['varios procesos clínicos por paciente', 'sesiones, notas y plan terapéutico', 'Tengo una clínica o un equipo'],
    centros: ['permisos de cada rol', 'recepción', 'Ver más'],
    pacientes: ['Una consulta en cinco pasos', 'De la primera cita al seguimiento', '¿Quién sigue sin próxima cita?'],
    finanzas: ['WhatsApp', 'Wompi', 'saldo pendiente', 'paquetes de sesiones', 'próxima cuota'],
    'datos-rda': ['Consulta Externa', 'cada participante', 'Ver más'],
    seguridad: ['La información clínica en manos de quien corresponde', 'Expediente de historia clínica en PDF',
      'Resumen Digital de Atención (RDA)', 'Define por rol', 'Cifrado y trazabilidad',
      'historial de revisiones', 'recuperación de la cuenta', 'Dispositivos y actividad'],
    planes: ['Basic', 'Equipos'],
    preguntas: ['Preguntas frecuentes'],
    acceso: ['Crear mi cuenta', 'equipo'],
  };
  for (const [id, words] of Object.entries(terms)) {
    assert.ok(sections[id], 'Portada · falta #' + id);
    expectText(sections[id], words, 'Portada · ' + id);
  }
  for (const id of ['cita', 'preparacion', 'atencion', 'paso-cobro', 'seguimiento']) {
    assert.ok(sections.pacientes.includes('aria-controls="' + id + '"') &&
      sections.pacientes.includes('<article id="' + id + '">'), 'Falta la etapa ' + id);
    const step = sections.pacientes.split('<article id="' + id + '">')[1].split('</article>')[0];
    assert.ok(step.includes('class="tour-canvas"') && step.includes('aria-haspopup="dialog"') &&
      step.includes('<a href='), 'Falta la vista ampliable o la guía de ' + id);
  }
  for (const [id, label] of [['preparacion', 'Plan terapéutico'], ['atencion', 'Ficha clínica']]) {
    const step = sections.pacientes.split('<article id="' + id + '">')[1].split('</article>')[0];
    assert.ok(step.includes('aria-label="Ampliar ' + label + '"') &&
      step.includes('</svg>' + label + '</div>'), 'Vista incorrecta en ' + id);
  }
  const billingStep = sections.pacientes.split('<article id="paso-cobro">')[1].split('</article>')[0];
  for (const view of ['Al agendar', 'Registrar pago', 'Paquetes', 'Plan de pagos', 'Link de pago', 'Finanzas']) {
    assert.ok(billingStep.includes('data-view="' + view + '"'), 'Falta la vista de cobro ' + view);
  }
  for (const label of ['Cobro independiente', 'Asociar paquete', 'Cita gratis', 'Decidir después',
    'Registrar pago recibido', 'Paquetes de sesiones', 'sesiones utilizadas', 'disponibles', 'Saldo pendiente']) {
    assert.ok(billingStep.includes(label), 'Falta el detalle de cobro ' + label);
  }
  assert.equal((billingStep.match(/data-caption/g) || []).length, 6, 'Cada vista de cobro requiere un texto');
  assert.equal((sections.seguridad.match(/<h2\b/g) || []).length, 1, 'Seguridad conserva un único título');
  assert.equal((sections.seguridad.match(/class="security-list"/g) || []).length, 1, 'Una lista de seguridad');
  const location = { historia: 'preguntas', agenda: 'preguntas', centros: 'centros', cobros: 'finanzas', rda: 'datos-rda' };
  for (const { file, example } of catalog) {
    const id = location[example];
    assert.ok((id === 'preguntas' ? main.split('id="preguntas"')[1] : sections[id]).includes('href="' + file + '"'), 'Portada · #' + id + ' debe enlazar a ' + file);
  }
  assert.ok(main.includes('href="historia-clinica-para-psicologos.html#expediente"'), 'Enlace al expediente');
  const [copy, carousel] = sections.finanzas.split('<div class="billing"');
  assert.ok(copy.includes('class="action" href="cobros-para-psicologos.html"') &&
    carousel && !carousel.includes('>Ver más</a>'), 'Botón de cobros junto al texto');
  assert.ok(!carousel.includes('aria-haspopup="dialog"') && !carousel.includes('Ampliar') &&
    carousel.includes('class="billing-nav"') &&
    carousel.split('class="billing-slide"').length === 3, 'Carrusel de pagos con dos vistas y flechas, sin ampliación');
  expectText(sections.finanzas, ['3 de 5', 'Wompi · PSE', 'Saldo de $250.000'], 'Carrusel');
  assert.ok(!sections.finanzas.includes('href="#planes"'), 'Cobros debe quedar sin enlace a planes');
  for (const [id, marker] of Object.entries({
    inicio: 'aria-controls="hero-guide"', centros: 'aria-controls="team-guide"',
    pacientes: 'class="journey-picker"', finanzas: 'class="billing-track"',
  })) assert.ok(sections[id].includes(marker), 'Portada · falta el ejemplo de ' + id);
  assert.equal((sections.planes.match(/class="pricing-card\b/g) || []).length, 2, 'Ambos planes a la vista');
  assert.ok(!sections.inicio.includes('href="#procesos"') && sections.inicio.includes('class="action secondary" href="#centros"'));
  assert.ok(sections['datos-rda'].includes('class="cycle-map topic-map"'), 'Falta el gráfico de RDA');
  assert.ok(sections['datos-rda'].includes('class="clinical-network team-cycle"') &&
    sections['datos-rda'].includes('aria-controls="rda-guide"'), 'RDA comparte la tarjeta de Equipos');
  const team = main.match(/<summary>¿Qué puede gestionar el equipo[?]<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(team, 'Falta la pregunta de equipo');
  expectText(team, ['Una agenda para todo el equipo', 'Accesos según cada función', 'Pacientes y pagos del equipo', 'Claridad sobre usuarios y licencias'], 'Equipo');
  return methods(sections.finanzas);
}

export function checkCoverage(pages, review) {
  const home = pages['index.html'];
  const catalog = topics.filter(page => review || !page.draft);
  assert.deepEqual(topics.map(t => t.example).sort(), Object.keys(required).sort(), 'Revisar el inventario editorial');
  assert.ok(!topics.find(t => t.example === 'rda').draft, 'La guía de RDA debe ser pública');
  const payments = checkHome(home, catalog);
  assert.match(home, /<summary>¿Puedo generar la historia clínica en PDF\?<\/summary>/);
  for (const { file, example, draft } of topics) {
    if (draft && !review) {
      assert.ok(!Object.hasOwn(pages, file) && !Object.values(pages).some(html => html.includes(file)), 'Borrador público');
      continue;
    }
    const html = pages[file];
    assert.ok(html, 'Falta ' + file);
    if (!draft) {
      assert.doesNotMatch(html, /<meta\b[^>]*(?:noindex|nofollow)/i, file + ' · noindex');
      assert.ok(html.includes('rel="canonical" href="https://verdme.com/' + file + '"'), file + ' · canónica');
    }
    const main = html.match(/<main id="contenido">([\s\S]*?)<\/main>/)?.[1];
    const detail = main?.match(/<section class="band" id="detalle">([\s\S]*?)<div class="story-closing">/)?.[1];
    assert.ok(detail, file + ' · falta la explicación');
    const intro = main.match(/<div class="intro">([\s\S]*?)<div class="actions">/)?.[1];
    assert.ok(intro, file + ' · falta la introducción');
    const explanation = example === 'historia' ? detail : detail.replace(/<div class="story-frame">[\s\S]*?<\/article>/g, '');
    expectText(intro + explanation, required[example], file);
    if (example === 'historia') {
      const record = detail.match(/id="expediente"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(record, 'Falta el expediente de historia clínica');
      expectText(record, ['menú del paciente', 'Generar historia', 'PDF', 'contraseña', 'procesos', 'solicitante',
        'historia completa', 'resumen para tercero autorizado', 'autorización', 'aprobación',
        'Terminado', 'Descargar', 'Revisa la copia', 'tú haces el envío'], 'Expediente');
    }
    const fallback = main.match(/<summary>Leer el recorrido<\/summary><ol>(.*?)<\/ol>/s)?.[1];
    assert.equal(fallback, Object.values(tours[example].steps).map(s => '<li>' + s + '</li>').join(''), file + ' · versión sin JS');
    const nodes = [...main.matchAll(/ data-id="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(nodes.sort(), Object.keys(tours[example].steps).sort(), file + ' · visita');
    for (const target of catalog) {
      if (target.file !== file) assert.ok(main.includes('href="' + target.file + '"'), file + ' · enlace a ' + target.file);
    }
    if (example === 'centros') {
      const list = home.match(/<ul class="centers-features">[\s\S]*?<\/ul>/)[0];
      assert.ok(detail.includes(list), 'Faltan funciones del equipo');
    }
    if (example === 'rda') {
      expectText(detail, ['guardar avances', 'historial de revisiones', 'permisos por bloque', 'no acredita el envío ni la aceptación'], 'RDA');
      assert.match(detail, /www\.minsalud\.gov\.co\/ihce/);
      assert.match(detail, /id="rda-view-session"/);
      const shown = groups(detail);
      assert.deepEqual(shown.map(g => g[1]), Object.keys(fields), 'Grupos de RDA en la guía');
      for (const [, key, body] of shown) expectText(body, fields[key], 'RDA · ' + key);
    }
    if (example === 'cobros') {
      assert.deepEqual(methods(detail), payments);
      assert.match(main, /Ver un ejemplo de cuotas/);
    }
    if (example === 'agenda') assert.doesNotMatch(main, /Una sesión utilizada/i);
  }
  for (const [name, document] of Object.entries(pages)) {
    for (const [, file = '', id] of document.matchAll(/<a\b[^>]*\bhref="([^"#]*\.html)?#([^"]+)"/g)) {
      assert.ok((file ? pages[file] : document)?.includes('id="' + id + '"'), name + ' → ' + file + '#' + id);
    }
  }
}
