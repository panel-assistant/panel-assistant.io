---
title: Portworld YC-SM10P
description: Compatibilidad según los propietarios y especificaciones del Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 en la versión de 2026 con Android 14
android: '11'
screen: 10,1 pulgadas, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Algunos vendedores lo anuncian con el nombre Sunworld'
support: Probado por la comunidad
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
        notes: 'Corrección: el sensor indicado inicialmente no respondió. El registro de inicio de los sensores no confirmó ninguna lectura.'
      - behavior: proximity
        outcome: fails
        notes: 'Corrección: el sensor declarado no respondió. Se retiró la afirmación inicial de que funcionaba.'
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
      - El acceso directo mediante su funcionó. Quedó sin resolver la persistencia del programa auxiliar.
      - La compatibilidad con el panel de control se había indicado antes con el perfil Generic. Este informe no volvió a confirmarla por separado con el perfil comunitario.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Según un propietario, la versión con RK3566 y Android 11 ofrece compatibilidad básica con el panel de control al usar el perfil Generic. Los informes anteriores recogen por separado los resultados de cada control y sensor. No son pruebas nuestras ni abarcan todas las versiones de firmware.

<a id="published-specifications"></a>

## Especificaciones publicadas

Dos versiones comparten este nombre de modelo, así que comprueba el chip (RK3566 o RK3576) y la versión de Android antes de comprar. Los vendedores indican que la pantalla es de 10,1 pulgadas y tiene una resolución de 1280 × 800.

- **[Anuncio del RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, la versión a la que corresponden los informes de propietarios.
- **[Anuncio del RK3576](https://www.aliexpress.com/item/1005012371267912.html):** una versión de 2026 con Android 14, 4 GB de RAM, pantalla IPS, RJ45, RS485 y USB Type-C.

También se vende como [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Estos datos proceden de los anuncios de los vendedores consultados en noviembre de 2026. No son mediciones.
