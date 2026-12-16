# Qué debe conservar cada página especializada de Verdme

Auditoría editorial del 16 de diciembre de 2026 · Material de trabajo interno · Colombia

**Hallazgo principal.** Quien llega desde Google a una página especializada puede quedarse con dudas que la portada ya resuelve. La pérdida más grande está en RDA. También faltan ejemplos operativos en Cobros y Centros. Las cinco visitas funcionan y ofrecen contexto adicional, pero parte del contenido importante solo se encuentra en la portada.

Se compararon [la portada](../index.html), incluidas las ilustraciones, los controles del diagrama, las visitas, las condiciones comerciales y las preguntas frecuentes, con las cinco páginas de `revision/`. Los hallazgos de abajo describen la versión anterior a la corrección.

**Resultado de la iteración local del 16 de diciembre de 2026.** Se implementaron los cinco recorridos de la tabla y se incorporó la [generación del expediente en PDF](../revision/historia-clinica-para-psicologos.html#expediente) con sus permisos, modelos, aprobaciones y trazabilidad. La portada y las guías comparten los seis grupos de RDA y los diez medios de pago. El ejemplo de PSE comunica el registro en Finanzas y el estado de la sesión, sin prometer una notificación adicional. La [matriz de evidencia](evidencia.md) y los [controles de contenido](../README.md#controles-de-contenido) permiten verificar cambios posteriores. La guía de RDA se incorporó después a la salida pública local.

## Orden de trabajo y prueba de aceptación

| Orden | Página y pregunta del visitante | Qué conservar | Qué debe poder responder al terminar |
|---|---|---|---|
| 1 | [RDA](../revision/rda-para-psicologos.html) · ¿Qué datos puedo registrar y dónde? | Ficha frente a atención, guardado progresivo, permisos, revisiones y límites del servicio. | Recorrer los seis grupos de la portada, distinguir participantes y explicar qué queda registrado al guardar. |
| 2 | [Cobros](../revision/cobros-para-psicologos.html) · ¿Cómo sé quién me pagó y quién me debe? | Cinco sesiones, dos cuotas y la diferencia entre sesiones disponibles y saldo pendiente. | Seguir un cobro desde el enlace hasta Finanzas, distinguir un pago manual de uno aprobado en Wompi y localizar los medios disponibles. |
| 3 | [Centros](../revision/software-para-centros-de-psicologia.html) · ¿Qué puede hacer mi equipo y cuántas personas puedo vincular? | Dos espacios, roles configurables y el caso de Laura, Andrés, Camila y Mateo. | Entender la agenda compartida, quién puede ver saldos o historias y cómo comprobar la capacidad de licencias. |
| 4 | [Historia clínica](../revision/historia-clinica-para-psicologos.html) · ¿Cómo retomo el proceso correcto? | Los tres procesos de Lorena, la comparación y las notas por participante. | Pasar de la última sesión al plan y la siguiente cita, incluso en atención de pareja o grupal. |
| 5 | [Agenda](../revision/agenda-para-psicologos.html) · ¿Qué seguimiento me queda pendiente? | Las dos citas, sus horarios, las modalidades de cobro y la inasistencia. | Distinguir las citas del día de los procesos sin próxima sesión y saber cuándo interviene otra persona del equipo. |

Los enlaces de la tabla abren la versión local generada con `npm run review`. La prioridad responde a la pérdida de contexto y al riesgo de interpretar mal el producto. Las observaciones siguientes muestran el diagnóstico previo a los cambios.

## 1. RDA · Recuperar el detalle antes de presentar los límites

**Comparación.** La sección [Datos para el RDA](../index.html#datos-rda) ofrece tres grupos de ficha y tres de consulta. La [respuesta sobre RDA](../index.html#preguntas) añade ejemplos por campo. La página especializada dedica dos filas a los datos, tres preguntas a guardado, permisos y revisiones, y cinco pasos a la visita. Incluso al completar los cinco pasos, faltan dos grupos y los otros cuatro están incompletos.

| Grupo en la portada | Cobertura en la especializada | Detalle que falta recuperar |
|---|---|---|
| Identificación y contacto | Parcial. Identificación genérica, fecha de nacimiento y contacto. | Distinguir documento, nombres y medios de contacto. |
| Información demográfica | Parcial. Residencia. | Lugar de nacimiento, caracterización y aseguramiento. |
| Antecedentes de salud | Ausente. | Problemas de salud, medicamentos y antecedentes familiares. |
| Notas por participante | Parcial. La visita indica cómo seleccionar a la persona. | Mostrar que las notas y hallazgos de cada participante se vinculan a la sesión. |
| Diagnósticos, riesgos y alergias | Parcial. Menciona diagnósticos y alergias. | Diagnóstico principal y relacionados con sus códigos, factores de riesgo, alergias o intolerancias con estado y fecha de inicio cuando se conocen. |
| Incapacidades, formulación y órdenes | Ausente. | Periodo y días, medicamento, dosis, vía y duración, descripción del procedimiento ordenado. Explicar que se documenta información dentro del alcance de la práctica. |

### Propuesta de lectura

1. Usar «Datos para el RDA» como nombre de navegación. Ahora el menú dice «RDA de consulta externa» y «Explora Verdme» dice «Consulta externa». Ambos ocultan el alcance de la ficha del paciente.
2. Abrir con la pregunta «¿Qué registro en la ficha y qué registro en cada consulta?». Reutilizar las dos columnas y el selector móvil de la portada. Mantener los seis grupos en HTML y ampliar los campos en cada uno. La tabla de dos filas puede retirarse al integrar su contenido.
3. Desarrollar el ejemplo al seleccionar **Consulta externa**. «Lorena y Ana comparten una sesión familiar. En el detalle de la atención, el profesional elige a Lorena para registrar sus notas y hallazgos. Después cambia a Ana para documentar lo que corresponde a ella. Los registros quedan vinculados a la sesión.»
4. Contestar «¿Qué puedo guardar y quién puede verlo?». Conservar los indicadores de campos, el guardado parcial, la separación entre consultar y editar por bloque y el historial limitado a registros clínicos estructurados. El rol del ejemplo depende de la configuración del espacio.
5. Conservar a la vista una aclaración breve sobre el alcance y ubicar la explicación completa y la fuente oficial después del ejemplo. El registro de datos no prueba generación, firma, transmisión, validación ni aceptación. Evitar presentar los campos como requisitos exhaustivos, atribuciones para prescribir o expedir documentos o garantía de cumplimiento.

**Ejemplo de redacción para el grupo más sensible.** «Si corresponde a tu práctica y cuentas con los permisos necesarios, puedes consignar el periodo de una incapacidad, los datos de una formulación o la descripción de un procedimiento ordenado. En una formulación puedes registrar el medicamento, la dosis, la vía y la duración.»

**Actualización del 16 de diciembre de 2026.** Con la autorización del responsable, la guía de RDA se incluye en la navegación, el mapa y la salida de S3 con canónica propia y sin `noindex`. El [enlace actual de MinSalud](https://www.minsalud.gov.co/ihce/rda/Paginas/inicio.aspx) devolvió HTTP 429 en una consulta desde este entorno. Al repetir la solicitud automatizada se obtuvo el mismo límite. La disponibilidad para un visitante queda sin confirmar. La [referencia de MinSalud sobre los tipos de RDA](https://www.minsalud.gov.co/ihce/Paginas/resumen-digitales-de-atencion.aspx) proporciona contexto para la terminología. Las capacidades de Verdme se sustentan en [la evidencia del producto](evidencia.md#5-rda-de-paciente-y-consulta-externa) y [los límites de captura](../features.md#captura-de-datos-para-rda-de-paciente-y-consulta-externa).

## 2. Cobros · Del enlace a la cuenta por cobrar

**Se conserva.** El ejemplo separa saldo y sesiones con más claridad que la portada. También explica el envío manual por WhatsApp, la cuenta propia de Wompi, el comprobante opcional y la diferencia entre el paquete del paciente y la suscripción del profesional.

**Se pierde.** «Ver formas de pago» conduce a un ejemplo de cuotas. En la portada, [Finanzas](../index.html#finanzas) distingue movimientos, obligaciones, ingresos y valores pendientes. La pregunta sobre Wompi explica la URL de eventos y enumera diez medios sujetos a configuración. El control «Pagos» muestra un caso concreto con PSE y el estado final de la sesión.

**Cambio propuesto.** Llamar al enlace «Ver un ejemplo de cuotas». Después del paquete, mostrar dos momentos del mismo caso. Antes de la aprobación se comparte el enlace. Después de la confirmación de Wompi, el primer abono de $250.000 queda registrado y faltan $250.000. Siguen disponibles tres sesiones. Mostrar dónde consultar el movimiento y cómo distinguirlo de un registro manual. Incorporar la configuración de eventos y un desplegable de medios desde una lista común revisada antes de publicar. Evitar trasladar las cifras de octubre de la ilustración de Finanzas al paquete de mayo. Confirmar el mecanismo de aviso al profesional antes de repetir esa promesa de la portada.

[Fuentes de Cobros](evidencia.md#4-cobros-y-paquetes) · [Finanzas](../features.md#finanzas-cobros-y-paquetes) · [Integración con Wompi](../features.md#integración-con-wompi)

## 3. Centros · Terminar el recorrido de gestión del equipo

**Se conserva.** Es la página que mejor desarrolla la diferencia entre cargo y permiso. El selector explica bien el cambio entre consulta propia y centro. En el ejemplo, Camila agenda y Mateo registra pagos. Otra distribución es posible.

**Se pierde.** La [visita de Centros](../index.html#centros) permite entender que el pago puede ocurrir antes o después de atender, que caja consulta saldos autorizados y que recepción puede programar la próxima cita. Las preguntas de gestión añaden búsqueda por nombre o documento, activación y desactivación de profesionales y licencias contratadas, en uso y disponibles. El detalle de [Equipos](../index.html#planes) no se explica en el ejemplo.

**Cambio propuesto.** Completar el paso de Mateo con el momento del pago y los permisos sobre saldos. Cerrar la atención con la programación de la próxima cita. Reunir las dos preguntas casi iguales sobre recepción y emplear el espacio para «¿Cómo sé si puedo vincular otro profesional?». Mostrar qué capacidad consultar antes de activar un acceso, diferenciarla del permiso para consultar información clínica y enlazar las condiciones de Equipos junto a la cotización. Conservar el contacto de Victoria.

[Fuentes de Centros](evidencia.md#3-centros-y-permisos) · [Capacidades de la organización](../features.md#L38-L54)

## 4. Historia clínica · Del registro al plan de trabajo

**Se conserva.** El ejemplo de Lorena comunica la diferencia entre los procesos individual, familiar y grupal. La página añade la nota general, los registros por persona y los adjuntos.

**Se pierde.** En [Pacientes](../index.html#pacientes) se ve la última sesión, si hay nota y si existe una próxima cita. El control «Seguimiento» habla de revisar y ajustar objetivos e intervenciones. La pregunta sobre parejas y familias explica que cada participante conserva su ficha. En móvil se ocultan etiquetas del diagrama, entre ellas el vínculo madre e hija. Ese dato no se recupera expresamente en el guion especializado.

**Cambio propuesto.** Introducir a Ana como hija de Lorena en el texto visible. Añadir al comparador de procesos la próxima acción de cada uno, explicando cómo revisar el plan, ajustar una intervención y programar el seguimiento. Incluir una respuesta breve sobre pareja y fichas individuales. Mantener una única paciente en el ejemplo o presentar la vista de Alba de la portada como otro caso independiente.

[Fuentes de Historia](evidencia.md#1-historia-clínica) · [Planes y notas](../features.md#L120-L151)

## 5. Agenda · Mostrar también las citas que faltan

**Se conserva.** Dos citas de la misma persona en procesos distintos, cambio de hora, participantes, paquete, cobro separado, opción sin cobro e inasistencia según lo acordado.

**Se pierde.** El control «Seguimiento» de [Procesos](../index.html#procesos) reúne dos preguntas de trabajo diario. ¿A quién atiendo hoy? ¿Qué proceso sigue sin próxima sesión? Falta además la conexión con la agenda de otros profesionales y con el regreso al proceso clínico desde el seguimiento.

**Cambio propuesto.** Completar la semana de ejemplo con una decisión tras la cita del viernes. «El proceso familiar de Lorena y Ana sigue sin próxima cita. Desde la agenda, elige ese proceso para programar la siguiente sesión». Distinguir el resumen del día del calendario. Para equipos, explicar que programar para otro profesional requiere permisos. Sustituir «Una sesión utilizada» por «Incluida en el paquete» en la parada que ilustra la programación. El escenario no establece si la cita ya ocurrió ni cuándo se descuenta.

[Fuentes de Agenda](evidencia.md#2-agenda) · [Agenda y sesiones](../features.md#agenda-y-sesiones) · [Resumen del día](../features.md#L282)

## Causa común y control para futuras versiones

[La plantilla](../scripts/pages.mjs) presenta un ejemplo, tres preguntas por tema en el [catálogo actual](topics.mjs) y enlaces de cierre. [Las visitas](../scripts/tours.mjs) reutilizan los dibujos de Historia y Centros, junto con controles compartidos. Sus [guiones](tours.mjs) son independientes. Los bloques de RDA, la lista de medios, la vista de Finanzas, los detalles de gestión y las cuatro explicaciones adicionales del diagrama inicial quedan fuera de esa reutilización.

- **En cada especializada** debe poder entenderse el caso, la tarea, los datos disponibles, el resultado y las condiciones de acceso sin iniciar una animación ni regresar a la portada.
- **Una fuente por tema.** Extraer listas y grupos comunes a datos compartidos. Renderizar un resumen en la portada y añadir ejemplos, campos y decisiones en la especializada. Comprobar las claves de cada grupo, además de los enlaces y pasos que ya revisa [el verificador](../scripts/check.mjs).
- **Enlaces con propósito.** Usar los accesos existentes para precios y seguridad general. Reservar enlaces dentro de la explicación para la siguiente tarea, por ejemplo pasar de revisar un proceso a programar su próxima sesión. Evitar otra hilera de botones y mantener los permisos aplicables junto a la acción.
- **Prueba editorial.** Entrar a cada URL desde cero. Responder la pregunta de aceptación de la tabla sin abrir otra página. Repetir en móvil, con la visita finalizada y con JavaScript desactivado. Si una respuesta esencial solo aparece en una ilustración o en la portada, sigue pendiente.

### Alcance de la comprobación

En Chrome local se verificaron los 38 pasos de los cinco recorridos a 1350 y 390 px. Historia tiene 9, Agenda 7, Centros 10, Cobros 7 y RDA 5. A 390 px sin JavaScript se cotejaron las cinco versiones de «Leer el recorrido» con sus guiones. También se comprobó el selector móvil de la portada y el inventario de seis grupos de RDA y diez medios de pago. El contenido ausente en la especializada tampoco se recupera al iniciar la visita.

Se usaron [el catálogo comercial](../features.md) y [la matriz de sustento](evidencia.md). Se verificaron las 39 referencias locales de la matriz y las revisiones actuales de los repositorios citados, coincidentes con la revisión anterior de producto. Esta es una comparación editorial de archivos locales. No se realizaron pruebas con cuentas clínicas, una nueva revisión jurídica ni mediciones de posicionamiento en producción.
