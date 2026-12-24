---
title: Shelly Wall Display X2i
description: Datos del Shelly Wall Display X2i, un panel de 6,9 pulgadas con RK3326-S y Android 11, nombre en clave Jenna, medido en una unidad física.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 pulgadas, 1440 × 720
support: Completo
root: 'No necesita root; la configuración requiere depuración USB y su desbloqueo depende del firmware'
webview_ships_with: 'Chromium 131.0.6778.200 en el firmware 2.5.4'
webview_can_reach: 'Chromium 131: solo el del fabricante según las mediciones anteriores al firmware 2.8.5; no había ningún proveedor más reciente firmado por Shelly. 2.8.5 añade un WebView seleccionable por el propietario; sus proveedores no se han verificado en este X2i. Chromium 131 ya no recibe correcciones de seguridad del proyecto Chromium'
released: '2025-12 (estimado)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Mantén el firmware en la versión 2.8.5 o anterior]
**No actualices tu Shelly Wall Display X2i al firmware 2.8.6 o 2.8.7 hasta que se verifique su compatibilidad.** El firmware 2.8.6 elimina la excepción por modelo al bloqueo del propietario del dispositivo y añade un mecanismo de vigilancia de `ACTION_PREFERRED_ACTIVITY_CHANGED`. Cada vez que se ejecuta la actividad principal de Stargate o cambia la aplicación HOME, el mecanismo vuelve a fijar incondicionalmente el lanzador Stargate de Shelly como aplicación HOME preferida persistente mediante el propietario del dispositivo. Lo mismo ocurre en el firmware 2.8.7. El firmware 2.8.6 también elimina **Desinstalar todas las actualizaciones**, por lo que no se puede revertir una actualización desde Ajustes. Consulta [aviso de firmware de la familia Shelly Wall Display](/es/hardware/panels/shelly/#firmware-actual-y-compatibilidad).
:::

:::note
**Este es el único Shelly Wall Display que se ha examinado en hardware real.** Las mediciones históricas proceden de una única unidad comercial con el firmware de fábrica 2.5.4 y después 2.7.4. Desde entonces se han comprobado operaciones concretas en 2.8.2, 2.8.3, 2.8.4 y 2.8.5 durante el desarrollo de la versión 1.0; la [sección de firmware](#firmware-and-why-the-shipped-version-matters) registra sus límites. La tabla de especificaciones combina esas mediciones con los datos del propio Shelly. Lo que el X2i nos enseñó sobre el firmware de Shelly también contribuye al soporte del [X1i](/es/hardware/panels/shelly/wall-display-x1i/) y el [XL](/es/hardware/panels/shelly/wall-display-xl/), como explica la [página de la familia](/es/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line); los detalles de hardware de esta página pertenecen únicamente al X2i.
:::

El Wall Display X2i, con nombre en clave de firmware **Jenna**, es un panel de 6,9 pulgadas y 1440×720 con Rockchip RK3326 (cuatro Cortex-A35), Android 11 y arm64-v8a. Las especificaciones de Shelly nombran la variante RK3326-S; el propio chip solo informa de la familia RK3326, lo que es coherente con ello. Está en el canal OTA moderno **WallDisplayV2** junto con el X1i, XL, Maverick y Dayna, y tiene acceso a la AppStore integrada.

Panel Assistant funciona en él como una app Android normal. **La configuración medida y los controles cotidianos funcionan sin root**: instalar, conceder sus propios permisos, los sensores, el brillo, hacerse cargo de la pantalla de inicio y apagar completamente la pantalla y volver a activarla. Las [comprobaciones de desarrollo de 2.8.2](#firmware-and-why-the-shipped-version-matters) solo cubren las operaciones allí enumeradas. Root todavía permitiría algunas funciones privilegiadas adicionales, enumeradas en [Lo que no tiene este firmware](#what-this-firmware-does-not-have). Esto convierte al X2i en el Shelly Wall Display menos restrictivo documentado aquí y en el único con una vía de instalación confirmada.

<a id="also-sold-as"></a>

## También se vende como

Shelly Wall Display X2i, nombre en clave de firmware Jenna.

|             |                                                                                                                                                                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | RK3326-S según las especificaciones de Shelly; el chip informa de la familia RK3326, cuatro Cortex-A35                                                                                                                                                                                                                                                                  |
| Pantalla    | **1440×720**, 6,9 pulgadas, 240 dpi                                                                                                                                                                                                                                                                                                                                     |
| Android     | 11 (API 30), arm64-v8a, compilación `user`                                                                                                                                                                                                                                                                                                                              |
| WebView     | Chromium **131.0.6778.200** de fábrica, por encima del mínimo de Panel Assistant; solo el del fabricante antes de 2.8.5, sin ningún proveedor más reciente firmado por Shelly; las implementaciones seleccionables de WebView que Shelly introdujo en 2.8.5 no se han verificado en este X2i. Chromium 131 ya no recibe correcciones de seguridad del proyecto Chromium |
| Sensores    | Proximidad y luz ambiental, ambos sensores Android normales que no necesitan permisos; **sin sensor de temperatura ni de humedad**                                                                                                                                                                                                                                      |
| Micrófono   | Integrado; la palabra de activación y los comandos de voz funcionan cerca del panel, y la captación desde el otro lado de la habitación es débil                                                                                                                                                                                                                        |
| Relé        | Base intercambiable: una salida de serie, base opcional de dos salidas. Conmutación sin root confirmada; control directo desde Panel Assistant disponible a partir de la app del panel 1.0.1; consulta [Relés](#relays)                                                                                                                                                 |
| Root        | No se necesita. La configuración utiliza depuración USB; consulta el [desbloqueo del modo de desarrollador](#unlocking-developer-mode), que depende del firmware                                                                                                                                                                                                        |
| Lanzamiento | Hacia diciembre de 2025 (estimado); Shelly lanzó discretamente el X2i en Europa hacia el 22 de diciembre de 2025 ([cobertura del lanzamiento, Notebookcheck, diciembre de 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                               |

<a id="unlocking-developer-mode"></a>

## Desbloquear el modo de desarrollador

El desbloqueo oculto siguiente se confirmó en un X2i con firmware anterior, incluido 2.5.4. Su disponibilidad depende del firmware: un [informe de un propietario sobre 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) indica que la secuencia de <span lang="en">About Device</span> ya no abre el modo de desarrollador. Ese informe no establece una eliminación permanente ni el comportamiento de todos los modelos. Si no está disponible, pide a Shelly el procedimiento de modo de desarrollador admitido para tu modelo y firmware exactos antes de intentar la instalación.

En el firmware confirmado, abre **<span lang="en">Settings → General → About Device</span>** y pulsa los **valores** de la derecha de estas dos filas en este orden:

> **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">Hardware Revision:</span>**

![Pantalla de información del dispositivo del X2i. Una tarjeta de información de hardware muestra el número de serie, el ID del dispositivo, el ID numérico del dispositivo y la revisión de hardware, con los tres primeros valores ocultos en esta captura; debajo, una tarjeta de información de software muestra la versión de firmware, su fecha, WebView y la versión de WebView. En la fila Hardware Revision de la tarjeta superior y en la fila FW Version de la inferior, el valor de la derecha tiene un marco de línea continua y la etiqueta de la izquierda, uno de línea discontinua. Debajo de las tarjetas hay un interruptor de informes de errores y un botón para buscar actualizaciones.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Pulsa los dos valores enmarcados con líneas continuas. Si no se abre nada, repite la misma secuencia en las dos etiquetas enmarcadas con líneas discontinuas.** Desbloqueamos dos X2i. Uno solo respondió al pulsar los valores y el otro solo al pulsar las etiquetas. Ambos tenían el firmware 2.5.4 y desconocemos el motivo de la diferencia.

Pulsar los títulos de las tarjetas <span lang="en">Hardware Information</span> y <span lang="en">Software Information</span> no tiene ningún efecto. Pulsar los elementos correctos no garantiza que el desbloqueo esté disponible en tu firmware.

La pantalla vuelve a la vista de inicio tras unos segundos de inactividad, así que pulsa a un ritmo constante en lugar de detenerte a comprobar cada pulsación.

En el firmware anterior medido, las Opciones de desarrollador y la depuración USB aparecieron entonces en Ajustes. Un cable USB-A a USB-C conectó el panel a adb, **sin ninguna solicitud de autorización que aceptar en pantalla**. Esas observaciones no establecen el mismo comportamiento de configuración en firmware posterior.

No se conoce ninguna forma de activar ADB de red en el X2i sin ordenador, así que, una vez disponible la depuración USB, instálalo por USB con el [instalador del navegador](/es/install/install-over-usb/).

:::caution
Un cable USB-C a USB-C **no** alimenta el panel ni permite que el ordenador lo detecte. El puerto USB está cableado para la alimentación de un host tradicional, así que una fuente USB-C nunca activa el suministro. Usa un cable USB-A a USB-C, como especifica la propia documentación de Shelly.

**El tipo de cable no lo es todo, y esto puede hacerte perder una tarde.** Un cable que alimenta perfectamente este panel puede no transmitir datos, y la pantalla se enciende de cualquier manera. Aquí hicieron falta cinco cables. Consulta [Conectar un panel a un ordenador](/es/hardware/panels/shelly/#conectar-un-panel-a-un-ordenador) en la página de la familia.

Ten en cuenta también que **los terminales de relé están inactivos mientras el panel funciona con alimentación USB**. El comportamiento de los relés solo puede comprobarse con el panel conectado a la red eléctrica mediante su base de alimentación.
:::

<a id="installing-panel-assistant"></a>

## Instalar Panel Assistant

El [instalador del navegador](/es/install/install-over-usb/) completó la instalación por USB en una unidad de fábrica sin root: instaló la app y concedió todos los permisos que necesita, incluidos accesibilidad, modificar ajustes y mostrar sobre otras apps. A partir de ahí, Panel Assistant 1.0 termina de configurar el X2i por ti:

- **Concede el permiso adicional que necesita el apagado completo de pantalla.** El firmware de Shelly mantiene la pantalla encendida mientras el panel recibe alimentación, y la app necesita permiso para suspender esa condición mientras la pantalla está apagada y restaurarla después. Panel Assistant lo concede durante la configuración y de nuevo después de cada actualización.
- **Establece el tamaño de pantalla y de texto** adecuados para esta pantalla, para que el panel de control y las páginas del propio panel tengan la escala correcta desde el primer arranque.
- **Desactiva la superposición de la esquina de Shelly**, el pequeño control de Shelly que el firmware dibuja sobre todas las apps, para dejar limpio el panel de control. Con la barra de navegación visible y su lanzador en **<span lang="en">Auto</span>**, abre **<span lang="en">Launcher</span>** y selecciona la app de Shelly si aparece en el cajón de aplicaciones, como ocurrió en el X2i medido.
- **Te guía por la configuración de proximidad.** Unos movimientos de la mano delante del panel le enseñan cómo son las señales de cerca y de espacio libre, lo que permite activar la pantalla al pasar la mano.

Conviene conocer dos detalles de configuración antes de empezar:

- **El Wi-Fi se conecta en el panel durante la instalación.** Un panel recién sacado de la caja aún no tiene red. Una vez instalada la aplicación, el instalador USB abre los ajustes de Wi-Fi en el X2i a través del cable, espera mientras lo conectas allí y continúa directamente con la configuración en la misma pestaña del navegador. Si omites ese paso, puedes conectar el Wi-Fi más tarde desde **Ajustes de red** en la pantalla del panel.
- **La configuración intenta convertir Panel Assistant en la app de inicio y comprueba el resultado.** Sigue cualquier instrucción que quede en el selector si es necesario. Establecerla como app de inicio funciona sin root y después conserva esa función de forma fiable. El supervisor de vuelta al inicio de Shelly no se la quita.

<a id="screen-off-and-waking"></a>

## Apagar y activar la pantalla

A partir de Panel Assistant **1.0**, la app del panel apaga completamente la retroiluminación del X2i mediante la API local Stargate de Shelly sin root, mientras Android sigue despierto. El primer gesto de activación se consume para que no actúe también sobre el panel de control. Las versiones anteriores solo podían atenuar la pantalla.

**Si la protección por contraseña de Shelly está activada**, su API de pantalla requiere autenticación Digest. Si la API local no puede apagar la pantalla, la app del panel prueba el tiempo de espera de pantalla de Android y después el bloqueo de pantalla mediante administración del dispositivo, si está disponible. Si ninguno funciona, puede atenuar la pantalla. Home Assistant puede solicitar el encendido de pantalla después de la suspensión de Android. En la [comprobación de firmware](#firmware-and-why-the-shipped-version-matters), la pantalla volvió después de quitar la protección por contraseña de Shelly.

Los controles de activación son:

- **Toque.** Un solo toque activa el panel; no hace falta un doble toque.
- **Pasar la mano o acercarse.** Panel Assistant observa el sensor de proximidad y activa el panel cuando alguien se acerca. Esto requiere calibrar la proximidad durante la configuración.
- **Home Assistant.** Enciende la pantalla del panel manualmente o desde una automatización.

La calibración de proximidad también permite que el panel permanezca despierto mientras alguien esté cerca. Estas capacidades se establecieron en las mediciones anteriores; las [comprobaciones de desarrollo de 2.8.2](#firmware-and-why-the-shipped-version-matters) cubren la activación inyectada y la recuperación desde Home Assistant, con las comprobaciones de toque físico y proximidad todavía pendientes. El X2i no tiene ningún botón físico ni pantalla de bloqueo que superar después de activarse.

<a id="sensors"></a>

## Sensores

La proximidad y la luz ambiental se exponen mediante la API estándar de sensores de Android y no necesitan permisos. Panel Assistant indicó que leía la proximidad mediante su vía de datos sin procesar de Sensortek en vez del sensor Android; su propia información de diagnóstico la denomina `driver_raw16`, y la presenta como una señal con rango de valores en lugar de un indicador de cerca o lejos. En ambos casos los lee como una app normal, sin privilegios. El sensor de proximidad está registrado como sensor de activación y sigue informando mientras la pantalla está completamente apagada, lo que permite activarla pasando la mano. Ambos componentes son dispositivos Sensortek STK3A5x en la misma dirección I²C.

El X2i **no tiene botones físicos**. El mapa de botones frontales F1–F4 del XL no se aplica a este modelo.

El X2i **no tiene sensor de temperatura ni de humedad**, por lo que el propio panel no proporciona lecturas del clima de la habitación.

<a id="relays"></a>

## Relés

La base de alimentación del X2i expone `/sys/class/strelay/relay1` y `relay2`, con permisos de lectura y escritura para todos. Las escrituras sin privilegios conmutaron los contactos de forma audible en la unidad medida. **El control directo de relés desde Panel Assistant está disponible a partir de la app del panel 1.0.1**, utilizando estos archivos como una app normal cuando el perfil seleccionado declara la vía y la app en ejecución puede leerlos y escribirlos. Esto no establece el control de relés en todos los modelos Shelly.

Esta vía medida tiene dos condiciones:

- Los relés están inactivos mientras el panel recibe alimentación por USB. Necesitan alimentación de red eléctrica a través de la base.
- El firmware medido es permisivo. Una actualización de firmware que aplique una política que deniegue el acceso puede bloquear la app aunque los permisos de los archivos parezcan no haber cambiado.

Los controles de relé aparecen en Home Assistant cuando el perfil del panel y el firmware en ejecución los admiten.

<a id="what-this-firmware-does-not-have"></a>

## Lo que no tiene este firmware

- **No tiene vista de aplicaciones recientes.** El firmware ignora la tecla Recientes, y la acción Recientes de accesibilidad de Android tampoco hace nada; ambas se probaron con una app normal y con Ajustes en primer plano. La causa está por debajo de ambas: el sistema registra que el directorio de tareas recientes no existe, así que ninguna vía puede mostrar el selector de tareas. Panel Assistant ofrece Atrás e Inicio en este panel, sin control de Recientes.
- **No tiene cámara.** El firmware declara funciones de cámara que no están respaldadas por hardware y Android no enumera ninguna cámara. El perfil tampoco declara una, por lo que Panel Assistant no ofrece ninguna aquí, correctamente.
- **No tiene root.** No hay `su` ni una vía admitida para obtener root desde la shell de fábrica. La configuración y el uso diario no necesitan root, y Panel Assistant instala y actualiza la app en este panel sin él. Reiniciar desde la app del panel sigue necesitando root. La barra de navegación puede abrir la interfaz de Shelly en el firmware medido como se describe en [Instalar Panel Assistant](#installing-panel-assistant). Android 11 o posterior también puede proporcionar capturas de pantalla y toques mediante el servicio de accesibilidad activado sin root. Los toques remotos siguen sujetos a los ajustes de seguridad. Los relés integrados se describen arriba.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware y por qué importa la versión de fábrica

La unidad examinada llegó de fábrica con **2.5.4** y después se actualizó a **2.7.4**, **2.8.2** y **2.8.3**; las comprobaciones siguientes corresponden a esas versiones. Más tarde se comprobó con 2.8.4 y 2.8.5, según se registra en la [página de la familia](/es/hardware/panels/shelly/#versiones-de-firmware-que-afectan-a-apps-de-terceros). La actualización observada a 2.7.4 cambió la propiedad del dispositivo sin interrumpir Panel Assistant:

- En 2.5.4 **no hay propietario ni administrador del dispositivo**.
- **2.7.4 instala el lanzador de Shelly como propietario del dispositivo.** En la unidad examinada esto no quitó nada a Panel Assistant: siguió siendo la pantalla de inicio, siguió ejecutándose y permaneció en línea en Home Assistant, y el propietario del dispositivo no impone restricciones a las demás apps. A partir de 2.7.4, el lanzador de Shelly es un paquete protegido y no se puede desactivar; la versión de fábrica 2.5.4 se comportaba de otra manera, así que no cuentes con ese comportamiento.
- **2.8.3 conserva el mismo propietario del dispositivo, todavía sin restricciones.** Sus archivos de propiedad no cambian respecto a 2.7.4, y el lanzador de Shelly no impide instalar otras apps, utilizar adb ni ejecutar un servicio de accesibilidad. El **2026-10-15** se completó en 2.8.3 una instalación nueva de una compilación preliminar de Panel Assistant 1.0 por la vía de red de Home Assistant y, después, el panel mostró su panel de control de Home Assistant.
- **El paquete de seguridad 2.8.5**, una descarga independiente de la actualización 2.8.5 estándar, activó la autorización de claves adb en el X2i probado: adb pidió entonces aceptar la clave en pantalla. Esto no describe el paquete estándar, el firmware anterior ni otros modelos.

Según la comprobación del **2026-10-12**, ambos canales de firmware ofrecían la **versión estable 2.8.3**, compilación `20261012-141904/2.8.3-48174502c`, sin ninguna beta disponible. El **2026-10-13**, un X2i con **2.8.3**, compilación `20261012-141904/2.8.3-48174502c`, se comprobó con una compilación firmada durante el desarrollo de Panel Assistant **1.0**. La actualización de firmware del fabricante conservó los ajustes de la app, la selección de pantalla de inicio y la conexión con Home Assistant. Las operaciones medidas siguientes también se comprobaron en 2.8.2, compilación `20261008-101206/2.8.2-7bb488885`:

- **Restauración de ajustes:** se restauraron 84 ajustes compatibles, y la supresión del sonido de arranque y ADB de red se marcaron explícitamente como no disponibles y se omitieron. No se informó de ningún fallo de restauración ni de reversión. Se comprobó una restauración real en 2.8.3 después de la actualización del fabricante.
- **Actualización mediante Panel Assistant, solo en 2.8.2:** se completó una actualización normal sobre la instalación existente mediante Home Assistant, aceptando la confirmación de instalación de Android. La app conservó sus ajustes y siguió siendo la pantalla de inicio, y Home Assistant indicó después que estaba en buen estado. No hizo falta reiniciar, restablecer ni desinstalar. Esta vía no se ha validado en 2.8.3.
- **Brillo durante el arranque y al reiniciar:** el brillo solicitado se conservó durante el arranque y el reinicio. Después de apagar la pantalla por API y de una activación inyectada, el brillo se mantuvo a los 5 y 30 segundos; cuando se solaparon comandos de brillo, prevaleció el más reciente. El primer gesto inyectado se consumió en lugar de abrir el menú del panel de control situado debajo.
- **Control de pantalla:** el apagado por API funcionó con la autenticación de Shelly desactivada. Con la protección por contraseña activada, la suspensión de Android sirvió como alternativa y el encendido de pantalla desde Home Assistant recuperó el panel después de quitar la protección por contraseña. Un toque inyectado no despertó el panel suspendido en esa prueba; la activación con un toque físico con protección por contraseña sigue sin validarse.

Estas pruebas solo cubren esas operaciones; las correcciones del control de pantalla se publicaron en 1.0. No establecen compatibilidad completa con ninguno de los dos firmwares. Siguen pendientes de validación el toque con un dedo real y las mediciones emparejadas de proximidad cerca/lejos y de luz ambiental. El controlador de proximidad estaba en buen estado, pero todavía necesitaba calibración. Incluye tu versión de firmware al informar de un problema después de actualizar.

Entre **2.8.0** y **2.8.5**, ambas incluidas, los modelos modernos ofrecían **<span lang="en">Uninstall all updates</span>** para volver a la versión de fábrica de la app del fabricante. **El firmware 2.8.6 elimina esta opción** e incorpora un bloqueo incondicional de HOME impuesto por el propietario del dispositivo en todos los modelos WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` y `XL`). El bloqueo se mantiene en 2.8.7. La primera generación (`WallDisplay`) compila una implementación vacía de `DeviceAdminBridge`. Mantén tu X2i en **2.8.5 o anterior** hasta que se verifique la compatibilidad de 2.8.6 y versiones posteriores. La 2.5.4 de fábrica de esta unidad es anterior a 2.6.2, así que Shelly indica que esa operación también restablece los valores de fábrica. Guarda primero copias independientes de los ajustes de Panel Assistant y Shelly; ninguna es una imagen completa de restauración de Android. No se ha verificado que Panel Assistant se conserve después de esa operación. Consulta las [notas de recuperación de la familia](/es/hardware/panels/shelly/#returning-to-the-shipped-version) para conocer los límites exactos.

Consulta la [página de la familia Wall Display](/es/hardware/panels/shelly/) para ver los puntos de conexión OTA del canal `WallDisplayV2` y el historial de versiones de firmware.

<a id="lower-level-access"></a>

## Acceso de bajo nivel

Por completar la información, y no porque Panel Assistant necesite nada de esto:

- `adb reboot loader` pone el panel en modo Loader de Rockchip, donde la tabla de particiones se lee correctamente. **Fallo de lectura a partir de 32 MiB:** desde el LBA absoluto `65536` inclusive (`32.0 MiB`), las lecturas devuelven relleno `0xCC` sin avisar y aun así terminan con código 0. Esto trunca `boot` tras 7 MiB y corrompe los volcados de `recovery`, `super`, `stback` y `userdata`, por lo que esta vía no permite obtener imágenes fiables de particiones completas. Comprueba los bytes de identificación sin fiarte del código de salida y no escribas nunca `security` ni `trust` de una unidad en otra.
- El modo Maskrom rechaza un loader sin firmar: la ROM de arranque exige una firma.
- El gestor de arranque se declara seguro y bloqueado. El método de root de la comunidad modifica la partición de arranque en uso y no hay ninguna imagen de recuperación verificada para restaurar esa partición en la unidad examinada aquí. Panel Assistant no utiliza esa modificación.

<a id="source"></a>

## Fuente

[Base de conocimientos del Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
