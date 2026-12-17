# Sustento de las páginas especializadas de Verdme

Revisión editorial y técnica de Colombia del 16 de diciembre de 2026. Material interno. El compilador excluye este informe y la auditoría de contenido de los HTML públicos.

## Criterio de revisión

Se contrastó [el alcance comercial](../features.md) con las copias locales de main de psyco-normatividad-legal (5cd45d0), psyco-web (9082998c) y psyco-api (86c2888a). El primer repositorio delimita el papel de Verdme y el tratamiento de la información. El segundo muestra qué opciones encuentra el usuario. El tercero permite confirmar los datos y operaciones que se admiten. Las referencias relativas asumen los repositorios hermanos dentro de GitHub.

La última fecha de sincronización registrada en [Colombia](../../psyco-normatividad-legal/normatividad/colombia/last-sync.md) al revisar el material era el 3 de diciembre de 2026. Esta revisión de textos no certifica vigencia jurídica ni evalúa el cumplimiento de un prestador. El 16 de diciembre de 2026 se autorizó incluir la guía de RDA en la compilación pública con el alcance del apartado 5. Al cambiar el producto o el marco normativo, volver a contrastar los textos con las fuentes.

El [contexto legal del producto, apartados 1, 3 a 7, 16 y 17](../../psyco-normatividad-legal/PROJECT_CONTEXT.md) distingue el servicio tecnológico, las decisiones del profesional y las de su organización. Los ejemplos son ficticios. Los nombres, horarios, tareas, objetivos, valores y distribuciones de permisos son ilustraciones editoriales, no testimonios, tarifas ni configuraciones predeterminadas. Los enlaces a registro, demostración, contacto y planes siguen los [canales de la landing](../CLAUDE.md).

## 1. Historia clínica

- **Marco.** [Contenido y reserva de la historia clínica](../../psyco-normatividad-legal/normatividad/colombia/salud/historia-clinica-contenido-acceso-y-copia.md) y contexto §§ 1, 4 y 6. Lorena participa en tres procesos y el comparador muestra dos de ellos. Cada participante conserva su ficha.
- **Web.** La [ficha del paciente](../../psyco-web/components/patient-detail/patient-detail-page.tsx) recorre los procesos disponibles desde Notas. La [tarjeta de notas](../../psyco-web/components/clinical-process-detail/notes-card/clinical-process-notes-card.tsx) agrupa las asociadas a sesiones y muestra los adjuntos. La [navegación de la atención](../../psyco-web/components/sessions/session-patient-navigation.tsx) distingue participantes.
- **API.** El [directorio](../../psyco-api/src/clinical-processes/repositories/clinical-process-read.repository.ts) admite filtrar por paciente. Las [notas de proceso](../../psyco-api/src/clinical-processes/repositories/clinical-process-notes.repository.ts) acotan la consulta al proceso y al profesional. Aunque el [contrato de historial](../../psyco-api/src/clinical-notes/types/patient-clinical-note-history.types.ts) contempla filtros, se describe solo la navegación confirmada en la ficha.

### Expediente en PDF

Capacidad confirmada por el responsable del producto el 16 de diciembre de 2026. El [análisis de acceso, copia y reserva, apartados 2 y 3](../../psyco-normatividad-legal/normatividad/colombia/salud/historia-clinica-contenido-acceso-y-copia.md) orienta la separación entre solicitante, alcance y contenido reservado. Las aprobaciones en el ejemplo describen el comportamiento de Verdme.

