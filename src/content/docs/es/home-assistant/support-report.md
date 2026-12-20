---
title: Entender un informe de soporte
description: Interpreta un fallo de instalación o actualización de Panel Assistant y comparte el informe al pedir ayuda.
sourceCommit: 9d098839121f176fd5c9e1c6a182c752fd4cfba5
---

Cuando falle una instalación por red o una actualización de la aplicación del panel, abre su elemento en **Configuración → Sistema → Reparaciones** de Home Assistant y elige **Informe de soporte**. El informe conserva los nombres y valores exactos de los campos en un bloque de texto que puedes copiar. Empieza con `panel_assistant.version` y `panel_assistant.build`, seguidos de `home_assistant.version` y el identificador de reparación (Repair ID) en `repair.issue_id`. Los eventos guardados aparecen en `events[N]`, donde `N` empieza en 0.

A partir de Panel Assistant 1.0.7, el informe aparece en un cuadro de texto. Haz clic dentro del cuadro, elige «Seleccionar todo» y después «Copiar». La copia muestra en detalle el evento más reciente y resume los anteriores con su fecha y hora, tipo y motivo, si están disponibles. El resumen también puede incluir la versión de destino y la última línea de la excepción si esta difiere de la del evento más reciente. Los valores comunes pueden aparecer una sola vez en `events[*]`. `events.count` indica cuántos eventos hay. Si la copia sigue siendo demasiado larga para una sola incidencia de GitHub, puede omitir primero las líneas de registro del panel más antiguas del evento más reciente y, si hace falta, recortar el comienzo de su traza. Una línea `note:` indica cuánto se ha recortado de este modo.

## Enviar el informe al desarrollador

La misma reparación también ofrece la opción **Enviar al desarrollador**. Esta opción envía el informe completo, con todos los eventos y sus campos, al desarrollador de Panel Assistant por un canal privado en el que solo el desarrollador puede leerlo. Después muestra una referencia como `PA-482913`. En una [incidencia nueva](https://panel-assistant.io/go/report-issue) o en Discord, comparte solo esa referencia y explica qué estabas haciendo y qué ocurrió en el panel. El envío es opcional. La referencia solo sirve si se la comunicas al desarrollador.

A partir de Panel Assistant 1.0.7, algunas reparaciones por fallos ajenos a la instalación y la actualización también ofrecen la opción **Enviar al desarrollador**. Si la reparación no ofrece una opción de envío o ninguna describe el problema, abre Panel Assistant en **Configuración → Dispositivos y servicios** en Home Assistant. En la entrada del panel, elige **Configurar** y luego **Enviar un informe sobre este panel**. Cuando confirmas el envío, Panel Assistant incluye los diagnósticos del panel y las líneas recientes del registro si puede recopilarlos.

Con Panel Assistant 1.0.7 también puedes enviar un informe desde la página de estado del panel. Elige **Visitar** en la página del dispositivo del panel en Home Assistant. En la tarjeta **Capacidades**, pulsa **Enviar al desarrollador** y después **Enviar**. Cuando el panel puede entregar el informe a Panel Assistant, la integración lo envía y el panel no necesita acceso propio a Internet. En caso contrario, el panel intenta enviarlo directamente y necesita acceso a Internet. Si el envío falla, descarga los diagnósticos desde esa misma tarjeta y adjúntalos a una incidencia.

En Panel Assistant 1.1, si seleccionas **Enviar** en una reparación y la página sigue abierta con un error, en esa misma página puedes elegir **Reintentar**, **Enviar al desarrollador** o **Informe de soporte**.

Si ha fallado una [instalación por USB](/es/install/install-over-usb/), abre en su lugar los detalles de soporte del instalador.

Lee el informe copiado antes de pegarlo en cualquier lugar público. Puede incluir la dirección de un panel, identificadores de dispositivos, detalles de la versión publicada y una traza de excepción. Elimina cualquier dato que no quieras publicar en una incidencia pública. Si puedes, conserva el motivo del fallo y los detalles relacionados; ayudan a explicar lo que ocurrió.

Si prefieres no enviar el informe, [abre una incidencia para la integración de Home Assistant](https://panel-assistant.io/go/report-issue) y pega el informe copiado en el cuerpo de la incidencia. Añade qué estabas haciendo, qué esperabas y qué ocurrió en el panel. Si el panel es accesible, su [descarga de diagnóstico](/es/manage/troubleshooting/) puede aportar más contexto.

## Cómo interpretar los campos

- `events[N]` enumera los eventos guardados en orden, comenzando por `events[0]`. Un evento posterior puede describir un reintento en espera en lugar del fallo original.
- `kind` indica si el evento procede de un intento de tipo `install`, `update` o `retry_hold`. `at`, si aparece, es la hora registrada.
- `panel` es el nombre mostrado o la dirección del panel; `address` es el destino de red que utilizó Home Assistant. `entry_id` identifica la entrada de la integración en Home Assistant. `job_id` identifica un intento de instalación.
- `reason` es el resultado guardado o el mensaje de error. En una instalación, `receipt.result_code` indica el resultado general y `receipt.failure_stage` señala qué paso estaba activo cuando se produjo el fallo. Si aparece `receipt.result_subcode`, ayuda a concretar el diagnóstico; su valor puede cambiar entre versiones publicadas.
- `target_version` y `artifact.*` describen la versión publicada seleccionada para una actualización. `receipt.*` contiene el comprobante de instalación, incluidos los detalles del destino y de los pasos. `exception` es una traza técnica; sus últimas líneas suelen indicar el fallo inmediato.

Un resultado de instalación `authorization_failed` significa que Home Assistant no pudo obtener permiso para trabajar con el panel. `preflight_rejected` significa que el panel no superó las comprobaciones previas a la instalación. `artifact_rejected` significa que no se aceptó el archivo de la aplicación seleccionado. `transport_failed` significa que falló la comunicación con el panel. `install_failed` y `launch_failed` corresponden a los pasos de instalación y de inicio de la aplicación. `health_check_failed` significa que la aplicación no superó la comprobación posterior a la instalación. `ambiguous_mutation` o `verification_required` significa que Home Assistant no pudo comprobar el estado del panel; inspecciona el panel antes de volver a intentarlo. Una actualización o un reintento pueden mostrar, en cambio, un mensaje de error descriptivo en `reason`.

## Pedir a un asistente de IA que te ayude a interpretarlo

Copia este texto y pega a continuación el informe que has revisado. Un asistente puede explicar las pruebas y sugerir comprobaciones, pero no puede conocer el estado actual del panel solo a partir del informe.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
