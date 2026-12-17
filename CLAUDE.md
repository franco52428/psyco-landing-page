# Lineamientos de producto, comunicación y diseño para la landing de Verdme

Este archivo es obligatorio para cualquier cambio dentro de este repositorio. Define cómo mantener una landing comercial, creíble y coherente con el producto real.

## Antes de editar verdme.com

`AGENTS.md` enlaza a este archivo. Mantener aquí las decisiones. `GEMINI.md` y `.github/copilot-instructions.md` remiten a esta guía y al README. La referencia vigente es la landing de la raíz y sus decisiones del 16 de diciembre de 2026. Las variantes, propuestas, campañas y el paquete de traspaso documentan otras etapas. Conservarlos sin trasladar automáticamente sus textos, canales o diseños a la portada.

1. Leer [la guía de trabajo](README.md) y [las capacidades y límites](features.md). Revisar los archivos que toca la petición y los cambios locales pendientes. Mantener el diseño y los recorridos que queden fuera del encargo.
2. Editar los originales. `dist/` se regenera con `npm run build`. **Para S3 se entrega solo la salida pública verificada**. El HTML fuente de contacto incluye información interna, incluso cuando el navegador la oculta.
3. Al cambiar una decisión duradera, actualizar su regla con fecha, motivo, alcance y prueba. Separar lo probado en local de lo publicado y de lo confirmado por Google. Las métricas y pendientes de campaña se registran en [publicidad](../psyco-publicidad/README.md). No publicar, hacer commit ni push sin solicitud del usuario.

## Fuente de verdad del producto

Antes de redactar, diseñar o aprobar una sección, leer [features.md](./features.md).

- Solo promocionar capacidades verificadas allí.
- Cuando haya duda, revisar el `main` vigente de `psyco-web` y actualizar `features.md` antes de cambiar la landing.
- No convertir una idea, prototipo, rama o intención de roadmap en una promesa pública.
- No usar “factura” o “facturación” para las cuentas de cobro de Verdme.

## Audiencia y trabajo a resolver

La audiencia principal son psicólogos independientes y centros de atención psicológica que necesitan continuidad entre lo clínico, lo administrativo y lo financiero. Por decisión del usuario del 2026-11-24, mencionar ambos públicos de forma explícita; “centros de atención psicológica” describe a los equipos que prestan atención bajo una misma razón social, sin atribuirles una categoría de habilitación sanitaria.

La landing debe ayudarles a reconocer tres tensiones:

1. La información del consultorio queda dispersa entre agenda, notas, archivos y cobros.
2. El trabajo posterior a cada sesión compite con el tiempo y la energía clínica.
3. Cobrar y hacer seguimiento no debería romper la continuidad del proceso terapéutico.

La promesa central de Verdme es orden y continuidad: reunir la operación real del consultorio en un flujo sereno, trazable y bajo el criterio del profesional.

## Objetivo de conversión

En la portada, destacar una acción comercial por bloque y una por cada alternativa de precio. Conservar el registro de independientes y la demostración por WhatsApp para equipos. Integrar enlaces de lectura en el texto y mantener las visitas como controles secundarios sin pulsaciones (16 de diciembre de 2026).

Quien solo recorre la portada debe poder entender la oferta completa. Antes de editar, comparar con la versión publicada sección por sección. Conservar las explicaciones, los ejemplos gráficos y los recorridos. Conservar los dos botones iniciales, el ejemplo de recepción y el recorrido interactivo de cinco pasos en Pacientes. Cada etapa mantiene su vista HTML ampliable con datos ficticios, una explicación y un enlace a la guía correspondiente. Al actualizar las vistas, contrastarlas con psyco-web y respetar los permisos de cada rol. Conservar el ancla #finanzas para el carrusel y #paso-cobro para la etapa de cobro. Presentar las cuatro capacidades del equipo en Preguntas frecuentes y en la guía de Centros. Mantener los diez medios de pago en Finanzas y ambos planes visibles. En RDA reutilizar la introducción y la visita de la guía. Los botones «Ver más» de Centros y RDA llevan a sus páginas. Los enlaces, el menú y las preguntas frecuentes amplían el contenido visible. Si cambia una funcionalidad, verificar su alcance antes de conservar o ampliar una afirmación.

