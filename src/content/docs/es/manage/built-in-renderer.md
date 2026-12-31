---
title: El renderizador integrado
description: Configura la visualización del panel de control en la propia app del panel, filtra sus entidades y aprende a recuperarlo si falla.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

La propia app del panel dibuja tu panel de control de Home Assistant, así que no necesitas otra app para mostrarlo. La configuración guiada elige por ti este renderizador integrado.

<a id="setting-it-up"></a>

## Configuración

En un panel nuevo o restablecido:

1. Selecciona **Configurar** en el panel o abre su página de configuración desde un portátil o teléfono. Con el puerto predeterminado, la dirección es `http://<panel>:8888/setup`.
2. Inicia sesión en Home Assistant desde la pantalla del panel o el navegador del portátil o teléfono.
3. Elige el valor predeterminado de la cuenta, un panel de control o una pestaña concreta de un panel de control.
4. Si durante la configuración se te pregunta por el filtrado de entidades, elige si quieres usar el [filtro de entidades](#entity-filter).

En un panel ya configurado:

1. Selecciona **Visitar** en la página de dispositivo del panel en Home Assistant y abre **Configurar**.
2. En **Conexión con Home Assistant**, introduce la URL de Home Assistant e inicia sesión. Funciona sin root.
3. Muestra los ajustes avanzados de la tarjeta **Panel de control**.
4. En **Aplicación del panel de control**, selecciona **Renderizador integrado (Panel Assistant)**.

Si el tamaño del panel de control no es el adecuado, cambia **Nivel de zoom (%)**, cuyo valor inicial es del 100 %, o consulta [el tamaño de la pantalla](/es/manage/display-sizing/).

Para volver al **Panel de control de inicio** cuando nadie toque el panel, configura **Volver al inicio tras inactividad (min)** en la tarjeta **Renderizador integrado**. El valor `0` desactiva esta función. **Panel de control de inicio**, en la tarjeta **Panel de control**, determina adónde vuelve.

<a id="show-a-page-you-built-yourself"></a>

## Mostrar una página que has creado

El panel puede mostrar tu propia página web dentro de un panel de control normal de Home Assistant. Basta con usar la tarjeta **Página web** de Home Assistant, sin instalar nada más.

1. Guarda la página en la carpeta `www` de la configuración de Home Assistant, por ejemplo como `www/hallway.html`. Si has tenido que crear la carpeta, reinicia Home Assistant.
2. En Home Assistant, añade una vista a un panel de control y selecciona **Panel (una sola tarjeta)** en **Diseño**.
3. Añade a la vista una tarjeta **Página web** con la dirección `/local/hallway.html`.
4. En la página Configurar del panel, selecciona ese panel de control en **Panel de control de inicio**. Si es necesario, especifica la vista mediante la opción de ruta personalizada.

La página ocupa todo el panel de control bajo la barra superior de Home Assistant y las [notificaciones del panel](/es/manage/notifications/) siguen apareciendo sobre ella.

Cualquiera que pueda conectarse a tu instancia de Home Assistant puede abrir los archivos de `www` sin iniciar sesión, así que no incluyas contraseñas ni tokens de acceso en la página. Si la página lee entidades de Home Assistant a través del panel de control y el [filtro de entidades](#entity-filter) está activado, fija esas entidades.

<a id="entity-filter"></a>

## Filtro de entidades

El filtro hace que Home Assistant envíe al panel solo las entidades que usa su panel de control. Suele ser [la mejora más importante en un panel lento](/es/manage/performance/). Solo funciona con el renderizador integrado.

El filtro puede pasar por alto entidades que necesitan las tarjetas personalizadas o las plantillas, por lo que algunas tarjetas pueden desaparecer o dejar de actualizarse. Para volver a recibir todas las entidades, desactiva **Filtrado de entidades** en la página Configurar, si aparece, y recarga el panel de control. Si Panel Assistant 1.1 gestiona el filtro, ancla la entidad que falta en vez de desactivar el filtrado.

<a id="automatic-workflow"></a>

### Flujo automático

1. Selecciona **Visitar** en la página de dispositivo del panel y abre **Configurar**. En la tarjeta **Renderizador integrado**, activa **Filtrado de entidades**. Si no aparece, sigue los pasos para Panel Assistant 1.1 que se indican más abajo.
2. Abre la pestaña **Entidades** y selecciona **Analizar el panel de control ahora**. Si no aparece esa pestaña, sigue los mismos pasos para la versión 1.1.
3. Visita todas las pestañas del panel de control y usa sus controles, ventanas emergentes y contenido condicional.
4. Revisa las listas de entidades actuales, sugeridas y obsoletas o con demasiadas actualizaciones. Resuelve las comprobaciones del filtro de entidades que aparezcan encima de las tablas.
5. Busca cada entidad que las tarjetas personalizadas o las plantillas usen indirectamente y márcala como **Anclada**.
6. Si el botón junto a **Analizar el panel de control ahora** dice **Activar actualizaciones automáticas** o **Aplicar conjunto de políticas**, selecciónalo y confirma. **Suscripción al día** significa que el filtro ya está en uso.
7. Prueba todas las pestañas del panel de control y ancla la entidad de cada elemento que falte. Vuelve a revisar las listas cada vez que cambies el panel de control.

![Pestaña Entidades de la interfaz web del panel, con el filtro de suscripción de entidades, las entidades suscritas actualmente y las sugeridas](/screenshots/ui-entities-dark.png)

Con Panel Assistant 1.1 y la app del panel 1.1, Panel Assistant puede hacerse cargo del filtro una vez activado **Filtrado de entidades**. Entonces desaparecen la pestaña **Entidades** y el ajuste **Filtrado de entidades**.

Abre **Panel Assistant** en la barra lateral, luego **Todos los paneles → Filtro de entidades** y elige el panel de control. Si una tarjeta desaparece o deja de actualizarse, [ancla allí su entidad](/es/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Plantillas y anclajes manuales

Ancla cada entidad que una plantilla devuelva como tarjeta. El panel no puede encontrarlas por sí solo y continuar tras una comprobación del filtro de entidades tampoco las añade. No hace falta anclar las entidades que una plantilla solo lee.

<a id="when-the-panel-holds-the-dashboard"></a>

### Cuando el panel retrasa la apertura del panel de control

El panel puede mostrar una pantalla de espera mientras el filtro no esté listo. Al cabo de unos 90 segundos, puede abrir el panel de control sin filtrar y seguir comprobando el filtro en segundo plano.

El panel puede pedirte que tomes una decisión. Puedes ignorar las reglas que lo permitan y continuar, desactivar el filtrado o revisar las reglas. Para revisarlas, selecciona **Abrir ajustes de entidades** o abre `http://<panel>:8888/entities` desde otro dispositivo.

Puedes volver a habilitar las reglas ignoradas en la página Entidades. Tras una actualización de la app del panel, el propio panel puede ignorar algunas reglas.

<a id="reset-learned-data"></a>

### Restablecer los datos aprendidos

Si las sugerencias son engañosas, usa **Restablecer datos aprendidos** en la página Entidades. Se borran los anclajes y las exclusiones manuales, las decisiones de seguridad ignoradas y todo lo aprendido sobre el panel de control. El filtro activo se mantiene.

<a id="startup-and-recovery"></a>

## Inicio y recuperación

Desliza hacia abajo desde el borde superior de la pantalla para recargar el panel de control. En la app del panel 1.0, hazlo dos veces seguidas rápidamente para una recarga completa.

| Qué ves                                                                                               | Qué hacer                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Volviendo a conectar con Home Assistant…** o un aviso de que se está deteniendo o está sin conexión | Espera. El panel sigue intentando conectarse.                                                                                                                                           |
| Instrucciones de inicio de sesión                                                                     | Home Assistant ha rechazado el inicio de sesión. Sigue las instrucciones.                                                                                                               |
| **Es necesario actualizar Home Assistant**                                                            | Actualiza Home Assistant a la versión 2026.4.2 o posterior y selecciona **Reintentar**.                                                                                                 |
| **El visor web de este panel es demasiado antiguo**                                                   | [Actualiza WebView](/es/hardware/guides/update-the-webview/). Si el mensaje persiste, reinicia el panel. No basta con pulsar **Reintentar** para que el panel detecte el nuevo WebView. |
| **Lanzador del panel** en lugar del panel de control                                                  | La página del panel de control ha fallado repetidamente. Consulta [Solución de problemas](/es/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).      |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspecto del panel de control y bloqueo de Android

Estos controles están en los ajustes avanzados de la página Configurar:

| Opción de Configurar                                                        | Qué hace                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ocultar navegación de Home Assistant (nativa)** (desactivada por defecto) | Pide a Home Assistant que oculte su navegación. Solo para el renderizador integrado. No bloquea Android.                                                                                                                                                                                                                            |
| **Ocultar barras del sistema Android** (activada por defecto)               | Oculta las barras de estado y navegación de Android. Desliza desde un borde para mostrarlas. Solo para el renderizador integrado. No impide salir de la app.                                                                                                                                                                        |
| **Bloquear Android en el panel de control** (desactivada por defecto)       | Oculta las barras del sistema Android y vuelve al panel de control en unos tres segundos si se abre otra aplicación o la vista de aplicaciones recientes. Requiere [root](/es/hardware/guides/root-access/) y no tiene efecto sin él. Disuade del uso ocasional, pero no es una barrera de seguridad frente a una persona decidida. |

Activa **Ocultar navegación de Home Assistant (nativa)** solo cuando nadie necesite esa navegación en el panel.

Antes de activar **Bloquear Android en el panel de control**, prueba las formas de salir del bloqueo:

- la página Configurar;
- el interruptor **Bloqueo de Android en el panel de control** del dispositivo del panel en Home Assistant, que se crea deshabilitado, así que habilítalo primero;
- `adb`;
- siete toques rápidos en la esquina superior izquierda, que desactivan el bloqueo;
- el intervalo de 60 segundos sin bloqueo tras reiniciar, antes de que vuelva a aplicarse.

Con la app del panel 1.1 y la integración 1.1, **Todos los paneles → Ajustes → Renderizador integrado** permite configurar valores compartidos para el tema del panel de control, el retorno tras un periodo de inactividad, las barras del sistema Android y la navegación de Home Assistant. Cada panel puede conservar un valor propio.

<a id="gestures"></a>

## Gestos

En Panel Assistant 1.1, con la app del panel 1.1, usa la tarjeta **Gestos** de **Todos los paneles → Ajustes**. Permite elegir qué hace cada gesto en todos los paneles. Para cambiar un solo panel, usa **Configurar para este panel** en la tarjeta **Gestos** de su página Configurar.

Al principio, solo el deslizamiento desde el borde superior tiene una acción asignada. Puedes configurar:

- un deslizamiento hacia abajo desde el borde superior o hacia dentro desde el borde izquierdo o derecho;
- un deslizamiento con dos dedos en cualquier dirección o un doble toque con dos dedos;
- una pulsación prolongada en cualquier esquina;
- el gesto de pasar la mano.

Un gesto puede cambiar la vista del panel de control, abrir o recargar un panel de control, controlar la pantalla o el brillo, o iniciar Assist. También puede encender o apagar las luces del área del panel, ejecutar un script o una automatización de Home Assistant o enviar un evento de gesto.

No se pueden cambiar el deslizamiento hacia arriba desde el borde inferior, los siete toques en la esquina superior izquierda ni la activación por toque.

<a id="theming"></a>

## Temas

Configura **Tema del panel de control** en la página Configurar, en **Renderizador integrado**:

- **Seguir Home Assistant** (predeterminado) deja que Home Assistant elija entre claro y oscuro.
- **Ambiente** se adapta a la luz de la habitación y requiere que esté activado el brillo automático. Para que cambie el tema, la luz o la oscuridad debe mantenerse durante un minuto completo.
- **Oscuro** y **Claro** mantienen un aspecto fijo.

Con **Seguir Home Assistant**, el punto de partida depende de la versión de Android:

- **Android 13 y posteriores:** sigue el ajuste del sistema en tiempo real.
- **Android 10 a 12:** sigue el ajuste del sistema al cargar el panel de control.
- **Android 9 y anteriores:** sigue el interruptor **Modo oscuro** de la página Configurar, en **Pantalla**.

Home Assistant aún puede imponer su elección sobre la del panel, por ejemplo, con un tema que solo tenga un modo.

<a id="limits"></a>

## Límites

- Requiere **Home Assistant 2026.4.2 o posterior**.
- Requiere un [Android System WebView actualizado](/es/hardware/guides/update-the-webview/) que admita receptores WebMessage y scripts al inicio del documento.
- Muestra un servidor de Home Assistant por panel de control.
- No recibe las notificaciones push de Android de la app Companion. Con la app del panel 1.1 y la integración 1.1, admite [tarjetas de notificación en el panel](/es/manage/notifications/).
- No tiene selector de archivos ni reproducción de tipo casting. El vídeo del panel de control funciona a pantalla completa.
- HTTPS funciona con una autoridad de certificación privada. Con Panel Assistant 1.1 y la versión 1.1 de la aplicación del panel, el panel confía en el certificado de tu propia instancia de Home Assistant. En caso contrario, instala la autoridad de certificación en el panel.

El [control por voz de Assist](/es/manage/voice-assistant/) funciona con cualquier app de panel de control en un panel con micrófono.

<a id="using-a-separate-dashboard-app-instead"></a>

## Usar una app de panel de control independiente

Usa una si necesitas varios servidores de Home Assistant o las notificaciones push de Companion.

1. Abre la página Configurar y muestra los ajustes avanzados de la tarjeta **Panel de control**.
2. En **Aplicación del panel de control**, selecciona la otra app instalada. El cambio se aplica de inmediato. No elijas **Automático**, que usa el renderizador integrado siempre que está listo.
