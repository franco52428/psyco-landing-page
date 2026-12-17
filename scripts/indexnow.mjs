import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { verify } from './geo-live.mjs';
import { sources } from './public-links.mjs';

const origin = 'https://verdme.com/';
const key = '0f0c80fd3c38156ae0a577f957a33e2e';
const keyLocation = origin + key + '.txt';
const read = file => readFileSync('dist/' + file, 'utf8');

export async function notify(args, request = fetch) {
  const send = args.includes('--send');
  const paths = [...new Set(args.filter(arg => arg !== '--send'))];
  const sitemap = read('sitemap.xml');
  const urls = new Map(Object.keys(sources).map(file => [file === 'index.html' ? '/' : '/' + file, file]));
  if (send && !paths.length) throw Error('Indica las rutas modificadas, por ejemplo --send /');
  for (const path of paths) {
    if (!urls.has(path) || !sitemap.includes('<loc>' + origin.slice(0,-1) + path + '</loc>'))
      throw Error('Ruta fuera del sitemap de Verdme: ' + path);
  }
  if (read(key + '.txt') !== key) throw Error('Revisar clave local de IndexNow');
  const get = async url => {
    const res = await request(url, {redirect:'error', signal:AbortSignal.timeout(15000)});
    if (res.status !== 200) throw Error(url + ' HTTP ' + res.status);
    return res;
  };
  const urlList = (paths.length ? paths : [...urls.keys()]).map(path => new URL(path, origin).href);
  console.log(send ? 'Por verificar antes de enviar' : 'Vista previa, sin envío', urlList);
  const xml = await get(origin + 'sitemap.xml');
  verify('sitemap.xml', await xml.text(), xml.headers);
  for (const url of urlList) {
    const file = urls.get(new URL(url).pathname);
    const res = await get(url);
    const html = await res.text();
    verify(file, html, res.headers);
    // Cloudflare sustituye el correo ficticio en la demostración de RDA.
    const normalize = text => text.replace(/<a [^>]*data-cfemail="([a-f0-9]+)"[^>]*>[^<]*<\/a>/gi, (_,hex) => {
      const bytes = Buffer.from(hex,'hex');
      return bytes.subarray(1).map(b => b ^ bytes[0]).toString();
    }).replace(/<script[^>]*src="\/cdn-cgi\/[^"]*email-decode\.min\.js"[^>]*><\/script>/g,'');
    if (normalize(html) !== read(file)) throw Error('Versión distinta de dist en ' + url);
  }
  const proof = await get(keyLocation);
  if (!/^text\/plain\b/i.test(proof.headers.get('content-type')) || await proof.text() !== key)
    throw Error('Revisar contenido y tipo text/plain de ' + keyLocation);
  console.log('Clave, sitemap y páginas verificados.');
  if (!send) return;
  const res = await request('https://api.indexnow.org/indexnow', {
    method:'POST', redirect:'error', signal:AbortSignal.timeout(20000),
    headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host:'verdme.com', key, keyLocation, urlList}),
  });
  if (![200,202].includes(res.status)) throw Error('IndexNow HTTP ' + res.status + ' · revisar README antes de reintentar');
  console.log('IndexNow HTTP', res.status, res.status === 200 ? 'Recibido.' : 'Recibido, clave pendiente de validación.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  notify(process.argv.slice(2)).catch(error => {
    console.error(error.message, error.cause?.code || '');
    process.exitCode = 1;
  });
