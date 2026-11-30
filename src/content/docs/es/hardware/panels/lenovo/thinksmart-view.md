---
title: Lenovo ThinkSmart View
description: Compatibilidad con el panel de control según un propietario y resultados de pruebas de alcance limitado para el Lenovo ThinkSmart View con LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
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
      - Usa una imagen comunitaria de LineageOS 8.1 con acceso root, en lugar del firmware de Lenovo. Panel Assistant no cubre el desbloqueo ni la reinstalación del firmware.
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

El ThinkSmart View se vendió en ediciones para Microsoft Teams y Zoom. Ambas usan el mismo hardware con distinto software de reuniones, por lo que esta página cubre las dos. Un propietario indicó que las funciones básicas del panel de control eran compatibles con un ThinkSmart View en el que había reinstalado el firmware con LineageOS 8.1. Apagar la pantalla y reactivar el panel requiere el [perfil comunitario](/es/reference/profiles/community/lenovo-thinksmart-view/), disponible solo mediante importación. La página del perfil incluye los pasos de activación y las pruebas completas. Los informes de propietarios recogen por separado los resultados de cada control y sensor. Estos datos no proceden de una inspección en banco de pruebas ni avalan la compatibilidad con el firmware de Lenovo.