- La [pestaña del paciente](../../psyco-web/components/patient-detail/patient-detail-page.tsx) y la [vista de organización](../../psyco-web/components/organization-clinical-records/organization-clinical-record-page.tsx) usan la [sección de historia](../../psyco-web/components/clinical-records/clinical-record-section.tsx) y [permisos diferenciados](../../psyco-web/components/clinical-records/clinical-record-access.ts). El [formulario](../../psyco-web/components/clinical-records/clinical-record-form.tsx) y los [textos del portal](../../psyco-web/lib/clinical-record-translations.ts) identifican los dos modelos, las advertencias de sesiones compartidas, la descarga y la entrega manual por correo.
- La API [verifica el acceso](../../psyco-api/src/clinical-records/access/clinical-record-access.guard.ts) y [valida procesos, solicitante y autorización](../../psyco-api/src/clinical-records/clinical-record-generation.service.ts). La [composición del PDF](../../psyco-api/src/clinical-records/pdf/clinical-record-document.composer.ts) limita la información compartida y distingue la copia del resumen. El [generador](../../psyco-api/src/clinical-records/pdf/clinical-record-pdf.renderer.ts) protege el documento con contraseña.

## 2. Agenda

- **Marco.** Contexto §§ 1, 3 a 5. La programación y la decisión de cobro las hace un usuario autorizado. El ejemplo no presenta una reserva autónoma del paciente ni una política de cobro obligatoria.
- **Web.** [Editor de sesiones](../../psyco-web/components/sessions/editor.tsx), [opciones de cobro](../../psyco-web/components/sessions/editor-types.ts) y [registro de inasistencia](../../psyco-web/components/sessions/session-chargeable-absence.tsx).
- **API.** [Campos de la sesión](../../psyco-api/src/session/dto/session.dto.ts), [inasistencia cobrable](../../psyco-api/src/session/session.service.ts) y [modalidades de cobro](../../psyco-api/src/finances/finance-catalog.constants.ts). Además de las tres opciones explicadas puede quedar una decisión pendiente.

## 3. Centros y permisos

- **Marco.** Contexto § 17 y [expediente de organizaciones y prestadores](../../psyco-normatividad-legal/analisis/colombia/2026-11-06-ips-sedes-prestadores-ihce.md). El documento inicial trata la ampliación institucional como planificación. El ejemplo se limita a controles que aparecen en el código posterior. No atribuye categoría de IPS, habilitación ni operación de un centro específico.
- **Web.** [Selector de espacio](../../psyco-web/components/workspace/workspace-selector.tsx), [formulario del rol](../../psyco-web/components/organization-management/organization-role-form.tsx) y [permisos configurables](../../psyco-web/components/organization-management/role-permission-concepts.ts). Los permisos de agenda, registro de pagos y consulta clínica se distinguen en el producto. La [captura por bloque](../../psyco-web/components/sessions/use-session-clinical-capture-access.ts) comprueba acciones de consulta y edición.
- **API.** [Asignación de roles](../../psyco-api/src/organization-management/organization-management.controller.ts), [control de permisos del espacio](../../psyco-api/src/organization-authorization/permission.guard.ts), [agenda entre profesionales](../../psyco-api/src/session/use-cases/list-cross-professional-sessions/list-cross-professional-sessions.repository.ts) y [autorización financiera](../../psyco-api/src/finances/finance-operation-authorization.service.ts).
- **Regla editorial.** Describir una configuración elegida por el centro. El nombre del rol no garantiza acceso a una función. Cambiar el ejemplo en la página comercial solo compara perfiles ficticios. No modifica accesos de la aplicación.

## 4. Cobros y paquetes

- **Marco.** Contexto § 5. La suscripción y el cobro a un paciente son operaciones distintas. La pasarela es opcional y la cuenta es del profesional. No ofrecer custodia de dinero ni cobros automáticos.
- **Web.** [Paquetes](../../psyco-web/components/finances/service-package-experience.tsx), [pago manual](../../psyco-web/components/finances/finance-manual-payment-modal.tsx) y [enlaces de cobro](../../psyco-web/components/finances/finance-payment-link-modal.tsx). El usuario envía el mensaje.
- **API.** [Creación del paquete y plan de pagos](../../psyco-api/src/finances/finance.service.ts), [imputación de cuotas](../../psyco-api/src/finances/package-installment-allocation.ts) y [confirmación del proveedor](../../psyco-api/src/finances/wompi/wompi.repository.ts). Las cifras demuestran dos cálculos separados. Cinco sesiones menos dos utilizadas dejan tres. De $500.000 se abonaron $250.000.

