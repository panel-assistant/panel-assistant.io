---
title: Sonoff NSPanel Pro 120P
description: Datos de hardware del Sonoff NSPanel Pro 120P, un panel vertical Rockchip RK3326-S de 750×1334 con radio Zigbee integrada.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4.7 pulgadas, 750 × 1334, vertical, horizontal disponible
support: Completo
root: userdebug, sin contraseña adb; su para apagar la retroiluminación
webview_ships_with: 'Chromium 129.0.6668.70 en el firmware 4.0.12; sin confirmar en otras versiones del firmware'
webview_can_reach: 'Chromium 138 — instalación manual verificada en firmware userdebug abierto; versión principal máxima para Android 8/9'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

El **120P** es la variante alargada del [Sonoff NSPanel Pro](/es/hardware/panels/sonoff/), llamada así por la caja de pared europea de 120 mm. Cuenta con compatibilidad completa.

La [página del NSPanel Pro](/es/hardware/panels/sonoff/) explica el acceso root, la actualización de WebView y Zigbee. Para elegir entre los dos tamaños, [compáralo con el 86P cuadrado](/es/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Activa la depuración

Para instalar aplicaciones desde tu ordenador, sigue los [pasos para usar adb en el NSPanel Pro](/es/hardware/panels/sonoff/#gaining-adb-and-root-access). Prueba primero los pasos de conexión por red. La disponibilidad de adb por red (puerto TCP 5555) depende del firmware instalado.

:::caution
En un 120P, al alimentar el panel a través del puerto USB, se inició una actualización de fábrica que borró las aplicaciones y los ajustes. Usa el USB solo si no tienes acceso por red y estás preparado para volver a configurar el panel. El puerto está oculto dentro de la carcasa.
:::

<a id="specification"></a>

## Especificaciones

|                |                                                                                                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, árbol de dispositivos `rockchip,px30`)                                                                                                       |
| CPU            | 4× **Cortex-A35** hasta **1.512 GHz** (408 MHz en reposo)                                                                                                                                       |
| GPU            | **Mali-G31**                                                                                                                                                                                    |
| Pantalla       | **750×1334** vertical, **240 dpi** (ajuste alternativo 250); horizontal disponible; aproximadamente 1 cm más estrecha y más larga que la del [86P](/es/hardware/panels/sonoff/nspanel-pro-86p/) |
| RAM            | **2 GB** (unos 1960 MB utilizables)                                                                                                                                                             |
| Almacenamiento | eMMC; `/data` de unos 3.5 GB                                                                                                                                                                    |
| Android        | 8.1 (API 27)                                                                                                                                                                                    |
| ABI            | arm64-v8a                                                                                                                                                                                       |
| Radios         | **Zigbee 3.0** (coordinador Silicon Labs EFR32, consulta [Pasarela Zigbee](/es/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Sin NFC, IR, Ethernet ni conexión móvil.             |
| Audio          | **Micrófono** y **altavoz** integrados; el micrófono funciona con el [asistente de voz](/es/manage/voice-assistant/)                                                                            |
| Lanzamiento    | Alrededor del 14 de agosto de 2024 (estimado, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                   |

La línea NSPanel Pro ofrece el **rendimiento más básico** entre los paneles con compatibilidad completa. Consulta [qué rendimiento puedes esperar de tu panel de control](/es/hardware/panels/sonoff/#performance-expectations) y la [comparación de rendimiento](/es/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Comprueba qué modelo tienes

Ejecuta `adb shell getprop ro.product.version`. En un 120P, la respuesta empieza por `NSPanel120P_`. Ignora `ro.product.model` y `ro.product.device`: el 86P devuelve el mismo valor `px30_evb`.

<a id="firmware-differences"></a>

## Diferencias de firmware

- **Proximidad:** con el firmware 4.x, solo indica si el objeto está cerca o lejos. Consulta [Sensores](/es/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **ROM completa:** solo figura la versión **4.0.12** en la [página del firmware](/es/hardware/firmware/nspanel-pro/). Las demás versiones que aparecen allí son actualizaciones parciales (diferenciales) o solo de aplicaciones.

<a id="also-sold-as"></a>

## También se vende como

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. El 86P también se vende como Gen1. El [NSPanel Pro Gen2](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/) y las placas Tuya S6E y T6E tienen un hardware distinto.
