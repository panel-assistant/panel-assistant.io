---
title: Aqara Panel Hub S1 Plus
description: Con el firmware de fábrica, el Aqara Panel Hub S1 Plus está bloqueado y Panel Assistant no lo admite. Datos de hardware para propietarios que ya usan su propio Android en el panel.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigación
root: Ninguno en el firmware de fábrica; gestor de arranque bloqueado y compilación de producción de tipo user
webview_ships_with: 'WebView del sistema AOSP Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requiere actualizar WebView a una versión moderna de 32 bits para armeabi-v7a en el Android preparado por el propietario'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant no es compatible con este panel si usa el firmware de fábrica de Aqara. [Elige un panel compatible](/es/install/supported-panels/) si aún estás buscando uno.

Estos datos son para propietarios que ya usan su propio Android en el panel. Proceden del firmware `4.5.80_0016.0017`. No hemos probado ningún panel físico. No se incluye un perfil para este panel, por lo que la aplicación del panel usaría Generic, sin control de los relés ni de la radio Zigbee.

<a id="stock-firmware"></a>

## Firmware de fábrica

El panel tiene el gestor de arranque bloqueado y una compilación de producción de Android 10 bloqueada. Su aplicación de ajustes, `LumiSettings`, no ofrece al usuario las Opciones de desarrollador ni un interruptor para activar ADB. No hay forma de instalar aplicaciones por ADB sin root. No proporcionamos instrucciones para desbloquear el panel, flashearlo ni obtener acceso con privilegios elevados.

<a id="models"></a>

## Modelos

| Detalle                                   | Valor                                                  |
| ----------------------------------------- | ------------------------------------------------------ |
| ID de modelo, global (EU, US, AU, KR)     | `lumi.switch.agl003`                                   |
| ID de modelo, China                       | `lumi.switch.acn034`                                   |
| Código de producto, Wi-Fi                 | `JYMKP01LM`                                            |
| Código de producto, Ethernet USB (`eth0`) | `JYMKP02LM`                                            |
| Placa                                     | `Allwinner/peony_evb2/peony-perf1`, plataforma `peony` |

<a id="apps-webview-and-https"></a>

## Aplicaciones, WebView y HTTPS

- **Aplicaciones:** solo se ejecutan las compilaciones `armeabi-v7a` de 32 bits, no las `arm64-v8a`.
- **WebView:** la versión de fábrica de Chromium `74.0.3729.186` es demasiado antigua para los paneles de control actuales de Home Assistant. Sustitúyela por la compilación moderna `armeabi-v7a` que figura en [la fila de este panel](/es/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). No hemos confirmado que funcione en este panel. El motor de renderizado integrado de Panel Assistant también la necesita.
- **HTTPS:** el almacén de certificados de fábrica incluye `ISRG Root X1`, pero no `ISRG Root X2`. Si usas Let's Encrypt, tu cadena de certificados debe llegar a `ISRG Root X1`, directamente o mediante una firma cruzada. [Solucionar un error de certificado](/es/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Sustitución de las aplicaciones de Aqara

En cada arranque, `com.lumi.systemmanager` ejecuta `setprop sys.gateway.config 3` para iniciar el sensor de proximidad. Desactiva la aplicación solo si otro proceso ejecuta ese comando al arrancar. De lo contrario, el sensor nunca se iniciará.

Conserva `com.lumi.settings`, ya que el panel no incluye la aplicación Ajustes estándar de Android.

El análisis estático del firmware identifica las siguientes aplicaciones que se podrían desactivar. No hemos probado a desactivar ninguna en un panel físico. `com.lumi.ota` es la aplicación de actualizaciones.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Otras:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relés y medición de potencia

Primero detén los servicios `ha_*` del fabricante (`sys.svc.gateway=100`), que compiten por el puerto serie. La base de pared extraíble controla los relés por `/dev/ttyS3` a `115200 8N1`, sin GPIO directos ni nodos sysfs.

Comando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID de recurso                | Función                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relés 1 a 3                                                                         |
| `0.12.85`                    | Potencia de la carga (W)                                                            |
| `0.13.85`                    | Energía total                                                                       |
| `8.0.2014`                   | Protección: `0` normal, `1` sobrecalentamiento (`85 °C`), `2` sobrecarga (`2200 W`) |
| `8.0.2022`                   | Versión del firmware de la base de pared                                            |

<a id="zigbee-and-thread-radio"></a>

## Radio Zigbee y Thread

Detén los servicios `zigbee_*` del fabricante (`sys.zigbee.ota=21`) antes de usar la radio directamente. Es un coprocesador de radio (RCP) Multi-PAN Silicon Labs EFR32MG.

| Conexión     | Valor                                                                     |
| ------------ | ------------------------------------------------------------------------- |
| SPI          | `/dev/spidev2.0`, `4 MHz` en funcionamiento, `2 MHz` para actualizaciones |
| Interrupción | `PH19` / `gpio243`                                                        |
| Activación   | `PB8` / `gpio40`                                                          |
| Reinicio     | `PB7` / `gpio39`                                                          |

<a id="sensors-sound-and-screen"></a>

## Sensores, sonido y pantalla

- **Proximidad:** `VI5300`, `TYPE_PROXIMITY` de Android, con **polaridad binaria invertida** (`1.0` = cerca, `0.0` = lejos). Tras reiniciar, permanece inactivo hasta que se ejecuta `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Distancia en milímetros:** `/dev/vi5300`. El comando `ioctl` `0x8010700c` lee la estructura de distancia de 16 bytes y `0x4004700f` fija el umbral de activación.
- **Luz ambiental:** `MK6212`, `TYPE_LIGHT`.
- **Sonido:** altavoz y matriz de micrófonos digitales de 4 canales (`AudioRecord`, controles de micrófono del `0` al `3` en la tarjeta ALSA `1`).
- **Pantalla:** `720x1440` en vertical o `1440x720` en horizontal, densidad `240`.
- **Retroiluminación:** `Settings.System.screen_brightness`, de `0` a `255`. Solo `system` tiene acceso a `/sys/class/leds/lcd-backlight/brightness`.
- **Temperatura del procesador:** `/sys/class/thermal/thermal_zone0/temp`, en milésimas de °C.
- **No incluye:** cámara, acelerómetro, giroscopio, magnetómetro ni sensores de temperatura o humedad.
