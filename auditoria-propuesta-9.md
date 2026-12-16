# Fidelidad visual de la propuesta 9

Revisión del carrusel de [la propuesta 9](index-propuesta-9.html#producto) frente al espacio de práctica independiente en el portal local. Se revisaron las siete vistas y sus componentes. Se midieron estilos calculados con Chrome a 1440 × 900, antes de la escala del carrusel. Finanzas usa un lienzo de 1600 × 1000. Las cifras no representan dimensiones finales en el teléfono. No se copiaron datos de los usuarios. Las pantallas ilustran un ejemplo de permisos, que pueden variar.

## Primero, corregir la estructura

| Vista | Diferencia y criterio de aceptación | Referencia del producto |
|---|---|---|
| Historia clínica | La propuesta distribuye cada expediente en seis columnas. Agrupar código y estado en el primer renglón. En el segundo mostrar modelo, solicitante, autor y fecha. Situar los iconos de descarga y trazabilidad a la derecha según permisos y estado. | [ClinicalRecordSection](../psyco-web/components/clinical-records/clinical-record-section.tsx#L207) |
| Agenda | La propuesta sitúa el horario bajo el nombre y muestra el mismo verde para estados distintos. Alinear hora y estado en la primera columna, separar el nombre de los alias y representar las acciones e indicadores propios de cada sesión. | [PatientSessionCard](../psyco-web/components/sessions/patient-session-card.tsx#L313) |
| Sesiones | El ejemplo del proceso usa otra fila con fecha, hora y enlace fijo. Reutilizar en el HTML ilustrativo la misma fila que en Agenda, conservando el contexto y el resumen del proceso. | [ClinicalProcessSessionsCard](../psyco-web/components/clinical-process-detail/sessions-card/clinical-process-sessions-card.tsx) |
| Inicio | El menú omite la fecha y el separador. Recuperar el encabezado, los iconos de calendario y cumpleaños, los contadores y la proporción de columnas del panel de actividades. Usar las mismas filas que en Agenda. | [TodayActivities](../psyco-web/components/activities/today-activities.tsx#L62) y [estilos](../psyco-web/components/activities/activities-navigation.module.css) |

## Después, ajustar medidas y detalles

| Elemento | Aplicación | Propuesta |
|---|---|---|
| Título de Pacientes y Procesos, tamaño e interlineado | 24 y 30 px | 26 y 32,24 px |
| Botón principal en Pacientes, Procesos y Agenda | Alto 36 px, texto 14 px, radio 12 px | Alto 48 px, texto 16 px, radio 13 px |
| Hoja de cada registro en Pacientes y Procesos | 34 × 44 px | 44 × 74 px |
| Texto secundario de esos directorios | 13 px con línea de 20 px | 14 px con línea de 22,4 px |
| Opción lateral de Inicio | Alto 48 px, texto 14 px, radio 10 px | Mínimo 55 px, texto 16 px, radio 14 px |

- **Pacientes.** Recuperar el icono de advertencia junto al alias, las hojas originales y la separación entre el nombre y las fechas. [Lista de pacientes](../psyco-web/app/patients/patients-directory-list.tsx#L55).
- **Procesos.** Recuperar el borde de estado, alinear el distintivo con el título y separar participantes y seguimiento. [Lista de procesos](../psyco-web/app/clinical-processes/clinical-processes-directory-list.tsx#L54).
- **Finanzas.** Conservar la estructura de resumen y tabla. Es la vista que más se acerca al original. El menú lateral comparte alto, tamaño de texto y radio con el producto. Al normalizar la escala, comprobar la legibilidad de los importes y los filtros. A igual ancho, un texto de 14 px en el lienzo de 1600 px se ve un 10 % menor que en los lienzos de 1440 px. [Finanzas](../psyco-web/components/finances/finances-client-page.tsx#L653).

## Verificación de la siguiente versión

Comparar cada ejemplo ampliado al mismo ancho que el producto, con el mismo tema y permisos. Verificar aparte el carrusel a 320, 390, 768 y 1440 px. Conservar las siete vistas como HTML y CSS con datos ficticios. Comprobar que cada control se pueda usar con teclado, que el foco vuelva al cerrar la ampliación y que no se recorten las filas. Esta auditoría compara componentes y medidas concretas. No certifica equivalencia píxel a píxel.
