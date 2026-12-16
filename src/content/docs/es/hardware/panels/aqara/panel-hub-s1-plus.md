---
title: Aqara Panel Hub S1 Plus
description: Datos de hardware obtenidos del análisis del firmware y límites del sistema operativo y ADB de fábrica del Aqara Panel Hub S1 Plus. El firmware de fábrica está bloqueado y no es compatible; se requiere Android preparado por el propietario.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigación
root: Ninguno en el firmware de fábrica; gestor de arranque bloqueado y compilación de producción de tipo user
webview_ships_with: 'WebView del sistema AOSP Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requiere actualizar a un WebView moderno armeabi-v7a de 32 bits en Android preparado por el propietario'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Solo análisis de firmware: el proyecto no ha probado ninguna unidad física y no se incluye ningún perfil para este panel.** El firmware Aqara de fábrica no es compatible. Los datos de hardware de esta página se registran solo como referencia, también para propietarios que ya mantienen su propio entorno Android preparado fuera del ámbito de instalación de Panel Assistant.
:::

## Limitaciones del firmware de fábrica

El análisis del firmware de fábrica `4.5.80_0016.0017` confirma que el Aqara Panel Hub S1 Plus se entrega con un gestor de arranque bloqueado y una compilación de producción de Android 10 de tipo `user` bloqueada (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), sin Opciones de desarrollador ni interruptor ADB accesibles al usuario en `LumiSettings`. Como el firmware de fábrica no expone ninguna vía de instalación por ADB sin root, el panel no es compatible con dicho firmware. Panel Assistant no desarrolla soporte para el sistema operativo de fábrica ni proporciona instrucciones para desbloquear el gestor de arranque, flashear u obtener acceso elevado.

## Modelos e identidad de la placa

- **Nombres comerciales e identificadores de modelo:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global para EU/US/AU/KR, `lumi.switch.acn034` para CN, códigos del fabricante `JYMKP01LM` con Wi-Fi y `JYMKP02LM` con Ethernet USB `eth0`).
- **Identidad de la placa y del fabricante:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), junto con las propiedades `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` y `ro.sys.manufacturer=Aqara` en `/vendor/etc/build.prop`.
- **Firmware examinado:** `4.5.80_0016.0017`.

## Referencia de hardware para dispositivos preparados por el propietario

Las interfaces siguientes proceden del análisis estático del firmware `4.5.80_0016.0017` y no se han verificado en un dispositivo físico.

