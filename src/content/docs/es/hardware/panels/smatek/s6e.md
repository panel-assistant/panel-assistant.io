---
title: Smatek S6E
description: 'Datos de hardware del Smatek S6E y de las variantes S6EPro-NZ y S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pulgadas, 480 × 480
support: Sin probar
sold_as_note: 'Pasarela Zigbee de Tuya y dos relés cableados'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, alimentación de CA, Ethernet, RS485 y dos relés'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 y alimentación por Ethernet'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nadie ha confirmado haber instalado Panel Assistant en este panel ni haber accionado sus relés con la aplicación.

Antes de comprar, [comprueba si hay modelos de aspecto similar](/es/hardware/panels/tuya/t6e/). Los paneles `TPP01-Z` (RK3308) usan Linux y no pueden ejecutar Panel Assistant. Omite la comprobación de Android 8.1 de esa página para el S6EPro-NZ y el S6PE-NZ, que usan Android 11.

[Smatek indica que el S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) incluye:

- una pantalla de 4 pulgadas, Android 8.1, 2 GB de RAM y 8 GB de almacenamiento
- una pasarela Zigbee de Tuya y dos relés cableados
- dos **micrófonos** y un **altavoz** de 1 W; no se han probado las funciones de voz

<a id="related-models"></a>

## Modelos relacionados

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, alimentación de la red eléctrica, Ethernet, RS485 y dos relés.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, alimentación por Ethernet.

<a id="panel-assistant-profile"></a>

## Perfil de Panel Assistant

Panel Assistant 1.1 añade el perfil `smatek-t6e-s6e` para el S6E. Este perfil no controla los relés.

La versión 1.0 puede [confundir un panel `px30_evb` con un Sonoff](/es/hardware/panels/tuya/t6e/#panel-assistant-profile). La versión 1.1 sigue haciéndolo si la versión del producto empieza por `s6_android_`.

<a id="owner-reports"></a>

## Informes de propietarios

- Un propietario que sospechaba que su panel usaba una placa S6E [informó de los identificadores `px30_evb` y `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) después de flashear una imagen de firmware.
- Un propietario de un S6E [indicó que las líneas de los relés](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) son `gpio114` y `gpio115`.
