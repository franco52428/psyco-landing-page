import { journeyViewer, journeyStyles, journeyScript, journeyDialog } from './journey-viewer.mjs';
import { readFileSync } from 'node:fs';

const read = name => readFileSync('pages/' + name, 'utf8');

// Cada lienzo se obtiene antes de minificar. La portada sigue siendo la fuente visual.
function canvas(block, id) {
  const article = block('<article id="' + id + '">', '</article>');
  const start = article.indexOf('<div class="tour-canvas"');
  const end = article.indexOf('<h3>', start);
  if (start < 0 || end < 0) throw new Error('Falta el lienzo de ' + id);
  const html = article.slice(start, end).trim();
  return id === 'paso-cobro' ? html.slice(0, -6).trim() : html;
}

function agenda(block) {
  const row = '<div class="tour-appt good">';
  const [header, individual, family] = canvas(block, 'cita').split(row);
  const monday = individual.replace('8:00 a. m.', '9:00 a. m.')
    .replace('miércoles, 16 de diciembre', 'lunes, 4 de mayo');
  const friday = family.replace('10:00 a. m.', '4:00 p. m.').replace('miércoles, 16 de diciembre', 'viernes, 8 de mayo');
  const items = [monday, friday];
  return header.replace('>Hoy<', '>Esta semana<').replace('Desde 16/12/2026', 'Desde 04/05/2026')
    .replace('Hasta 16/12/2026', 'Hasta 10/05/2026').replace('(5)', '(' + items.length + ')') + row + items.join(row) + '</div></div></div>';
}

function paymentScreens(block) {
  const source = canvas(block, 'paso-cobro')
    .replace('Desde diciembre', 'Desde mayo')
    .replace('miércoles, 16 de diciembre', 'lunes, 4 de mayo').replace('MIÉ<br>16', 'LUN<br>04')
    .replaceAll('16/12/2026', '04/05/2026').replace('23/12/2026', '04/06/2026')
    .replace('9/12/2026', '01/05/2026').replace('8:00 a. m. – 9:00 a. m.', '9:00 a. m. – 10:00 a. m.')
    .replace('09:00 AM', '10:00 AM').replace('08:00 AM', '09:00 AM')
    .replace('04/05/2026, 10:00 a. m.', '08/05/2026, 4:00 p. m.')
    .replace('Fecha del pago *<div class="tour-amount">04/05', 'Fecha del pago *<div class="tour-amount">08/05');
  const parts = source.split(/(?=<div [^>]*data-view=")/);
  const screens = {};
  for (const part of parts.slice(1)) {
    const name = part.match(/data-view="([^"]+)"/)[1];
    screens[name] = part.replace(' hidden>', '>').replace(/ data-view="[^"]+"/, '');
  }
  return screens;
}

function overlay(base, content) {
  if (!content) throw new Error('Falta la vista de pago en la portada');
  return base.trim().slice(0, -12) + content + '</div></div>';
}

function payments(block) {
  const screens = paymentScreens(block);
  if (!screens.Paquetes) throw new Error('Falta el paquete en la portada');
  const pack = '<div class="tour-canvas" aria-hidden="true" inert><div class="current-product-demo">' +
    screens.Paquetes + '</div></div>';
  const unpaid = pack.replace('te deben<strong>$ 250.000', 'te deben<strong>$ 500.000')
    .replace('Pagado</dt><dd>$ 250.000', 'Pagado</dt><dd>$ 0')
    .replace('Saldo pendiente</dt><dd>$ 250.000', 'Saldo pendiente</dt><dd>$ 500.000');
  const plan = screens['Plan de pagos'];
  return [
    ['Finanzas del proceso · Sesiones disponibles', unpaid],
    ['Paquete · Primera cuota pendiente', overlay(unpaid, plan.replace('>Pagado<', '>$ 250.000 pendientes<'))],
    ['Cobro en línea · Link de pago', overlay(unpaid, screens['Link de pago'])],
    ['Paquete · Primera cuota pagada', overlay(pack, plan)],
    ['Finanzas del proceso · Paquetes', pack],
    ['Nueva sesión · Opciones de cobro', overlay(agenda(block), screens['Al agendar'])],
    ['Sesión familiar · Registrar pago', overlay(agenda(block), screens['Registrar pago'])],
  ];
}

function plan(block) {
  return canvas(block, 'preparacion').replace('Desde diciembre', 'Desde mayo')
    .replaceAll('9/12/2026', '4/05/2026').replaceAll('8:00 a. m.', '9:00 a. m.').replace('8:48 a. m.', '9:48 a. m.');
}

function session(block) {
  return canvas(block, 'atencion').replace('16 dic. 2026 · 10:00 a. m. – 10:50 a. m.', '8 may. 2026 · 4:00 p. m. – 5:00 p. m.');
}

// Orden y estado inicial de SessionClinicalRecordView con acceso a los nueve bloques.
function newSession(block) {
  const source = session(block);
  const start = source.indexOf('<div class="tour-chart-card">');
  const end = source.indexOf('<div class="tour-chart-card">', start + 1);
  if (start < 0 || end < 0) throw new Error('Revisar la ficha clínica de la portada');
  const first = source.slice(0, end).replace('>Finalizada<', '>Iniciada<')
    .replace('4:00 p. m. – 5:00 p. m.', '4:00 p. m.')
    .replace('tour-body tour-chart', 'tour-body tour-chart new-session');
  const history = '<svg class="app-demo-icon" viewBox="0 0 24 24"><use href="#tour-History"/></svg>';
  const status = 'Estado de la información: <b>No se preguntó</b> <svg class="app-demo-icon" viewBox="0 0 24 24"><use href="#tour-ChevronDown"/></svg>';
  const rows = [
    ['Diagnóstico de condición de salud', 'Agregar diagnóstico', 'Sin diagnósticos registrados.'],
    ['Examen mental', 'Escribir examen mental', 'Aún no hay examen mental en esta sesión.'],
    ['Pruebas aplicadas', 'Agregar prueba', 'No hay pruebas registradas en esta sesión.'],
    ['Alergias e intolerancias', 'Agregar alergia o intolerancia'],
    ['Factores de riesgo', 'Agregar factor de riesgo'],
    ['Incapacidad', 'Registrar incapacidad'],
    ['Medicamentos prescritos', 'Agregar medicamento'],
    ['Órdenes emitidas', 'Agregar orden'],
  ];
  const cards = rows.map(([title, action, summary = status]) =>
    `<div class="tour-chart-card"><div class="tour-chart-title">
      <div>${title}<small>${summary}</small></div><span>${action}${history}</span>
    </div></div>`).join('');
  return first + cards + '</div></div></div>';
}

function demographics() {
  const record = read('records.html');
  const rail = record.slice(0, record.indexOf('<div class="tour-body">'))
    .replace('class="tour-selected"', 'class=""').replace('class=""', 'class="tour-selected"');
  return rail + read('demographics.html') + '</div></div>';
}

// Solo se ofrece una vista en pasos que corresponden al ejemplo ilustrado.
const routes = {
  historia: ['individual psicologo', 'familia', 'ana'],
  agenda: ['person family monday friday', 'solo', 'followUp'],
  cobros: ['agreement attended remaining', 'pending', 'link', 'confirmed', 'balance', '', ''],
  rda: ['person profile', 'session record save'],
};

function viewsFor(key, block) {
  switch (key) {
    case 'historia': return [
      ['Proceso individual · Plan terapéutico', plan(block)],
      ['Proceso familiar · Ficha de Lorena', session(block)],
      ['Historia clínica · Expedientes', read('records.html')],
    ];
    case 'rda': return [
      ['Paciente · Información general', demographics()],
      ['Consulta externa · Ficha clínica', newSession(block)],
    ];
    case 'agenda': {
      const booking = overlay(agenda(block), paymentScreens(block)['Al agendar']);
      const activities = canvas(block, 'seguimiento')
        .replace('miércoles, 16 de diciembre de 2026', 'lunes, 11 de mayo de 2026');
      return [
        ['Agenda · Citas de la semana', agenda(block)], ['Nueva sesión', booking], ['Mis actividades', activities],
      ];
    }
    case 'cobros': return payments(block);
    default: throw new Error('Faltan las vistas de ' + key);
  }
}

function icons(block, html) {
  const ids = new Set([...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]));
  const defs = [...ids].map(id => block('<symbol id="' + id + '"', '</symbol>') + '</symbol>').join('');
  return '<svg class="app-demo-symbols" aria-hidden="true"><defs>' + defs + '</defs></svg>';
}

