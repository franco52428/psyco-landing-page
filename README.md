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

La landing se sirve desde S3 a través de CloudFront y Cloudflare. Cada HTML lleva sus recursos críticos incrustados. Los originales de portada, contacto y error están en la raíz. Las páginas especializadas se editan en [pages/](pages/). Regenerar los archivos de salida antes de utilizarlos.

### Guía de compra y medición GEO · 17 de diciembre de 2026

La [guía editorial](pages/elegir.html) se genera desde [pages.mjs](scripts/pages.mjs) con navegación, metadatos y pie compartidos. Tiene código p7 y se abre desde «Guía de compra» en la navegación compartida, la cabecera de Planes y el pie. En revisión local, abrir [la guía de compra](revision/como-elegir-software-para-psicologos.html). La entrega propone ocho URL indexables y una página de error. Antes de publicar, el [procedimiento externo](../psyco-publicidad/publicidad/configuracion-geo-verdme.html) separa las pruebas locales de los pasos con cuenta.

Después de publicar, ejecutar `npm run geo:live` con Node 22 o posterior y la misma carpeta dist. Compara sin seguir redirecciones la portada, siete páginas, sitemap y robots. Verifica señales de versión, título, encabezados, canónica y JSON-LD. No demuestra la indexación. Para registros W3C disponibles, usar `gzip -dc /ruta/privada/registro.gz | npm run --silent geo:referrals`. Requiere date, cs-method, cs-uri-stem, sc-status y cs-uri-query o cs(Referer). Cuenta GET 200 de páginas por día UTC y origen conocido. Prioriza utm_source frente al referente. Solo resume solicitudes, incluyendo posibles bots o etiquetas falsas. La caché y la política de privacidad pueden ocultar visitas. Nunca unir registros personales ni activar nuevos registros sin revisar costo y retención.

### Revisar las páginas especializadas · 16 de diciembre de 2026

Ejecutar `npm run review` y abrir [Historia clínica](revision/historia-clinica-para-psicologos.html). El menú y los enlaces de «Explora Verdme» permiten revisar las cinco páginas. **No publicar la carpeta de revisión.** Las cinco páginas, incluida [RDA](dist/rda-para-psicologos.html), se generan en `dist/` con canónica propia y sin `noindex`. El sitemap contiene siete URL con la portada y Contacto.

| Responsabilidad | Fuente y comprobación |
|---|---|
| Contenido y rutas | [Temas](pages/topics.mjs), escenarios HTML y [evidencia](pages/evidencia.md). Reservar `draft` para revisión interna. |
| Presentación | [Plantilla](scripts/pages.mjs) y [estilos](pages/pages.css). Reutilizan la fuente con su licencia, navegación, pie y menú de la portada sin copiar las demostraciones. Al cambiar los límites de esos bloques validar los dos destinos. |
| Visitas guiadas | [Composición](scripts/tours.mjs), [guiones](pages/tours.mjs) y [estilos](pages/tours.css). Historia y Centros usan los diagramas de la portada. Agenda, Cobros y RDA definen filas y conexiones propias con las guías y el trazado de la portada. Las [miniaturas](scripts/tour-art.mjs) reutilizan los retratos del equipo y representan las citas, el uso del paquete, las cuotas y el registro clínico. Cada fila indica el identificador, el título, el detalle y opcionalmente la clave de una ilustración compartida. El orden de las claves de cada guion determina el recorrido. |
| Entrega | [Compilador](scripts/build.mjs). `npm run build` genera `dist/` con las cinco páginas especializadas en la raíz. `npm run check` comprueba el inventario, los enlaces y el sitemap. Verificar que Historia y Centros cambien de estado por teclado sin desplazar la página. |

### Controles de contenido

Desde el 16 de diciembre de 2026 se protege la [cobertura de las cinco páginas](pages/auditoria-contenido.md). Ejecutar `npm run build && npm run review && npm run check`. Las dos compilaciones validan el HTML antes de escribirlo. El último comando revisa el paquete público y ejecuta [pruebas en memoria](scripts/coverage.test.mjs) de ambas variantes. Los casos negativos borran contenido de copias temporales en memoria para verificar que el control lo detecta.

