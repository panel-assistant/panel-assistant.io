---
title: Aqara Panel Hub S1 Plus
description: Datos de hardware obtenidos del análisis del firmware y límites del sistema operativo y ADB de fábrica del Aqara Panel Hub S1 Plus. El firmware de fábrica está bloqueado y no es compatible; se requiere Android preparado por el propietario.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Investigación
root: Ninguno en el firmware de fábrica; gestor de arranque bloqueado y compilación de producción de tipo user
webview_ships_with: 'AOSP System WebView en la partición product (firmware 4.5.80_0016.0017)'
webview_can_reach: 'No establecido; requiere WebView armeabi-v7a de 32 bits en Android preparado por el propietario'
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

- **Nombres comerciales e identificadores de modelo:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Identidad de la placa:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Firmware examinado:** `4.5.80_0016.0017`.

## Referencia de hardware para dispositivos preparados por el propietario

Las interfaces siguientes proceden del análisis estático del firmware `4.5.80_0016.0017` y no se han verificado en un dispositivo físico.

- **SoC y ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **espacio de usuario exclusivamente de 32 bits `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` está vacío). Toda APK o System WebView (`product/app/webview`) que se instale en una unidad preparada por el propietario requiere binarios `armeabi-v7a`; no se pueden ejecutar APK de 64 bits (`arm64-v8a`).
- **Relés de la base de pared (`switch_ch`):** Gestionados por el MCU de la placa base desmontable (`lichun`) mediante UART `/dev/ttyS5` (`system:system`), que controla los canales físicos de relé y la medición de potencia por serie, en lugar de GPIO directo o nodos sysfs `/sys/class/strelay`.
- **Radio Zigbee/Thread:** Silicon Labs EFR32 NCP en UART `/dev/ttyS3` (`0777`, `system:system`), asociado en el firmware de fábrica a `cpcd` y `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); el acceso serie directo compite con estos demonios mientras están en ejecución.
- **Micrófonos y audio:** Matriz de micrófonos digitales de 4 canales (`SUNXI-DMIC`) mediante Android `AudioRecord` (tarjeta de mezclador ALSA `1`, controles `0..3` mediante `tinymix`), más altavoz (`SUNXI-CODEC`).
- **Proximidad/radar mmWave:** Expuesto mediante Android `SensorManager` (`TYPE_PROXIMITY`), con nodos sysfs de umbral de retención del radar bajo `/sys/class/input/event6/device/{ahold,bhold}`.
- **Pantalla, control táctil y temperatura:** Retroiluminación mediante `Settings.System.screen_brightness` (`0`–`255`) o sysfs PWM `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` solo permite `system:system`); `ro.sf.lcd_density=240`; controlador táctil capacitivo Goodix (`/sys/class/ctp/tp_version`); temperatura del SoC en `/sys/class/thermal/thermal_zone0/temp` (milésimas de grado Celsius).
- **No disponible:** Opciones de desarrollador o interruptor ADB de fábrica accesibles al usuario, ejecución de 64 bits (`arm64-v8a`), hardware físico de cámara (pese a los stubs de HAL de cámara con inicio diferido en `/vendor/etc/init`) y nodos de relé sysfs de GPIO directo.
