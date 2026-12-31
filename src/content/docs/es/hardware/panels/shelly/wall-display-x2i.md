---
title: Shelly Wall Display X2i
description: Configura el Shelly Wall Display X2i con Panel Assistant y comprueba qué funciona en este panel de 6,9 pulgadas con Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 pulgadas, 1440 × 720
support: Completo
root: 'No necesita root; la configuración requiere depuración USB y su desbloqueo depende del firmware'
webview_ships_with: 'Chromium 131.0.6778.200 en el firmware 2.5.4'
webview_can_reach: 'Chromium 131: solo el del fabricante según las mediciones anteriores al firmware 2.8.5; no había ningún proveedor más reciente firmado por Shelly. 2.8.5 añade un WebView seleccionable por el propietario; sus proveedores no se han verificado en este X2i. Chromium 131 ya no recibe correcciones de seguridad del proyecto Chromium'
released: '2025-12 (est.)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Mantén el firmware en la versión 2.8.5 o anterior]
**No actualices todavía tu X2i al firmware 2.8.6 o posterior.** Las versiones 2.8.6 y 2.8.7 hacen que el lanzador de Shelly, su propia app de inicio, sustituya a Panel Assistant como pantalla de inicio. No puedes revertir estas actualizaciones desde Ajustes y el X2i rechaza la instalación de versiones anteriores.

