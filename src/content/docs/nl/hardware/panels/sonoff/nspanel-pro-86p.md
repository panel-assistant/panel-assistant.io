---
title: Sonoff NSPanel Pro 86P
description: Hardwaregegevens van de Sonoff NSPanel Pro 86P, een vierkant Rockchip PX30-paneel van 480×480 pixels met ingebouwde Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 inch, 480 × 480, alleen staand
support: Volledig
root: userdebug, geen adb-wachtwoord; su om de achtergrondverlichting uit te schakelen
webview_ships_with: 'Chromium 107 op firmware 1.5.0 en 3.5.1; 131 op 4.0.12'
webview_can_reach: 'Chromium 138 — handmatige installatie geverifieerd op open userdebug-firmware; hoogste hoofdversie voor Android 8/9'
released: '2022-09 (geschat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
---

<a id="turn-on-debugging"></a>

## Foutopsporing inschakelen

Volg de [stappen voor foutopsporing op de NSPanel Pro](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) voor je firmware om een computer aan te sluiten. Probeer eerst de stappen voor verbinding via het netwerk, want de USB-poort zit in de behuizing. Als het paneel geen verbinding maakt via het netwerk, volg dan de stappen voor USB.

De [NSPanel Pro-pagina](/nl/hardware/panels/sonoff/) behandelt ook de WebView-update, de led, de sensoren, Zigbee en de eigenaardigheden van de firmware.

<a id="specifications"></a>

## Specificaties

|             |                                                                                                                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **PX30**                                                                                                                                                                            |
| CPU         | 4× **Cortex-A35** tot **1,512 GHz**                                                                                                                                                          |
| GPU         | **Mali-G31**                                                                                                                                                                                 |
| Scherm      | **Vierkant, 480×480** (1:1), ongeveer 4 inch, 160 dpi (mdpi, ongeveer 170 fysieke ppi), 60 Hz, een canvas van **480×480 dp**                                                                 |
| RAM         | **2 GB** (ongeveer 1960 MB bruikbaar)                                                                                                                                                        |
| Opslag      | eMMC; `/data` ongeveer 3,5 GB                                                                                                                                                                |
| Android     | 8.1 (API 27)                                                                                                                                                                                 |
| ABI         | arm64-v8a                                                                                                                                                                                    |
| Radio's     | **Zigbee 3.0** ([Silicon Labs EFR32-coördinator](/nl/hardware/panels/sonoff/#zigbee-gateway)), wifi, Bluetooth. Geen NFC, IR, Ethernet of mobiel netwerk.                                    |
| Audio       | Ingebouwde **microfoon** en **luidspreker**. De microfoon werkt met de [spraakassistent](/nl/manage/voice-assistant/)                                                                        |
| Uitgebracht | Verzending was gepland vanaf 20 september 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

De NSPanel Pro-reeks vormt qua prestaties het instapniveau van de volledig ondersteunde panelen. Zie de [prestatievergelijking](/nl/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Controleren welk model je hebt

De **86P** is de vierkante NSPanel Pro van de eerste generatie, genoemd naar de Europese inbouwdoos van 86 mm. De [120P](/nl/hardware/panels/sonoff/nspanel-pro-120p/) is de hoge variant. De [NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) is ook vierkant, maar heeft twee relais en draait op Android 11.

- **86P of 120P via de software herkennen:** voer `adb shell getprop ro.product.version` uit. Een 86P toont `NSPanel86P_x.y.z` of bij sommige firmwareversies `s6_android_x.y.z`. Negeer `ro.product.model` en `ro.product.device`. Beide panelen melden `px30_evb`.
- **Modelnummers van Sonoff:** de **NSPanel86PW** is wit en de **NSPanel86PB** is donkergrijs ([modellenlijst van Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Ook verkocht als:** NSPanel Pro 86 en NSPanel Pro Gen1. De 120P wordt ook als Gen1 verkocht.
- **Andere namen:** SN-RKPX30-NSP-01 en nspanel-pro. Bij de 86P staat soms NSPanel120P in de productbeschrijving. Controleer daarom of het scherm vierkant is.

De Tuya S6E- en T6E-borden hebben andere hardware. Een vermoedelijke S6E [toonde ook `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) nadat de firmware was vervangen.

## Firmware

Volledige ROM's zijn geïndexeerd tot en met **3.0.0** en voor **4.0.12**. De overige versies op de [firmwarepagina](/nl/hardware/firmware/nspanel-pro/) bevatten alleen de wijzigingen ten opzichte van een eerdere versie of alleen app-updates.

Firmware **4.0.12** herstelde de [afstandsmetingen van de nabijheidssensor](/nl/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) op de 86P.
