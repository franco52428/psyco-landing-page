// Render local de la tarjeta compartida con el logotipo y la fuente originales de la portada.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
const source = readFileSync('index.html', 'utf8');
const font = source.match(/@font-face\s*\{[^}]*\}/)[0];
const logo = source.match(/<svg class="logo-icon"[\s\S]*?<\/svg>/)[0];
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
    ${font}
    body{margin:0;background:linear-gradient(115deg,#fcfdfd,#e4f0ea);color:#173c3b;
         font:500 40px/1.2 "Bricolage Grotesque Variable",sans-serif}
    main{height:630px;display:grid;place-content:center;justify-items:center;text-align:center}
    header{display:flex;align-items:center;color:#273031;font-size:124px;letter-spacing:-.05em;font-weight:600}
    span{color:#465d60}svg{width:164px;height:172px}
    h1{font-size:64px;font-weight:600;line-height:1.06;letter-spacing:-.035em;margin:34px 0 0}
  </style></head><body><main><header>${logo}Verd<span>me</span></header>
  <h1>Software para psicólogos<br>en Colombia</h1></main></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'verdme-social.png' });
} finally {
  await browser.close();
}