Consulta el [aviso sobre el firmware](/es/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalar Panel Assistant

1. [Desbloquea el modo de desarrollador](#unlocking-developer-mode) y activa la depuración USB. Si tienes el panel sobre una mesa, el cable USB del paso 2 puede alimentarlo, así que no necesitas conectarlo a la red eléctrica.
2. Conecta el panel al ordenador con un cable **USB-A a USB-C** que transmita datos. Un cable USB-C a USB-C no funciona.
3. Ejecuta el [instalador USB](/es/install/install-over-usb/) desde Home Assistant. Si el panel te pide que aceptes una clave del ordenador, acéptala.
4. Conecta el panel al Wi-Fi cuando el instalador abra los ajustes de Wi-Fi en el panel. Si no los abre o te saltas este paso, usa **Ajustes de red** en el panel más adelante.
5. Si el panel te pide que elijas una app de inicio, sigue la instrucción en pantalla.
6. Haz los movimientos de la mano que te pida la configuración. Así el panel aprende a detectar cuándo hay alguien cerca.

Si el instalador no encuentra el panel, [prueba con otro cable](/es/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

A partir de la versión 1.0, Panel Assistant ajusta el tamaño de la pantalla y del texto. También desactiva el pequeño control de Shelly que aparece sobre todas las apps.

Para abrir la app de Shelly, muestra la barra de navegación y, en **Configurar**, deja **App de inicio** en la opción automática. Después, abre **Lanzador** y selecciona la app de Shelly si aparece en la lista.

<a id="unlocking-developer-mode"></a>

## Desbloquear el modo de desarrollador

Este método de desbloqueo oculto funcionaba en versiones anteriores del firmware, incluida la 2.5.4. Un [propietario indica que ya no funciona en la 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Abre **Ajustes → General → Información del dispositivo**.
2. Pulsa los **valores** de la derecha de estas dos filas en el orden siguiente. Mantén un ritmo constante, porque la pantalla vuelve a la vista de inicio tras unos segundos sin pulsaciones.

   > **Versión del firmware:**, **Revisión de hardware:**, **Versión del firmware:**, **Versión del firmware:**, **Revisión de hardware:**, **Versión del firmware:**, **Revisión de hardware:**, **Revisión de hardware:**

   ![Pantalla de información del dispositivo del X2i. Una tarjeta de información de hardware muestra el número de serie, el ID del dispositivo, el ID numérico del dispositivo y la revisión de hardware, con los tres primeros valores ocultos en esta captura. Debajo, una tarjeta de información de software muestra la versión del firmware, su fecha, WebView y la versión de WebView. En la fila Revisión de hardware de la tarjeta superior y en la fila Versión del firmware de la inferior, el valor de la derecha tiene un marco de línea continua y la etiqueta de la izquierda, uno de línea discontinua. Debajo de las tarjetas hay un interruptor de informes de errores y un botón para buscar actualizaciones.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Si no se abre nada, repite la misma secuencia en las dos **etiquetas**, enmarcadas con líneas discontinuas.
4. Activa la depuración USB en **Opciones de desarrollador**, que ahora encontrarás en Ajustes.

Si el desbloqueo no funciona, pide a Shelly el procedimiento para activar el modo de desarrollador en tu modelo y versión de firmware exactos. No conocemos ninguna forma de activar ADB de red sin ordenador, así que la primera instalación requiere USB.

<a id="screen-off-and-waking"></a>

## Apagar y activar la pantalla

A partir de Panel Assistant 1.0, la app del panel puede apagar completamente la retroiluminación sin root. Para volver a activar la pantalla:

- **Toque:** toca la pantalla una vez.
- **Proximidad:** pasa la mano por delante del panel o acércate a él. Para ello, debes haber hecho los movimientos de la mano durante la configuración.
- **Home Assistant:** enciende la pantalla manualmente o desde una automatización.

A partir de 1.1.0-rc2, si la protección por contraseña de Shelly está activada, el panel usa en su lugar el tiempo de espera o el bloqueo de pantalla de Android. Si ninguno de los dos funciona, solo puede atenuar la pantalla.

Con una contraseña de Shelly configurada, un toque simulado no activó nuestro panel. No hemos probado un toque físico. Home Assistant volvió a encender la pantalla después de que quitáramos la contraseña.

<a id="relays"></a>

## Relés

A partir de la versión 1.0.1 de la app del panel, Panel Assistant puede conmutar los relés de la base de alimentación sin root. La conmutación funcionó en el X2i que probamos. Los controles aparecen en Home Assistant cuando el perfil del panel y el firmware los admiten.

- **Los relés no funcionan mientras el panel recibe alimentación por USB.** Necesitan alimentación de la red eléctrica a través de la base.
- Una actualización del firmware de Shelly puede bloquear el control de los relés.
- A partir de 1.1.0-rc2, un pulsador conectado al terminal SW activa o desactiva el relé 1, incluso sin Home Assistant. Con el firmware de Shelly 2.8.6 o posterior, solo funciona mientras la pantalla está encendida. No puedes desactivar esta función.

<a id="what-this-panel-does-not-have"></a>

## Lo que no tiene este panel

- **Recientes:** el firmware no tiene selector de tareas.
- **Hardware:** no tiene cámara, sensores de temperatura o humedad ni botones físicos.
- **Root:** el firmware de fábrica no ofrece ningún método admitido para obtenerlo. Reiniciar desde la app del panel requiere root.

Las capturas de pantalla y los toques remotos pueden funcionar sin root mediante el servicio de accesibilidad. Los toques remotos también dependen de tus ajustes de seguridad.

El método de la comunidad para obtener root modifica la partición de arranque y no disponemos de ninguna imagen verificada para restaurarla. Nunca escribas en tu panel las particiones `security` o `trust` de otra unidad. Lee las [notas sobre las copias de seguridad del firmware de Shelly](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de copiar cualquier partición.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware y por qué importa la versión de fábrica

Estos resultados proceden de un único X2i que llegó de fábrica con la versión 2.5.4.

| Firmware                   | Lo que observamos en ese panel                                                                                                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                      | Sin propietario ni administrador del dispositivo                                                                                                                                                                                |
| 2.7.4                      | El lanzador de Shelly asume el rol de «propietario del dispositivo» de Android y ya no se puede desactivar. No impuso restricciones a otras apps. Panel Assistant siguió siendo la pantalla de inicio y continuó ejecutándose   |
| 2.8.2                      | Una actualización de la app desde Home Assistant conservó los ajustes y la pantalla de inicio                                                                                                                                   |
| 2.8.3                      | Se completó una instalación nueva por red. No se probaron las actualizaciones de la app desde Home Assistant en esta versión                                                                                                    |
| 2.8.2 y 2.8.3              | Funcionaron la restauración de ajustes, el brillo tras un reinicio y el apagado de la pantalla (sin contraseña de Shelly configurada). La restauración omite los ajustes para silenciar el sonido de arranque y para ADB de red |
| 2.8.4 y 2.8.5              | Pruebas parciales. Consulta la [página de la familia](/es/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                           |
| Paquete de seguridad 2.8.5 | Esta descarga independiente, distinta de la actualización estándar 2.8.5, hizo que el panel pidiera aceptar en pantalla la clave del ordenador                                                                                  |

En las versiones 2.8.2 y 2.8.3 no hemos probado la activación con un toque del dedo ni hemos realizado mediciones de los sensores de proximidad y luz.

Las versiones de firmware de la 2.8.0 a la 2.8.5 incluyen **Desinstalar todas las actualizaciones**, que devuelve la app de Shelly a su versión de fábrica. **Si tu panel llegó de fábrica con un firmware anterior a la versión 2.6.2, esta operación también restablece los valores de fábrica del panel.** No hemos verificado que Panel Assistant se conserve después de esta operación.

Guarda primero copias de seguridad independientes de los ajustes de Panel Assistant y de Shelly. Ninguna de las dos es una copia de seguridad completa de Android. Después, lee las [notas de recuperación](/es/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Especificaciones

El firmware tiene el nombre en clave **Jenna** y usa el canal de actualizaciones **WallDisplayV2**. El panel puede usar la AppStore integrada de Shelly.

|             |                                                                                                                                                                                                                                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | RK3326-S según las especificaciones de Shelly. El chip indica que pertenece a la familia RK3326, con cuatro Cortex-A35                                                                                                                                                                                                                        |
| Pantalla    | **1440×720**, 6,9 pulgadas, 240 dpi                                                                                                                                                                                                                                                                                                           |
| Android     | 11 (API 30), arm64-v8a, compilación `user`                                                                                                                                                                                                                                                                                                    |
| WebView     | Chromium **131.0.6778.200** de fábrica con el firmware 2.5.4, por encima del mínimo de Panel Assistant. Antes de la versión 2.8.5, solo estaba disponible el del fabricante. El firmware 2.8.5 añadió un WebView seleccionable que no se ha verificado en este X2i. Chromium 131 ya no recibe correcciones de seguridad del proyecto Chromium |
| Sensores    | Proximidad y luz ambiental (Sensortek STK3A5x). Ninguno necesita permisos                                                                                                                                                                                                                                                                     |
| Micrófono   | Integrado. Capta bien la voz cerca del panel, pero apenas la capta desde el otro lado de la habitación                                                                                                                                                                                                                                        |
| Altavoz     | Integrado                                                                                                                                                                                                                                                                                                                                     |
| Relé        | Base intercambiable con 1 salida de serie y base opcional de 2 salidas                                                                                                                                                                                                                                                                        |
| Lanzamiento | Hacia el 22 de diciembre de 2025 en Europa (fecha estimada según [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                    |

Fuente: [Base de conocimientos del Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
