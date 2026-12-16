---
title: Amazon Echo Show 5 (2.ª generación, solo informe de propietario con LineageOS)
description: Un informe de propietario con LineageOS 18.1 en el Echo Show 5 de 2021. Panel Assistant no lo ha verificado en un dispositivo y Fire OS de fábrica no es compatible.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 pulgadas 960×480
android: '11'
support: Solo informe de propietario
root: Ninguno en Fire OS de fábrica; LineageOS 18.1 userdebug instalado por el propietario ofrece depuración con root
webview_ships_with: 'AOSP System WebView en LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actual de Android 11 (com.android.webview o com.google.android.webview, solo armeabi-v7a de 32 bits)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2.ª generación, cronos), 5,5 pulgadas 960×480, un informe de propietario con LineageOS 18.1'
covers:
  - name: Echo Show 5 (1.ª generación)
    note: Nombre en clave checkers, pantalla de 5,5 pulgadas 960×480, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
  - name: Echo Show 8 (1.ª generación)
    note: Nombre en clave crown, pantalla de 8,0 pulgadas 1280×800, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
  - name: Echo Spot (1.ª generación)
    note: Nombre en clave rook, pantalla circular de 2,5 pulgadas 480×480, sensor TI OPT3001 solo de luz ambiental (sin sensor de proximidad), sin servicio de obturador de cámara, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: El propietario escribió que la aplicación funcionaba bien con el perfil Generic. El informe no describe pruebas del panel de control, la interacción táctil ni la conexión con Home Assistant.
    limitations:
      - El informe cubre una única imagen comunitaria de LineageOS 18.1. Panel Assistant no ofrece una vía de instalación compatible para Fire OS de fábrica.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'El propietario indicó que el intervalo de retroiluminación de Android era de 10 a 255. No informó por separado de si se podía atenuar la pantalla desde Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android indica que hay una entrada de luz ambiental. No se comprobó que respondiera a cambios reales de iluminación.'
      - behavior: proximity
        outcome: untested
        notes: 'No se informó de ningún sensor de proximidad.'
      - behavior: leds
        outcome: untested
        notes: 'No se informó de ningún LED.'
      - behavior: relays
        outcome: untested
        notes: 'No se informó de ningún relé.'
    limitations:
      - El diagnóstico del propietario del 12 de julio mostró que el panel coincidía con el perfil preliminar cuando aún venía incluido. Desde v0.9.5, el borrador de perfil solo está disponible mediante importación manual; el informe es anterior a ese borrador.
      - Ambos informes proceden del mismo propietario y de la misma unidad de segunda generación de 2021 con la misma imagen de LineageOS.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Un propietario informó de que ha-paneld funcionaba en un Echo Show 5 (2.ª generación, 2021, `cronos`) con LineageOS 18.1. El proyecto todavía no lo ha confirmado en un dispositivo. Fire OS de fábrica no es compatible. El análisis estático de las imágenes comunitarias de LineageOS 18.1 también documenta los modelos relacionados con MediaTek MT8163 (`checkers`, `crown` y `rook`, enumerados arriba), que siguen sin probarse en hardware real; las ediciones Kids y las generaciones más recientes (como Echo Show 8 Gen 2 o Echo Show 5 Gen 3) no están cubiertas.

Recomendamos elegir otro panel para un panel de control de Home Assistant. Si ya tienes uno de estos modelos Echo con MT8163 y LineageOS 18.1, consulta el [perfil comunitario y la guía de compra](/es/reference/profiles/community/echo-show-5-gen2/) para conocer el informe del propietario, los límites de los borradores de perfiles y las alternativas con mejor soporte.

## Limitaciones del firmware de fábrica

Amazon Fire OS de fábrica en los dispositivos Echo Show y Echo Spot no ofrece un modo de desarrollador utilizable ni una vía normal de instalación de aplicaciones Android de terceros, por lo que el firmware de fábrica no es compatible. Panel Assistant no proporciona instrucciones para desbloquear el gestor de arranque, flashear ni instalar un sistema operativo alternativo. En Panel Assistant 1.1, los perfiles comunitarios disponibles solo mediante importación requieren versiones de LineageOS 18.1 instaladas por el propietario (`ro.product.system.device` con valor `checkers`, `cronos`, `crown` o `rook`, junto con una identidad de compilación de LineageOS), por lo que Fire OS de fábrica nunca coincide (el borrador anterior de `cronos` para 1.0 en `main` es previo a esas comprobaciones de LineageOS).

## Modelos e identidad de la placa

