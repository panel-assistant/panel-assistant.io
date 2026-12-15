---
title: Lenovo ThinkSmart View
description: Compatibilidad con el panel de control según un propietario y resultados de pruebas de alcance limitado para el Lenovo ThinkSmart View con LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pulgadas 1280×800
root: Ninguno en el firmware Lenovo de fábrica (ediciones Teams o Zoom); LineageOS 15.1 userdebug instalado por el propietario ofrece root y ADB por red
webview_ships_with: 'AOSP System WebView obsoleto en LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Límite de Chromium 138 en Android 8.1 (com.android.webview, solo armeabi-v7a de 32 bits)'
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
requires_custom_os: true
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: El propietario indicó que todo funcionaba salvo el apagado de la pantalla. La interacción táctil no se confirmó por separado.
      - behavior: brightness
        outcome: works
        notes: La atenuación funcionó tras conceder el permiso para modificar los ajustes del sistema.
      - behavior: sleep-wake
        outcome: fails
        notes: Con Generic, el panel de control seguía visiblemente iluminado con el brillo a cero. Este firmware carece de un control de retroiluminación que permita apagar la pantalla.
    limitations:
      - Usa una imagen comunitaria de LineageOS 15.1 (Android 8.1) con acceso root, en lugar del firmware de Lenovo. Panel Assistant no cubre el desbloqueo ni la reinstalación del firmware.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Con el perfil comunitario, Home Assistant pudo atenuar el panel, apagar del todo la pantalla y reactivarlo. Tocar la pantalla no lo reactiva. Cualquiera de los dos botones de volumen lo reactiva.
      - behavior: light
        outcome: untested
        notes: Android indica que hay un sensor de luz ambiental. No se informó de ninguna respuesta a cambios reales de iluminación.
      - behavior: proximity
        outcome: untested
        notes: Android indica que hay un sensor de proximidad. No se informó de ninguna respuesta.
      - behavior: microphone
        outcome: untested
        notes: El funcionamiento no se confirmó en este firmware. El perfil mantiene el micrófono desactivado.
    limitations:
      - Los resultados se limitan al panel y a la compilación del firmware de un solo propietario. El perfil solo está disponible mediante importación y no se selecciona automáticamente.
      - No configures un PIN, patrón ni contraseña en el panel. Cuando el panel está protegido, la función de apagar la pantalla solo la atenúa y no pone el panel en reposo.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

El ThinkSmart View se vendió en ediciones para Microsoft Teams y Zoom. Ambas usan el mismo hardware con distinto software de reuniones, por lo que esta página cubre las dos. Un propietario indicó que las funciones básicas del panel de control eran compatibles con un ThinkSmart View en el que había reinstalado el firmware con LineageOS 15.1 (Android 8.1). Apagar la pantalla y reactivar el panel requiere el [perfil comunitario](/es/reference/profiles/community/lenovo-thinksmart-view/), disponible solo mediante importación. La página del perfil incluye los pasos de activación y las pruebas completas. Los informes de propietarios recogen por separado los resultados de cada control y sensor. Estos datos no proceden de una inspección en banco de pruebas ni avalan la compatibilidad con el firmware de Lenovo.

## Limitaciones del firmware de fábrica

El firmware de fábrica del Lenovo ThinkSmart View está restringido a su cliente de reuniones dedicado (Microsoft Teams en la edición Teams o Zoom en la edición Zoom) y no expone una vía normal de instalación de Android. El firmware de fábrica no es compatible en ninguna de las dos ediciones. Panel Assistant no proporciona instrucciones para desbloquear el gestor de arranque, flashear ni instalar un sistema operativo alternativo. La revisión de perfil `0.4.0` (para la aplicación del panel 1.1.0+) añade la comprobación `ro.lineage.device=starfire`, por lo que el firmware Lenovo de fábrica nunca coincide (el borrador `0.3.0` enlazado en `main` comprueba modelo y dispositivo sin esa condición de LineageOS).

## Modelos e identidad de la placa

- **Nombres comerciales e identificador del modelo:** Lenovo ThinkSmart View (`CD-18781Y`, vendido en ediciones Microsoft Teams y Zoom).
- **Identidad de placa en LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Firmware comunitario analizado:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Referencia de hardware para dispositivos preparados por el propietario

Los datos de hardware siguientes proceden del análisis estático de la imagen comunitaria de LineageOS 15.1 junto con el único informe de propietario anterior; los elementos que no figuran como operativos en los informes no se han verificado en hardware real.

- **SoC y ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux en modo permisivo), **espacio de usuario exclusivamente de 32 bits `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` está vacío). No se pueden ejecutar binarios de 64 bits (`arm64-v8a`).
- **Límite del entorno WebView:** La configuración del framework de Android 8.1 solo permite `com.android.webview` (la lista de permitidos del sistema rechaza `com.google.android.webview`), con un límite de Chromium 138 en API 27.
- **Pantalla, retroiluminación y apagado:** Pantalla táctil capacitiva Goodix (`gt9xx-i2c@14`) de 8,0 pulgadas y 1280×800 (`ro.sf.lcd_density=260`). El brillo usa el ajuste estándar `Settings.System.screen_brightness` (`0`–`255`) con **Modificar la configuración del sistema**. Como el brillo cero de Android sigue visiblemente iluminado, el apagado real usa `KEYCODE_SLEEP` mediante la vía `keyevent` del perfil comunitario; el toque no la reactiva localmente, pero un botón físico de volumen sí. No configures un PIN, patrón ni contraseña de bloqueo de pantalla.
- **Sensores:** Los sensores de luz ambiental, proximidad e IMU se exponen mediante Android `SensorManager` (`sensors.qcom` y `/sys/devices/iio:device*`), aunque los informes de propietarios no han caracterizado las lecturas reales.
- **Botones, cámara y audio:** Los botones físicos se asignan mediante mapas de teclas estándar (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); cámara frontal de 5 MP con obturador deslizante físico mediante Android `Camera2`; conjunto de dos micrófonos con interruptor físico de silencio y altavoz de 10 W mediante las API de audio estándar de Android (la captura con cámara y micrófono sigue sin verificarse en la compilación comunitaria).
- **Temperatura y depuración:** Zonas térmicas estándar de Linux en `/sys/class/thermal/thermal_zone*/temp` (milésimas de grado Celsius); LineageOS 15.1 incluye ADB por red (`service.adb.tcp.port=5555`) cuando el propietario lo activa en Opciones de desarrollador.
- **No disponible:** Instalación en el sistema operativo de fábrica, ejecución de 64 bits (`arm64-v8a`), relés integrados y hardware de radio Zigbee o Thread.
