---
title: Tuya T6E
description: 'Datos de hardware, variantes comerciales y limitaciones del perfil de Panel Assistant para el T6E de 4 pulgadas con Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pulgadas, 480 × 480
support: Sin probar
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 con Zigbee de Tuya'
  - brand: Zemismart
    name: T6E
    note: 'Panel de 4 pulgadas para la UE'
  - brand: Avatto
    name: T6E
    note: 'Versión con Android y PX30'
  - brand: MOES
    name: T6E
    note: 'Versión de 4 pulgadas con Android'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Antes de comprar, comprueba que el anuncio indique **Rockchip PX30** y **Android 8.1**. Aún no se ha verificado el funcionamiento de Panel Assistant en ningún T6E.

Algunos paneles Tuya de 4 pulgadas tienen un aspecto idéntico, pero usan Linux y no pueden ejecutar Panel Assistant. Las tiendas venden ambas versiones en los mismos anuncios. Los modelos con Linux suelen identificarse como `TPP01-Z` o Smatek `P6EL` y llevan un Rockchip RK3308 y 256 MB de RAM.

## Hardware

Smatek especifica estos componentes. Los de otras marcas pueden variar.

- Pantalla empotrable de 4 pulgadas y 480 × 480
- 1 GB de RAM y 8 GB de almacenamiento
- Wi-Fi de 2,4 GHz, Bluetooth de bajo consumo (BLE) y una pasarela Zigbee de Tuya
- Dos **micrófonos** y un **altavoz** de 1 W. Las funciones de voz no se han probado

Fuentes: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## También se vende como

- [Zemismart](https://www.zemismart.com/products/t6e): panel de 4 pulgadas para la UE, en edición Tuya o Alexa.
- Avatto: un modelo T6E lleva [PX30 y Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Otro T6E, el [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), usa Linux con un RK3308B-S.
- MOES: T6E de 4 pulgadas con Android, según el [anuncio de un distribuidor](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Perfil de Panel Assistant

Usa Panel Assistant 1.1 o una versión posterior. Reconoce estos paneles y aplica uno de dos perfiles experimentales que aún no se han verificado en paneles reales:

- `smatek-t6e-s6e`: Smatek T6E y el modelo similar [S6E](/es/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M de 4 pulgadas, FX de 6,8 pulgadas y F7 de 7 pulgadas

Estos perfiles no controlan los relés ni la radio Zigbee.

**Perfil incorrecto:** las versiones anteriores a la 1.1 pueden asignar a un T6E o S6E el nombre y los ajustes de Sonoff NSPanel Pro. La versión 1.1 sigue haciéndolo si la versión del producto empieza por `s6_android_` o si hay software de eWeLink instalado. Informes: [panel con el firmware sustituido, posiblemente un S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [propietario de un T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** los paneles de control actuales de Home Assistant necesitan una versión de `com.android.webview` más reciente que la que trae el panel de fábrica. La versión más reciente que admite es Chromium 138. Aún no se ha confirmado que se pueda [actualizar WebView](/es/hardware/guides/update-the-webview/) en este panel.

**HTTPS:** la cadena de confianza de un certificado de Let's Encrypt debe terminar en `ISRG Root X1`, ya que el firmware no incluye `ISRG Root X2`. [Solucionar un error de certificado](/es/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Conexiones según los informes

| Componente       | S6E                                | Sznaner 86M, FX y F7                |
| ---------------- | ---------------------------------- | ----------------------------------- |
| Radio Zigbee     | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Relés            | `gpio114` y `gpio115` (opcionales) | `/proc/vendor/relay_{first..forth}` |
| Sensor ambiental | CHT8305 en `twi.1` (opcional)      | Sin datos                           |

En el S6E, hay que detener `/oem/ember-host/bin/*` y `ty_launcher` antes de que otro software pueda usar la radio Zigbee.

Datos del análisis del firmware y de los informes de propietarios: [puerto serie Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [directorio de la pasarela](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relés del S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparativa de firmware del T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