El 16 de diciembre de 2026 se contrastaron los [medios de pago de Wompi Colombia](https://wompi.com/es/co/soluciones/pagos-en-linea/medios-de-pago), el [QR de Bancolombia](https://docs.wompi.co/docs/colombia/metodos-de-pago/) y la [URL de eventos](https://docs.wompi.co/docs/colombia/eventos/). La disponibilidad depende de la configuración. El [portal de Finanzas](../../psyco-web/components/finances/finances-client-page.tsx) permite revisar el estado de pagos y la [conexión](../../psyco-web/components/finances/wompi-connection-settings-page.tsx). El texto se limita al estado registrado y evita prometer una alerta independiente.

## 5. RDA de Paciente y Consulta Externa

- **Marco.** Contexto § 16, [análisis colombiano de consulta externa](../../psyco-normatividad-legal/normatividad/colombia/salud/ihce-rda-consulta-externa.md) e [información de MinSalud sobre el RDA](https://www.minsalud.gov.co/ihce/rda/Paginas/inicio.aspx) consultada el 16 de diciembre de 2026. Los tipos de RDA orientan el contenido. Los seis grupos ilustran una selección de campos y no constituyen una lista exhaustiva de requisitos.
- **Web.** [Información general](../../psyco-web/components/patient-detail/patient-general-information-card.tsx), [datos demográficos](../../psyco-web/components/patient-detail/patient-demographic-fields.tsx), [detalle de atención](../../psyco-web/components/sessions/session-clinical-record-view.tsx) y [controles de la sesión](../../psyco-web/components/sessions/session-care-controls.tsx).
- **API.** [Captura de consulta externa](../../psyco-api/src/outpatient-rda/outpatient-rda-content.schema.ts), [revisiones](../../psyco-api/src/outpatient-rda/outpatient-rda-history.service.ts), [diagnósticos](../../psyco-api/src/condition-rda/condition-rda.schema.ts) y [alergias](../../psyco-api/src/allergy-intolerance-rda/allergy-intolerance-rda.schema.ts). El almacenamiento de datos no acredita por sí solo transmisión, certificación ni aceptación.

Los seis grupos de la portada se reutilizan en la guía. Sus ejemplos se amplían con los [antecedentes del paciente](../../psyco-web/components/patient-detail/patient-antecedent-card.tsx), los [permisos por bloque](../../psyco-web/components/sessions/use-session-clinical-capture-access.ts) y los campos documentados en [Detalle de la atención](../features.md#detalle-de-la-atención-y-ficha-clínica-por-sesión). La copia de la historia clínica en PDF es independiente de estos datos para RDA.

## Validación local

Las visitas del 16 de diciembre de 2026 desarrollan los cinco casos anteriores con [guiones específicos](tours.mjs). Historia compara dos de los tres procesos dibujados. Agenda reutiliza las citas individual y familiar. Centros ilustra una distribución posible de permisos entre Camila, Mateo y los profesionales. Cobros separa el uso de sesiones del saldo y condiciona el registro del pago en línea a la aprobación informada por Wompi. RDA se detiene en el guardado de datos. Los dibujos y las conexiones representan relaciones del ejemplo, no envíos automáticos, plazos ni acciones ejecutadas sobre pacientes.

Se revisaron la salida estática, los enlaces, el sitemap, las canónicas, las interacciones de ejemplo por teclado y las variantes móviles. En una ejecución de Lighthouse 13.8.0 por dispositivo y página comercial, las cuatro obtuvieron 100 en rendimiento, accesibilidad, buenas prácticas y SEO en móvil y escritorio. En esa medición anterior, RDA aún era un borrador con `noindex` y obtuvo 63 en SEO. Son mediciones locales de revisión, sin datos de producción o posicionamiento.

El entorno de psyco-web inició con su script oficial y el portal mostró el formulario de acceso. La verificación del producto se hizo sobre los tres repositorios. No se validaron sesiones autenticadas por perfil ni se modificaron permisos. Al repetir la revisión con cuentas de prueba, comprobar primero sus permisos efectivos y distinguir los resultados de esa configuración de las capacidades del producto.

### Salida para S3 del 16 de diciembre de 2026

Se sirvió `dist/` sin compresión en `http://127.0.0.1:8834/`. En una ejecución local de Lighthouse 13.8.0 por página y dispositivo, las cinco guías con las nuevas ilustraciones y las canónicas públicas obtuvieron 100 en rendimiento, accesibilidad, buenas prácticas y SEO. Cada HTML especializado ocupa entre 108 152 y 118 109 bytes. La portada pesa 225 469 bytes y obtuvo 99 en rendimiento móvil y 100 en las demás mediciones. No se detectaron errores de consola.

| Páginas | Dispositivo | LCP | CLS máximo | Bloqueo total |
|---|---|---|---|---|
| Cinco guías | Escritorio | 0,29 s | 0,00440 | 0 ms |
| Cinco guías | Móvil | 1,20 a 1,22 s | 0,00294 | 0 a 9 ms |
| Portada | Escritorio | 0,37 s | 0,00084 | 0 ms |
| Portada | Móvil | 1,68 s | 0,00033 | 0 ms |

Se probaron los 38 pasos, la lectura sin JavaScript, los controles por teclado, el movimiento reducido y el enlace de la portada a RDA. El resultado corresponde al sitio local. La respuesta del CDN y la indexación de las cinco rutas se comprueban tras publicar.

## Guía de compra

Ampliación del 17 de diciembre de 2026 sobre las tres versiones indicadas al inicio. Contraste de código y catálogo. La comprobación en navegador corresponde a la guía estática.

- **Ficha e historia clínica.** [Correspondencia entre campos y requisitos](../../psyco-web/components/patient-detail/patient-hc-requirements.ts), [etiqueta de campo](../../psyco-web/components/ui/psyco-field-label.tsx), [ayuda con citas](../../psyco-web/components/ui/psyco-legal-info.tsx) y [catálogo](../../psyco-web/lib/legal-norms/legal-norms.json). La ayuda de patient.birthDate cita el artículo 9 de la Resolución 1995 de 1999. Ver la sección 1 de esta matriz para el acceso y el PDF.
- **RDA.** [Campos demográficos](../../psyco-web/components/patient-detail/patient-demographic-fields.tsx) y [composición de las marcas](../../psyco-web/lib/legal-norms/legal-norm-catalog.ts). Distinguir los indicadores de captura de la orientación de HC. El enlace a MinSalud en la guía es una referencia editorial, sin atribuir una norma por cada campo del RDA. Ver sección 5 para la API.
- **Consentimientos.** [Formulario](../../psyco-web/components/consent/register-consent-form.tsx), [ayuda por tipo](../../psyco-web/components/consent/consent-requirement-card.tsx), [elementos y referencias](../../psyco-web/lib/legal-norms/consent-requirements.json) y [política de sugerencias](../../psyco-api/src/consent/use-cases/consent-suggestions/consent-suggestions.policy.ts). CI_ATENCION identifica referencias de la Ley 1090 de 2006. La sugerencia CI_TELESALUD depende de sesiones de telemedicina y cobertura registrada. El [contexto del producto](../../psyco-normatividad-legal/PROJECT_CONTEXT.md) delimita la responsabilidad del profesional. No se promete revisión jurídica ni firma por la plataforma.
- **Cobros.** Sección 4 de la matriz. La prueba de compra separa cuenta del comercio, envío de enlace, confirmación del proveedor, registro manual y consumo de sesiones. No se atribuyen plazos ni tarifas a la pasarela.
