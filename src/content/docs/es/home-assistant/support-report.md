---
title: 'Consultar al desarrollador'
description: 'Consulta al desarrollador sobre un problema o una idea y descubre qué contiene el informe.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

A partir de 1.1.0-rc2, **Consultar al desarrollador** permite enviar un problema, una idea o un agradecimiento directamente a quien desarrolla Panel Assistant. Encontrarás esta opción en la barra lateral de Panel Assistant, en Reparaciones, en el menú **Configurar** de cada panel y en la propia página del panel.

<a id="ask-from-the-sidebar"></a>

## Consultar desde la barra lateral

1. Abre **Panel Assistant** en la barra lateral de Home Assistant y elige el panel sobre el que quieres hacer una consulta. Para cualquier otra consulta, quédate en **Todos los paneles**.
2. Selecciona **Consultar al desarrollador**. En el móvil, esta opción está en el menú **⋮**.
3. Escribe tu mensaje, deja seleccionada la opción **Automático** y selecciona **Enviar**.
4. Anota la referencia, por ejemplo `PA-482913`. Si quieres una respuesta, indica esa referencia en [GitHub](https://panel-assistant.io/go/report-issue) o [Discord](https://panel-assistant.io/go/discord). Los envíos son anónimos, así que el desarrollador necesita la referencia para encontrar el tuyo.

Solo la barra lateral tiene un campo para escribir un mensaje. Debes ser administrador de Home Assistant. Los demás usuarios ven un enlace a GitHub en su lugar.

<a id="what-is-in-the-report"></a>

## Qué incluye el informe

| Desde dónde hiciste la consulta | Qué contiene el informe                                                                                                                  |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Un panel que se abre            | Los datos de diagnóstico del panel: hardware, versiones de software, estado actual y líneas recientes del registro, si están disponibles |
| Un panel que no se abre         | La última información que tenía Home Assistant sobre la conexión del panel                                                               |
| **Todos los paneles**           | Las versiones de Panel Assistant y Home Assistant                                                                                        |
| Una reparación                  | El registro completo de ese fallo, incluidos todos los eventos guardados                                                                 |

<a id="ask-about-a-failed-installation-or-update"></a>

## Consultar sobre una instalación o actualización fallida

1. En Home Assistant, abre **Ajustes → Sistema → Reparaciones** y selecciona el elemento que ha fallado.
2. Elige **Consultar al desarrollador**, deja seleccionada la opción **Automático** y selecciona **Enviar**. En versiones anteriores a 1.1.0-rc2, elige **Enviar al desarrollador** en su lugar. Si usas una versión anterior a 1.0.7, [copia el informe](#copy-the-report-instead).
3. Cita la referencia en una [nueva incidencia](https://panel-assistant.io/go/report-issue) o en [Discord](https://panel-assistant.io/go/discord). Indica qué estabas haciendo y qué ocurrió en el panel.

Si falló una [instalación por USB](/es/install/install-over-usb/), abre en su lugar los detalles de soporte del instalador.

<a id="ask-from-configure-or-the-panels-page"></a>

## Pregunta al desarrollador desde Configurar o desde la página del panel

En Home Assistant, abre **Ajustes → Dispositivos y servicios**, selecciona Panel Assistant, elige **Configurar** en la entrada del panel y luego **Consultar al desarrollador**. En versiones anteriores a 1.1.0-rc2, elige **Enviar un informe sobre este panel**.

En la página del propio panel, **Consultar al desarrollador** está en la tarjeta **Funciones**. En versiones anteriores a 1.1.0-rc2, pulsa **Enviar al desarrollador** y luego **Enviar**. Si el envío falla, selecciona **Manual** para copiar los datos de diagnóstico del panel en una incidencia.

<a id="copy-the-report-instead"></a>

## Copia el informe como alternativa

1. Elige **Consultar al desarrollador**, selecciona **Manual** y luego **Enviar**. En versiones anteriores a 1.1.0-rc2, abre la reparación y elige **Informe de soporte**.
2. Copia el texto. A partir de Panel Assistant 1.0.7, haz clic dentro del cuadro de texto, elige Seleccionar todo y luego Copiar.
3. [Abre una incidencia](https://panel-assistant.io/go/report-issue) y pega el informe. Añade qué estabas haciendo y qué ocurrió.

<a id="how-to-read-the-fields"></a>

## Cómo interpretar los campos

| Campo                                                                        | Significado                                                                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Versiones del software                                                                                                       |
| `repair.issue_id`                                                            | ID de reparación                                                                                                             |
| `events[N]`                                                                  | Eventos guardados en orden cronológico. Un evento posterior puede corresponder a un reintento en pausa y no al fallo inicial |
| `events[*]`                                                                  | Valores compartidos entre eventos                                                                                            |
| `events.count`                                                               | Número de eventos                                                                                                            |
| `kind`                                                                       | `install`, `update` o `retry_hold`                                                                                           |
| `at`                                                                         | Hora registrada, si consta                                                                                                   |
| `panel`                                                                      | Nombre o dirección del panel                                                                                                 |
| `address`                                                                    | Dirección que usó Home Assistant para el panel                                                                               |
| `entry_id`                                                                   | Entrada de la integración                                                                                                    |
| `job_id`                                                                     | Intento de instalación                                                                                                       |
| `reason`                                                                     | Resultado o mensaje de error guardado                                                                                        |
| `target_version`, `artifact.*`                                               | Versión seleccionada para una actualización                                                                                  |
| `receipt.*`                                                                  | Destino de la instalación y detalles de los pasos                                                                            |
| `receipt.result_code`                                                        | Resultado general                                                                                                            |
| `receipt.failure_stage`                                                      | Paso en curso cuando se produjo el fallo                                                                                     |
| `receipt.result_subcode`                                                     | Diagnóstico más específico. Los valores pueden cambiar entre versiones                                                       |
| `exception`                                                                  | Detalles técnicos del error. Las últimas líneas suelen mostrar el fallo inmediato                                            |
| `note:`                                                                      | Cuánto contenido se recortó para que cupiera en una sola incidencia de GitHub                                                |

<a id="installation-results"></a>

### Resultados de la instalación

Busca el valor de `receipt.result_code` a continuación. En una actualización o un reintento, puede aparecer en su lugar un mensaje en `reason`.

| Resultado                                     | Significado                                                    |
| --------------------------------------------- | -------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant no obtuvo permiso para interactuar con el panel |
| `preflight_rejected`                          | Fallaron las comprobaciones previas a la instalación           |
| `artifact_rejected`                           | No se aceptó el archivo de la aplicación                       |
| `transport_failed`                            | Falló la comunicación con el panel                             |
| `install_failed`                              | Falló el paso de instalación                                   |
| `launch_failed`                               | Falló el paso de inicio de la aplicación                       |
| `health_check_failed`                         | Falló la comprobación posterior a la instalación               |
| `ambiguous_mutation`, `verification_required` | Home Assistant no pudo confirmar el estado del panel           |

Tras obtener `ambiguous_mutation` o `verification_required`, [comprueba el panel](/es/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de volver a intentarlo. Para los demás resultados, en [Reparaciones](/es/home-assistant/repairs/#installer-failure) se indica qué corregir y cuándo volver a intentarlo.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Pide ayuda a un asistente de IA para interpretar el informe

Copia estas instrucciones y pega a continuación el informe una vez que lo hayas revisado. El informe no muestra el estado actual del panel.

```text
Necesito ayuda para entender un informe de soporte de Panel Assistant procedente de la sección Reparaciones de Home Assistant. Panel Assistant es una integración de Home Assistant que instala o actualiza una aplicación en un panel de pared con Android. El informe es un bloque de texto que contiene los nombres exactos de los campos en notación de puntos y sus valores. Los eventos guardados de instalación, actualización o pausa de reintentos aparecen en events[N], empezando por events[0]. En una copia compacta, solo se muestra en detalle el evento más reciente, se resumen los anteriores y los valores compartidos pueden aparecer una sola vez en events[*]. Es posible que se hayan recortado el registro o la traza de error del evento más reciente.

Explica en lenguaje sencillo qué ocurrió, en orden cronológico. Identifica la causa del fallo, el paso de la instalación si figura receipt.failure_stage y las pruebas más sólidas del informe. Trata receipt.result_subcode como un detalle de diagnóstico, no como un código de error público garantizado. Distingue los hechos observados de las suposiciones. Sugiere comprobaciones seguras que pueda hacer en Home Assistant o en el panel. Si hay dudas sobre el estado de la instalación en el panel, no sugieras reinstalar, borrar datos ni volver a intentarlo hasta que se haya comprobado ese estado. Dime qué información falta y qué debo incluir en una incidencia de GitHub. No repitas direcciones ni identificadores privados en tu respuesta.

Informe de soporte:
```
