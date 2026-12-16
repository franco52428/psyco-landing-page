import { readFileSync } from 'node:fs';
const read = file => readFileSync('pages/' + file, 'utf8');
const rdaExamples = {
  identificacion: 'Por ejemplo, si Lorena cambia de teléfono, puedes actualizar el dato en su ficha.',
  demografia: 'Si Lorena nació en Cali y ahora vive en Bogotá, registra cada ciudad en el campo correspondiente.',
  antecedentes: 'Al preparar la consulta individual de Lorena, revisa sus antecedentes en su ficha, aunque también la atiendas con su familia.',
  notas: 'En una sesión familiar, selecciona a Lorena en el detalle de la atención para registrar sus notas y hallazgos. Después cambia a su hija Ana para documentar lo que le corresponde.',
  diagnosticos: 'Distingue el diagnóstico principal de los relacionados, cada uno con su código. Puedes registrar factores de riesgo y, para cada alergia o intolerancia, su estado y fecha de inicio cuando se conocen.',
  ordenes: 'Puedes consignar el periodo y los días de una incapacidad o describir un procedimiento ordenado. Para una formulación, registra el medicamento, la dosis, la vía y la duración. Estos campos no expiden documentos.',
};

function clinicalGroups() {
  const picker = `<fieldset class="rda-picker">
                <legend>Datos para el RDA</legend>
                <label><input id="rda-view-patient" name="rda-view" type="radio" checked>Paciente</label>
                <label><input id="rda-view-session" name="rda-view" type="radio">Consulta externa</label>
            </fieldset>`;
  const html = picker + read('rda-groups.html');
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
  return groups;
}

export function detailsFor(page, block, example) {
  const { section, subtitle, context, followUp } = page;
  const heading = `<div class="copy">
    <p class="kicker">${section}</p>
    <h2>${subtitle}</h2>
    <p>${context}</p>
    ${followUp ? '<p>' + followUp + '</p>' : ''}
  </div>`;
  if (page.example === 'rda') {
    return {
      css: read('rda.css'),
      content: `<div class="shell rda-shell">${heading}${clinicalGroups()}</div>`,
      after: example,
    };
  }
  const content = `<div class="shell explanation">${heading}${example}</div>`;
  if (page.example === 'centros') {
    const list = block('<ul class="centers-features">', '</ul>') + '</ul>';
    return { content, css: '', after: `<section class="team-tasks"><h2>¿Qué puede gestionar el equipo?</h2>
      <p>Los permisos configurados para cada rol determinan qué puede hacer cada integrante.</p>${list}</section>` };
  }
  if (page.example === 'cobros') {
    const methods = block('<div class="payment-methods">', '</div>') + '</div>';
    return {
      css: block('.payment-methods {', '.practice-chips {'),
      content,
      after: `<div class="manual"><h3>¿Y si me pagan directamente?</h3>
          <p>Si recibes efectivo o una transferencia, puedes registrar el pago manualmente, indicar el medio y adjuntar un comprobante. La conexión con Wompi es opcional.</p></div>
        <details class="methods">
          <summary>¿Con qué medios puede pagar mi paciente en línea?</summary>
          ${methods}
        </details>`,
    };
  }
  return { content, css: '', after: '' };
}