El menú «Soluciones» presenta una lista única de páginas especializadas. Evitar duplicar temas con anclas de secciones que explican lo mismo (16 de diciembre de 2026). Conservar las anclas en el contenido. Seguridad, Planes y Preguntas frecuentes tienen accesos propios en la barra de escritorio y se agrupan debajo de las soluciones en móvil. Generar ambas salidas con el mismo catálogo y comprobar la navegación sin JavaScript. Incluir la guía de RDA en Soluciones, en la sección correspondiente de la portada y en el mapa. Ver [validación de la portada](README.md#navegación-y-acciones-de-la-portada).

La portada ofrece dos recorridos. El profesional independiente puede crear cuenta en `https://app.verdme.com/signup`. Un equipo puede explorar `#centros` y solicitar demostración o cotización por WhatsApp. Conservar el acceso a `https://app.verdme.com/login` para quien ya usa Verdme. Comprobar menú, primer bloque, precios, cierre, preguntas frecuentes y pie al cambiar destinos.

Comunicar primero lo que distingue al producto. Un paciente puede participar en varios procesos con sus propios objetivos, sesiones y notas. La misma plataforma admite consulta independiente y espacios organizacionales. Los permisos personalizables permiten, por ejemplo, que recepción agende sin tener acceso general a la historia clínica. Presentar estos beneficios con ejemplos concretos y ficticios.

Conservar la distinción entre historia clínica, agenda, gestión de pagos y paquetes para pacientes, y la suscripción del profesional a Verdme. Desarrollar Resumen Digital de Atención (RDA) en su primera mención. El alcance verificado es la captura de datos del paciente y de consulta externa según permisos y criterio profesional. Evitar afirmar generación, validación, firma, envío, aceptación o certificación. No inferir prestaciones para Basic. Mantener la regla de evitar «gratis», «sin tarjeta» o garantías sin respaldo comercial.

### Contacto y soporte · 16 de diciembre de 2026

**Decisión del 17 de diciembre de 2026.** El único canal público para información, planes, demostraciones, cotizaciones, producto, alianzas y soporte es el [WhatsApp corporativo](https://wa.me/573156269673), solo mensajes. Usar el motivo de consulta en lugar de personas en etiquetas, mensajes, botones y llamadas a la acción. Conservar las acciones de cuenta y legales.

- Usar mensajes iniciales distintos para información, soporte y demostración. El visitante decide si envía. Mantener los mensajes sin datos de pacientes. Los correos genéricos de versiones anteriores dejaron de ser canales de la web.
- Conservar nombre, cargo, foto y anclas de los dos perfiles públicos como presentación. Sin enlaces individuales, llamadas, correos, QR de contacto o vCard. Mantener datos privados solo dentro de plantillas data-local-only del original. Conservar format-detection en Contacto. Probar todas las salidas con npm run check.
- En el pie de la portada conservar «Conoce al equipo» junto a los canales directos. Permite llegar a `contact.html` desde el sitio aunque el visitante no venga de un buscador. Mantener también las acciones de cuenta y los enlaces legales de Basic. Conservar las columnas de marca, Contacto y Verdme, el separador y el copyright, con apilado responsive.
- Solo Didier y Victoria son públicos. Conservar el perfil de Francisco en la plantilla local. No copiarlo a otros materiales, metadatos, tarjetas o artefactos. Mantener los enlaces de los QR a `/contact.html#didier-franco` y `/contact.html#victoria-sanchez`. Si cambia una ruta, revisar también los QR codificados y enlaces impresos.
- En `error.html` explicar el problema sin códigos técnicos y ofrecer acceso, regreso a la portada y ayuda por WhatsApp. Conservar `noindex`.

## Arquitectura del mensaje

Para secciones comerciales, usar esta secuencia como guía editorial. Las páginas de contacto y error resuelven tareas específicas.

1. **Resultado:** abrir con el cambio que la persona quiere sentir en su práctica.
2. **Contexto:** nombrar el costo de la dispersión sin dramatizar ni culpabilizar.
3. **Mecanismo:** explicar cómo Verdme conecta agenda, procesos, notas y cobros.
4. **Prueba de producto:** mostrar interfaces y flujos que existen en `main`.
5. **Diferenciador:** explicar que el psicólogo puede recibir pagos de sus pacientes online y gestionar los cobros desde Verdme.
6. **Confianza:** presentar controles de acceso y trazabilidad verificados, sin absolutos.
7. **Conversión:** cerrar con una invitación concreta y de bajo riesgo.

## Tono y enfoque publicitario

### Criterio editorial auditado (2026-11-24)

- Denominación de audiencia: “psicólogos independientes y centros de atención psicológica”. En mensajes de operación usar “equipo” o “gestión del equipo”; evitar el imperativo impreciso “coordina tu centro”. El menú puede abreviar la sección como “Atención en equipo”.
- “Centro de atención psicológica” es una denominación descriptiva de uso clínico, no una forma jurídica ni sinónimo de IPS. No deducir habilitación sanitaria de que varios profesionales compartan razón social. La categoría IPS solo se menciona cuando corresponda a la entidad; no usarla como nombre genérico del público.
- Usar “pacientes” en el copy clínico y comercial de la landing. Conservar los textos internos del checkout aprobado. Usar “sesiones” para la unidad de atención y “consulta independiente” o “práctica” según el contexto; “consultorio” no debe excluir al público institucional.
- Presentar “Procesos clínicos” como categoría y la atención individual, de pareja, familiar o grupal como posibilidades. Evitar títulos que reduzcan la capacidad a grupos.
- Cada bloque debe aportar una función distinta: continuidad clínica, información del paciente, resumen financiero, cobro online, gestión del equipo, seguridad y contratación. Reducir frases genéricas y repeticiones. El cierre invita a conocer el producto sin afirmar que todo está resuelto ni que la gestión desaparece.
- Conservar la oferta, el precio y las condiciones de Basic. Las viñetas de la portada agrupan prestaciones. Aclarar que los enlaces bajo las tarjetas presentan las condiciones de Basic, sin atribuirlas por defecto a Equipos.
- Evidencia de nomenclatura: [Centro de Atención Psicológica de la Universidad de los Andes](https://cienciassociales.uniandes.edu.co/centro-de-atencion-psicologica/quienes-somos/) y [Centro de Familia y Atención Psicológica de la UPB](https://upb.edu.co/centro-de-atecion-psicologica-medellin). Ambos usan la denominación de atención psicológica; se presentan con distinta figura de prestación (objeto social diferente e IPS, respectivamente). La elección del término comercial para Verdme es una decisión editorial basada en ese uso, no una clasificación legal de sus clientes.


El tono es humano, sereno, directo y profesional.

- Hablar de “tú” con respeto y cercanía.
- Escribir frases cortas, concretas y fáciles de escanear.
- Priorizar beneficios operativos observables: menos dispersión, mayor continuidad, claridad sobre pendientes.
- Reconocer siempre el criterio y la responsabilidad del psicólogo.
- Evitar tecnicismos cuando una expresión cotidiana comunica mejor.
- Evitar grandilocuencia: “revolucionario”, “perfecto”, “la mejor”, “cambia vidas”, “garantizado”.
- Evitar lenguaje ansioso, hospitalario, bancario o corporativo.
- No caricaturizar la carga administrativa ni usar expresiones que resten seriedad al oficio.

## Reglas de copy

- Un encabezado debe comunicar una sola idea y, cuando sea posible, un resultado.
- El subtítulo explica el mecanismo; no repite el titular.
- Una tarjeta describe una capacidad real y su utilidad inmediata.
- No atribuir inteligencia, automatización o inferencia a funciones que dependen de acciones del usuario.
- “Dictado por voz” significa insertar texto hablado; no significa interpretar ni redactar clínicamente.
- “Compartir por WhatsApp” significa abrir el enlace listo para compartir; no significa envío automático.
- “Seguimiento de Wompi” se refiere a estados e información reportada por la integración.
- En la sección de pagos online, abrir con el beneficio: el psicólogo recibe pagos de sus pacientes online y gestiona los cobros desde Verdme. El detalle puede explicar los distintos medios disponibles y la actualización automática de pagos y estados reportados en las finanzas de Verdme; no presentarlo como integración con contabilidad externa. Reservar la explicación del proveedor de pagos para el momento de habilitar la función; la marca puede permanecer en las vistas ilustrativas y el checkout aprobado. Usar links, saldos y estados como respaldo del beneficio, sin presentar el mensaje como una secuencia de pasos, insinuar que Verdme recibe fondos ni prometer registro de pagos fuera de lo reportado por la integración.
- En Seguridad, comunicar la protección en varios niveles: métodos de acceso para la cuenta, cifrado de los datos clínicos sensibles verificados en `features.md` y control de sesiones. La continuidad se expresa como información organizada para retomar el trabajo, sin prometer disponibilidad permanente, respaldos ni protección absoluta.
- En Planes y precios, presentar Basic por $99.000 COP mensuales para psicólogos independientes y Equipos con cotización A tu medida para centros de atención psicológica (decisión del usuario, 2026-11-24). Usar dos tarjetas inspiradas en la sección de precios de `index-propuesta-4.html`: Basic clara y Equipos oscura, listas con marcas de verificación y acciones de registro y cotización. Conservar la lista y las condiciones documentadas de Basic; Equipos incluye todo lo de Basic para cada psicólogo, gestión centralizada de agenda, gestión centralizada de cobros y pagos, y permisos personalizados para usuarios vinculados. No inventar tarifas para Equipos ni atribuirle automáticamente las condiciones de Basic. No llamar módulos a todas las prestaciones ni afirmar que Basic incluye todo lo mostrado en la landing. “Historia clínica” se refiere al expediente y las notas organizadas por el profesional, el cifrado al alcance verificado de datos clínicos sensibles, y el acceso 24/7 no implica un SLA de disponibilidad ininterrumpida. Para Basic, destacar la activación y cancelación autónomas, sin permanencia, penalidad por cancelar ni costos ocultos, con acceso hasta terminar el periodo pagado. El detalle de la conservación durante un año y la solicitud posterior por soporte vive en los términos y la política de cancelación enlazados. Ubicar esta sección después de Seguridad y antes del cierre de asesoría.
- Evitar métricas, testimonios, logos de clientes, premios o sellos sin evidencia aprobada.
- Evitar resultados médicos, clínicos, legales o financieros garantizados.

## Fuente de verdad visual

### Antecedente de diseño · Propuesta V2 del 24 de noviembre de 2026

Solo al trabajar en esa variante se aplican las reglas de este párrafo. La petición del usuario de una V2 más profesional, objetiva y con mayor valor visible desde el inicio se desarrolla en `index-v2-profesional.html`. Preservar `index.html` y el `index-v2.html` anterior. Para esta propuesta se autoriza composición compacta con alturas naturales, CTA en el hero, precio de Basic visible desde el inicio y una agrupación más breve del contenido. Estas decisiones sustituyen únicamente en la propuesta las reglas de pantalla completa, ausencia de botones en el hero y secuencia individual de cada módulo. Las cinco secciones destacadas del hero original no son obligatorias en esta variante. Mantener capacidades verificadas, público, nomenclatura clínica y límites de RDA, condiciones comerciales, accesibilidad, recursos autocontenidos y checkout aprobado. El ejemplo de pago se despliega con un control nativo para explorar el detalle; su interior permanece idéntico. No publicar ni sustituir la landing activa por inferencia.

La landing conserva su paleta y apariencia aprobadas anteriores a la actualización de tema (referencia: `index.html` del commit `cc709f5`). **Decisión del usuario, 2026-10-25:** conservar los textos y los ejemplos actualizados, y revertir únicamente el tema de la landing. No sincronizar los colores globales de la página con el tema actual de `psyco-web` ni modificar textos como parte de una actualización visual sin petición explícita.

Los ejemplos sí reproducen el tema vigente de `psyco-web`: consultar [`../psyco-web/app/winter-theme.css`](../psyco-web/app/winter-theme.css) y las superficies y roles compartidos de [`../psyco-web/app/globals.css`](../psyco-web/app/globals.css). Mantener sus estilos acotados a las vistas y al visor, sin sobrescribir la paleta global de la landing. La fuente y su licencia están en [`../psyco-web/public/fonts/bricolage-grotesque/`](../psyco-web/public/fonts/bricolage-grotesque/).

El paquete [`verdme-handoff-v0`](./verdme-handoff-v0/README.md) conserva contexto histórico de producto y diseño. Sus valores cromáticos verde bosque, radios pequeños y prototipo visual ya no definen la identidad de la landing. Sus mocks no aprueban nuevas funcionalidades, rutas, datos ni comportamientos. Toda capacidad comercial sigue sujeta a `features.md`.

## Dirección visual Verdme Invierno

### Principios

- Humano, clínico, sobrio y claro; nunca hospitalario.
- Editorial y luminoso, con el mismo aire frío y sereno del producto.
- Base azul pizarra para navegación y acciones; superficies blanco hielo y grises verdosos para lectura y jerarquía.
- Líneas finas, cambios suaves de superficie y sombras discretas como en el producto.
- La botánica, si aparece, es contextual y ocasional; no sustituye la iconografía funcional.
- La capa tecnológica se comunica mediante estructura y retículas tenues, sin estética genérica de IA.

### Tokens base

- Fondo de aplicación y papel: `#F4F7F6`; superficie de lectura: `#FCFDFD`; tarjeta blanca: `#FFFFFF`.
- Papel frío más profundo: `#E5EBEA`; fondo del cuerpo: `#F8FAF9`.
- Texto principal: `#273031`; texto secundario: `#5D6C6D`.
- Acción y navegación profunda: `#173C3B`; acción o selección media: `#465D60`; acento suave: `#8AA1A2`.
- Línea suave: `#DCE6E4`; línea marcada: `#B4C7C6`; borde de control: `#B8C9C8`.
- Selección suave: `#DCE8E7`; cubierta o bloque tenue: `#E8EFEE`.

Estos son roles de referencia tomados del tema invierno vigente en `psyco-web`, no un tema nuevo. Usar colores semánticos solo con el significado y contraste adecuados. Los colores oficiales de Wompi se reservan para el checkout ilustrativo.

### Tipografía

- Usar **Bricolage Grotesque Variable**, la fuente de `psyco-web`, con pesos 400, 500 y 600 y una sola familia para la landing.
- Incrustar en `index.html` los WOFF2 necesarios para el contenido en español como `data:` URI dentro de `@font-face`, con atribución SIL Open Font License 1.1. No cargar Google Fonts, CDN ni archivos de fuente separados. Mantener una pila de sistema como fallback.
- La tipografía interna del checkout de Wompi conserva su apariencia aprobada y queda excluida de la fuente global de la landing.
- Usar pesos moderados. Reservar 600 para titulares y énfasis; evitar bloques completos en negrita y no introducir otra familia para títulos.
- Titular principal fluido entre 2.15 y 2.8 rem en escritorio, y entre 2 y 2.25 rem en móvil, con interlineado compacto y tracking negativo sutil. Debe mantener una proporción equilibrada con la vista de producto y el resto del hero al 100% de zoom.
- Títulos de secciones comerciales entre 1.85 y 2.4 rem en escritorio, y entre 1.7 y 2 rem en móvil. Usar una misma escala en Procesos, Pacientes, Finanzas, Cobros, Seguridad y el cierre; conservar la tipografía propia de las vistas ilustrativas del producto.
- Texto de lectura entre 1 y 1.2 rem, con 1.55–1.75 de interlineado.
- No usar mayúsculas sostenidas salvo etiquetas breves con tracking amplio.

### Composición

- Ancho máximo general: 1180–1240 px.
- Diseñar primero para 360–430 px y escalar hasta escritorio.
- Secciones editoriales con 88–128 px verticales en escritorio y 64–80 px en móvil. Las demostraciones de producto que caben en un pantallazo pueden usar 32–52 px en escritorio y descontar la altura de la barra fija del alto visible.
- Mantener grandes zonas de aire y alineación consistente.
- Conservar el encabezado de categoría, los dos recorridos comerciales y el ejemplo interactivo de un psicólogo con tres procesos. La sección «Roles y permisos para tu equipo» muestra el recorrido organizacional. La vista de Agenda y los cinco accesos de propuestas anteriores son antecedentes.
- Mantener las anclas de navegación y los enlaces publicados. La secuencia actual pasa por `#procesos`, `#centros`, `#pacientes`, `#finanzas`, `#datos-rda`, `#seguridad`, `#planes`, `#preguntas` y `#acceso`. La navegación móvil usa un menú nativo que se cierra al elegir una opción, hacer clic fuera o pulsar Escape.
- Preservar la composición responsive actual de cada sección y el pie de altura natural. Las restricciones de altura de propuestas antiguas no justifican recortar contenido.
- Distribuir y centrar el contenido dentro de esa altura. El aire vertical es parte intencional de la composición: no compactar el hero ni reducir las secciones para mostrar el siguiente bloque antes, salvo petición explícita del usuario. Las propuestas sobre tipografía, marcos, sombras o controles deben respetar esta decisión.
- Aplicar una altura mínima, nunca una altura fija que recorte el contenido. En móvil, con zoom o en ventanas bajas, permitir que la sección crezca lo necesario para mantener legibilidad, controles y contenido completos. Al modificar la altura del menú, actualizar el descuento de las secciones y comprobar los distintos tamaños.
- Usar los radios del producto como referencia: 14 px pequeño, 16 px medio, 18 px grande, 24 px amplio y 12 px para acciones. Reservar círculos y pastillas para controles o estados que los necesiten.
- Priorizar divisores de 1 px y cambios sutiles de superficie. Usar sombras suaves de baja opacidad para dar profundidad a elementos elevados.
- Alternar con sutileza papel frío y superficie blanco hielo entre módulos consecutivos, usando divisores finos para señalar el cambio sin fragmentar el recorrido.
- No convertir cada contenido en una tarjeta. Preferir secciones editoriales, listas lineales, superficies blancas y demostraciones de producto separadas por aire o líneas finas.
- Las retículas, patrones y señales tecnológicas deben permanecer tenues y subordinadas al contenido.

### Componentes y estados

- CTA primario con fondo `#173C3B`, texto claro y contraste AA; `#465D60` se conserva para hover, selección y acentos medios.
- CTA secundario con fondo `#FCFDFD` o transparente y borde `#B8C9C8`.
- Links, inputs y controles con foco visible de 2 px en `#465D60` y offset suficiente.
- Estados de producto usan color más texto o icono; nunca solo color.
- Controles táctiles de mínimo 44 × 44 px.
- Iconos lineales, sobrios y consistentes. No usar emojis como iconografía de interfaz.

### Imágenes y mockups

- **Decisión de diseño persistente — ejemplos completos en móvil (2026-10-25):** todas las vistas de muestra conservan el mismo lienzo y contenido completos de escritorio también en móvil y tablet. Escalar proporcionalmente la vista entera dentro de su marco; no recortarla, ocultar menús, quitar filas, resumir tarjetas ni reorganizar su interfaz según el ancho del dispositivo. La página comercial sí adapta sus columnas y textos alrededor de las vistas. Los ejemplos se presentan directamente en la sección, sin controles «Ampliar» ni visor de pantalla completa, por decisión del usuario del 2026-10-25. Esta decisión prevalece sobre las recomendaciones generales de simplificar los mocks en móvil.

- Priorizar UI realista construida con HTML/CSS o capturas verificadas del producto.

### Referencias históricas de Agenda y del módulo separado de Procesos

Aplicar las siguientes pautas únicamente a las variantes que contienen esas vistas. La portada actual presenta los procesos mediante un diagrama con visita guiada.

- La vista ilustrativa de agenda del hero toma como referencia estructural [`img/agenda.png`](./img/agenda.png): marco de navegador, navegación lateral, cabecera, pestañas, selector de día, sesiones, estados, avisos y acciones. Conservar esa riqueza visual sin reutilizar nombres ni datos de la captura y sin depender del PNG para renderizar la landing.
- El encabezado de Agenda debe seguir el `PsycoContextHeader` de `psyco-web`: fondo Invierno, retícula tenue, línea de señal, título y descripción a la izquierda y hojas del recurso `public/images/patient-context-cover.png` a la derecha. Incrustar ese recurso en `index.html` para mantener la landing autocontenida.
- Escalar las hojas del encabezado con `background-size: auto 100%` y `background-position: right center`, como en la app. La línea de señal debe reservar a la derecha un ancho proporcional a 1,3 veces la altura del encabezado para no atravesar el área de hojas.
- En escritorio, presentar la vista ilustrativa en un marco 16:9 suficientemente amplio para reconocer la interfaz real. Ajustar la cantidad de filas visibles a ese formato sin cortar las acciones ni comprimir en exceso sus controles; en móvil, permitir más altura si hace falta para conservar legibilidad.
- Conservar el aire de la aplicación entre el encabezado contextual, las pestañas, los controles de fecha y la lista de sesiones al escalar el mock; no resolver el formato apilando estos bloques sin separación.
- En una sesión futura de esa vista, mostrar las acciones verificadas **Ver detalles**, **Reprogramar** y **Cancelar sesión**; mantenerlas legibles también cuando la vista se estrecha.
- En las acciones del mock de Agenda, **Editar/Reprogramar** usa el icono `SquarePen` y **Cancelar sesión** usa `Trash2`, como `SessionsDirectoryList` en `psyco-web`.
- Debajo del título de cada proceso en la lista de sesiones, mostrar los alias ficticios de los pacientes citados. Mantener las acciones de una sesión en la misma línea en escritorio cuando haya espacio suficiente.
- Procesos clínicos es el primer módulo destacado después del hero. Su demostración usa la vista real a escala: menú principal completo con Procesos clínicos activo, directorio de procesos, encabezado Invierno de `PsycoContextHeader`, pestañas y notas asociadas a sesiones. La cabecera reproduce el degradado, la retícula, la señal tenue que termina antes del libro, la jerarquía del título y la insignia compacta. El libro es `../psyco-web/public/images/processes/process-dossier-signal.png`, incrustado como `data:` URI para conservar el archivo único. La demostración debe dejar espacio suficiente para leer el mensaje en un pantallazo de escritorio. El mensaje usa un título y un solo párrafo centrados en conservar el contexto y la continuidad entre sesiones; las funciones verificadas en `features.md` sirven como respaldo breve, sin describir la pantalla paso a paso ni atribuir decisiones clínicas a la aplicación.

### Vistas de Pacientes y Finanzas

- La demostración de Pacientes sigue la composición real del producto: menú lateral, directorio con hojas y estados, encabezado contextual Invierno, pestañas, resumen de consentimiento y procesos vinculados. Construirla a escala con HTML/CSS, usar alias ficticios y adaptar sus paneles para móvil sin depender de una captura.
- La sección de Pacientes retoma la composición editorial del hero en espejo: demostración del producto a la izquierda y mensaje a la derecha en escritorio. Conservar la proporción y los espacios de la aplicación entre encabezado, pestañas, resumen y procesos al escalar la vista; en tamaños estrechos, apilar el texto antes de la demostración y simplificar el detalle interno para conservar legibilidad.
- En la portada, RDA reutiliza la tarjeta de Equipos con sus cinco pasos y el panel de guía en lugar del texto durante el recorrido en escritorio. En Finanzas, mantener las dos flechas sin «Ampliar». La etapa Cobrar de la consulta en cinco pasos sí conserva su visor ampliable (16 de diciembre de 2026).
- En Finanzas, conservar el carrusel horizontal de la portada con el resumen de `pages/cobros.html` y el gráfico de `tours.cobros`. Ubicar un único botón «Ver más» debajo de los medios de pago, fuera del carrusel, como en RDA. Verificar desplazamiento táctil, flechas, teclado y lectura sin JavaScript.

Cuando una variante incluye el bloque independiente de pagos online, conservar su composición original. En la portada vigente el mensaje está integrado en Finanzas.

- La sección de pagos online coloca la demostración a la izquierda y el mensaje a la derecha en escritorio; en móvil, presenta primero el mensaje. Ambos deben caber completos en un pantallazo de escritorio, considerando la barra fija. Ajustar el espacio exterior y escalar uniformemente el contenedor visual según la altura disponible; preservar el interior del checkout aprobado.
- En esa sección, el rótulo y el beneficio principal abren directamente el mensaje; no añadir una franja de logos Verdme–Wompi encima del titular.
- Mantener el bloque de pagos conciso: rótulo, titular, un párrafo y el checkout ilustrativo. No repetir el mensaje en una lista de beneficios debajo del párrafo.
- En las vistas ilustrativas de Agenda, Procesos clínicos, Pacientes y Finanzas, conservar el mismo menú principal de la aplicación: marca, cinco destinos, sección activa, Ajustes y Cerrar sesión, con proporciones y espaciados equivalentes al escalarlo.
- Los mockups ilustrativos solo muestran funciones presentes en `features.md`.
- No inventar métricas, nombres reales, historiales clínicos ni testimonios.
- Usar la interfaz real de `psyco-web` con el tema invierno como referencia para proporción, densidad y jerarquía. No reutilizar datos privados ni depender de capturas externas.
- Si aparecen Pacientes, Procesos o Agenda, conservar su lenguaje visual diferenciado: hojas suaves para personas, señal estructurada para procesos y datos en primer plano para agenda. No repetir estos motivos como ornamento general de todas las secciones.
- Todo icono operativo debe ser SVG lineal, usar `currentColor`, mantener una geometría consistente y estar incrustado en `index.html`.

### Regla de oro: ejemplo ilustrativo de Wompi

El ejemplo ilustrativo del caso de pago con Wompi está aprobado y es inmutable. Ningún cambio de estilo, refactor o ajuste responsive puede modificar su contenido o presentación interna.

- No cambiar su HTML, copy, monto `$120.000`, comercio “TU NOMBRE AQUÍ”, concepto, textos auxiliares, medios de pago, orden ni marcas representadas.
- No cambiar sus SVG incrustados, colores oficiales, tipografía interna, proporciones, espaciado, radios, sombras, distribución, tamaños ni comportamiento responsive.
- No sustituir sus símbolos, logos o recursos visuales ni aplicarles los tokens generales de Verdme.
- Se puede ajustar únicamente el contenedor exterior de la sección de cobros para integrarlo con la landing, siempre que el ejemplo `.wompi-checkout` y todos sus descendientes permanezcan visual y estructuralmente idénticos.
- Si una regla general entra en conflicto con esta excepción, prevalece la preservación exacta del ejemplo de Wompi.

## Accesibilidad y responsive

### Regla de oro: diseño multidispositivo

Todo cambio debe diseñarse y validarse para móvil, tablet y escritorio desde el inicio. Una versión de escritorio reducida no cuenta como experiencia responsive terminada.

- Diseñar la composición base para 360–430 px y adaptarla deliberadamente a 768, 1280 y 1440 px.
- Reordenar, apilar, simplificar u ocultar detalle secundario cuando el espacio cambie; no limitarse a reducir tipografía o escalar toda la interfaz.
- Mantener jerarquía, legibilidad, CTA, navegación y contexto de producto en cada tamaño.
- Evitar scroll horizontal, texto recortado, controles superpuestos y zonas táctiles menores de 44 × 44 px.
- Los mockups deben conservar texto útil legible; en móvil se simplifican antes de comprimirse.
- Probar estados de foco, zoom al 200%, contenido largo y saltos de línea en todos los rangos relevantes.
- El ejemplo ilustrativo de Wompi también debe comprobarse en cada tamaño, pero permanece sujeto a su regla de preservación exacta: si presenta un problema, se reporta antes de modificar su interior.

- HTML semántico: un solo `h1`, jerarquía de encabezados y landmarks claros.
- Todo texto debe seguir legible a 200% de zoom.
- Ninguna sección debe producir scroll horizontal a 360 px.
- Imágenes y visuales deben usar `max-width: 100%` y escalar con su contenedor.
- Los mockups complejos deben simplificarse o escalarse de forma controlada en móvil, sin texto ilegible.
- Navegación accesible por teclado, foco visible y etiquetas `aria` donde hagan falta.
- Respetar `prefers-reduced-motion`.
- No usar movimiento continuo ni animaciones que bloqueen la lectura.

## SEO y metadatos

### Guía de compra y GEO · 17 de diciembre de 2026

Mantener la comparación en `pages/elegir.html` como recurso editorial independiente de las cinco soluciones. Conservar la navegación y el pie compartidos, las 14 preguntas con enlaces a sus ejemplos y el índice por tema y la separación entre condiciones de suscripción y cobros a pacientes. La guía usa p7. Mantener «Guía de compra» después de Soluciones en escritorio y como acceso separado de las cinco soluciones en la navegación compacta por debajo de 1080 px. En Planes usar un enlace de texto junto al título, sin competir con las acciones de cada plan. Verificar menú de una línea y enlace visible con las pruebas de navegador. Mantener estables los códigos previos. Al añadir otra URL actualizar mapa, navegación, medición, inventario de S3 y controles en `npm run check` y `npm run check:browser`. Verificar en producción con `npm run geo:live`. No equiparar acceso de rastreadores, indexación, citas y clientes. Mantener la medición de referentes en agregados fuera del navegador.


### Páginas especializadas · 16 de diciembre de 2026

La portada explica la oferta completa y cada especializada debe responder por sí sola la pregunta de quien llega desde una búsqueda. Conservar en la lectura normal las tareas, los ejemplos, el resultado y los límites de acceso aunque no se inicie la visita. Al tocar una función en la portada o en sus preguntas frecuentes, contrastar la [auditoría](pages/auditoria-contenido.md), ampliar la página correspondiente y revisar los [controles de contenido](scripts/coverage.mjs). La guía RDA conserva los seis grupos en pages/rda-groups.html. Cobros reutiliza los medios de Wompi de la portada. Ejecutar las [pruebas de regresión](README.md#controles-de-contenido) antes de entregar.

La generación del expediente en PDF reúne datos registrados de los procesos seleccionados. Distinguir el documento completo del resumen para tercero autorizado y comprobar aprobaciones, acceso al paciente y permisos de consulta, generación y descarga. Mantener el [alcance verificado](features.md#expediente-de-historia-clínica-en-pdf) al cambiar los textos, la visita, las preguntas frecuentes o los datos estructurados. La descarga no demuestra envío de correo, transmisión de un RDA ni inclusión en un plan concreto.

En todos los ejemplos de equipo, los permisos configurados para los roles del usuario en el espacio activo determinan qué puede ver y hacer. Presentar cada distribución de tareas como ejemplo. Usar siempre datos ficticios sin repetir etiquetas de «datos ficticios» en las vistas públicas para evitar ruido visual (16 de diciembre de 2026). No deducir permisos del nombre de un cargo.

Para conservar la correspondencia entre producto, publicidad y marco colombiano, revisar [la matriz de evidencia](pages/evidencia.md) al cambiar una afirmación. Contrastar el contexto y los expedientes de `psyco-normatividad-legal`, la interfaz de `psyco-web` y el comportamiento de `psyco-api`. Distinguir las capacidades visibles de las disponibles solo en la API y de los proyectos en planificación. Limitar la promesa al alcance demostrable. No trasladar expedientes internos al HTML público.

En las cinco guías (16 de diciembre de 2026), comprobar en Chrome a 1366 × 768 que cada bloque cabe bajo el menú de 71 px. Medir por separado la introducción con su visita, #detalle, el expediente cuando corresponda y las respuestas con su complemento. Recorrer las visitas sin desplazamiento y desplegar los medios de pago. Para conservar el contenido y la legibilidad, ajustar espacios y dejar que los bloques crezcan en pantallas pequeñas o con texto ampliado. Evitar alturas fijas y recortes.

En todas las ampliaciones (16 de diciembre de 2026), mostrar debajo de la imagen la leyenda de la vista activa y reservar su altura para que se lea sin desplazamiento. Si la vista original no lleva leyenda, proporcionar una descripción solo para la ampliación. Probar las flechas, el teclado y el cambio de orientación.

Para conservar el diseño de «Una consulta en cinco pasos» (16 de diciembre de 2026), [el visor compartido](scripts/journey-viewer.mjs) toma el marco, la barra, las flechas, la hoja de estilos, el diálogo y la navegación de index.html al compilar. Cambiar esos elementos en su fuente común. Para que la leyenda acompañe la imagen sin competir con el título de sección, conservar título y descripción en línea con tipografía secundaria y el enlace aparte. Mantener en [la integración de las guías](pages/product.js) solo la conexión con las visitas y los selectores. Validar tanto el paso simple como el carrusel, la ampliación y la lectura sin JavaScript. En los carruseles de las guías, situar las flechas fuera del marco para mantener libre la vista y su leyenda. Comprobar los bordes a 360 y 1366 px y la navegación ampliada. Comparar la portada compilada antes y después cuando el cambio se limite a las guías.

Para mostrar el producto en las guías (16 de diciembre de 2026), [el compilador de vistas](scripts/product-views.mjs) reutiliza los lienzos de portada y [el expediente](pages/records.html) adaptado de la propuesta 9. Mantener las vistas como HTML inerte con datos ficticios, sin cargar el portal ni simular acciones reales. Para la [ficha de paciente](pages/demographics.html) revisar los grupos de patient-demographic-fields de psyco-web. Validar la correspondencia entre cada paso, el rol, las fechas y la vista antes de añadir un acceso «Ver en Verdme». No usar la galería como sustituto de la explicación visible. Probar el selector, las flechas, Escape, el retorno de foco y la vista ampliada sin scroll a 1366 × 768. Revisar las pruebas de permisos ilustrados de Centros al modificar la agenda.

En las instrucciones de la portada y las guías, indicar el menú del paciente, el proceso clínico o la atención según corresponda. Reservar los nombres para los casos ilustrados y las demostraciones (16 de diciembre de 2026).

En Centros (16 de diciembre de 2026), conservar la visita inicial y explicar después las funciones, la puesta en marcha y las preguntas del equipo sin añadir bocetos, selectores ni galerías. Comprobar el recorrido y sus permisos.

En Agenda, Cobros y RDA (16 de diciembre de 2026), integrar el visor de portada en la explicación de cada tarea para evitar galerías independientes. Comprobar que cada bloque quepa bajo la navegación a 1366 × 768.

En RDA (16 de diciembre de 2026), mantener dos secciones visibles al desplazarse, una por paciente y otra por consulta externa. Verificar los cinco grupos de Información general, sus marcas RDA y HC y el acceso por permisos contra psyco-web. Comprobar los 26 campos del ejemplo colombiano y las dos ampliaciones. Para consulta externa mostrar la sesión iniciada con las nueve tarjetas compactas de SessionClinicalRecordView en su orden original, en un ejemplo con permisos para todos los bloques. Así se ve el alcance de la ficha sin desplegar un diagnóstico ni alterar los ejemplos de sesiones finalizadas.

En Agenda (16 de diciembre de 2026), reservar #seguimiento para Mis actividades y los procesos sin próxima sesión. Mantener el enlace a Cobros en preguntas frecuentes para centrar el recorrido en la continuidad de la atención.

En Historia clínica (16 de diciembre de 2026) integrar el plan individual y la ficha familiar en un único carrusel de procesos con flechas laterales y una leyenda por vista y la lista de expedientes en #expediente. Así se ve cada ejemplo junto a su explicación. Mantener los tres pasos a la izquierda y la vista de expedientes a la derecha, sin leyenda ni párrafos adicionales bajo la imagen. Evitar un carrusel adicional. Probar ambas flechas, la leyenda, Ampliar, Escape y el retorno del foco en las tres vistas.

Las cinco páginas llevan visita guiada por decisión del 16 de diciembre de 2026. Conservar las conexiones y controles de la portada como fuente común. [Los guiones](pages/tours.mjs) y los ejemplos de cada página deben coincidir en participantes, cifras y permisos. Antes de modificar la portada o sus delimitadores, revisar [la composición de las visitas](scripts/tours.mjs). Tras compilar, recorrer las dos visitas de portada y las cinco especializadas. Probar selección directa, Anterior, Siguiente, Finalizar, Escape, retorno de foco, movimiento reducido y lectura sin JavaScript. Las visitas son ejemplos explicativos y no conceden permisos ni realizan operaciones en la aplicación.

Las páginas usan rutas planas `.html` para S3. Editar `pages/` y regenerar con el compilador. Probar `npm run build && npm run check && npm run review`. El 16 de diciembre de 2026 se autorizó incluir las cinco guías en la salida pública con canónica propia y sin `noindex`. La guía de RDA se limita al registro de datos de Paciente y Consulta Externa. Diferenciarlo del expediente PDF y evitar promesas de transmisión, aceptación o cumplimiento. La autorización de contenido no implica un despliegue. Conservar los selectores de ejemplo accesibles sin JavaScript, el espacio reservado para ambos estados y la opción de reducir movimiento.

El 16 de diciembre de 2026 se incorporaron [ilustraciones por escenario](scripts/tour-art.mjs) para que se puedan distinguir los participantes, las fechas y el estado de las sesiones y los pagos sin iniciar la visita. Reutilizar los retratos de la portada, mantener las cifras en el texto accesible y verificar las conexiones, las etiquetas móviles y los símbolos SVG en la salida final.

- La portada concentra la búsqueda «software para psicólogos en Colombia». Conservar un único H1 claro por página, HTML significativo sin ejecutar JavaScript, idioma español, viewport, color de tema, título específico y descripción fiel. Revisar también la vista previa social al cambiar el mensaje.
- Usar HTTPS y `verdme.com` sin `www`. La canónica de la portada es `https://verdme.com/`. Contacto declara su propia URL. Excluir fragmentos, etiquetas UTM, variantes duplicadas, páginas internas y errores de canónicas y sitemap. Mantener `robots.txt` accesible y con la referencia absoluta al mapa.
- Mantener los bloques JSON-LD `Organization`, `WebSite` y `SoftwareApplication` enlazados por sus identificadores. La oferta de Basic refleja precio, moneda y periodicidad visibles. El bloque redundante `priceSpecification` causó un aviso en la prueba de Google. No reintroducirlo sin validar. Para `aggregateRating` se necesitan valoraciones reales, verificables y visibles. Revisar conjuntamente textos, oferta, contactos y datos estructurados.
- Para otra intención de búsqueda, comprobar primero si la cubre una página existente. Al crear una página pública añadir enlace interno, metadatos, canónica, entrada en `sitemap.xml`, salida en [el compilador](scripts/build.mjs) y comprobaciones de publicación. Revisar que la ruta elegida funcione en S3.

### Controles tras la auditoría integral · 16 de diciembre de 2026

Mantener el estado previo al pago en Cobros hasta que se confirma el abono. Tres sesiones permanecen disponibles aunque el saldo cambie de $500.000 a $250.000. La guía debe medir su altura después de mostrar el acceso de producto para que no cubra el paso activo. En el visor compartido, conservar el encuadre inicial, el detalle desplazable voluntario y la leyenda siempre visible. Validar a 1280 × 720 y 1366 × 768 con `npm run check:browser` además de las comprobaciones de compilación.

Mantener la [tarjeta social y la medición de clics](README.md#medición-de-clics-comerciales) fuera de los datos clínicos. Conservar el origen fijo de página sin copiar parámetros del visitante. Distinguir clics, altas y suscripciones. Evitar promesas generales de cifrado y disponibilidad del servicio.

## Restricciones de implementación

- El sitio sigue siendo estático. Cada HTML incorpora CSS, JavaScript, tipografía, SVG e imágenes necesarios para mostrarse. El favicon compartido, el mapa y las reglas de rastreo se publican por separado. Node y esbuild solo se utilizan al preparar el paquete.
- La [guía de trabajo](README.md) documenta las siete mejoras, sus motivos, cómo regenerar la entrega, pruebas de no regresión y validación en producción. Al tocar los archivos fuente, mantener el contrato de los bloques locales y del checkout con el compilador.
- No copiar literalmente el HTML o CSS de `verdme-handoff-v0/prototype/` ni inferir funcionalidad desde sus mocks.
- No romper el módulo visual de Wompi ya aprobado.
- Preservar cambios del usuario no relacionados.

## Definición de terminado

Un cambio comercial está listo cuando:

1. Toda capacidad está respaldada por [features.md](./features.md).
2. La jerarquía conduce a un CTA principal sin distracciones.
3. El resultado visual sigue Verdme Invierno de `psyco-web`: papel frío, superficie blanco hielo, texto azul pizarra, navegación profunda, selección gris verdosa, líneas finas y radios del producto.
4. No hay emojis como iconos, ornamento botánico repetido, claims absolutos ni promesas de IA no verificadas.
5. Funciona sin desbordes a 360, 390, 768, 1280 y 1440 px.
6. Teclado, foco, contraste, headings y landmarks son coherentes.
7. El ejemplo ilustrativo de Wompi permanece idéntico en contenido, estructura y presentación interna.
8. Para cambios del sitio, generar y probar la salida pública según el README. Revisar el archivo real que se va a subir, además de lo visible. El contenido interno debe estar ausente y los recursos críticos incrustados.
9. `git diff --check` no reporta errores.

Para cambios exclusivamente documentales, validar enlaces, instrucciones y coherencia con los archivos vigentes.

## Golden rule de diseño mantenible

- Aplicar [engineering-design-rules.md](engineering-design-rules.md) al escribir o
  refactorizar código, scripts y herramientas; consultar el
  [catálogo ampliado](design-pattern-catalog.md) según el problema.
- Reglas: `DESIGN-001`, `SOLID-001`, `SIMPLICITY-001`, `ORCHESTRATION-001`,
  `PATTERN-001`, `SIZE-001`, `REFACTOR-001` y `DESIGN-REVIEW-001`.
- Antes de implementar, definir responsabilidades, contratos, reutilización y
  alternativas. Procesos de varios pasos usan orquestación declarativa y
  delegados cohesivos, con efectos y transacciones explícitos.
- La revisión contrasta el diseño con archivos/unidades y comportamiento real.
  Usar patrones solo donde aporten; justificar complejidad y preservar alcance,
  contratos, datos, seguridad y reglas de validación de este proyecto.
- Aplica proporcionalmente: no imponer clases o infraestructura a análisis
  legales/financieros, documentación o contenido gráfico. Preservar migraciones
  históricas, originales aprobados, artefactos autocontenidos y controles locales.
  Un archivo grande declarativo no autoriza fragmentarlo ni reescribirlo.

## IndexNow · 17 de diciembre de 2026

Conservar la clave pública estable en la raíz y en dist. El paquete contiene 16 objetos. Seguir el procedimiento de IndexNow del README tras publicar e invalidar. Para evitar anunciar versiones antiguas, ejecutar la vista previa y usar --send solo para rutas canónicas modificadas y publicadas. Mantener la clave fuera del sitemap. Probar con npm run check y registrar por separado recepción e indexación. No enviar al compilar, al visitar la página ni en pruebas.

## Metadatos de las ocho páginas · 17 de diciembre de 2026

Publicar verdme-logo.svg generado del símbolo de portada antes del HTML. Mantener alineados título, descripción, Open Graph y X. Conservar la ruta directa desde inicio en BreadcrumbList y la fecha visible del artículo. Las prestaciones descritas deben ser visibles y estar documentadas en features.md. Validar npm run check antes y npm run geo:live después del despliegue. No añadir perfiles, valoraciones o certificaciones sin evidencia.
