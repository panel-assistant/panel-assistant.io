---
title: Lenovo ThinkSmart View
description: Qué funciona según un propietario de un Lenovo ThinkSmart View con LineageOS 15.1 (Android 8.1) y detalles del hardware.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pulgadas 1280×800
android: '8.1'
support: Probado por la comunidad
root: Sin acceso root en el firmware de fábrica de Lenovo (ediciones Teams o Zoom). LineageOS 15.1 userdebug instalado por el propietario ofrece acceso root y ADB por red
webview_ships_with: 'AOSP System WebView obsoleto en LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Límite de Chromium 138 en Android 8.1 (com.android.webview, solo armeabi-v7a de 32 bits)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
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
        notes: Con el perfil genérico, el panel de control seguía iluminado con el brillo a cero. Este firmware carece de un control de retroiluminación que permita apagar la pantalla.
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
        notes: El funcionamiento no se confirmó en este firmware. El perfil no declara ningún micrófono, por lo que la aplicación del panel 1.0 y versiones posteriores solo ofrecen el asistente de voz si Android indica que hay uno integrado y comprueban que capta sonido antes de empezar a escuchar.
    limitations:
      - Los resultados se limitan al panel y a la compilación del firmware de un solo propietario. El perfil solo está disponible mediante importación y no se selecciona automáticamente.
      - No configures un PIN, patrón ni contraseña en el panel. Cuando el panel está protegido, la función de apagar la pantalla solo la atenúa y no pone el panel en reposo.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Antes de usar Panel Assistant, debes sustituir el software de Lenovo por LineageOS 15.1 (Android 8.1). El firmware de fábrica no es compatible en ninguna de las dos ediciones, Teams y Zoom. Panel Assistant no proporciona instrucciones para desbloquear el dispositivo ni reinstalar el firmware.

[Un propietario indica](https://github.com/panel-assistant/android/issues/130) que se puede usar el panel de control para tareas básicas con LineageOS 15.1.

1. No configures un PIN, patrón ni contraseña. Si lo haces, la pantalla solo se atenuará cuando deba apagarse.
2. Concede a la aplicación del panel el [permiso **Modificar los ajustes del sistema**](/es/home-assistant/repairs/#panel-permissions) para que pueda atenuar la pantalla.
3. [Importa y activa el perfil comunitario](/es/reference/profiles/community/lenovo-thinksmart-view/#first-activation) para que la pantalla pueda apagarse del todo. Si solo bajas el brillo a cero, seguirá iluminada.
4. Apaga o enciende la **Pantalla** desde Home Assistant. Tocar la pantalla no reactiva el panel, pero cualquiera de los dos botones de volumen sí.

<a id="community-profile-version"></a>

## Versión del perfil comunitario

La revisión del perfil comunitario es la `0.4.1`. Requiere la versión 1.1.0-rc1 o posterior de la aplicación del panel. Solo es compatible con las compilaciones de LineageOS que indican `ro.lineage.device=starfire`.

Para comprobar la tuya, ejecuta `adb shell getprop ro.lineage.device`.

La revisión anterior `0.3.0` no comprueba si el sistema es LineageOS. Si la importaste, seguirá activa después de actualizar la aplicación hasta que importes y actives el archivo más reciente.

<a id="stock-firmware-limits"></a>

## Limitaciones del firmware de fábrica

El firmware de fábrica está restringido a su aplicación de reuniones (Microsoft Teams en la edición Teams o Zoom en la edición Zoom). No ofrece una forma convencional de instalar aplicaciones de Android.

<a id="hardware-details"></a>

## Detalles del hardware

Estos datos proceden de los informes anteriores del propietario y del análisis de la imagen de LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Todo lo que no figure como operativo en esos informes sigue sin verificar.

- **Modelo:** `CD-18781Y`. Las ediciones Teams y Zoom usan el mismo hardware.
- **Procesador:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Solo ejecuta aplicaciones `armeabi-v7a` de 32 bits.
- **WebView:** Android 8.1 (API 27) solo admite `com.android.webview`, hasta Chromium 138.
- **Pantalla:** Pantalla táctil capacitiva de 8,0 pulgadas y 1280×800. El perfil la apaga con `KEYCODE_SLEEP`.
- **Sensores:** Luz ambiental, proximidad y movimiento del propio panel. Ningún propietario ha confirmado en sus informes lecturas en tiempo real.
- **Cámara:** Cámara frontal de 5 MP con obturador deslizante.
- **Audio:** Dos micrófonos con un interruptor físico para silenciarlos y un altavoz de 10 W. Ningún propietario ha confirmado en sus informes que funcionen la cámara o los micrófonos.
- **No disponibles:** Relés integrados y radios Zigbee o Thread.
