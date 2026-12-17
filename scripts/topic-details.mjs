import { readFileSync } from 'node:fs';
const read = file => readFileSync('pages/' + file, 'utf8');
const rdaExamples = {
  identificacion: 'Si un paciente cambia de teléfono, actualiza el número en su ficha.',
  demografia: 'Registra por separado el lugar de nacimiento y el de residencia del paciente, aunque coincidan.',
  antecedentes: 'Consulta los antecedentes en la ficha del paciente, aunque participe en varios procesos clínicos.',
  notas: 'En el detalle de la atención, selecciona a cada participante de la sesión familiar para registrar sus notas y hallazgos por separado.',
  diagnosticos: 'Distingue el diagnóstico principal de los relacionados, cada uno con su código. Puedes registrar factores de riesgo y, para cada alergia o intolerancia, su estado y fecha de inicio cuando se conocen.',
  ordenes: 'Puedes consignar el periodo y los días de una incapacidad o describir un procedimiento ordenado. Para una formulación, registra el medicamento, la dosis, la vía y la duración. Estos campos no expiden documentos.',
};

function clinicalGroups() {
  const html = read('rda-groups.html');
  const seen = new Set();
  const groups = html.replace(/<li data-rda="([^"]+)">[\s\S]*?<\/li>/g, (item, key) => {
    const example = rdaExamples[key];
    if (!Object.hasOwn(rdaExamples, key) || !example || seen.has(key)) {
      throw new Error('Revisar ejemplo para el grupo de RDA ' + key);
    }
    seen.add(key);
    return item.replace('</li>', '<p>' + example + '</p></li>');
  });
  if (seen.size !== Object.keys(rdaExamples).length) throw new Error('Faltan grupos de RDA en la guía');
  const articles = groups.match(/<article class="rda-data"[\s\S]*?<\/article>/g);
  if (articles?.length !== 2) throw new Error('Se requieren dos secciones de RDA');
  return articles;
}

export function detailsFor(page, block, example, product) {
  const { section, subtitle, context, followUp } = page;
  const heading = `<div class="copy">
    <p class="kicker">${section}</p>
    <h2>${subtitle}</h2>
    <p>${context}</p>
    ${followUp ? '<p>' + followUp + '</p>' : ''}
  </div>`;
  if (page.example === 'rda') {
    const [patient, session] = clinicalGroups();
    return {
      css: read('rda.css'),
      content: `<div class="shell explanation rda-shell" id="rda-view-patient">
        <div>${heading}${patient}</div>${product.first}</div>`,
      next: `<section class="band tint paired" id="rda-view-session">
        <div class="shell explanation rda-shell"><div>
          <div class="copy"><p class="kicker">Registro de la atención</p>
            <h2>RDA de consulta externa</h2>
            <p>Abre el detalle de la atención y elige la ficha del participante. Los datos que registres corresponden a esa sesión.</p>
          </div>${session}</div>${product.second}</div></section>`,
      after: example,
    };
  }
  if (page.example === 'historia') {
    return { content: `<div class="shell explanation">${heading}${example}</div>`, css: '', after: '' };
  }
  if (page.example === 'centros') {
    const list = block('<ul class="centers-features">', '</ul>') + '</ul>';
    return {
      content: `<div class="shell explanation team-tasks">${heading}${list}</div>`,
      next: example, css: '', after: '',
    };
  }
  const content = `<div class="shell explanation"><div>${heading}${page.example === 'agenda' ? '<noscript>' + example + '</noscript>' : ''}</div>${product.first}</div>`;
  const paired = text => `<section class="band tint paired"${page.example === 'agenda' ? ' id="seguimiento"' : ''}><div class="shell explanation">
    <div class="paired-copy">${text}</div>${product.second}</div></section>`;
  if (page.example === 'cobros') {
    const methods = block('<div class="payment-methods">', '</div>') + '</div>';
    return {
      css: block('.payment-methods {', '.practice-chips {'),
      content: `<div class="shell explanation"><div>${heading}${methods}</div>${product.first}</div>`,
      next: paired(`<h2>¿Y si me pagan directamente?</h2>
          <p>Si recibes efectivo o una transferencia, puedes registrar el pago manualmente, indicar el medio y adjuntar un comprobante. La conexión con Wompi es opcional.</p>`),
      after: `<details class="methods">
          <summary>Ver un ejemplo de cuotas</summary>
          <p>Acuerdas cinco sesiones por $500.000 en dos cuotas de $250.000. Defines el valor y el vencimiento de cada cuota. Tu paciente usa dos sesiones y luego paga la primera cuota por PSE. Tu suscripción a Verdme se gestiona aparte.</p>
          ${example}
        </details>`,
    };
  }
  return { content, css: '', next: paired(`<div class="copy"><p class="kicker">Procesos sin próxima cita</p>
    <h2>Que ningún proceso se quede sin seguimiento</h2></div>
    <ol class="record-steps">
      <li><h3>Abre Mis actividades</h3><p>Elige <strong>Acuerda la próxima sesión</strong> para ver los procesos sin próxima sesión programada.</p></li>
      <li><h3>Identifica el proceso</h3><p>Un paciente puede tener una cita individual y seguir sin fecha para su próxima sesión familiar.</p></li>
      <li><h3>Programa la cita</h3><p>En el proceso correspondiente, elige <strong>Programar sesión</strong> y selecciona el horario acordado.</p></li>
    </ol>`), after: '' };
}
