import { tours } from '../pages/tours.mjs';
import { illustration } from './tour-art.mjs';

function nodeMarkup(node, row, column, width) {
  if (!node) return '';
  const [id, title, detail, icon = id] = node;
  const area = `${row + 1} / ${column + 1} / span 1 / span ${width === 1 ? 2 : 1}`;
  return `<button type="button" class="node" data-id="${id}" aria-pressed="false" style="grid-area:${area}">
    ${illustration(icon)}
    <span><strong>${title}</strong><small>${detail}</small></span>
  </button>`;
}

function flowMap({rows, edges}, prefix = 'route') {
  const nodes = rows.map((row, r) => row.map((node, c) => nodeMarkup(node, r, c, row.length)).join('')).join('');
  const paths = edges.map((pair, i) => `<g class="edge" data-links="${pair}">
    <path class="wire" id="${prefix}-${i}"/>
    <circle class="flow-dot" r="3"><animateMotion dur="3s" repeatCount="indefinite"><mpath href="#${prefix}-${i}"/></animateMotion></circle>
  </g>`).join('');
  return `<div class="cycle-map topic-map"><svg class="cycle-lines" aria-hidden="true">${paths}</svg>${nodes}</div>`;
}

// La portada usa el mismo marco, encabezado y controles que Equipos.
// Los cinco pasos y sus conexiones siguen viniendo de la guía RDA.
export function homeRdaCard(block) {
  const header = block('<figure class="clinical-network team-cycle">', '<div class="cycle-map" data-needs-js inert>')
    .replace(/<strong>.*?<\/strong><small>.*?<\/small>/,
      '<strong>' + tours.rda.title + '</strong><small>Ejemplo de una sesión familiar</small>')
    .replace('<figure ', '<figure data-docked ')
    .replace('team-guide', 'rda-guide');
  const guide = block('<div id="team-guide"', '</figure>')
    .replace('team-guide', 'rda-guide').replaceAll('cycle-step-', 'rda-step-');
  return header + guide + flowMap(tours.rda, 'rda-route') + fallback(tours.rda) + '</figure>';
}

function fallback(tour) {
  const steps = Object.values(tour.steps).map(step => `<li>${step}</li>`).join('');
  return `<noscript><p>${tour.subtitle}</p><details><summary>Leer el recorrido</summary><ol>${steps}</ol></details></noscript>`;
}

export function billingMap() {
  return flowMap(tours.cobros, 'billing-route')
    .replaceAll('<button type="button" class="node"', '<div class="node"')
    .replaceAll(' aria-pressed="false"', '').replaceAll('</button>', '</div>');
}

function mapContent(key, tour, block) {
  if (key === 'historia') {
    return block('<svg viewBox="0 0 660 620" role="group"', '<div id="hero-guide"')
      // El nombre nativo del botón SVG sigue las líneas visibles en cada ancho.
      .replace(/ aria-labelledby="(?:individual|familia|grupal)-texto-1 [^"]+"/g, '')
      .replace('>Grupal empresarial</text>', '>Grupal<tspan class="group-detail"> empresarial</tspan></text>');
  }
  if (key === 'centros') {
    return block('<div class="cycle-map" data-needs-js inert>', '<div id="team-guide"')
      .replace(/(data-id="(agendaLaura|agendaAndres)"[^>]*>)<svg class="glyph agenda-mark"[\s\S]*?<\/svg>/g,
        (_, start, id) => start + illustration(id));
  }
  return flowMap(tour);
}

function sharedIcons(map, block) {
  const symbols = new Set([...map.matchAll(/href="#((?:demo-|team-a)[^"]+)"/g)]
    .map(match => match[1]).filter(id => !map.includes(`id="${id}"`)));
  if (!symbols.size) return '';
  const content = [...symbols].map(id => block(`<symbol id="${id}"`, '</symbol>') + '</symbol>').join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${content}</defs></svg>`;
}

function tourScript(steps, block) {
  return `<script>
  (() => {
    ${block('function setupTour(', '// Fin de la navegación compartida.')}
    ${block('function connectMap(', '// Fin del trazado compartido.')}
    const figure = document.querySelector('[data-docked]');
    const map = figure.querySelector('.cycle-map');
    const steps = ${JSON.stringify(steps)};
    if (map) connectMap(map);
    else {
      const svg = figure.querySelector(':scope > svg');
      new ResizeObserver(() => updateFlowSpeed(svg)).observe(svg);
    }
    setupTour(figure, map || figure, steps, Object.keys(steps));
  })();
  </script>`;
}

export function tourStyles(block) {
  return block('.clinical-network { min-width:', '.clinical-network figcaption') +
    block('.clinical-network .wire {', 'figcaption { margin-top:') +
    block('.cycle-map {', '.payment-methods {') +
    block('.guide-copy { margin-block:', '/* Fin de controles de visita */');
}

export function renderTour(key, block, detail) {
  const tour = tours[key];
  const map = mapContent(key, tour, block);
  const ids = [...map.matchAll(/data-id="([^"]+)"/g)].map(m => m[1]);
  if (ids.length !== Object.keys(tour.steps).length || Object.keys(tour.steps).some(id => !ids.includes(id))) {
    throw new Error('Faltan controles o pasos en ' + key);
  }
  const play = block('<button type="button" class="action tour-button cycle-play"', '</button>') + '</button>';
  const guide = block('<div id="hero-guide"', '<div class="practice-chips"');
  return {
    figure: `${sharedIcons(map + detail, block)}
      <figure class="clinical-network ${key === 'centros' ? 'team-cycle' : ''}" data-docked aria-labelledby="tour-title">
        <figcaption><div><h2 id="tour-title">${tour.title}</h2>${key === 'centros' ? '<small>Ejemplo de permisos configurados</small>' : ''}</div>${play}</figcaption>
        ${guide}
        ${map}
        ${fallback(tour)}
      </figure>`,
    script: tourScript(tour.steps, block),
  };
}