- **Echo Show 5 (1.ª generación):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 pulgadas 960×480 en horizontal (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2.ª generación):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 pulgadas 960×480 en horizontal (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1.ª generación):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 pulgadas 1280×800 en horizontal (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1.ª generación):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, pantalla circular de 2,5 pulgadas 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). El nombre en clave `rook` corresponde al Echo Spot de 1.ª generación y no cubre el Echo Show 8 (2.ª generación).

## Referencia de hardware para dispositivos preparados por el propietario

Los datos de hardware siguientes proceden del análisis estático de las cuatro imágenes comunitarias de LineageOS 18.1 y no se han verificado en una unidad física de pruebas.

- **SoC y ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux en modo permisivo), **espacio de usuario exclusivamente de 32 bits `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` está vacío). No se pueden ejecutar binarios de 64 bits (`arm64-v8a`). La configuración del framework de Android 11 permite tanto `com.android.webview` como `com.google.android.webview` (`armeabi-v7a`).
- **Retroiluminación y apagado de pantalla:** El brillo usa el ajuste estándar `Settings.System.screen_brightness` (`0`–`255`) sobre `mediatek,lcd-backlight`. Esta interfaz usa la clase LED de MediaTek en lugar de un nodo de retroiluminación de Linux `bl_power`. Además, `goodix-ts.idc` no declara `touch.wake = 1` en las imágenes con controlador táctil Goodix confirmado (`checkers`, `cronos` y `rook`; el controlador de `crown` sigue sin confirmarse en el análisis estático). Por ello, en Panel Assistant 1.1 los perfiles de la comunidad usan `brightness-zero` de forma predeterminada (sin root, con la intención de conservar la activación táctil mientras faltan pruebas en hardware) hasta que las pruebas en un dispositivo real confirmen si `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) en Android 11 permite activar la pantalla por toque o requiere un botón físico de volumen.
- **Funcionamiento sin root:** LineageOS 18.1 sin modificar ofrece `/system/bin/adb_root` solo para depuración ADB, sin `su` invocable desde aplicaciones. En Panel Assistant 1.1, los perfiles de la comunidad funcionan sin root (`platform.su_form: none`, `platform.app_can_su: false`) y usan `AccessibilityService` de Android, una vez activado en el panel, para toques remotos, capturas y control de la barra de navegación sin `su` desde la aplicación.
- **Ajustes predeterminados del área visible:** `community-cronos-lineageos18.yaml` define `setting_defaults.dashboard_zoom: 85` para la pantalla ancha y baja de 5,5 pulgadas con 960×480. El Echo Show 8 (`1280×800`) admite paneles de control estándar al 100 % y el Echo Spot (pantalla circular de `480×480`) requiere un diseño específico de consulta rápida o con una tarjeta de reloj.
- **Obturador de privacidad de la cámara (solo lectura):** En `checkers`, `cronos` y `crown`, `EchoParts` gestiona el interruptor físico `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant trata el interruptor físico del obturador estrictamente como solo lectura y nunca lo captura en exclusiva ni escribe en él. El Echo Spot (`rook`) no tiene servicio de obturador de cámara de `EchoParts`.
- **Sensores:** En Echo Show 5/8 (`checkers`, `cronos` y `crown`), Android `SensorManager` ofrece luz ambiental y proximidad (Solteam `JSA1214`, I2C `0x44`). La placa del Echo Spot (`rook`) incorpora un TI `OPT3001` que mide solo la luz ambiental (I2C `0x44`) y carece de sensor óptico de proximidad, por lo que su perfil específico omite la detección de proximidad. Las lecturas en hardware real siguen sin caracterizarse.
- **Botones, audio y temperatura:** Teclas de volumen y botón físico de silencio del micrófono mediante `gpio-keys` / `mute-gpio`; Android `AudioRecord` / `AudioTrack` estándar (`amazon_wrapper`, con amplificador de altavoz TI TAS5805M en `cronos`); zonas térmicas estándar de MediaTek en `/sys/class/thermal/thermal_zone*/temp` (milésimas de grado Celsius); depuración estándar con root de LineageOS 18.1 (`/system/bin/adb_root`) cuando el propietario la activa en Opciones de desarrollador.
- **No disponible:** Instalación en Fire OS de fábrica, `su` integrado invocable desde aplicaciones en LineageOS 18.1 sin modificar, sensor óptico de proximidad en el Echo Spot (`rook`), ejecución de 64 bits (`arm64-v8a`) y relés integrados, Ethernet/PoE o hardware de radio Zigbee/Thread.
