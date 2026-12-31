---
title: Tuya TPA10
description: Activa ADB y sustituye el WebView antiguo del Tuya TPA10, un panel de pared Rockchip rk3566 de 10,1 pulgadas, y comprueba qué funciona con cada firmware.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 pulgadas, 1920 × 1200
support: Completo
root: 'Depende del firmware. Se verificó el control total del hardware con el asistente de root en 2.6.8-beta.33. Los propietarios indican que 3.6.023 no tiene acceso root y que la aplicación funciona sin él.'
webview_ships_with: 'Chromium 83 en la versión probada 2.6.8-beta.33 y 141.0.7390.111 en 3.6.023 (según un propietario)'
webview_can_reach: 'Chromium 156.0.8078.47 verificado en 2.6.8-beta.33 tras una sustitución con root y una actualización del mismo firmante. No se ha determinado la versión máxima.'
released: '2023-08 (est.)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nombre en el catálogo de Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nombre comercial y del registro FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Nombre del modelo en catálogos comerciales y plataformas de venta'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Nombre comercial de MOES, SKU CCP-TY10. Según un propietario, la unidad que viene dentro es un TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
---

Comprueba la versión del firmware del panel antes de empezar. Estos pasos se probaron en una unidad Android 11 [con acceso root](/es/hardware/guides/root-access/) y firmware `2.6.8-beta.33`.

