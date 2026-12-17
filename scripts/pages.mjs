import { readFileSync } from 'node:fs';
import { tours } from '../pages/tours.mjs';
import { topics } from '../pages/topics.mjs';
import { billingMap, homeRdaCard, renderTour, tourStyles } from './tours.mjs';
import { productViews } from './product-views.mjs';
import { detailsFor } from './topic-details.mjs';

const read = file => readFileSync('pages/' + file, 'utf8');
const domain = 'https://verdme.com/';

// Shared blocks come from the editable homepage, before minification.
function between(home, from, to) {
  const start = home.indexOf(from);
  const end = home.indexOf(to, start + from.length);
  if (start === -1 || end === -1) throw new Error('Revisar bloque compartido de portada: ' + from);
  return home.slice(start, end);
}

function sharedLayout(home) {
  const block = (from, to) => between(home, from, to);
  const style = between(home, '<style>', '/* Portada y ejemplo') +
    between(home, '.story-closing { padding:', '/* Dos opciones comerciales') +
    read('pages.css') + tourStyles(block) + read('tours.css');
  const nav = between(home, '<nav class="site-nav"', '<main id="contenido">')
    .replace(/href="#(?!demo-down)/g, 'href="index.html#')
    .replace('<use href="#demo-down"></use>', '<path d="m6 9 6 6 6-6"/>');
  const afterMain = home.slice(home.indexOf('<footer class="site-footer">'));
  const footer = between(afterMain, '<footer class="site-footer">', '</script>')
    .replace('href="#inicio"', 'href="index.html"') + '</script>';
  return { style, nav, footer, block };
}

export const guide = {
  file: 'como-elegir-software-para-psicologos.html',
  title: 'Cómo elegir software para psicólogos en Colombia | Verdme',
  description: 'Compara software para psicólogos con 14 preguntas sobre historia clínica, consentimiento, RDA, permisos, recepción de pagos y costos en Colombia.',
};

function metadata(page) {
  const url = domain + page.file;
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#pagina', url, name: page.title,
    description: page.description, inLanguage: 'es-CO',
    isPartOf: { '@id': domain + '#sitio' }, about: { '@id': domain + '#software' },
    publisher: { '@id': domain + '#organizacion' },
  };
  if (page === guide) {
    schema.mainEntity = {
      '@type': 'Article', headline: page.title.split(' | ')[0],
      '@id': url + '#articulo', mainEntityOfPage: { '@id': schema['@id'] },
      author: { ...schema.publisher, '@type': 'Organization', name: 'Verdme', url: domain },
      publisher: schema.publisher, inLanguage: schema.inLanguage,
      datePublished: read('elegir.html').match(/<time datetime="([^"]+)"/)[1],
      description: page.description, image: domain + 'verdme-social.png',
    };
  }
  return `<title>${page.title}</title>
    <meta name="description" content="${page.description}">
    ${page.draft ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${url}">`}
    <meta property="og:type" content="${page === guide ? 'article' : 'website'}">
    <meta property="og:locale" content="es_CO">
    <meta property="og:site_name" content="Verdme">
    <meta property="og:title" content="${page.title}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:url" content="${url}">
    <meta name="twitter:card" content="summary">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function links(pages, active) {
  return pages.filter(page => page !== active).map(page =>
    `<a href="${page.file}">${page.label}<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a>`
  ).join('');
}

function renderGuide(layout) {
  return `<!doctype html>
<html lang="es-CO">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    ${metadata(guide)}
    ${layout.style}${read('elegir.css')}</style>
</head>
<body>
<a class="skip-link" href="#contenido">Saltar al contenido</a>
${layout.nav}
${read('elegir.html')}
${layout.footer}
</body>
</html>`;
}

