---
title: Shelly Wall Display (original)
description: Datos de hardware del Shelly Wall Display original, un panel MT6580 de 4 pulgadas con Android 7, nombre en clave Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 pulgadas, 480 × 480
support: Investigación
root: No establecido; compilación base userdebug, sin confirmar
webview_ships_with: 'Versión de fábrica sin determinar'
webview_can_reach: 'Chromium 119.0.6045.194 mediante el ZIP oficial de WebView de Shelly; última versión principal compatible con Android 7'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**No se puede instalar Panel Assistant en este modelo.** Usa Android 7.0 y la versión mínima requerida es Android 8.0. Con el firmware 2.3.0 o posterior, puedes seguir usando el [navegador para Home Assistant que incluye Shelly](/es/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

No se ha probado ninguna unidad de este modelo. Encontrarás el firmware y las actualizaciones en la [página de la familia Wall Display](/es/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Acceso inicial para la depuración

No se ha confirmado ningún método para activar la depuración USB en este modelo. Tampoco se ha confirmado si se puede usar ADB por red en el puerto TCP 5555 sin ordenador.

El [procedimiento del X2i](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) solo está confirmado en el X2i. Compartir firmware no demuestra que funcione aquí. Pide a Shelly el procedimiento para tu modelo y firmware.

<a id="specification"></a>

## Especificaciones

|                               |                                                                                                                                                                                                                                               |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modelo                        | SAWD-0A1XX10EU1                                                                                                                                                                                                                               |
| Firmware                      | Nombre en clave **Stargate**, ID de dispositivo `k400_mt6580_32_n`, canal OTA antiguo **WallDisplay**, compartido con el [X2](/es/hardware/panels/shelly/wall-display-x2/)                                                                    |
| SoC                           | MediaTek **MT6580**                                                                                                                                                                                                                           |
| Pantalla                      | **Cuadrada de 480×480**, 4 pulgadas                                                                                                                                                                                                           |
| Android                       | 7.0                                                                                                                                                                                                                                           |
| ABI                           | armeabi-v7a                                                                                                                                                                                                                                   |
| Audio                         | No se ha confirmado si tiene **micrófono** o **altavoz**                                                                                                                                                                                      |
| Sensores                      | Temperatura, humedad y luz ambiental documentadas. No se ha verificado si la API de Android permite acceder a estos sensores                                                                                                                  |
| Relé                          | 1 salida                                                                                                                                                                                                                                      |
| WebView (motor del navegador) | No está en la OTA estándar. El [ZIP independiente de Shelly](/es/hardware/panels/shelly/#webview) instala `com.google.android.webview` **119.0.6045.194**, la versión más reciente para Android 7                                             |
| Root (control total)          | No establecido. La OTA declara una compilación base `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), por lo que `adb root` podría funcionar **si** adb consigue conectarse. No se ha confirmado en ninguna unidad. |
| Lanzamiento                   | Septiembre de 2023 (estimado). Se presentó por primera vez en IFA Berlín ese mes ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                    |

<a id="source"></a>

## Fuente

[Base de conocimientos del Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
