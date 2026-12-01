---
title: 'Amazon Echo Show 5 (2.ª generación)'
description: 'Compatibilidad con el panel de control comunicada por un propietario y resultados de pruebas limitadas para el Echo Show 5 de 2021 con LineageOS 18.1 flasheado.'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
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
        outcome: works
        notes: 'El propietario indicó que la aplicación funcionaba bien con el perfil Generic. La interacción táctil no se verificó por separado.'
    limitations:
      - 'El dispositivo usa una imagen comunitaria de LineageOS 18.1 en lugar de Fire OS de Amazon. La aplicación del panel no funciona con el Fire OS de fábrica. Panel Assistant no cubre el desbloqueo ni el flasheo del dispositivo.'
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
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'El propietario indicó que el intervalo de retroiluminación de Android era de 10 a 255. No informó por separado de si se podía atenuar la pantalla desde Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android indica que hay una entrada de luz ambiental. No se comprobó que respondiera a cambios reales de iluminación.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'No se informó de ningún sensor de proximidad.'
      - behavior: leds
        outcome: not-fitted
        notes: 'No se informó de ningún LED.'
      - behavior: relays
        outcome: not-fitted
        notes: 'No se informó de ningún relé.'
    limitations:
      - 'Se comprobó una coincidencia con este panel cuando el perfil aún venía integrado. Después pasó al catálogo comunitario, del que solo se puede importar manualmente. No se selecciona de forma automática.'
      - 'Solo cubre la segunda generación de 2021, con nombre en clave cronos. No aporta información sobre la primera o la tercera generación del Echo Show 5 ni sobre ningún Echo Show 8.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

El Echo Show 5 Kids (2.ª generación) es el mismo dispositivo de 2021, vendido con una funda infantil y una suscripción. Por eso también está cubierto en esta página. Un propietario informó de una compatibilidad básica con el panel de control en un Echo Show 5 de 2021 reflasheado con LineageOS 18.1. Esto no se aplica a otros modelos Echo Show ni al Fire OS de Amazon. La página del [perfil comunitario](/es/reference/profiles/community/echo-show-5-gen2/), disponible solo mediante importación manual, recoge todas las pruebas. Los informes de propietarios recogen por separado los resultados de controles y sensores individuales. Esta página no documenta una inspección en banco de pruebas.
