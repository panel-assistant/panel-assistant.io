---
title: Portworld YC-SM10P
description: Compatibilidad con el panel de control según un propietario y resultados de pruebas de alcance limitado para el Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Algunos vendedores lo anuncian con el nombre Sunworld'
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: El propietario indicó que el panel de control funcionaba bien con el renderizador integrado y el perfil Generic. La interacción táctil no se confirmó por separado.
    limitations:
      - El informe sobre el panel de control es anterior a las pruebas con el perfil comunitario. El informe posterior recoge las correcciones sobre los sensores.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: El control del brillo funcionó tras conceder WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Durante la suspensión y la reactivación, el propietario observó los valores 4 / 0 para el estado de alimentación de la retroiluminación y 0 / 120 para el brillo.
      - behavior: light
        outcome: fails
        notes: 'Corrección. El sensor que se había indicado al principio no respondió. Un mensaje del registro sobre el inicio de los sensores no llegó a acreditar ninguna lectura.'
      - behavior: proximity
        outcome: fails
        notes: 'Corrección. El sensor declarado no respondió. Se retiró la afirmación inicial de que funcionaba.'
      - behavior: buttons
        outcome: not-fitted
        notes: No se informó de botones físicos.
      - behavior: leds
        outcome: not-fitted
        notes: No se informó de LED.
      - behavior: relays
        outcome: not-fitted
        notes: No se informó de relés.
    limitations:
      - El perfil comunitario activo era la versión 0.1.1. Se desconoce el hash exacto de su revisión.
      - El acceso directo mediante su funcionó. Quedó por aclarar si el programa auxiliar se mantenía de forma persistente.
      - La compatibilidad con el panel de control se había indicado antes con el perfil Generic. Este informe no volvió a confirmarla por separado con el perfil comunitario.
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Un propietario indicó que las funciones básicas del panel de control eran compatibles con el perfil Generic. Más abajo se recogen por separado los resultados de cada control y sensor. Estos datos no proceden de una inspección en banco de pruebas ni avalan la compatibilidad con todas las versiones de firmware.

## Especificaciones publicadas

Los anuncios de AliExpress indican una pantalla de 10.1 pulgadas con una resolución de 1280 × 800. Hay dos versiones a la venta con el mismo nombre de modelo. Un anuncio describe un Rockchip RK3566 con Android 11, que es la versión a la que corresponden los informes de propietarios anteriores. Otro describe una versión de 2026 con RK3576, Android 14, 4 GB de RAM, una pantalla IPS y RJ45, RS485 y USB Type-C. Un tercer anuncio vende el panel como Sunworld YC-SM10P.

Estos datos se limitan a lo indicado por los vendedores en los anuncios consultados en noviembre de 2026. No se aportan mediciones. El campo de marca de un anuncio tampoco indica quién es el vendedor. [Anuncio del RK3566](https://www.aliexpress.com/item/1005011952795896.html), [anuncio del RK3576](https://www.aliexpress.com/item/1005012371267912.html), [anuncio con el nombre Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
