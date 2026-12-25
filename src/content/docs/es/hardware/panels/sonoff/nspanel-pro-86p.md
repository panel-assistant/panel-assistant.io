---
title: Sonoff NSPanel Pro 86P
description: Datos de hardware del Sonoff NSPanel Pro 86P, un panel cuadrado Rockchip PX30 de 480×480 con radio Zigbee integrada.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 pulgadas, 480 × 480, solo vertical
support: Completo
root: userdebug, sin contraseña adb; su para apagar la retroiluminación
webview_ships_with: 'Chromium 107 en los firmwares 1.5.0 y 3.5.1; 131 en 4.0.12'
webview_can_reach: 'Chromium 138 — instalación manual verificada en firmware userdebug abierto; versión principal máxima para Android 8/9'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Activar la depuración

Para conectar un ordenador, sigue los [pasos de depuración del NSPanel Pro](/es/hardware/panels/sonoff/#gaining-adb-and-root-access) correspondientes a tu firmware. Prueba primero la conexión por red, ya que el puerto USB está dentro de la carcasa. Si el panel no se conecta por red, sigue los pasos para la conexión USB.

La [página del NSPanel Pro](/es/hardware/panels/sonoff/) también explica la actualización de WebView, el LED, los sensores, Zigbee y las particularidades del firmware.

<a id="specifications"></a>

## Especificaciones

|                |                                                                                                                                                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **PX30**                                                                                                                                                                                                |
| CPU            | 4× **Cortex-A35** a un máximo de **1.512 GHz**                                                                                                                                                                   |
| GPU            | **Mali-G31**                                                                                                                                                                                                     |
| Pantalla       | **Cuadrada de 480×480** (1:1), unas 4 pulgadas, 160 dpi (mdpi, unos 170 ppi físicos), 60 Hz, un lienzo de **480×480 dp**                                                                                         |
| RAM            | **2 GB** (unos 1960 MB utilizables)                                                                                                                                                                              |
| Almacenamiento | eMMC; `/data` de unos 3.5 GB                                                                                                                                                                                     |
| Android        | 8.1 (API 27)                                                                                                                                                                                                     |
| ABI            | arm64-v8a                                                                                                                                                                                                        |
| Radios         | **Zigbee 3.0** ([coordinador Silicon Labs EFR32](/es/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Sin NFC, IR, Ethernet ni conexión móvil.                                                        |
| Audio          | **Micrófono** y **altavoz** integrados. El micrófono funciona con el [asistente de voz](/es/manage/voice-assistant/)                                                                                             |
| Lanzamiento    | Los envíos estaban previstos a partir del 20 de septiembre de 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

La gama NSPanel Pro ofrece el rendimiento más básico entre los paneles con compatibilidad completa. Consulta la [comparación de rendimiento](/es/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Comprobar qué modelo tienes

El **86P** es el NSPanel Pro cuadrado de primera generación, llamado así por la caja de pared europea de 86 mm. El [120P](/es/hardware/panels/sonoff/nspanel-pro-120p/) es el modelo alto. El [NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/) también es cuadrado, pero tiene dos relés y usa Android 11.

- **86P o 120P, por software:** ejecuta `adb shell getprop ro.product.version`. El 86P muestra `NSPanel86P_x.y.z` o, con algunos firmwares, `s6_android_x.y.z`. Ignora `ro.product.model` y `ro.product.device`: ambos paneles indican `px30_evb`.
- **Números de modelo de Sonoff:** el **NSPanel86PW** es blanco y el **NSPanel86PB** es gris oscuro ([lista de modelos de Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **También se vende como:** NSPanel Pro 86 y NSPanel Pro Gen1. El 120P también se vende como Gen1.
- **Otros nombres:** SN-RKPX30-NSP-01 y nspanel-pro. Algunos anuncios del 86P dicen NSPanel120P, así que comprueba que la pantalla sea cuadrada.

Las placas Tuya S6E y T6E tienen un hardware diferente. Una placa que parecía ser una S6E [también mostró `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) después de sustituir el firmware.

## Firmware

Hay ROM completas indexadas hasta la versión **3.0.0** y para la **4.0.12**. Las demás versiones de la [página del firmware](/es/hardware/firmware/nspanel-pro/) son actualizaciones diferenciales o solo de aplicaciones.

El firmware **4.0.12** recuperó las [lecturas de distancia del sensor de proximidad](/es/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) en el 86P.