1. [La guía RDA](pages/rda-groups.html) conserva los seis grupos con `data-rda` y la portada conserva la lista `.payment-methods`. [El generador de detalles](scripts/topic-details.mjs) los reutiliza y añade ejemplos y un selector móvil en la guía de RDA. Si se añade un grupo, darle una clave estable, un ejemplo y campos de control. Revisar las fuentes del proveedor al cambiar medios de pago.
2. Al cambiar [textos](pages/topics.mjs), [expediente](pages/expediente.html), [visitas](pages/tours.mjs) o preguntas de la portada, actualizar las dos lecturas del tema y sus fuentes. Los términos de [coverage.mjs](scripts/coverage.mjs) son independientes de los guiones. Si cambia la redacción, comprobar el significado y ajustar también la prueba que elimina la expresión anterior.
3. Abrir [la revisión](revision/index.html). Entrar directamente a cada especializada, recorrerla sin iniciar la visita y repetir con la visita, teclado y JavaScript desactivado. Probar el enlace a `#expediente`, los selectores de Historia, Centros y RDA y los medios de pago. Los controles de texto detectan omisiones conocidas. La revisión humana comprueba sentido, accesibilidad visual y nuevas capacidades aún sin criterio automatizado.

## Qué conservar al iterar

Decisiones del 16 de diciembre de 2026 a partir de la [auditoría inicial](../psyco-publicidad/publicidad/auditoria-rendimiento-verdme-2026-12-16.html). El informe corresponde a la versión anterior a estos ajustes.

