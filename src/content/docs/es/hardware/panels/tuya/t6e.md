---
title: Tuya T6E
description: 'Datos de hardware, variantes comerciales y limitaciones del perfil de Panel Assistant para el T6E de 4 pulgadas con Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

El T6E con Android es un panel empotrable de 4 pulgadas y 480 × 480. Smatek especifica un Rockchip PX30, Android 8.1, 1 GB de RAM, 8 GB de almacenamiento, Wi-Fi de 2.4 GHz, BLE y un gateway Zigbee de Tuya. El [Smatek S6E](/es/hardware/panels/smatek/s6e/) tiene un diseño similar con dos relés cableados. [Comparativa de paneles Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [ficha del Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## También se vende como

- Zemismart ofrece un T6E de 4 pulgadas para la UE en ediciones Tuya y Alexa. [Ficha del Zemismart T6E](https://www.zemismart.com/products/t6e).
- El manual de un modelo Avatto T6E indica PX30 y Android 8.1. Avatto también usa T6E para una versión con Linux y RK3308B-S llamada Smart Control Panel S. Comprueba el sistema operativo y el procesador en el anuncio concreto que estés consultando. [Manual del T6E con Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [ficha del T6E con Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Un distribuidor anuncia como T6E un panel MOES de 4 pulgadas con Android. [Ficha comercial del MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

:::caution[Cuidado con los modelos idénticos con RK3308 y Linux sin Android (TPP01-Z)]
Las tiendas venden en los mismos anuncios paneles Tuya de 4 pulgadas de aspecto idéntico con Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI y Linux 5.10), normalmente identificados como `TPP01-Z` o Smatek `P6EL` con Linux. No pueden ejecutar aplicaciones Android ni Panel Assistant. Solo son compatibles las unidades Rockchip PX30 con Android 8.1 (`T6E`, `S6E` y Sznaner `86M`, `FX` y `F7`, con 1–2 GB de RAM y 8 GB de eMMC).
:::

## Perfil de Panel Assistant

En las versiones actuales que usan únicamente los identificadores compartidos de Android para comprobar si un dispositivo coincide con el perfil de Sonoff NSPanel Pro, un nombre de modelo o de dispositivo que contenga `px30` o `rk3326`, o una versión de producto que empiece por `s6_android_`, puede hacer que un T6E o S6E reciba el nombre y los ajustes de Sonoff. El perfil de Sonoff espera encontrar el directorio del gateway Zigbee de Sonoff y que la barra de navegación nativa esté oculta. Reconoce el paquete del lanzador de eWeLink y carece de asignaciones para los relés del S6E. Está previsto incorporar en Panel Assistant 1.1 los perfiles experimentales específicos `smatek-t6e-s6e` (Smatek T6E/S6E) y `sznaner-px30` (Sznaner 86M de 4 pulgadas, FX de 6,8 pulgadas y F7 de 7 pulgadas), que distinguen los dispositivos con `px30_evb` en tiempo de ejecución y aún no se han verificado en hardware real. [Informe sobre una imagen flasheada en una posible placa S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [conversación con un propietario de un T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

El análisis de firmware de ambas familias indica Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`), solo `com.android.webview` (hasta Chromium 138) y `ISRG Root X1` sin `ISRG Root X2`. Los paneles de control actuales de Home Assistant en paneles con API 27 necesitan actualizar `com.android.webview` (hasta Chromium 138) o usar el motor de renderizado integrado, y un certificado con cadena X1 al usar HTTPS. El firmware y los informes de propietarios del S6E describen una radio Zigbee en `/dev/ttyS5` (requiere detener la actividad de `/oem/ember-host/bin/*` y `ty_launcher`), un sensor ambiental CHT8305 opcional en `twi.1` y líneas de relé opcionales en `gpio114` y `gpio115`. Las imágenes de Sznaner `86M`/`FX`/`F7` exponen `/proc/vendor/relay_{first..forth}` y Zigbee en `/dev/ttyS3`. La instalación de Panel Assistant y el control de los relés y de la radio en estas variantes siguen sin verificarse en hardware real. [Informe sobre el puerto serie Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [informe sobre el directorio del gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [informe sobre los relés del S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparativa de firmware del T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
