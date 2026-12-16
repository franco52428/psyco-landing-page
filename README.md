# Verdme · Sitio público y publicación estática

## Retomar el trabajo con cualquier asistente

Si tu herramienta no lee instrucciones del repositorio, dale este punto de partida junto con los archivos pertinentes.

> Lee primero [CLAUDE.md](CLAUDE.md) (también disponible como [AGENTS.md](AGENTS.md)), este README y [features.md](features.md). Revisa el estado de Git y las fuentes actuales antes de editar. Explica qué decisión se está cambiando y por qué. Prueba la salida que se entregará al usuario. Distingue lo implementado, lo publicado y lo comprobado en Google. No publiques ni hagas commit o push sin petición expresa.

| Para decidir | Referencia |
|---|---|
| Qué se puede afirmar del producto y de los planes | [Capacidades y evidencia](features.md) |
| A quién se dirige la landing, qué contactos usar, diseño y SEO | [Decisiones de la landing](CLAUDE.md) |
| Qué archivos se generan | [Compilador estático](scripts/build.mjs) y [dependencias fijadas](package-lock.json) |
| Qué se midió y qué falta del plan orgánico | [Seguimiento comercial](../psyco-publicidad/README.md) cuando esté disponible el repositorio hermano |

La landing se sirve desde S3 a través de CloudFront y Cloudflare. Los tres HTML llevan sus recursos críticos incrustados. Esto simplifica el despliegue y evita solicitudes adicionales en la primera carga. Conservar ese modelo mientras cubra la necesidad. Las propuestas, copias con fecha, ZIP y `dist/` pueden estar desactualizados. Los originales editables están en la raíz del repositorio.

## Qué conservar al iterar

Decisiones del 16 de diciembre de 2026 a partir de la [auditoría inicial](../psyco-publicidad/publicidad/auditoria-rendimiento-verdme-2026-12-16.html). El informe corresponde a la versión anterior a estos ajustes.