- **SoC, ABI, WebView y TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **espacio de usuario exclusivamente `armeabi-v7a` de 32 bits** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` está vacío). Todo APK o WebView del sistema (`product/app/webview`) instalado en una unidad preparada por el propietario requiere binarios `armeabi-v7a`. Los APK de 64 bits (`arm64-v8a`) no se pueden ejecutar. El WebView de fábrica es Chromium `74.0.3729.186` (`armeabi-v7a`), demasiado antiguo para los paneles de control actuales de Home Assistant, por lo que hace falta un WebView `armeabi-v7a` moderno o el motor de renderizado integrado. `/system/etc/security/cacerts/` (138 CA raíz) incluye `ISRG Root X1` de Let’s Encrypt (`6187b673.0`) y omite `ISRG Root X2` (`8794b4e3.0`). Las cadenas HTTPS de Let’s Encrypt deben llegar a `ISRG Root X1`, directamente o mediante una firma cruzada X1.
- **Relés de la base de pared y medición de potencia:** El microcontrolador Huada HC32 (`UniverBase`) de la base de pared extraíble los gestiona por UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), sin usar GPIO directos ni nodos sysfs `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` permite acceder a los canales de relé `4.1.85`–`4.3.85` (CH1–CH3), la potencia activa de la carga `0.12.85` (W), la energía acumulada `0.13.85`, el estado de protección `8.0.2014` (`0` normal, `1` sobrecalentamiento a `85 °C`, `2` sobrecarga a `2200 W`) y la versión de firmware del microcontrolador de la base `8.0.2022`. Detén los servicios `ha_*` del fabricante (`sys.svc.gateway=100`) antes de acceder directamente a `/dev/ttyS3` para evitar que compitan con `ha_master` por el puerto serie.
- **Radio Zigbee / Thread:** RCP Multi-PAN Zigbee/Thread Silicon Labs EFR32MG en SPI `/dev/spidev2.0` (`4 MHz` en funcionamiento, `2 MHz` durante OTA, IRQ `PH19` / `gpio243`, activación `PB8` / `gpio40`, reinicio `PB7` / `gpio39`), asociado en el firmware de fábrica con `cpcd` y `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Detén los servicios `zigbee_*` del fabricante (`sys.zigbee.ota=21`) antes de tomar control directo de SPI.
- **Micrófonos y audio:** Matriz de micrófonos digitales de 4 canales (`SUNXI-DMIC`) mediante Android `AudioRecord` (tarjeta de mezclador ALSA `1`, controles `0..3` mediante `tinymix`), más altavoz (`SUNXI-CODEC`, activación del amplificador de potencia `PF2`).
- **Sensores de proximidad y luz ambiental:** Android `SensorManager` expone el sensor de proximidad de tiempo de vuelo (ToF) VisionICs `VI5300` (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) como `TYPE_PROXIMITY`, con polaridad **binaria invertida** (`1.0` = cerca, `0.0` = lejos). `/dev/vi5300` ofrece la distancia sin procesar en milímetros y el umbral de activación (`ioctl` `0x8010700c` lee la estructura de distancia de 16 bytes y `0x4004700f` fija el umbral en mm). La luz ambiental usa `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` queda inactivo tras reiniciar hasta que se ejecuta `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Software del fabricante e inicialización al arrancar:** En unidades preparadas por el propietario en las que se sustituye la interfaz de Aqara, `com.lumi.systemmanager` (`SystemManager.apk`) ejecuta `setprop sys.gateway.config 3` al arranque para iniciar la medición de distancia de `VI5300`. Si deshabilitas `com.lumi.systemmanager` conserva ese paso de arranque o `TYPE_PROXIMITY` quedará inactivo permanentemente. Conserva `com.lumi.settings` (`LumiSettings.apk`), ya que el firmware de fábrica carece de `Settings.apk` de AOSP. El análisis estático del firmware señala estos paquetes de fábrica como candidatos a deshabilitar al sustituir la interfaz de Aqara, aún sin verificar en un dispositivo real, incluida la aplicación OTA `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` y `com.android.gallery3d`.
- **Pantalla, control táctil, RTC y temperatura:** MIPI DSI de 4 líneas `gc9702_lcd` (`720x1440` vertical / `1440x720` horizontal, `ro.sf.lcd_density=240`). Retroiluminación mediante `Settings.System.screen_brightness` (`0`–`255`) o `/sys/class/leds/lcd-backlight/brightness` (solo `system:system`, hardware `pwm3` a `50 kHz`). Controlador táctil capacitivo Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), RTC de hardware `sd2059` (`twi1` `0x32`) y temperatura del SoC en `/sys/class/thermal/thermal_zone0/temp` (milésimas de grado Celsius).
- **No disponible:** Opciones de desarrollador ni selector ADB accesibles al usuario en el firmware de fábrica, ejecución de 64 bits (`arm64-v8a`), `ISRG Root X2` de Let’s Encrypt (`8794b4e3.0`) en el almacén de CA de fábrica (sí incluye `ISRG Root X1`), cámara física (aunque hay componentes HAL de cámara inactivos en `/vendor/etc/init`), sensores de aceleración, giro, campo magnético, temperatura y humedad, nodos sysfs de relé GPIO directo, y `/dev/ttyS2`, `/dev/ttyS4` y `/dev/ttyS5` (deshabilitados en DTS).
