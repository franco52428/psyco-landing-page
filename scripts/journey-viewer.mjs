// La portada es la plantilla. Las guías aportan el contenido de un único paso
// con una o varias pantallas, igual que Preparar y Cobrar respectivamente.
export function journeyStyles(block) {
  return block('.story-frame {', '.journey-picker:has(#ir-cita:checked)') +
    '@media (min-width:921px) {' + block('.case-pages .tour-canvas {', '.billing { position: relative;') +
    block('.billing-nav button { position:', '.billing-track { display: flex;') +
    block('/* Vistas ilustrativas del producto */', '/* Recorrido de consulta con datos ficticios */') +
    block('.tour-bar button{font:inherit', '/* Checkout ilustrativo aprobado */');
}

export function journeyDialog(block) {
  // La visita guiada de la cabecera ya utiliza tour-title.
  return (block('<dialog class="tour-dialog"', '</dialog>') + '</dialog>')
    .replaceAll('tour-title', 'screen-title').replaceAll('Vista de cobro', 'Vista');
}

export function journeyScript(block) {
  const setup = block('function setupZoom() {', 'setupIndependentPractice(document.querySelector(');
  if (!setup.includes('button.hidden = false;')) throw new Error('Revisar la conexión con setupZoom');
  return setup.replace('#tour-title', '#screen-title')
    .replace('button.hidden = false;', 'button.hidden = false; bindProduct(canvas, button, move);');
}

function frame(block, article, description) {
  const start = block('<div class="story-frame">', '<article id="cita">');
  const end = block('<article id="seguimiento">', '</fieldset>');
  const opening = description ? `<article data-description="${description}">` : '<article>';
  return start + opening + article + end.slice(end.indexOf('</article>'));
}

export function journeyViewer(block, screens, description) {
  const carousel = screens.length > 1;
  const source = block(carousel ? '<article id="paso-cobro">' : '<article id="preparacion">', '</article>');
  const start = source.slice(source.indexOf('<div class="tour-bar">'), source.indexOf('<div class="tour-canvas"'))
    .replace(/<span([^>]*)>[^<]*<\/span>/, '<span$1>' + screens[0].name + '</span>')
    .replace(/aria-label="Ampliar [^"]+"/, 'aria-label="Ampliar ' + screens[0].name + '"')
    .replaceAll('Vista de cobro', 'Vista').replace('Formas de cobro', screens[0].heading);
  const canvas = '<div class="tour-canvas" aria-hidden="true" inert>';
  const views = screens.map(({ html, name, stops, heading }, i) => {
    const original = html.trim();
    if (!original.startsWith(canvas) || !original.endsWith('</div>')) throw new Error('Revisar lienzo de ' + name);
    return `<div data-screen="${name}" data-view="${name}" data-heading="${heading}" data-stops="${stops}"${i ? ' hidden' : ''}>${original.slice(canvas.length, -6)}</div>`;
  });
  const captions = screens.map(({ caption }, i) =>
    `<p data-caption${i ? ' hidden' : ''}>${caption}</p>`).join('');
  const body = canvas + '<div class="screen-stack">' + views.join('') + '</div></div>';
  return frame(block, start + body + (carousel ? '</div>' : '') +
    (screens[0].caption ? '<h3>' + screens[0].heading + '</h3>' + captions : ''), description);
}
