---
title: Sonoff NSPanel Pro 120P
description: Hardwaregegevens van de Sonoff NSPanel Pro 120P, een staand paneel van 750×1334 pixels met een Rockchip RK3326-S en ingebouwde Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 inch, 750 × 1334, staand, ook liggend te gebruiken
support: Volledig
root: userdebug, geen adb-wachtwoord; su om de achtergrondverlichting uit te schakelen
webview_ships_with: 'Chromium 129.0.6668.70 op firmware 4.0.12; voor andere firmware niet vastgesteld'
webview_can_reach: 'Chromium 138 — handmatige installatie geverifieerd op open userdebug-firmware; hoogste hoofdversie voor Android 8/9'
released: '2024-08 (geschat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
---

De **120P** is de hoge variant van de [Sonoff NSPanel Pro](/nl/hardware/panels/sonoff/), genoemd naar de Europese inbouwdoos van 120 mm. Dit model wordt volledig ondersteund.

Op de [NSPanel Pro-pagina](/nl/hardware/panels/sonoff/) lees je meer over roottoegang, de WebView-update en Zigbee. Om te kiezen tussen de twee formaten, [vergelijk je de 120P met de vierkante 86P](/nl/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Foutopsporing inschakelen

Volg de [adb-stappen voor de NSPanel Pro](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) om apps vanaf je computer te installeren. Probeer eerst de stappen voor netwerktoegang. Of adb via het netwerk (TCP-poort 5555) beschikbaar is, hangt af van de geïnstalleerde firmware.

:::caution
Bij één 120P startte er een fabrieksupdate toen het paneel via de USB-poort van stroom werd voorzien. Daarbij werden alle apps en instellingen gewist. Gebruik USB alleen als netwerktoegang niet beschikbaar is en je bereid bent het paneel opnieuw in te stellen. De poort zit verborgen in de behuizing.
:::

<a id="specification"></a>

## Specificaties

|             |                                                                                                                                                                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, device tree `rockchip,px30`)                                                                                               |
| CPU         | 4× **Cortex-A35** tot **1,512 GHz** (408 MHz in rust)                                                                                                                         |
| GPU         | **Mali-G31**                                                                                                                                                                  |
| Scherm      | **750×1334** staand, **240 dpi** (ingesteld op 250); ook liggend te gebruiken; ongeveer 1 cm smaller en langer dan de [86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/)      |
| RAM         | **2 GB** (ongeveer 1960 MB bruikbaar)                                                                                                                                         |
| Opslag      | eMMC; `/data` ongeveer 3,5 GB                                                                                                                                                 |
| Android     | 8.1 (API 27)                                                                                                                                                                  |
| ABI         | arm64-v8a                                                                                                                                                                     |
| Radio's     | **Zigbee 3.0** (Silicon Labs EFR32-coördinator, zie [Zigbee-gateway](/nl/hardware/panels/sonoff/#zigbee-gateway)), wifi, Bluetooth. Geen NFC, IR, Ethernet of mobiel netwerk. |
| Audio       | Ingebouwde **microfoon** en **luidspreker**; de microfoon werkt met de [spraakassistent](/nl/manage/voice-assistant/)                                                         |
| Uitgebracht | Rond 14 augustus 2024 (schatting, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                             |

Qua prestaties vormt de NSPanel Pro-reeks het **instapniveau** van de volledig ondersteunde panelen. Bekijk [wat je van je dashboard kunt verwachten](/nl/hardware/panels/sonoff/#performance-expectations) en de [prestatievergelijking](/nl/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Controleren welk model je hebt

Voer `adb shell getprop ro.product.version` uit. Bij een 120P begint het antwoord met `NSPanel120P_`. Negeer `ro.product.model` en `ro.product.device`, want de 86P meldt ook `px30_evb`.

<a id="firmware-differences"></a>

## Verschillen tussen firmwareversies

- **Nabijheid:** op firmware 4.x meldt de sensor alleen dichtbij of ver weg. Zie [Sensoren](/nl/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Volledige ROM:** op de [firmwarepagina](/nl/hardware/firmware/nspanel-pro/) staat alleen **4.0.12** als volledige ROM. De andere versies op die pagina zijn gedeeltelijke updates (diff) of updates van alleen de app.

<a id="also-sold-as"></a>

## Ook verkocht als

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. De 86P wordt ook als Gen1 verkocht. De [NSPanel Pro Gen2](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) en de Tuya S6E- en T6E-borden hebben andere hardware.
