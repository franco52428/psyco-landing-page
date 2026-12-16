// Los retratos y los símbolos se extraen de la portada al compilar.
// Cada miniatura es decorativa. La información también se puede leer en el botón.
const people = { lorena: 0, ana: 1, daniel: 7 };
const face = name => '<svg viewBox="0 0 120 120"><use href="#team-a' + people[name] + '"/></svg>';
const faces = (...names) => '<span class="cycle-faces" aria-hidden="true">' + names.map(face).join('') + '</span>';

function drawing(content) {
  return `<svg class="tour-art" aria-hidden="true" viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
}

function calendar(day) {
  return drawing(`<rect x="8" y="10" width="44" height="42" rx="7" fill="currentColor" opacity=".15"/>
    <rect x="8" y="7" width="44" height="42" rx="7" fill="white"/>
    <path d="M8 19v-5q0-7 7-7h30q7 0 7 7v5Z" fill="currentColor"/>
    <path d="M19 4v8m22-8v8" stroke-width="4"/><path d="M19 8v4m22-4v4" stroke="white"/>
    <text x="30" y="40" text-anchor="middle" font-size="20" font-weight="650" stroke="none" fill="currentColor">${day}</text>`);
}

const tick = '<circle cx="46" cy="41" r="11" fill="currentColor" stroke="white" stroke-width="2"/><path d="m41 41 3 3 6-7" stroke="white" stroke-width="2"/>';
const paper = '<rect x="8" y="9" width="33" height="40" rx="5" transform="rotate(-9 24 30)" fill="var(--wash)"/><rect x="14" y="5" width="34" height="43" rx="5" fill="white"/>';
const lines = '<path d="M21 25h19m-19 6h14m-14 6h8"/>';
const coins = '<g fill="#f5dba0" stroke="#885c2e"><circle cx="39" cy="36" r="12"/><circle cx="39" cy="36" r="9" opacity=".5"/><path d="M42 32h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12"/></g>';
const wallet = '<rect x="6" y="13" width="38" height="25" rx="4" transform="rotate(-13 6 13)" fill="white"/><rect x="5" y="14" width="44" height="31" rx="6" fill="var(--wash)"/><path d="M11 20h22" stroke-dasharray="2 4"/><rect x="32" y="24" width="20" height="11" rx="4" fill="white"/><circle cx="38" cy="29.5" r="1.3" fill="currentColor"/>';

function counter(available) {
  const marks = Array.from({length:5}, (_, i) => {
    const used = i < 2;
    return `<g transform="translate(${used ? 20 + i * 20 : 11 + (i-2) * 19} ${used ? 14 : 39})" opacity="${used === available ? .48 : 1}">
      <circle r="8" fill="${used ? 'currentColor' : 'white'}"/>
      ${used ? '<path d="m-4 0 3 3 5-6" stroke="white" stroke-width="2"/>' : ''}
    </g>`;
  });
  return drawing(marks.join(''));
}

function teamCalendar(pair) {
  return drawing(`<rect x="3" y="7" width="54" height="45" rx="7" fill="white"/>
    <path d="M3 18h54M16 3v8m28-8v8" stroke-width="3"/>
    <use href="#team-a0" x="${pair ? 4 : 14}" y="19" width="32" height="32" stroke="none"/>
    ${pair ? '<use href="#team-a1" x="24" y="19" width="32" height="32" stroke="none"/>' : ''}`);
}

const art = {
  agendaLaura: teamCalendar(true),
  agendaAndres: teamCalendar(false),
  appointment: faces('daniel', 'lorena'),
  lorena: faces('lorena'),
  family: faces('lorena', 'ana'),
  monday: calendar('04'),
  friday: calendar('08'),
  package: drawing(wallet + tick),
  separate: drawing(paper + lines + coins),
  agreement: drawing(wallet + coins),
  attended: counter(false),
  remaining: counter(true),
  pending: drawing(paper + '<path d="M21 14h18m-18 6h12"/>' + coins),
  link: drawing('<rect x="11" y="4" width="30" height="48" rx="6" fill="white"/><path d="M21 9h10m-7 38h4"/><rect x="17" y="15" width="39" height="25" rx="7" fill="var(--wash)"/><path d="M33 31h-3a4 4 0 0 1 0-8h3m7 0h3a4 4 0 0 1 0 8h-3m-8-4h9"/>'),
  confirmed: drawing(paper + '<text x="31" y="24" text-anchor="middle" font-size="13" font-weight="650" fill="currentColor" stroke="none">PSE</text><path d="M21 31h11"/>' + tick),
  balance: drawing('<circle cx="29" cy="28" r="19" stroke="#fff" stroke-width="9"/><path d="M29 9a19 19 0 0 1 0 38" stroke-width="9" stroke-linecap="butt"/><text x="29" y="33" text-anchor="middle" font-size="14" font-weight="650" fill="currentColor" stroke="none">½</text>'),
  profile: drawing('<rect x="3" y="9" width="54" height="38" rx="6" fill="white"/><use href="#team-a0" x="4" y="13" width="29" height="29" stroke="none"/><path d="M35 21h14m-14 6h10m-10 6h12"/>'),
  record: drawing(paper + '<path d="M21 16h4l3-5 5 9 3-4h5"/>' + lines),
  save: drawing('<path d="M4 18V12q0-4 4-4h12l6 6h19q5 0 5 5v23H4Z" fill="var(--wash)"/><path d="M4 43V20h49l-4 23q-1 3-5 3H9q-5 0-5-3Z" fill="white"/><path d="M12 27h16m-16 6h9"/>' + tick),
};

export function illustration(key) {
  if (!Object.hasOwn(art, key)) throw new Error('Falta ilustración de ' + key);
  return art[key];
}
