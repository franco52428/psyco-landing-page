import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { notify } from './indexnow.mjs';

function mock(status = 200, change = (_, body) => body) {
  const posts = [];
  const request = async (url, opts) => {
    if (opts.method === 'POST') {
      assert.equal(url, 'https://api.indexnow.org/indexnow');
      posts.push(JSON.parse(opts.body));
      return new Response('', {status});
    }
    const file = new URL(url).pathname.slice(1) || 'index.html';
    const body = change(file, readFileSync('dist/' + file, 'utf8'));
    return new Response(body, {headers:{'Content-Type':file.endsWith('.html') ? 'text/html' : 'text/plain'}});
  };
  return {posts, request};
}

test('IndexNow sin --send comprueba la entrega sin notificar', async () => {
  const {posts, request} = mock();
  await notify([], request);
  assert.deepEqual(posts, []);
});
test('IndexNow exige rutas canónicas explícitas', async () => {
  for (const path of ['', '/error.html', '/index.html', '/?utm_source=test', 'https://example.org/']) {
    await assert.rejects(notify(path ? ['--send',path] : ['--send']), /Ruta fuera|Indica las rutas/);
  }
});
test('IndexNow bloquea clave incorrecta, mapa o página desactualizados', async () => {
  for (const ext of ['.txt','.xml','.html']) {
    const {posts,request} = mock(200,(file,body) => file.endsWith(ext) ? body + 'antiguo' : body);
    await assert.rejects(notify(['--send','/'],request));
    assert.equal(posts.length,0);
  }
});
for (const status of [200,202,403,422,429]) test('IndexNow HTTP ' + status, async () => {
  const {posts,request} = mock(status);
  const result = notify(['--send','/','/contact.html','/'],request);
  if (status >= 400) await assert.rejects(result, new RegExp('HTTP ' + status));
  else await result;
  assert.equal(posts.length,1);
  const [payload] = posts;
  assert.equal(payload.host,'verdme.com');
  assert.equal(payload.keyLocation,'https://verdme.com/' + payload.key + '.txt');
  assert.deepEqual(payload.urlList,['https://verdme.com/','https://verdme.com/contact.html']);
});
