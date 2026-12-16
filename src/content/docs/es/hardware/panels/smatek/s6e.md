---
title: Smatek S6E
description: 'Datos de hardware del Smatek S6E y de las variantes S6EPro-NZ y S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Gateway Zigbee de Tuya y dos relés cableados'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, alimentación de CA, Ethernet, RS485 y dos relés'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 y alimentación por Ethernet'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek presenta el S6E como un panel de 4 pulgadas con Android 8.1, 2 GB de RAM, 8 GB de almacenamiento, un gateway Zigbee de Tuya y dos relés cableados. [Ficha del Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Modelos relacionados

El S6EPro-NZ es un panel con PX30, Android 11, alimentación de red, Ethernet, RS485 y dos relés. [Ficha del Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek ofrece el S6PE-NZ con Android 11 para instalaciones con alimentación por Ethernet. [Ficha del Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Informes de propietarios

Un propietario sospechaba que su panel usaba una placa S6E e informó de los identificadores de Android `px30_evb` y `s6_android_1.0.2` después de flashear una imagen de firmware. Otro propietario de un S6E indica que las dos líneas de relé son `gpio114` y `gpio115`. El control de los relés y la instalación con Panel Assistant siguen sin verificarse. Consulta la [página de la familia T6E](/es/hardware/panels/tuya/t6e/#perfil-de-panel-assistant) para ver cómo el identificador compartido de Android `px30_evb` puede seleccionar el perfil de Sonoff en las versiones actuales, qué perfil `smatek-t6e-s6e` está previsto para Panel Assistant 1.1 y cómo evitar los modelos `TPP01-Z` de aspecto idéntico con RK3308 y Linux sin Android. [Informe sobre la imagen flasheada](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [informe sobre los relés](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
