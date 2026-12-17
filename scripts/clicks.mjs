// Leer desde stdin un registro W3C de CloudFront. La salida solo contiene conteos diarios.
import { createInterface } from 'node:readline';
import { sources } from './public-links.mjs';

const pages = new Map(Object.entries(sources).map(([name, id]) => [id, name]));
const totals = new Map();
let fields;
for await (const line of createInterface({ input: process.stdin })) {
  if (line.startsWith('#Fields:')) {
    const names = line.trim().split(/\s+/).slice(1);
    fields = ['date', 'cs-method', 'cs-uri-stem', 'cs-uri-query', 'sc-status'].map(key => names.indexOf(key));
    if (fields.includes(-1)) throw new Error('Faltan campos en el registro de CloudFront');
    continue;
  }
  if (!line || line.startsWith('#')) continue;
  if (!fields) throw new Error('Falta la cabecera #Fields del registro W3C');
  const row = line.split('\t');
  const [day, method, path, query, status] = fields.map(index => row[index]);
  if (path !== '/acciones.json' || method !== 'GET' || status !== '200' || !/^\d{4}-\d\d-\d\d$/.test(day)) continue;
  const hit = /^p=(p\d+)&a=(registro|whatsapp|correo)$/.exec(query);
  if (!hit || !pages.has(hit[1])) continue;
  const key = [day, pages.get(hit[1]), hit[2]].join(',');
  totals.set(key, (totals.get(key) ?? 0) + 1);
}
console.log('fecha_utc,pagina,accion,clics');
for (const key of [...totals.keys()].sort()) console.log(key + ',' + totals.get(key));
