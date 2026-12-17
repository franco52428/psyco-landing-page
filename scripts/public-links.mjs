// Códigos estables del catálogo comercial. No derivar valores de la URL del visitante.
export const sources = {
  'index.html': 'p0',
  'contact.html': 'p1',
  'historia-clinica-para-psicologos.html': 'p2',
  'agenda-para-psicologos.html': 'p3',
  'software-para-centros-de-psicologia.html': 'p4',
  'cobros-para-psicologos.html': 'p5',
  'rda-para-psicologos.html': 'p6',
};

const social = `<meta property="og:image" content="https://verdme.com/verdme-social.png">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Verdme, software para psicólogos en Colombia">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="https://verdme.com/verdme-social.png">
    <meta name="twitter:image:alt" content="Verdme, software para psicólogos en Colombia">`;

function markLink(tag, href, source) {
  if (href === 'https://app.verdme.com/signup') {
    const query = '?utm_source=verdme&amp;utm_medium=web&amp;utm_campaign=registro&amp;utm_content=' + source;
    return tag.replace(href, href + query).replace(/^<a\s+/, '<a data-action="registro" ');
  }
  if (href.startsWith('mailto:victoria@verdme.com')) return tag.replace(/^<a\s+/, '<a data-action="correo" ');
  if (href.startsWith('https://wa.me/') && !/ayuda|soporte|Didier/i.test(href)) {
    return tag.replace(/^<a\s+/, '<a data-action="whatsapp" ');
  }
  return tag;
}

// La navegación es independiente de la medición. Solo producción y sin persistencia en el navegador.
function countClicks(source) {
  if (location.origin !== 'https://verdme.com' || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  document.addEventListener('click', event => {
    const action = event.target.closest('a[data-action]')?.dataset.action;
    if (!event.isTrusted || !['registro', 'whatsapp', 'correo'].includes(action)) return;
    fetch('/acciones.json?p=' + source + '&a=' + action, {
      mode: 'same-origin', credentials: 'omit', referrerPolicy: 'no-referrer',
      keepalive: true, cache: 'no-store', redirect: 'error',
    }).catch(() => {});
  }, { capture: true });
}

export function publicLinks(file, html, review) {
  if (file === 'error.html') return html;
  const source = sources[file];
  if (!source) throw new Error('Falta el código de origen de ' + file);
  const tagged = html.replace(/<meta name="twitter:card"[^>]*>/, '')
    .replace('</head>', social + '\n</head>')
    .replace(/<a\s[^>]*?href="([^"]+)"[^>]*>/g, (tag, href) => markLink(tag, href, source));
  return review ? tagged : tagged.replace('</body>', `<script>(${countClicks})('${source}')</script></body>`);
}