function renderPage(layout, page, pages) {
  const { label, heading, intro, action, target, example, questions, closing } = page;
  const product = example === 'centros' ? { html: '', css: '', script: '' } : productViews(example, layout.block);
  const detail = detailsFor(page, layout.block, product.processes || read(example + '.html'), product);
  const tour = renderTour(example, layout.block, detail.content + (detail.next || "") + detail.after);
  const cta = `<a class="action" href="${target}">${action}</a>`;
  const rows = questions.map(([q, a]) => `<div><h3>${q}</h3><p>${a}</p></div>`).join('');
  return `<!doctype html>
<html lang="es-CO">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#F4F7F6">
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    ${metadata(page)}
    ${layout.style}${detail.css}${product.css}</style>
    <noscript><style>.story-frame,.clinical-network :is(.cycle-play,.cycle-map),.clinical-network > svg {display:none!important}</style></noscript>
</head>
<body>
<a class="skip-link" href="#contenido">Saltar al contenido</a>
${layout.nav}
<main id="contenido">
    <header class="hero">
        <div class="shell feature">
            <div class="intro">
                <p class="kicker">${label} · Colombia</p>
                <h1>${heading}</h1>
                <p class="lead">${intro}</p>
                <div class="actions">${cta}<a class="action secondary" href="#detalle">${page.more}</a></div>
            </div>
            ${tour.figure}
        </div>
    </header>
    ${product.html}
    <section class="band" id="detalle">
        ${detail.content}
    </section>
    ${detail.next || ''}
    ${example === 'historia' ? read('expediente.html').replace('<!-- vista de expedientes -->', product.record) : ''}
    <div class="topic-answers">
        <div class="shell answers">${rows}</div>
        ${detail.after ? '<div class="shell supplement">' + detail.after + '</div>' : ''}
    </div>
    <div class="story-closing">
        <h2>${closing}</h2>
        <div class="actions">${cta}
            <a class="action secondary" href="${page.secondary || 'index.html#planes'}">${page.caption || 'Ver planes'}</a>
        </div>
    </div>
    <nav class="shell explore" aria-label="Más funciones de Verdme">
        <h2>Explora Verdme</h2>
        ${links(pages, page)}
    </nav>
</main>
${layout.footer}
${tour.script}
${product.script}
</body>
</html>`;
}

function homeExamples(home, block, page) {
  const section = `<section class="band tint" id="datos-rda" aria-labelledby="rda-title">
    <div class="shell split team-cycle-layout">
      <div class="intro copy">
        <p class="kicker">${page.label} · Colombia</p>
        <h2 id="rda-title">${page.heading}</h2>
        <p class="lead">${page.intro}</p>
        <div class="actions"><a class="action" href="${page.file}" aria-label="Ver más sobre los datos para el RDA">Ver más</a></div>
      </div>
      ${homeRdaCard(block)}
    </div>
  </section>`;
  const styles = read('pages.css');
  const sheet = between(styles, '.sheet {', '.appointments {') +
    between(styles, '.counts {', '.appointments .next-visit');
  return home.replace('<!-- inicio de RDA -->', section)
    .replace('<!-- resumen de cobros -->', read('cobros.html'))
    .replace('<!-- recorrido de cobros -->', billingMap())
    .replace('/* estilos del resumen de cobros */', '.billing { ' + sheet + ' }')
    .replace('/* estilos del gráfico de cobros */', '#finanzas { ' + read('tours.css') + ' }')
    .replace('/* iniciar visita RDA */', `
            const rda = document.querySelector('#datos-rda figure');
            const map = rda.querySelector('.cycle-map');
            const steps = ${JSON.stringify(tours.rda.steps)};
            connectMap(map);
            setupTour(rda, map, steps, Object.keys(steps));`);
}

export function renderPages(source, review) {
  const pages = topics.filter(page => review || !page.draft);
  const menu = pages.map(page =>
    `<a class="menu-link" href="${page.file}"><span>${page.menuLabel || page.label}</span><small>${page.menuDescription}</small></a>`).join('');
  const home = source.replace('<!-- enlaces de soluciones -->', menu);
  if (home === source) throw new Error('Falta el espacio de Soluciones en la portada');
  const layout = sharedLayout(home);
  return {
    [guide.file]: renderGuide(layout),
    'index.html': homeExamples(home, layout.block, pages.find(page => page.example === 'rda')),
    ...Object.fromEntries(pages.map(page => [page.file, renderPage(layout, page, pages)])),
  };
}
