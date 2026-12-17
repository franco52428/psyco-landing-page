// Nunca imprimir campos libres de los registros. Solo solicitudes agregadas de orígenes conocidos.
import { createInterface } from 'node:readline';
import { sources } from './public-links.mjs';

const providers = new Map([
  ['chatgpt.com', 'ChatGPT'], ['chat.openai.com', 'ChatGPT'], ['claude.ai', 'Claude'],
  ['gemini.google.com', 'Gemini'], ['copilot.microsoft.com', 'Copilot'],
  ['perplexity.ai', 'Perplexity'], ['www.perplexity.ai', 'Perplexity'],
]);

function identify(query, referrer) {
  const tag = new URLSearchParams(query).get('utm_source');
  if (providers.has(tag)) return [providers.get(tag), 'utm'];
  if (!URL.canParse(referrer)) return;
  const url = new URL(referrer);
  if (url.protocol === 'https:' && providers.has(url.hostname)) return [providers.get(url.hostname), 'referente'];
}

let columns;
const totals = new Map();
for await (const line of createInterface({ input: process.stdin })) {
  if (line.startsWith('#Fields:')) {
    const fields = line.trim().split(/\s+/).slice(1);
    columns = ['date','cs-method','cs-uri-stem','sc-status','cs-uri-query','cs(Referer)'].map(k => fields.indexOf(k));
    if (columns.slice(0,4).includes(-1) || columns.slice(4).every(n => n < 0)) throw Error('Faltan campos W3C');
    continue;
  }
  if (!line || line.startsWith('#')) continue;
  if (!columns) throw Error('Falta #Fields');
  const row = line.split('\t');
  const [date, method, path, status, query, referrer] = columns.map(i => row[i]);
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || method !== 'GET' || status !== '200') continue;
  const page = path === '/' ? 'index.html' : path?.slice(1);
  if (!path?.startsWith('/') || !Object.hasOwn(sources, page)) continue;
  const signal = identify(query, referrer);
  if (!signal) continue;
  const key = [date, page, ...signal].join(',');
  totals.set(key, (totals.get(key) || 0) + 1);
}
if (!columns) throw Error('Falta #Fields');
console.log('fecha_utc,pagina,origen,evidencia,solicitudes');
for (const [key, count] of [...totals].sort()) console.log(key + ',' + count);