const headings = {
  agenda: ['Dos citas en procesos distintos', 'Una cita para el proceso individual', 'Mis actividades'],
  cobros: ['Dos sesiones utilizadas de cinco', 'Dos cuotas pendientes de $250.000', 'Un enlace para la primera cuota',
    'Abono confirmado por Wompi', 'Tres sesiones disponibles',
    'Opciones al agendar', 'Registro de un pago recibido'],
  rda: ['Datos de la ficha del paciente', 'Ficha clínica al iniciar la sesión'],
};

export function productViews(key, block) {
  const views = viewsFor(key, block);
  const history = key === 'historia';
  const captions = history ? [...read('historia.html').matchAll(/<h3>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gs)] : [];
  if (views.length !== routes[key].length || views.length !== (history ? captions.length + 1 : headings[key].length)) {
    throw new Error('Revisar pantallas y leyendas de ' + key);
  }
  const screens = views.map(([name, html], i) => ({
    name, html, stops: routes[key][i],
    heading: history ? captions[i]?.[1] ?? '' : headings[key][i],
    caption: key === 'agenda' && i === 2 ? 'La cita individual ya está agendada. La familiar sigue pendiente.' :
      history ? captions[i]?.[2] ?? '' : 'Las opciones dependen de los permisos en cada espacio.',
  }));
  const shared = {
    css: journeyStyles(block) + read('product.css'),
    script: journeyDialog(block) + '<script>(() => {' + read('product.js') + journeyScript(block) + '})();</script>',
  };
  const symbols = icons(block, screens.map(screen => screen.html).join(''));
  if (history) {
    return {
      ...shared, html: symbols,
      processes: '<div class="process-example" id="producto">' + journeyViewer(block, screens.slice(0, 2)) +
        '<noscript>' + captions.slice(0, 2).map(match => match[0]).join('') + '</noscript></div>',
      record: journeyViewer(block, screens.slice(2),
        'Consulta las solicitudes de historia clínica y el estado de cada expediente.'),
    };
  }
  const split = { agenda: 2, cobros: 5, rda: 1 }[key];
  const render = (group, id) => '<div class="process-example" id="' + id + '">' +
    journeyViewer(block, group) + '</div>';
  return {
    ...shared, html: symbols,
    first: render(screens.slice(0, split), 'producto'),
    second: screens.length > split ? render(screens.slice(split), 'producto-extra') : '',
  };
}
