---
title: Sonoff NSPanel Pro
description: Datos de hardware de los Sonoff NSPanel Pro 86P y 120P originales, paneles Rockchip PX30 con radio Zigbee integrada.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
panelIndex: true
sidebar:
  label: Resumen
  order: 0
---

[Activa adb](#gaining-adb-and-root-access) desde la app eWeLink del móvil y luego [instala la app del panel](/es/install/installing-ha-paneld/).

Esta página cubre el **[86P](/es/hardware/panels/sonoff/nspanel-pro-86p/)** y el **[120P](/es/hardware/panels/sonoff/nspanel-pro-120p/)**, pero no el **[NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/)** de dos relés.

<a id="gaining-adb-and-root-access"></a>

## Obtener acceso adb y root

:::caution
**En un 120P, alimentar el panel por el puerto USB inició una actualización de fábrica que borró las apps y los ajustes.** Si tienes un 120P, prueba primero con eWeLink. Usa USB solo si estás dispuesto a configurar el panel de nuevo.
:::

adb permite que un ordenador o Home Assistant instale apps en el panel. **No hay contraseña adb**. Antes de cualquier paso que incluya un comando `adb`, [instala adb en el ordenador](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Activa adb

**Firmware 1.3.2 y posteriores, o si no sabes qué versión tienes:**

1. Vincula el panel a tu cuenta de eWeLink.
2. En la **app eWeLink** del móvil, no en el panel, abre _Ajustes del dispositivo_ del panel.
3. Pulsa **ID del dispositivo** ocho veces o hasta que aparezca _Modo desarrollador_.
4. Activa adb ahí.

En algunas versiones de firmware, esto también activa adb de red, así que puedes dejar la carcasa cerrada.

Para comprobarlo, ejecuta `adb connect <panel-ip>:5555` en el ordenador. La dirección del panel aparece en la lista de dispositivos conectados del router.

Si se conecta, omite los comandos del paso 2. Si no, sigue los pasos por USB para firmware antiguo. En un 120P, estos pasos pueden borrar las apps y los ajustes.

**Firmware antiguo:** usa el puerto USB del interior de la carcasa.

1. Corta la corriente en el cuadro eléctrico. Mantenla cortada mientras el panel esté conectado a un ordenador.
2. En el 86P, quita los tornillos traseros y desconecta el conector de la pantalla táctil. El puerto está detrás de la tapa trasera y de la placa de circuito.
3. Conecta el ordenador por USB. En un 120P, esto puede borrar las apps y los ajustes del panel.

El puerto del 120P también está dentro de la carcasa, pero el paso 2 solo describe el 86P.

**Solo si la app eWeLink no ofrece el modo desarrollador** (según algunos usuarios, en ciertas versiones de firmware a partir de la 1.4), fuerza el arranque en modo de recuperación. **Esto borra las apps y los ajustes del panel.** También restaura el firmware de la partición de recuperación, que suele ser la versión anterior con la que se entregó el panel.

1. Descarga [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) en el ordenador.
2. Corta la corriente en el cuadro eléctrico, abre la carcasa y conecta un ordenador por USB. Mantén la corriente cortada mientras esté conectado.
3. Interrumpe y restablece la alimentación del panel **cinco veces** durante la animación de arranque de Sonoff. Nunca uses para ello el interruptor del cuadro eléctrico mientras la carcasa esté abierta.
4. Durante el arranque en modo de recuperación, ejecuta `adb install ultra-small-launcher.apk`.
5. Tras el reinicio, establece ese lanzador (app de pantalla de inicio) como predeterminado.
6. Ve a _Ajustes, Sistema, Acerca de la tableta, Número de compilación_, pulsa siete veces el número de compilación y activa la depuración USB.

<a id="2-switch-to-network-adb"></a>

### 2. Cambia a adb de red

Ejecuta estos comandos en el ordenador mientras adb funcione por USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Para instalar una app propia, ejecuta `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

El acceso root es opcional. La app del panel [se instala y funciona sin él](/es/hardware/guides/root-access/#what-root-is-for). En este panel, el acceso root permite que la app apague por completo la retroiluminación.

El acceso root es permanente, incluso después de restablecer los ajustes de fábrica. Los paneles con root registrados en eWeLink también [pierden para siempre algunas funciones en la nube](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Para obtener acceso root, la app del panel necesita una instalación permanente de `su`, el programa que concede acceso root a las apps. **SuperSU `su` 2.76** es la compilación probada:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

No desactives las apps de eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) hasta que tanto adb como `su` funcionen de forma fiable. También necesitas otra forma de volver a Inicio y de ir atrás, como las acciones de navegación de la app del panel. Con el firmware 4.x, desactivar `com.eWeLinkControlPanel` puede dejar la pasarela Zigbee apagada si el [interruptor de router Zigbee](#zigbee-gateway) no está activado.

Fuentes: guías de blakadder sobre [instalación de apps por adb](https://blakadder.com/nspanel-pro-sideload/) y [secretos](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## WebView: actualízalo primero

El WebView del sistema muestra tu panel de control. La instalación y las actualizaciones de la app del panel iniciadas desde Home Assistant pueden instalar un WebView cuya compatibilidad se ha verificado.

Si esa actualización queda incompleta, elige **Reintentar** en la reparación de actualización del panel. La [alternativa manual](/es/hardware/guides/update-the-webview/#manual-fallback) es actualizar por adb.

Un 86P con firmware 3.5.1 venía con Chromium 107 (`107.0.5304.105`), demasiado antiguo para un panel de control actual de Home Assistant. Tras una actualización por adb, ejecuta Chromium 138. Comprueba primero la versión instalada.

<a id="variants-86p-and-120p"></a>

## Variantes: 86P y 120P

|                                | 86P                                                           | 120P                                                                             |
| ------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Pantalla                       | **480×480** cuadrada, unas 4 pulgadas, 160 dpi, solo vertical | **750×1334** vertical, 240 dpi (valor forzado de 250 dpi), horizontal disponible |
| Chip                           | Rockchip **PX30**                                             | Rockchip **RK3326-S**, de la misma familia                                       |
| `ro.product.version`           | `NSPanel86P_x.y.z` o `s6_android_x.y.z`                       | `NSPanel120P_x.y.z`                                                              |
| Imágenes completas de firmware | Hasta **3.0.0** y también **4.0.12**                          | Solo **4.0.12**                                                                  |

Ambos tienen:

- Android 8.1 (API 27), arm64-v8a, 2 GB de RAM y unos 3,5 GB de almacenamiento en `/data`
- Zigbee 3.0, Wi-Fi y Bluetooth, pero sin NFC, IR, Ethernet ni conexión móvil
- un micrófono y un altavoz compatibles con el [asistente de voz](/es/manage/voice-assistant/)

Ambos indican `px30_evb` como modelo. Para distinguirlos, fíjate en el tamaño de la pantalla o ejecuta `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Particularidades del firmware por versión

En ambos modelos, lo más prudente es mantenerse en la versión **4.0.12**. Prueba cualquier versión más reciente primero en un solo panel. El flasheo solo se ha probado en hardware real hasta la versión **4.4.0**.

Esta tabla usa los números de versión de la app eWeLink, no los de `ro.product.version`.

| Firmware              | Qué cambia                                                                                                                                                                                                                                             | Qué hacer                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| **1.4 y posteriores** | Se informó de la eliminación del modo desarrollador, pero hay usuarios que confirman que funciona en 1.7.0 y 3.4.0. Las versiones 4.x examinadas aún lo incluyen                                                                                       | [Prueba primero con la app eWeLink](#gaining-adb-and-root-access). La alternativa **borra las apps y los ajustes del panel**. |
| **4.0.0**             | Incluye la tienda de apps F-Droid                                                                                                                                                                                                                      | Comprueba que tanto **APP** como **OS** indiquen la versión 4.0.0 o posterior.                                                |
| **4.5.1 y 4.5.2**     | Numerosos usuarios informan de bucles de reinicio en ambos modelos, con intervalos de unos 10 a 60 minutos. Aquí no se han reproducido                                                                                                                 | Usa la versión 4.0.12 o prueba una posterior en un solo panel.                                                                |
| **4.5.3**             | Detección automática de Matter. Actualiza el firmware del sistema en el 120P, pero solo las apps en el 86P                                                                                                                                             | No hay indicios de bucles de reinicio específicos de esta versión.                                                            |
| **4.6.0**             | Portal web local en `nspanelpro.local`. Incluye la exportación a Home Assistant mediante MQTT Discovery y el puente Matter, dos funciones que [llegaron en la versión 4.1.0](/es/hardware/firmware/nspanel-pro/)                                       | La versión 4.6.2 solo actualiza las apps.                                                                                     |
| **4.7.0**             | Control en pantalla del interruptor BASIC-1GS. [Algunos usuarios informan](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) de problemas de conexión de subdispositivos, aún sin verificar                                                | Reiniciar resolvió el problema para algunos usuarios, pero no para todos.                                                     |
| **4.8.0**             | Rotación de pantalla, más dispositivos Zigbee y control de Smart Security desde Home Assistant. El personal de eWeLink [describió una opción de actualización automática](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Se desconoce su estabilidad. Comprueba el ajuste de actualización automática o el panel podría actualizarse solo.             |
| **4.9.x**             | `com.eWeLinkControlPanel` añade una pasarela Bluetooth BTHome                                                                                                                                                                                          | Si el panel ejecuta un proxy Bluetooth, desactiva esa app. Lee primero [cuándo es seguro hacerlo](#3-root).                   |

Consulta el [registro de cambios de Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) para ver las notas de cada versión y [Firmware del NSPanel Pro](/es/hardware/firmware/nspanel-pro/) para las descargas y el flasheo. Antes de cambiar el firmware, lee [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes). No uses `rkdeveloptool` en este panel.

Usa el firmware del modelo exacto. Los Tuya S6E y T6E tienen un hardware distinto y no se ha verificado la compatibilidad con ellos. Seaky advierte de que una actualización de Sonoff [podría impedir el arranque de otra variante del T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Informes de propietarios del [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) y del [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Pasarela Zigbee

Con la app del panel instalada, el panel puede funcionar como **router** Zigbee y ampliar tu red ZHA o Zigbee2MQTT existente. Necesitas el firmware **2.2.0 o posterior**, que incluye el software de pasarela Zigbee de Sonoff. Sin él, el interruptor que se indica a continuación no aparece.

1. Permite la unión de dispositivos en ZHA o Zigbee2MQTT.
2. Activa `switch.<panel>_zigbee_router`.
3. Con el firmware 4.x, selecciona también **Solicitar unión** en la pestaña Configurar de la app del panel. En esas versiones, el interruptor por sí solo no busca ninguna red.

El panel aparecerá como router en ZHA o Zigbee2MQTT. Si pasados 15 minutos no se ha unido, vuelve a intentarlo o desactiva el interruptor. Los intentos repetidos de unión pueden consumir mucha CPU.

Con el firmware 3.x y anteriores, la app del panel puede desactivar el interruptor si la pasarela funciona mal. El sensor `sensor.<panel>_zigbee_gateway_health` muestra el estado de la pasarela. Si no reconoce la estructura de una versión 4.x, indica `unknown`.

La app del panel es compatible con la estructura de la pasarela de la versión 4.0.12. Una versión 4.x posterior podría requerir una actualización de la app. Fuentes de la comunidad: incidencias de las herramientas de seaky [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) y [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

No hay ningún Thread Border Router documentado para este panel.

**Consumo elevado de CPU con el firmware de fábrica 3.8.0:** un propietario [confirmó un fallo en el supervisor Zigbee del fabricante](https://github.com/panel-assistant/android/issues/34) en un 120P. Puede consumir un núcleo entero de la CPU e impedir que Zigbee se recupere. Reiniciar solo ayuda temporalmente.

Las comprobaciones de la comunidad no detectaron el fallo en 4.0.12 ni en 4.6.0. La app del panel puede avisarte si detecta este fallo. Consulta [Ajuste de rendimiento](/es/manage/performance/) antes de intentar una reparación.

**Si vienes de NSPanelTools:** desinstálalo antes de activar los controles de pantalla y sensores de Panel Assistant. Si NSPanelTools instaló una pasarela en `/vendor`, esta se conserva y Panel Assistant puede usarla.

Si prefieres ejecutar un coordinador completo de Zigbee2MQTT o ZHA en el panel, consulta [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Sustituye la pasarela del fabricante.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensores: la app lee directamente los de luz y proximidad

La app del panel lee los sensores de luz y proximidad sin root. También hay un acelerómetro, pero no hay sensor de temperatura ni de humedad.

Ejecuta la configuración guiada de proximidad, ya que las lecturas varían según la unidad, el modelo y el firmware. Es normal que la lectura en reposo sea alta.

- **Firmware antiguo:** lecturas con varios niveles.
- **Desde algún punto entre 3.0.0 y 3.4 aproximadamente (los informes difieren) hasta 4.0.12:** en la mayoría de los casos, solo cerca o lejos. Un propietario de un 86P seguía obteniendo lecturas con varios niveles en 3.7.0.
- **4.0.12:** el 86P vuelve a ofrecer lecturas con varios niveles. El 120P sigue indicando solo cerca o lejos.

Fuentes: incidencias de las herramientas de seaky [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) y [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

No se ha encontrado ningún LED RGB controlable.

<a id="performance-expectations"></a>

## Rendimiento esperado

Es el panel de [menor rendimiento](/es/hardware/#performance-comparison) entre los plenamente compatibles. Los paneles de control grandes con muchas tarjetas, imágenes grandes o gráficos de historial largos pueden sufrir tirones y recargas. Empieza por el filtro automático de entidades del panel de control descrito en [Ajuste de rendimiento](/es/manage/performance/).

<a id="also-sold-as"></a>

## También se vende como

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