| Cambio y motivo | Cómo comprobarlo tras una edición |
|---|---|
| El navegador pedía `/favicon.ico` y recibía 403. Se reutilizó el icono multirresolución de `psyco-web/app/favicon.ico`. | Conservar la copia de la raíz y el enlace en cada HTML. Tras publicar, comprobar HTTP 200 y contenido de imagen. |
| La portada carecía de un camino directo al equipo. | Probar «Conoce al equipo» desde el pie, las dos anclas de perfil, las acciones de WhatsApp y el regreso a la portada. |
| La oferta duplicaba el precio en un objeto que Google rechazó. | Leer el JSON-LD generado. Comparar la oferta mensual de Basic con la tarjeta visible. Mantener Equipos por cotización. Probar la URL publicada en [Resultados enriquecidos](https://search.google.com/test/rich-results). Nunca inventar reseñas para quitar un aviso. |
| Seis controles del diagrama tenían nombres incompletos. | Mantener los identificadores de textos SVG, su separación y `aria-labelledby`. El título breve de la guía usa `data-guide-title`. Probar Tab, Enter, espacio, Escape y el retorno del foco. |
| Las fotos de contacto también viajan dentro de las vCard. | Partir del original al cambiar una foto. JPEG de referencia de 288 px de ancho, proporción original y sin metadatos personales. El recorte circular pertenece al CSS. Abrir ambas vCard y revisar foto, nombre, cargo, correo y teléfono personal. |
| La minificación ahorra transferencia y las lecturas de tamaños agrupadas evitan recalcular el diseño en cada vista. | Mantener fuentes legibles. El compilador procesa los bloques simples `<style>` y `<script>` y conserva el CSS desde el comentario `/* Checkout ilustrativo aprobado */`. Si cambia la estructura, revisar el compilador. Probar también tras redimensionar las vistas de Pacientes y Finanzas. |
| Bricolage Grotesque Variable se repetía completa en cada página. | Mantener WOFF2 incrustado, pesos 200–800 y licencia SIL OFL 1.1 en sus metadatos. Para nuevos caracteres, regenerar el subconjunto desde `psyco-web/public/fonts/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2` con FontTools y Brotli. Incluir el español, signos y textos de las tres páginas, también los que genera JavaScript. Verificar los glifos, tildes, ñ, cifras y saltos de línea. |

### Estabilidad de la portada en escritorio · 16 de diciembre de 2026

Desde 741 px, el navegador puede pintar el texto antes de recibir el diagrama. El centrado se hace dentro de la fila disponible. En la misma celda del SVG se reserva su proporción `660 / 620` y se deja espacio para el botón de visita guiada y la fila de controles. Si cambia el `viewBox` o el tamaño de los controles, revisar esas reservas. Evitar alturas fijas que recorten la guía.

La portada es más larga que la ventana. El mínimo de `100svh + 1px` en el cuerpo hace que la barra vertical esté presente desde el primer dibujo sin alterar las medidas en `vw`. Para mantener los dos enlaces principales en las mismas líneas mientras llega Bricolage, la fuente de respaldo local usa la relación entre los anchos de ambos textos en Bricolage y en Arial (439 / 410,77). Recalcular si cambian las etiquetas, la fuente o el peso.

Probar `dist/index.html` en frío a 1350 × 940 con barra de desplazamiento clásica y superpuesta. Comparar varias cargas y revisar los eventos de desplazamiento en Chrome. Para reproducir el caso, servir el HTML en dos partes, con una pausa de unos 190 ms antes del SVG de procesos. Comparar las posiciones finales y el cambio de línea de los botones con la versión anterior. Probar la visita guiada y el regreso del foco con Escape.

## Preparar y comprobar la entrega

1. Revisar `git status --short`. Editar en la raíz. Con Node.js y npm, ejecutar `npm ci` al preparar el entorno o cambiar las dependencias y después `npm run build` en cada iteración del sitio. El compilador no genera el ZIP.
2. **Revisar el contenido de los archivos de salida.** Una vez se subió por error el HTML de trabajo. Una plantilla oculta se puede leer en el código fuente. Conservar la plantilla interna y la prueba de descarga por parámetro en los originales, y excluirlas de la entrega. El compilador reconoce `<template data-local-only ...>` y `<script data-local-only>` con ese atributo primero. Si cambia la sintaxis, comprobar explícitamente la exclusión. El compilador no limpia archivos anteriores de `dist/`.
3. Ejecutar esta comprobación rápida desde la raíz. Adaptar el inventario si se añade otra página pública.

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = name => readFileSync('dist/' + name, 'utf8')
const files = ['contact.html', 'error.html', 'favicon.ico', 'index.html', 'robots.txt', 'sitemap.xml']
assert.deepEqual(readdirSync('dist').sort(), files)
for (const file of files.filter(name => name.endsWith('.html'))) {
  const page = read(file)
  assert.equal((page.match(/<h1\b/g) || []).length, 1, file)
  assert.ok(page.includes('href="/favicon.ico"'), file)
  assert.doesNotMatch(page, /francisco|contacto-oculto|download-vcard|data-local-only|tel:\+573156269673|WORK,VOICE:\+573156269673/i)
}
const home = read('index.html')
assert.ok(home.includes('href="contact.html"'))
const schemas = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))
for (const type of ['Organization', 'WebSite', 'SoftwareApplication']) {
  assert.ok(schemas.some(item => item['@type'] === type), type)
}
assert.match(read('error.html'), /noindex/)
console.log('Comprobación básica superada')
JS
git diff --check
```

4. Servir la carpeta de salida con `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist`. Probar en `http://127.0.0.1:8080/` para que funcionen las rutas de raíz. Comprobar las interacciones afectadas, navegación móvil, acceso/registro, guías, contacto y error. Revisar a 360, 390, 640, 768, 1280 y 1440 px, zoom al 200 %, teclado y movimiento reducido. Cerrar el servidor al terminar.
5. Al optimizar, comparar antes y después en condiciones equivalentes. Registrar fecha, URL o versión, dispositivo, tamaño y compresión, LCP, CLS, bloqueo total y errores. Repetir Lighthouse en móvil y escritorio si cambia la carga o la interacción. El servidor simple no simula la compresión de Cloudflare. Usar la mediana de varias corridas si se comparan tiempos. Separar puntuaciones locales, [PageSpeed en producción](https://pagespeed.web.dev/) y datos de visitantes reales.

## Publicar cuando se solicite

Entregar los archivos verificados de `dist/` en la raíz de S3. Si se prepara un ZIP, incluir solo los archivos públicos en su raíz, cotejar su contenido con `dist/` y descomprimir antes de subir. Nunca incluir fuentes de trabajo, plantillas internas, planes, auditorías, dependencias ni el propio ZIP en el sitio.

| Objeto en S3 | Tipo de contenido | Ruta a invalidar en CloudFront si cambia |
|---|---|---|
| `index.html` | `text/html` | `/` y `/index.html` |
| `contact.html`, `error.html` | `text/html` | `/contact.html`, `/error.html`, según corresponda |
| `favicon.ico` | `image/x-icon` | `/favicon.ico` |
| `robots.txt` | `text/plain` | `/robots.txt` |
| `sitemap.xml` | `application/xml` o `text/xml` | `/sitemap.xml` |

- Comprobar la respuesta pública y el contenido tras invalidar las rutas afectadas. Si Cloudflare responde `CF-Cache-Status: DYNAMIC`, revisar primero CloudFront y el origen. Si sirve una copia antigua en caché, purgar solo las URL correspondientes. La protección de correo de Cloudflare puede modificar el HTML de contacto. Comparar enlaces, destinatarios y ausencia de datos internos.
- Probar `http://www.verdme.com/contact.html?utm_source=prueba` y su variante HTTPS. Ambas deben devolver 301 hacia `https://verdme.com/contact.html?utm_source=prueba`. El destino debe responder 200. La regla solo cubre `www` y conserva ruta y parámetros. No extenderla a `app.verdme.com`.
- En Search Console distinguir mapa leído, URL descubierta, último rastreo, canónica elegida e indexación. Verificar que el rastreo sea posterior a la publicación antes de atribuirlo a esta versión. No reenviar repetidamente una solicitud ya en cola.
- Registrar qué se verificó y qué queda pendiente en el [seguimiento de posicionamiento](../psyco-publicidad/README.md). Si cambia una regla, corregir su fuente y los ejemplos afectados en la misma iteración. Conservar el historial de mediciones.

## Antecedente de diseño · Propuesta V2 profesional

`index-v2-profesional.html` es la propuesta solicitada el 2026-11-24 para presentar el valor de Verdme de forma más rápida y objetiva. No reemplaza `index.html` ni el `index-v2.html` anterior.

- Primera pantalla: producto, audiencia, tres capacidades concretas, CTA y referencia al precio de Basic.
- Recorrido: gestión clínica, datos para RDA, cobros y finanzas, equipos, seguridad, planes y asesoría.
- Las secciones tienen altura natural y menos repetición; el ejemplo aprobado de pago se puede desplegar para explorarlo.
- Se reutilizan las vistas ilustrativas y los recursos incrustados de la landing actual. El checkout, las prestaciones y condiciones de Basic y los contactos se conservan.
- RDA significa captura de datos de Paciente y Consulta Externa; no se promociona envío, aceptación o certificación de interoperabilidad.

La propuesta sigue siendo un HTML autocontenido. Sus estilos de composición están en `verdme-v2-professional`; conserva los estilos de origen de las vistas y del checkout para mantener esos ejemplos sin cambios. La fuente de verdad comercial sigue siendo `features.md`.

Validación de la propuesta: 360, 390, 768, 1280 y 1440 px, incluida una ventana de 1280 × 640 y zoom al 200 %. Sin desbordes ni textos recortados; menú, anclas, foco por teclado y ejemplo desplegable comprobados. El checkout conserva el mismo HTML y los mismos estilos internos al compararlo con igual escala exterior. Revisión independiente de diseño y copy aprobada.