1. En esa compilación, [activa ADB por USB](#gaining-adb-and-root-access).
2. [Sustituye WebView](#webview-update-this-first), el motor del navegador que muestra tu panel de control. El de fábrica es demasiado antiguo para un panel de control actual de Home Assistant.
3. [Instala la app del panel](/es/install/installing-ha-paneld/).

En el firmware `3.6.023`, WebView es lo bastante reciente y no necesitas acceso root, pero el panel rechaza la instalación de aplicaciones por ADB. A partir de 1.1.0-rc2, Panel Assistant [instala la aplicación desde la app Archivos del panel](#install-on-firmware-36023) y te indica dónde tocar.

En cualquier otra versión, lee primero [Firmware y acceso root](#firmware-and-root-access). Es posible que no haya acceso root y los pasos para actualizar WebView lo requieren.

¿No tienes pensado obtener acceso root? Consulta [qué funciona sin root](#using-panel-assistant-without-root) antes de comprar o instalar.

El TPA10 también se vende como TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX y SmartOS Xinch. Su FCC ID es [2A789-TPA10](https://fccid.io/2A789-TPA10), registrado como «Control Panel MAX». Los nombres de los paquetes de las apps del fabricante empiezan por `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Obtener acceso a adb y root

Estos pasos se verificaron en `2.6.8-beta.33`. Necesitas un ordenador con [`adb`](/es/hardware/tools/) y un cable USB. El puerto USB-C puede alimentar el panel cuando está separado de su placa de montaje en la pared.

**1. Activa las opciones para desarrolladores.** Abre Ajustes, entra en _Acerca de_ y pulsa siete veces el número de compilación o versión.

**2. Abre la app de diagnóstico de Tuya** desde Opciones para desarrolladores (la interfaz solo está en chino). Mientras esté abierta, ADB por USB funciona sin la contraseña de ADB del panel.

**3. Conecta el cable USB y comprueba el acceso root.** No pulses el botón empotrado en el pequeño orificio junto al puerto USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Detente aquí si el segundo comando no muestra `uid=0`.

**4. Mantén ADB activo tras reiniciar.** Guarda el siguiente script como `persist-adb.sh`.

Sustituye la línea `PASTE` por el contenido de `~/.android/adbkey.pub` de cada ordenador que vayas a usar, con una clave por línea.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Mantén abierta la app de diagnóstico y ejecuta el script.

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Conéctate por Wi-Fi.** Con el panel conectado a la red Wi-Fi, ejecuta `adb connect <panel-ip>:5555` desde uno de esos ordenadores.

Al restablecer los valores de fábrica se borra esta configuración, así que vuelve a ejecutar el script después.

El método de la comunidad para obtener la contraseña de «Activar ADB» [no funcionó](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) en la unidad probada.

:::danger
Desactivar demasiado pronto los paquetes del fabricante `com.smartos.xinch.*` puede dejarte sin acceso al panel. Hazlo al final, cuando ADB funcione de forma fiable y tengas una alternativa para los botones físicos. La app del panel ofrece las acciones **Atrás** y **Panel de control**, además de entidades para la retroiluminación de los botones y el LED.
:::

Si ADB sigue funcionando, puedes [volver a activar un paquete desactivado](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) con `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: actualízalo primero

El WebView de fábrica de `2.6.8-beta.33` es **Chrome 83**. Estos pasos lo sustituyen por **LineageOS System WebView 150** y requieren acceso root. No se ha verificado ningún método de sustitución sin acceso root y Panel Assistant no puede hacer este primer cambio por ti. El firmware `3.6.023` no requiere estos pasos, ya que los propietarios indican que incluye WebView 141.

La primera vez, un simple `adb install -r` falla con `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Una compilación de `com.google.android.webview` se instala, pero nunca se selecciona.

Antes de empezar, [haz una copia de seguridad del firmware](/es/hardware/guides/firmware-backup-and-restore/).

**1. Descarga WebView** en tu ordenador.

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Conéctate y comprueba el acceso root.** Mantén este terminal abierto durante todos los pasos.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Desactiva verity** una sola vez si nunca se ha modificado el sistema del panel.

Conecta primero el cable USB. `adb root` es más fiable por USB que por red. El siguiente comando reinicia el panel, así que repite el paso 2 después.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copia el nuevo WebView al panel y haz una copia de seguridad de los archivos antiguos.** No continúes a menos que ambas copias se hayan creado correctamente.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Sustituye el archivo de WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Elimina la entrada del WebView antiguo de `packages.xml`.** No edites el archivo a mano y detente si el script indica algún error.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Vuelve a colocar el archivo en su sitio y reinicia.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Comprueba el motor.** Abre en el panel cualquier página que muestre tu agente de usuario y busca `Chrome/150.0.7871.63`.

Los ajustes de WebView de Android pueden seguir mostrando `83.0.4103.120` aunque la sustitución se haya realizado correctamente.

**Si algo sale mal**, restaura las copias de seguridad del paso 4 en sus ubicaciones originales y reinicia.

- De `/data/local/tmp/webview.bak` a `/product/app/webview/webview.apk`
- De `/data/local/tmp/packages.xml.bak` a `/data/system/packages.xml`

Usa los mismos comandos `mount`, `chown`, `chmod` y `restorecon` que en los pasos 5 y 7. Si el panel no responde, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

Las versiones posteriores de LineageOS se instalan con `adb install -r`. La actualización a **156.0.8078.47** funcionó en la compilación probada. [Cromite 147](/es/hardware/tools/) es una alternativa, pero tendrás que pulsar para iniciar las transmisiones de las cámaras.

Si muestras varias tarjetas de cámara en directo a 720p, pueden perderse fotogramas. Usa transmisiones de menor resolución o menos tarjetas con reproducción automática.

<a id="firmware-and-root-access"></a>

## Firmware y acceso root

No se encontraron notas de versiones de firmware del fabricante para este panel. Salvo los datos de `2.6.8-beta.33`, la información de esta tabla procede de propietarios.

| Firmware        | Acceso root y WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `2.6.8-beta.33` | Probado. Compilación `userdebug` con `su` en la shell.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `2.8.0beta9`    | [Un propietario](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) usa esta versión en un panel con acceso root. [Otro](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) describe un firmware `userdebug` del TPA10 con `su` que impide que las apps lo usen.                                                                                                                               |
| `2.9.604`       | [La actualización del fabricante](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) eliminó `su`, desactivó `adb root` y restauró el WebView antiguo de fábrica. Los resultados con Magisk varían entre [recuperar el acceso root](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346) y [perderlo en el segundo arranque](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [Un propietario de un TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) indica que no hay `su`, que se rechaza `adb disable-verity` y que la firma de WebView no coincide.                                                                                                                                                                                                                                                          |
| Otras `3.x`     | [Un propietario de un TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) indica que la contraseña de ADB funcionó, pero no le dio acceso root.                                                                                                                                                                                                                                                                                      |
| `3.6.023`       | [Dos propietarios de TPA10-M2E](https://github.com/panel-assistant/android/issues/249) indican que no hay acceso root, que incluye WebView 141.0.7390.111 y que las instalaciones por ADB fallan con el error `SHELL Not Allowed`. La aplicación [se instala desde Archivos](#install-on-firmware-36023).                                                                                                                                                                      |

Si dependes del acceso root o de un WebView de sustitución, [omite la actualización del fabricante](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) a menos que puedas confirmar que los conserva.

Antes de cambiar el firmware, lee las [notas sobre copias de seguridad y recuperación del TPA10](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nunca borres `vendor_storage` ni mezcles archivos `boot`, `dtbo` y `vbmeta` de distintas revisiones de hardware, como M2E y M3.

Un proveedor indica que el TPA10-M2E y el TPA10-M2U son [compatibles con los porteros automáticos de edificios](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Según un propietario, el videoportero incluido con su panel [deja de funcionar tras cambiar el firmware o restablecer el panel](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Instalación en el firmware 3.6.023

Este firmware rechaza cualquier intento de instalar aplicaciones por ADB con el error `SHELL Not Allowed`. La aplicación Archivos del panel sí permite instalarlas sin acceso root. spsneo descubrió este método y Jonnyboyraver lo usó para instalar Panel Assistant 1.0.11, cada uno en su propio TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). No lo hemos probado nosotros mismos.

La [guía de spsneo](https://diy.spsneo.com/tpa10-home-assistant/) explica cómo activar ADB en este firmware e incluye la contraseña. A partir de 1.1.0-rc2, una vez activado ADB, [instala como de costumbre](/es/install/installing-ha-paneld/) y sigue las indicaciones del mensaje sobre la app Archivos.

Si usas una versión anterior o Panel Assistant no puede abrir la app Archivos, realiza la instalación manualmente. Necesitas un ordenador con [`adb`](/es/hardware/tools/) y un cable USB.

1. Descarga el archivo `.apk` de la aplicación del panel desde la [última versión](https://github.com/panel-assistant/android/releases/latest) y cámbiale el nombre a `panel-assistant.apk`.
2. Activa la pantalla del panel, copia el archivo al panel, permite que Archivos instale aplicaciones y abre Archivos:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. En el panel, pulsa **☰**, **TPA10**, la carpeta **Download**, el archivo, **Instalar** y luego **Abrir**. No uses el acceso directo **Downloads**, ya que al pulsar el archivo allí no ocurre nada. Si no aparece **TPA10**, pulsa **⋮** y luego **Mostrar almacenamiento interno**.
4. Concede a la aplicación los permisos necesarios, incluido el de instalar sus propias actualizaciones:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. En los ajustes de Android del panel, concede a la aplicación el permiso **Mostrar sobre otras aplicaciones** para que la pantalla pueda quedar completamente negra. Activa su servicio de accesibilidad para los botones laterales.
6. Para terminar, elimina la copia y revoca el permiso de Archivos. Este paso es una recomendación nuestra y no figura en los informes de los propietarios:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Añade el panel](/es/install/installing-ha-paneld/#over-the-network) en Home Assistant.

A partir de entonces, debería bastar con un toque en el panel para instalar las actualizaciones. Nadie ha informado aún de una actualización en este firmware, así que [cuéntanos cómo te va](https://github.com/panel-assistant/android/issues/249).

Según Jonnyboyraver, funcionan el encendido, el apagado y el ajuste del brillo de la pantalla, los cuatro botones laterales, la detección de proximidad, la medición del nivel de luz y las capturas de la cámara. En este firmware, la aplicación no puede controlar el LED ni la retroiluminación de los botones. Además, el firmware de Tuya sigue cambiando el brillo y el volumen al pulsar un botón lateral. El panel de control volvió a aparecer por sí solo tras un apagado completo.

<a id="using-panel-assistant-without-root"></a>

### Usar Panel Assistant sin root

El firmware debe permitir la instalación de aplicaciones o dejar que Archivos las instale, como en [`3.6.023`](#install-on-firmware-36023).

**El panel de control:** el WebView de fábrica de `2.6.8-beta.33` es [demasiado antiguo para un panel de control actual](/es/hardware/guides/home-assistant-frontend-floor/) y no se ha verificado ningún método para sustituirlo sin acceso root. Los propietarios indican que el de `3.6.023` es lo bastante reciente. La tabla cubre el resto. Es posible que las versiones más recientes no ofrezcan todos los sensores o permisos que se indican a continuación.

| Función                                                           | Sin root                                                                                                                          |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Proximidad y luz ambiental                                        | Funciona                                                                                                                          |
| Temperatura y humedad de la habitación                            | Funciona desde la versión 1.1 de la app del panel                                                                                 |
| Brillo de la pantalla                                             | Requiere el permiso **Modificar ajustes del sistema**                                                                             |
| Cuatro botones laterales y Atrás                                  | Requieren activar Accesibilidad                                                                                                   |
| Cámara y micrófonos                                               | Requieren permisos de Android                                                                                                     |
| Apagar la pantalla por completo                                   | Requiere el permiso **Mostrar sobre otras aplicaciones** (según un propietario con `3.6.023`). Sin él, la pantalla solo se atenúa |
| LED RGB y retroiluminación de los botones                         | Requieren el servicio auxiliar root                                                                                               |
| Evento del interruptor naranja (`KEYCODE_MUTE`) en Home Assistant | Requiere el servicio auxiliar root                                                                                                |

El servicio auxiliar root es [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), un pequeño servicio que se ejecuta como root.

## Hardware

| Componente              | Detalles                                                                                                                                                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Procesador              | Rockchip **rk3566**, apps de 32 bits (`armeabi-v7a`)                                                                                                                                                                                |
| Pantalla                | 10,1 pulgadas, **1920×1200** en horizontal, 56 Hz. La densidad de Android es de **240 dpi** y se recomiendan 212 dpi                                                                                                                |
| Audio                   | **Micrófonos** y **altavoz**. Funciona con el [asistente de voz](/es/manage/voice-assistant/) de cerca. No se han verificado la captación a distancia ni la escucha con música de fondo                                             |
| Conexiones inalámbricas | Wi-Fi, Bluetooth y BLE. **Sin NFC, IR ni conexión móvil.** Un propietario indica que [su MOES TPA10-M2E tiene Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant no lo usa |
| Red cableada            | Ethernet con PoE, mediante `com.smartos.xinch.platform.ethernet` del fabricante                                                                                                                                                     |
| Proximidad              | Evisionics **VI5300** de tiempo de vuelo                                                                                                                                                                                            |
| Temperatura y humedad   | **CHT8305**                                                                                                                                                                                                                         |
| Luz ambiental           | **CG5256**                                                                                                                                                                                                                          |
| Cámara                  | GalaxyCore **GC05A2 / GC5035**, 2592×1944, sin flash ni enfoque automático. Codificador H.264 de hardware, sin codificador HEVC de hardware                                                                                         |
| Lanzamiento             | Hacia agosto de 2023 (estimado), según la [autorización FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                           |

## LED

El LED RGB frontal está en `/sys/class/leds/avs-pwm-led/`. Usa `avsux_animation` para escribir en él. Escribir `custom_animation` en `avsux_select` puede **reiniciar el panel**.

<a id="sensors"></a>

## Sensores

Para compensar el calor del propio panel, ajusta **Corrección de temperatura ambiente** en Configurar, Sensores, en la vista avanzada.

Para la proximidad, ejecuta la configuración guiada en el panel.

<a id="buttons"></a>

## Botones

- **Cuatro botones laterales:** envían de `F1` a `F4`.
- **Botón naranja:** un interruptor que silencia físicamente los micrófonos.
- **Botón empotrado:** no lo pulses. Su función no está confirmada, así que no dependas de él para recuperar el panel.

<a id="camera"></a>

## Cámara

La cámara está **desactivada de forma predeterminada**. Activa **Cámara** en la tarjeta Cámara de Configurar. Se inicia a 720p, 15 fps y 2000 kbps.

La transmisión es H.264 en `rtsp://<panel>:8554/live`, con audio de la habitación si el micrófono está disponible y se ha autorizado su uso.

Una luz roja parpadea en la parte superior de la pantalla al abrirse la cámara. La frecuencia baja hasta aproximadamente un destello por minuto, así que no ver la luz no significa que la cámara esté cerrada.

Con la pantalla apagada, el LED RGB se ilumina en rojo en su lugar y la cámara se detiene si el LED no puede encenderse.

No muestres la cámara de este panel en su propio panel de control.
