import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { sources } from './public-links.mjs';

const files = readdirSync('dist').filter(file => file.endsWith('.html'));
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const settle = page => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))));

async function layout(page, file, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(pathToFileURL('dist/' + file).href);
  await page.evaluate(() => document.fonts.ready);
  await settle(page);
  const label = file + ' · ' + width;
  const nav = page.locator('.site-nav');
  if (await nav.count()) {
    assert.ok((await nav.boundingBox()).height <= 71, label + ' · navegación en dos líneas');
    const selector = 'a[href="como-elegir-software-para-psicologos.html"]';
    if (width < 1080) await nav.locator('summary').click();
    assert.equal(await nav.locator(selector + ':visible').count(), 1, label + ' · guía en menú');
    if (width < 1080) await nav.locator('summary').click();
    if (file === 'index.html') assert.ok(await page.locator('#planes ' + selector).isVisible());
  }
  const sizes = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    tall: [...document.querySelectorAll('#contenido > :is(header,section)')]
      .filter(el => el.offsetHeight > innerHeight - (document.querySelector('.site-nav')?.offsetHeight ?? 0) + 1)
      .map(el => el.id || el.className),
  }));
  assert.ok(sizes.overflow <= 1, label + ' · desborde horizontal');
  if (width >= 1280) assert.deepEqual(sizes.tall, [], label);
  if (width === 360 || width === 1366) {
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () => (await window.axe.run()).violations
      .map(v => [v.id, v.nodes.map(n => n.target)]));
    assert.deepEqual(violations, [], label);
  }
}

async function tour(page, label) {
  const play = page.locator('.feature .cycle-play').first();
  if (!await play.count()) return;
  const guide = page.locator('.cycle-guide').first();
  const count = await page.locator('.feature .node[data-id]').count();
  await play.click();
  for (let i = 0; i < count; i++) {
    await settle(page);
    const card = await guide.boundingBox();
    const target = await page.locator('.feature .node[aria-pressed=true]').boundingBox();
    assert.ok(card && target && card.y + card.height <= target.y + 1, label + ' · paso ' + (i + 1));
    assert.ok(target.y + target.height <= page.viewportSize().height + 1, label + ' · fuera de pantalla');
    await guide.locator('.guide-next').click();
  }
  assert.ok(await guide.isHidden(), label);
}

async function homeCards(page) {
  const section = page.locator('#datos-rda');
  await section.evaluate(el => el.scrollIntoView());
  await section.locator('.cycle-play').click();
  const guide = section.locator('.cycle-guide');
  for (let i = 0; i < 5; i++) {
    await settle(page);
    const node = await section.locator('.node[aria-pressed=true]').boundingBox();
    const card = await guide.boundingBox();
    if (page.viewportSize().width < 921) {
      assert.ok(node.y >= card.y + card.height - 1 && node.y + node.height <= page.viewportSize().height + 1, 'RDA · paso ' + (i + 1));
    } else {
      assert.ok(await section.locator('.intro').isHidden());
      assert.ok(card.x + card.width < node.x);
    }
    await guide.locator('.guide-next').click();
  }
  assert.ok(await section.locator('.intro').isVisible());
  const billing = page.locator('#finanzas .billing');
  assert.equal(await billing.locator('button').count(), 2);
  const track = billing.locator('.billing-track');
  await billing.getByRole('button', { name: 'Ejemplo siguiente' }).click();
  await settle(page);
  assert.ok(await track.evaluate(el => el.scrollLeft >= el.clientWidth - 1));
  await track.press('ArrowLeft');
  await settle(page);
  assert.ok(await track.evaluate(el => el.scrollLeft < 1));
}

