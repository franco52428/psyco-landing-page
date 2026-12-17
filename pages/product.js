const destinations = new Map();

function launchButton(parent, launchView) {
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'text-link product-launch';
  launch.textContent = 'Ver en Verdme →';
  launch.setAttribute('aria-haspopup', 'dialog');
  launch.addEventListener('click', launchView);
  parent.append(launch);
  return launch;
}

const guide = document.querySelector('.cycle-guide');
let destination;
const shortcut = launchButton(guide, () => destination());
guide.querySelector('.guide-actions').before(shortcut);
shortcut.hidden = true;
// Incluir el acceso en la altura de la guía antes de posicionarla.
guide.addEventListener('verdme:step', event => {
  destination = destinations.get(event.detail);
  shortcut.hidden = !destination;
});

// Solo integra los accesos de las guías. El visor de portada controla la
// pantalla activa, el teclado del diálogo, las flechas, la escala y el cierre.
function bindProduct(canvas, button, move) {
  const article = canvas.closest('article');
  const screens = [...canvas.querySelectorAll('[data-view]')];
  const current = () => screens.findIndex(screen => !screen.hidden);
  const select = index => move?.(index - current());
  const open = index => {
    select(index);
    button.click();
  };
  screens.forEach((screen, index) => {
    for (const step of screen.dataset.stops.split(' ').filter(Boolean)) {
      destinations.set(step, () => open(index));
    }
  });
  if (!move) return;
  article.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
}