| Cambio y motivo | Cómo comprobarlo tras una edición |
|---|---|
| El navegador pedía `/favicon.ico` y recibía 403. Se reutilizó el icono multirresolución de `psyco-web/app/favicon.ico`. | Conservar la copia de la raíz y el enlace en cada HTML. Tras publicar, comprobar HTTP 200 y contenido de imagen. |
| La portada carecía de un camino directo al equipo. | Probar «Conoce al equipo» desde el pie, las dos anclas de perfil, las acciones de WhatsApp y el regreso a la portada. |
| La oferta duplicaba el precio en un objeto que Google rechazó. | Leer el JSON-LD generado. Comparar la oferta mensual de Basic con la tarjeta visible. Mantener Equipos por cotización. Probar la URL publicada en [Resultados enriquecidos](https://search.google.com/test/rich-results). Nunca inventar reseñas para quitar un aviso. |
| Seis controles del diagrama tenían nombres incompletos. | Mantener los identificadores de textos SVG, su separación y `aria-labelledby`. El título breve de la guía usa `data-guide-title`. Probar Tab, Enter, espacio, Escape y el retorno del foco. |
| Canal único · 17 de diciembre de 2026 | Verificar que todos los enlaces de atención abran el WhatsApp corporativo con mensaje por motivo, sin nombres personales. Los perfiles conservan solo foto, nombre y cargo. Los datos individuales y el perfil oculto están excluidos de dist y revision. |
| La minificación ahorra transferencia y las lecturas de tamaños agrupadas evitan recalcular el diseño en cada vista. | Mantener fuentes legibles. El compilador procesa los bloques simples `<style>` y `<script>` y conserva el CSS desde el comentario `/* Checkout ilustrativo aprobado */`. Si cambia la estructura, revisar el compilador. Probar también tras redimensionar las vistas de Pacientes y Finanzas. |
| Bricolage Grotesque Variable se repetía completa en cada página. | Mantener WOFF2 incrustado, pesos 200–800 y licencia SIL OFL 1.1 en sus metadatos. Para nuevos caracteres, regenerar el subconjunto desde `psyco-web/public/fonts/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2` con FontTools y Brotli. Incluir el español, signos y textos de todas las páginas, también los que genera JavaScript. Verificar los glifos, tildes, ñ, cifras y saltos de línea. |

### Navegación y acciones de la portada

El 16 de diciembre de 2026 se decidió conservar la explicación completa para quien recorre la portada sin abrir enlaces. La acción destacada lleva al registro para independientes o a la demostración para equipos. Cada enlace dentro del texto amplía una función ya explicada en la sección.

Al revisar en móvil y escritorio, recorrer primero la página sin pulsar nada. Comprobar los ejemplos de procesos y de equipo, la historia clínica, el seguimiento de citas, el ejemplo de cobro y los diez medios de pago según la configuración de Wompi. Verificar también la visita de RDA, la seguridad y ambos planes. Abrir «Ver más» en Centros y RDA. Comprobar las cuatro funciones del equipo y el expediente en las preguntas y sus guías, y los seis bloques en la guía RDA. Las pruebas de contenido detectan si se traslada información esencial a desplegables. Revisar además la visibilidad con los estilos cargados.

Para revisar el menú, abrir [la portada de revisión](revision/index.html) después de ejecutar `npm run review`. La plantilla raíz tiene un marcador que [el generador](scripts/pages.mjs) sustituye por enlaces HTML de [los temas](pages/topics.mjs). Usar `menuLabel` si el título breve necesita contexto fuera de su página y `menuDescription` para indicar qué se encontrará al abrirla. Verificar los cinco destinos en revisión y en `dist/`, el cierre con Escape y los enlaces sin JavaScript. Probar Seguridad, Planes y Preguntas frecuentes desde la barra en escritorio y desde el menú en móvil. `npm run check` comprueba que «Soluciones» incluya cada tema público una sola vez y que la portada conserve sus enlaces de contexto.

Con este catálogo corto, la navegación directa permite encontrar cada solución sin escribir una consulta. Considerar guías cuando aparezcan preguntas recurrentes en Search Console o en conversaciones comerciales que requieran una explicación propia. Evaluar un buscador si los lectores tienen dificultades para localizar contenido dentro de esas guías. Conservar los [enlaces internos descriptivos](https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=es) en ambos casos.

### Estabilidad de la portada · 16 de diciembre de 2026

En móvil, alinear al inicio la cuadrícula durante la carga. Si se centra antes de recibir el diagrama, el texto salta hacia arriba cuando llega la segunda parte del HTML. Con una pausa de 190 ms antes del SVG, a 390 × 940 el CLS local pasó de 0,163 a menos de 0,001.

Desde 741 px, el navegador puede pintar el texto antes de recibir el diagrama. El centrado se hace dentro de la fila disponible. En la misma celda del SVG se reserva su proporción `660 / 620` y se deja espacio para el botón de visita guiada y la fila de controles. Si cambia el `viewBox` o el tamaño de los controles, revisar esas reservas. Evitar alturas fijas que recorten la guía.

La portada es más larga que la ventana. El mínimo de `100svh + 1px` en el cuerpo hace que la barra vertical esté presente desde el primer dibujo sin alterar las medidas en `vw`. Para mantener los dos enlaces iniciales en las mismas líneas mientras llega Bricolage, la fuente de respaldo local usa la relación entre los anchos de ambos textos en Bricolage y en Arial (420,35 / 393,54 ≈ 106,81 %). Recalcular si cambian las etiquetas, la fuente o el peso.

Medición puntual de Lighthouse en `http://127.0.0.1:8836/index.html` el 16 de diciembre de 2026. El archivo pesa 225 102 bytes, 78 506 con gzip local. El servidor de prueba lo entregó sin comprimir. En escritorio se obtuvo rendimiento 100, LCP 0,37 s y CLS 0,00059. En móvil se obtuvo rendimiento 99, LCP 1,68 s y CLS 0,00032. Ambos registraron 0 ms de bloqueo total, sin errores de ejecución y con 100 en accesibilidad, buenas prácticas y SEO. Repetir en producción tras publicar.

Probar `dist/index.html` en frío a 1350 × 940 con barra de desplazamiento clásica y superpuesta. Comparar varias cargas y revisar los eventos de desplazamiento en Chrome. Para reproducir el caso, servir el HTML en dos partes, con una pausa de unos 190 ms antes del SVG de procesos. Comparar las posiciones finales y el cambio de línea de los botones con la versión anterior. Probar la visita guiada y el regreso del foco con Escape.

### Ajustes de la auditoría integral · 16 de diciembre de 2026

Usar `npm run build && npm run check && npm run review && npm run check:browser` tras instalar las dependencias con `npm ci`. La prueba de navegador utiliza Chrome instalado, Playwright y axe-core. Revisa nueve anchos, el alto útil de portátil, los pasos en móvil, las leyendas, el acercamiento y los clics simulados. La tarjeta común de 1200 × 630 se genera con `npm run social` cuando cambia la marca. Mantener el PNG generado en la raíz y regenerar la salida. El navegador no necesita descargar esa tarjeta para mostrar la portada.

El paquete contiene 16 objetos. Publicar primero los recursos y las guías, comprobar sus respuestas y después actualizar la portada y el sitemap. Revisar los archivos nuevos con `git status --short` para incluir los originales de páginas, scripts y recursos en la próxima versión. Los informes internos, el ZIP y las carpetas de pruebas quedan fuera del sitio.

#### Medición de clics comerciales

Los enlaces de alta añaden un origen fijo de [public-links.mjs](scripts/public-links.mjs). `utm_content` distingue la página de salida. La versión de producción solicita `/acciones.json` al hacer clic en registro o WhatsApp comercial. El objeto solo contiene `{}`. Los dos parámetros son un código de página y una acción de una lista cerrada. Se omiten cookies, referente y parámetros recibidos. No se hacen solicitudes de medición en revisión, en local ni con Do Not Track o Global Privacy Control activos.

Para contar clics hay que disponer de registros de peticiones del CDN. Antes de activar registros adicionales, revisar coste, acceso y retención. Los registros de infraestructura pueden incluir IP y otros datos técnicos. Si Cloudflare sirve `/acciones.json` desde caché, excluir esa ruta de la caché de Cloudflare o usar registros de la capa que recibe al visitante. Comprobar una petición de prueba de extremo a extremo. No confundir el conteo con visitantes únicos, conversaciones enviadas, registros de cuenta o suscripciones.

Con un archivo de CloudFront W3C tabulado que incluya cabecera `#Fields`, fecha, método, ruta, consulta y estado, usar el siguiente comando en un entorno privado.

```sh
gzip -dc /ruta/privada/registro.gz | npm run --silent clicks
```

El resultado CSV agrupa fecha UTC, página, acción y cantidad. Mantener los registros originales fuera del repositorio. Para altas y primeras suscripciones confirmar por separado si la aplicación conserva el código de origen. Si no hay atribución disponible, preguntar cómo conocieron Verdme y registrar solo totales.

## Preparar y comprobar la entrega

1. Revisar `git status --short`. Editar en la raíz. Con Node.js y npm, ejecutar `npm ci` al preparar el entorno o cambiar las dependencias y después `npm run build` en cada iteración del sitio. El compilador no genera el ZIP.
2. **Revisar el contenido de los archivos de salida.** Una vez se subió por error el HTML de trabajo. Una plantilla oculta se puede leer en el código fuente. Conservar la plantilla interna y la prueba de descarga por parámetro en los originales, y excluirlas de la entrega. El compilador reconoce `<template data-local-only ...>` y `<script data-local-only>` con ese atributo primero. Si cambia la sintaxis, comprobar explícitamente la exclusión. El compilador no limpia archivos anteriores de `dist/`.
3. Ejecutar esta comprobación rápida desde la raíz. Adaptar el inventario si se añade otra página pública.

```sh
node --input-type=module <<'JS'
import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = name => readFileSync('dist/' + name, 'utf8')
const files = ['0f0c80fd3c38156ae0a577f957a33e2e.txt', 'acciones.json', 'agenda-para-psicologos.html', 'cobros-para-psicologos.html', 'como-elegir-software-para-psicologos.html', 'contact.html', 'error.html', 'favicon.ico', 'historia-clinica-para-psicologos.html', 'index.html', 'rda-para-psicologos.html', 'robots.txt', 'sitemap.xml', 'software-para-centros-de-psicologia.html', 'verdme-logo.svg', 'verdme-social.png']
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
| `como-elegir-software-para-psicologos.html` | `text/html` | `/como-elegir-software-para-psicologos.html` antes del pie compartido |
| `index.html` | `text/html` | `/` y `/index.html` |
| `historia-clinica-para-psicologos.html`, `agenda-para-psicologos.html`, `software-para-centros-de-psicologia.html`, `cobros-para-psicologos.html`, `rda-para-psicologos.html` | `text/html` | La ruta exacta de cada archivo actualizado. Subir los cinco antes de actualizar portada y sitemap. |
| `contact.html`, `error.html` | `text/html` | `/contact.html`, `/error.html`, según corresponda |
| `verdme-logo.svg` | `image/svg+xml` | `/verdme-logo.svg` |
| `verdme-social.png` | `image/png` | `/verdme-social.png` |
| `acciones.json` | `application/json` | `/acciones.json*` |
| `favicon.ico` | `image/x-icon` | `/favicon.ico` |
| `0f0c80fd3c38156ae0a577f957a33e2e.txt` | `text/plain` | `/0f0c80fd3c38156ae0a577f957a33e2e.txt` |
| `robots.txt` | `text/plain` | `/robots.txt` |
| `sitemap.xml` | `application/xml` o `text/xml` | `/sitemap.xml` |

- Comprobar la respuesta pública y el contenido tras invalidar las rutas afectadas. Si Cloudflare responde `CF-Cache-Status: DYNAMIC`, revisar primero CloudFront y el origen. Si sirve una copia antigua en caché, purgar solo las URL correspondientes. Verificar el número de WhatsApp y la ausencia de correos, teléfonos personales y datos internos en el HTML de Contacto.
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

## IndexNow después de publicar · 17 de diciembre de 2026

Desde la raíz de psyco-landing-page, con Node 22 o posterior, ejecutar `npm run build && npm run check`. La clave pública se copia sin modificaciones. Para la primera activación subir solo `dist/0f0c80fd3c38156ae0a577f957a33e2e.txt` a la raíz de S3 como text/plain. Invalidar en CloudFront la ruta del archivo indicada en la tabla y esperar la finalización. Comprobar que [la clave pública](https://verdme.com/0f0c80fd3c38156ae0a577f957a33e2e.txt) devuelve 200 y contiene exclusivamente el nombre sin extensión. Mantenerla publicada. Si persiste un 404, comprobar el objeto, el origen y la caché de esa ruta.

1. Ejecutar `npm run indexnow`. Solo lee producción. Comprueba sitemap, las ocho páginas y la clave. Debe imprimir «Clave, sitemap y páginas verificados». Para limitar la prueba, indicar rutas después de `--`.
2. En cada despliegue esperar la invalidación y comprobar la versión publicada. Notificar únicamente las páginas nuevas o modificadas. Si la última novedad fue la guía, ejecutar una vez `npm run indexnow -- --send /como-elegir-software-para-psicologos.html`. Si cambió también la portada, incluir `/` en el mismo comando. Publicar la clave por sí sola no requiere otro aviso. Las bajas quedan fuera de este flujo basado en el sitemap vigente.
3. El comando repite la comprobación antes del POST. Guardar fecha, rutas y respuesta. HTTP 200 indica recepción y 202 indica validación de clave pendiente. Revisar la actividad en Bing Webmaster Tools y luego URL Inspection. No repetir avisos por falta de indexación.
4. Ante 400 revisar el formato, 403 la clave pública, 422 el dominio y alcance de las rutas, 429 esperar antes de reintentar. Si hay un timeout tras enviar, comprobar primero el historial. Ver [protocolo IndexNow](https://www.indexnow.org/documentation).

El envío es manual tras la publicación en AWS. No hay avisos desde el navegador del visitante, el build ni los tests.
