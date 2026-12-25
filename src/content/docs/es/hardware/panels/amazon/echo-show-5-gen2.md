---
title: Amazon Echo Show 5 (2.ª generación, solo un informe de un propietario sobre LineageOS)
description: Un propietario ha informado sobre el uso de LineageOS 18.1 en el Echo Show 5 de 2021. Panel Assistant no lo ha verificado en un dispositivo y Fire OS de fábrica no es compatible.
vendor: Amazon
model: Echo Show 5 (2.ª generación)
soc: MediaTek MT8163
screen: 5,5 pulgadas 960×480
android: '11'
support: Solo un informe de un propietario
root: Ninguno en Fire OS de fábrica; LineageOS 18.1 userdebug instalado por el propietario ofrece depuración con root
webview_ships_with: 'AOSP System WebView en LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actual de Android 11 (com.android.webview o com.google.android.webview, solo armeabi-v7a de 32 bits)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2.ª generación, cronos), 5,5 pulgadas 960×480, un informe de un propietario sobre LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Nombre en clave checkers, pantalla de 5,5 pulgadas 960×480, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
  - name: Echo Show 8 (1st generation)
    note: Nombre en clave crown, pantalla de 8,0 pulgadas 1280×800, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
  - name: Echo Spot (1st generation)
    note: Nombre en clave rook, pantalla circular de 2,5 pulgadas 480×480, sensor TI OPT3001 solo de luz ambiental (sin sensor de proximidad), sin servicio de obturador de cámara, MT8163, solo análisis del firmware de LineageOS 18.1 (sin pruebas en hardware real)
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
      - El diagnóstico del propietario del 12 de julio mostró que el panel coincidía con el perfil preliminar cuando aún venía incluido. Desde v0.9.5, el borrador está disponible para su importación manual. Este informe es anterior a ese borrador.
      - Ambos informes proceden del mismo propietario y de la misma unidad de segunda generación de 2021 con la misma imagen de LineageOS.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

¿Vas a comprar un panel para Home Assistant? Elige otro de la [guía de paneles](/es/install/supported-panels/).

Si tu Echo [figura en la lista de abajo](#models) y ya tiene LineageOS 18.1, consulta la [guía del perfil comunitario](/es/reference/profiles/community/echo-show-5-gen2/) para obtener su archivo de configuración. Los pasos de la guía solo se aplican al Echo Show 5 (2.ª generación).

Los otros tres modelos requieren Panel Assistant 1.1. Descarga el [archivo de `checkers` y `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) o el [archivo de `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) y luego [impórtalo](/es/reference/profiles/community/).

Fire OS, el software que viene de fábrica con los Echo, no es compatible. No ofrece un modo de desarrollador utilizable ni una vía normal para instalar aplicaciones Android de terceros. Panel Assistant no proporciona instrucciones para desbloquear el gestor de arranque ni para sustituir Fire OS por LineageOS.

<a id="what-has-been-tested"></a>

## Qué se ha probado

[Un propietario informó](https://github.com/panel-assistant/android/issues/28) de que usaba la aplicación del panel (ha-paneld) en un Echo Show 5 (2.ª generación, `cronos`) con LineageOS 18.1. El proyecto todavía no lo ha confirmado en un dispositivo.

Los otros tres modelos no se han probado en hardware real. Las ediciones Kids no están cubiertas. Tampoco se incluyen las generaciones más recientes, como el Echo Show 8 (2.ª generación) o el Echo Show 5 (3.ª generación).

<a id="models"></a>

## Modelos

En Panel Assistant 1.1, los perfiles comunitarios comprueban `ro.product.system.device` y la identidad de la compilación de LineageOS. El borrador anterior de `cronos` para la versión 1.0 de la aplicación del panel no comprueba si el dispositivo usa LineageOS.

| Modelo                       | `ro.product.system.device` | Pantalla                         | Imagen de LineageOS analizada                |
| ---------------------------- | -------------------------- | -------------------------------- | -------------------------------------------- |
| Echo Show 5 (1.ª generación) | `checkers`                 | 5,5 pulgadas 960×480             | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2.ª generación) | `cronos`                   | 5,5 pulgadas 960×480             | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1.ª generación) | `crown`                    | 8,0 pulgadas 1280×800            | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1.ª generación)   | `rook`                     | Circular de 2,5 pulgadas 480×480 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Detalles del hardware

Estos datos proceden del análisis de las cuatro imágenes de LineageOS. No se han verificado en un dispositivo real.

- **Procesador:** MediaTek MT8163, Android 11. Solo se pueden ejecutar aplicaciones `armeabi-v7a` de 32 bits.
- **WebView:** `com.android.webview` o `com.google.android.webview`.
- **Apagado de la pantalla:** Los perfiles de la versión 1.1 usan `brightness-zero` de forma predeterminada para intentar mantener disponible la activación táctil hasta que se realicen pruebas en hardware real. No se ha confirmado que la pantalla se active al tocarla. Tampoco se sabe si con `accessibility-lock` basta con tocarla o hay que pulsar un botón de volumen.
- **Control táctil:** `goodix-ts.idc` no declara `touch.wake = 1` en `checkers`, `cronos` ni `rook`. El controlador táctil de `crown` sigue sin confirmarse.
- **Root:** Los perfiles de la versión 1.1 funcionan sin root, por lo que la aplicación no tiene acceso root. Activa `AccessibilityService` de Android para realizar toques remotos, hacer capturas de pantalla y controlar la barra de navegación. `/system/bin/adb_root` solo sirve para la depuración ADB.
- **Tamaño del panel de control:** `community-cronos-lineageos18.yaml` establece `dashboard_zoom: 85`. En el Echo Show 8 caben paneles de control estándar al 100 %. El Echo Spot requiere un diseño con una tarjeta de vistazo o de reloj.
- **Obturador de la cámara:** Panel Assistant trata el interruptor físico como de solo lectura en `checkers`, `cronos` y `crown`. El Echo Spot no tiene servicio de obturador de cámara.
- **Cámara y micrófono:** Su funcionamiento no se ha confirmado en ninguno de los cuatro modelos.
- **Sensores del Echo Show 5 y 8 (lecturas sin verificar en hardware real):** Las imágenes ofrecen acceso a los sensores de luz ambiental y proximidad (`JSA1214`). El informe del propietario no indica que el Echo Show 5 (2.ª generación) tenga sensor de proximidad.
- **Sensores del Echo Spot (lecturas sin verificar en hardware real):** Un sensor de luz `OPT3001` y ningún sensor óptico de proximidad.
- **Botones y audio:** Teclas de volumen, botón para silenciar el micrófono y audio estándar de Android.
- **No incorporan:** Relés, Ethernet, PoE, Zigbee ni Thread.
