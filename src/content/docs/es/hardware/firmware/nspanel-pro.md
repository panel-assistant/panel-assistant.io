---
title: Firmware y flasheo del Sonoff NSPanel Pro
description: Qué firmware del Sonoff NSPanel Pro elegir para un panel de Home Assistant y cómo flashearlo.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa solo [archivos de firmware](/es/hardware/firmware/builds/) para tu modelo. El **86P** tiene una pantalla cuadrada de 480×480 y el **120P** una vertical de 750×1334.

El [Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/), cuadrado y con dos relés, es otro modelo que no se trata aquí. [Aprende a distinguir los modelos](/es/hardware/panels/sonoff/#variants-86p-and-120p) antes de descargar el firmware.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Cómo elegir una versión para un panel de Home Assistant

- **Las últimas versiones 3.x** son adecuadas para un panel que solo muestra un tablero y conservan Web Shortcut. Un tablero moderno puede necesitar una [actualización de WebView](/es/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** es la opción más prudente para instalar aplicaciones directamente. Para mantener esta versión, usa **Ajustes → Acerca de → Bloquear actualizaciones de firmware** en el panel.
- **Las versiones más recientes** añaden funciones del fabricante. Consulta los [problemas notificados](#what-changes-by-version) y prueba primero con un solo panel que puedas recuperar. Aquí no se ha flasheado ninguna versión posterior a la 4.4.0.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Cómo flashear un panel (verificado en hardware hasta la versión 4.4.0)

Este método funciona por red y conserva las aplicaciones, los ajustes, ADB y la versión actualizada de WebView. Se usó para pasar un 120P de la versión 3.7.1 a la 4.0.12 y después a la 4.4.0.

Necesitas un ordenador con `adb` y un [panel con acceso root](/es/hardware/panels/sonoff/#gaining-adb-and-root-access). Antes de ejecutar los comandos, establece `DEV=<panel-ip>:5555` con la dirección de tu panel.

<a id="pick-your-files"></a>

### Elige los archivos

Una ROM completa contiene todo el firmware. Una actualización diferencial pasa de una versión concreta a otra.

- **Desde 3.x o una de las primeras versiones 4.0.x:** flashea primero la ROM completa de la 4.0.12. Si quieres una versión más reciente, flashea después la actualización diferencial de la 4.0.12 a esa versión.
- **A otra versión 3.x:** usa actualizaciones diferenciales. No se ha encontrado ninguna ROM completa para las versiones 3.x posteriores a la 3.0.0.
- **Desde la 4.0.12 o posterior:** busca en el [índice de versiones](/es/hardware/firmware/builds/) una actualización diferencial de la versión instalada a la que quieres instalar.
- **Las versiones que solo actualizan aplicaciones** no tienen actualización diferencial de la ROM. Es el caso de la 4.5.3 en el 86P y de la 4.6.2 en ambos modelos.

<a id="flash"></a>

### Flashea el panel

:::danger
Nunca uses el firmware del otro modelo. Nunca pases de la versión 3.5.0 o posterior a una anterior a la 3.0.0 ([advertencia de seaky, responsable de mantenimiento de la comunidad](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Haz una copia de seguridad antes de flashear.
:::

1. **Comprueba el panel.** Ejecuta estos comandos con `adb -s $DEV shell`:

   - El resultado de `getprop ro.product.version` empieza por `NSPanel120P` en un 120P. En un 86P empieza por `NSPanel86P` o `s6_android`. El número que aparece a continuación no es la versión del firmware.
   - `getprop ro.build.display.id` muestra la versión del firmware.
   - `getprop ro.crypto.state` debe devolver `unsupported`.
   - `su` debe funcionar.

2. **Haz una copia de seguridad de cada partición excepto `userdata`.** Incluye `STSN`, `keypart` y `smatek`, que contienen los datos de identidad del panel.

   - En el panel, como root, ejecuta `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`, sustituyendo `<p>` por el nombre de la partición. Después copia el archivo con `adb pull`.
   - Comprueba que su tamaño coincida con el que indica `blockdev --getsize64`.
   - No transfieras una partición directamente mediante `adb exec-out` ni `adb shell ... dd`. Esto daña la copia de seguridad sin avisar.

3. **Copia el ZIP del firmware al panel.** Detente si la suma de comprobación no coincide con la de la copia del ordenador.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Aplica la actualización:** antes de continuar, comprueba que la salida de `head` coincida con lo indicado en el comentario.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   El panel se reinicia y muestra una pantalla de progreso. Una ROM completa tarda unos 5 minutos y una actualización diferencial unos 13. Después, el panel se reinicia solo.

5. **Vuelve a conectarte y comprueba la versión** con `getprop ro.build.display.id`.

6. **Flashea la actualización diferencial, si la necesitas,** repitiendo los pasos del 3 al 5. Las actualizaciones diferenciales posteriores a la 4.4.0 son experimentales.

<a id="what-changes-by-version"></a>

## Qué cambia en cada versión

«Notificado» significa que lo han comunicado los propietarios. Muchos de estos casos no se han reproducido aquí. Una raya indica que no se especifica el modelo. Usa la versión que aparece en eWeLink.

El [registro de cambios de Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) recoge las funciones del fabricante.

| Firmware                                                                                                                    | Modelo    | Qué puedes notar                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 y versiones 1.x posteriores                                                                                           | 86P       | Notificado: el intérprete de comandos de fábrica tiene [menos comandos](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Comprueba los disponibles en tu panel antes de confiar en scripts o instrucciones de copia de seguridad. ([Notas sobre BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))              |
| 1.10.0 y posteriores                                                                                                        | 86P       | Notificado: [un toque enciende la pantalla](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Las aplicaciones [no reciben gestos táctiles](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) mientras está apagada.                                                                                                        |
| Aproximadamente de la 3.0.0 a la 3.4 (los informes difieren)                                                                | 86P       | Notificado: el sensor de proximidad pasa de ofrecer lecturas graduales, observadas en la 1.11.0, a indicar [solo cerca o lejos](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                               |
| De la 3.5 a la 3.7                                                                                                          | –         | Notificado: una [actualización fallida](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) terminó en un menú de recuperación que pedía usar los botones de volumen y encendido.                                                                                                                                                                                                                        |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Permite instalar aplicaciones directamente, admite F-Droid e incluye Termux. Web Shortcut se retira gradualmente, por lo que se necesita una aplicación instalada para mostrar un tablero.                                                                                                                                                                                                                        |
| Primeras versiones 4.x                                                                                                      | –         | Notificado: al usar otra aplicación de inicio, la [pasarela Zigbee permanecía desconectada](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) hasta que se ejecutaba la aplicación de fábrica o se ejecutaba como root el [script de inicio del fabricante](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164). Panel Assistant usa ese script.  |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Notificado: reinicios aleatorios, problemas de encendido, fallos del salvapantallas mientras se ejecuta la aplicación Home Assistant Companion, un [botón flotante](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) que no se puede ocultar y una [capa de prueba táctil](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) que desaparece al terminar las pruebas. |
| 4.0.12                                                                                                                      | 86P, 120P | Vuelven las [lecturas graduales de proximidad](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984) en el 86P. Notificado: el 120P sigue indicando [solo cerca o lejos](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                         |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Añade Matter Bridge y comparte dispositivos Zigbee con Home Assistant mediante MQTT. Notificado: tras reiniciar el broker, las entidades quedan en blanco hasta que vuelven a cambiar.                                                                                                                                                                                                                            |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Añade un selector de aplicaciones, la opción de elegir la aplicación de inicio y el inicio automático. Notificado: bloqueos, reinicios y reconstrucción más lenta de la red Zigbee.                                                                                                                                                                                                                               |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Añade entidades de pantalla, altavoz y nivel de luz mediante MQTT. Notificado: dificultad para pulsar y restablecimiento de los horarios de calefacción al cambiar la configuración.                                                                                                                                                                                                                              |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Añade la activación por proximidad, así como la grabación con el micrófono y la reproducción por el altavoz mediante MQTT. El 120P sigue indicando solo cerca o lejos. Notificado: la calefacción no se apaga al alcanzar la temperatura fijada y el sensor de proximidad produce un tictac. Desactivar los sonidos táctiles o el sensor de proximidad puede eliminar el tictac.                                  |
| 4.5.1 y 4.5.2                                                                                                               | 86P, 120P | Notificado: reinicios en bucle a intervalos de unos 10 a 60 minutos.                                                                                                                                                                                                                                                                                                                                              |
| 4.6.0                                                                                                                       | –         | Añade un portal web local.                                                                                                                                                                                                                                                                                                                                                                                        |
| 4.7.0                                                                                                                       | –         | Notificado: los [dispositivos secundarios pierden la conexión](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) tras la actualización. Un reinicio solucionó el problema en algunos, pero no en todos.                                                                                                                                                                                               |
| 4.8.0                                                                                                                       | –         | No se han encontrado comentarios. Se desconoce su estabilidad.                                                                                                                                                                                                                                                                                                                                                    |

Si el comportamiento del sensor de proximidad cambia tras una actualización, ejecuta la configuración guiada de proximidad en Panel Assistant.

En cuanto a Ethernet por USB, [un propietario](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) consiguió que dos adaptadores funcionaran en un 120P. No indicó la versión del firmware. Un adaptador Ugreen falló en su 86P con las versiones 2.2 y 3.5.

<a id="cdn-url-scheme"></a>

## Estructura de las URL de la CDN

Solo necesitas esta información si quieres comprobar por tu cuenta una dirección de descarga.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modelo   | SoC      | `<channel>`          | Nombre del archivo diferencial  |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` es un número de serie de cada compilación y no se puede deducir de la versión. Todas las actualizaciones diferenciales con la misma versión de destino comparten un índice.

Comprueba una dirección:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Tras un error **403**, es posible que la compilación siga disponible en otra dirección.