async function viewers(page, label) {
  const dialog = page.locator('dialog[open]');
  let seen = 0;
  for (const frame of await page.locator('.case-pages article').all()) {
    const id = await frame.getAttribute('id');
    if (id) await page.locator('label[for="ir-' + (id === 'paso-cobro' ? 'finanzas' : id) + '"]').click();
    await frame.locator('.tour-bar button').first().click();
    const total = Math.max(1, await frame.locator('[data-view]').count());
    let previous;
    for (let i = 0; i < total; i++) {
      if (i) await dialog.locator('[data-move="1"]').click();
      await settle(page);
      const caption = await dialog.locator('.zoom-caption').innerText();
      assert.ok(caption && caption !== previous, label + ' · leyenda ' + i);
      previous = caption;
      assert.ok(await dialog.evaluate(d => d.scrollHeight <= d.clientHeight + 1 &&
        d.querySelector('.zoom-caption').getBoundingClientRect().bottom <= innerHeight), label + ' · leyenda recortada');
      seen++;
    }
    await dialog.locator('.zoom-detail').click();
    await settle(page);
    assert.ok(await dialog.evaluate(d => {
      const area = d.querySelector('.tour-zoom');
      const demo = [...area.querySelectorAll('.current-product-demo')].find(el => el.offsetWidth);
      return (!demo || demo.getBoundingClientRect().width >= 1440) &&
        d.scrollHeight <= d.clientHeight + 1 && document.activeElement === area;
    }), label + ' · detalle ' + (id || previous));
    await dialog.locator('.zoom-detail').click();
    await page.keyboard.press('Escape');
    await settle(page);
  }
  return seen;
}

// Interceptar todo el tráfico para probar el dominio sin enviar clics de prueba.
async function measurement() {
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  const hits = [];
  await page.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    const file = url.pathname.slice(1) || 'index.html';
    if (files.includes(file)) return route.fulfill({ contentType: 'text/html', body: readFileSync('dist/' + file) });
    if (url.pathname === '/acciones.json') hits.push([url.search, request.headers().referer]);
    return route.fulfill({ status: 200, body: '{}' });
  });
  for (const [file, source] of Object.entries(sources)) {
    await page.goto('https://verdme.com/' + file + '?utm_source=privado');
    await page.evaluate(() => document.addEventListener('click', e => e.preventDefault(), true));
    const link = page.locator('main a[data-action]:visible').first();
    const action = await link.getAttribute('data-action');
    if (action === 'registro') assert.ok((await link.getAttribute('href')).endsWith('utm_content=' + source));
    const received = page.waitForResponse(response => response.url().includes('/acciones.json?'));
    await link.click();
    await received;
    assert.deepEqual(hits.pop(), ['?p=' + source + '&a=' + action, undefined]);
  }
  assert.equal(hits.length, 0);
  console.log('Atribución de las ocho páginas verificada con solicitudes interceptadas.');
  await page.close();
}

try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(4000);
  page.on('pageerror', e => errors.push(e.message));
  for (const [w, h] of [[320,640],[360,740],[390,844],[768,1024],[920,900],[921,900],[1024,768],[1080,768],[1120,768],[1280,720],[1366,768],[1440,900]]) {
    let views = 0;
    for (const file of files) {
      await layout(page, file, w, h);
      if (file === 'index.html' && (w <= 390 || w >= 1280)) await homeCards(page);
      if (w <= 390 && file.includes('-')) await tour(page, file + ' · ' + w);
      if (w === 360 || w === 1366) views += await viewers(page, file + ' · ' + w);
    }
    console.log(w, '×', h, '·', files.length, 'páginas', views ? '· ' + views + ' vistas ampliadas' : '');
  }
  await measurement();
  const offline = await browser.newPage({ javaScriptEnabled: false });
  for (const file of files) {
    await offline.goto(pathToFileURL('dist/' + file).href);
    assert.equal(await offline.locator('.cycle-play:visible, .practice-chips:visible, .clinical-network .node:visible:not([inert] *):is(button,[role=button])').count(), 0, file);
    if (file.startsWith('como-elegir-')) {
      assert.equal(await offline.locator('.comparison li:visible').count(), 14);
      for (const link of await offline.locator('.guide-index a').all()) {
        await link.click();
        const section = await link.getAttribute('href');
        assert.equal(await offline.locator(section + ' h3').textContent(), await link.textContent());
      }
    }
    else if (file.includes('-')) assert.ok(await offline.locator('.clinical-network summary').isVisible());
  }
  await offline.close();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
