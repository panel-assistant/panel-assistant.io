---
title: Sonoff NSPanel Pro 86P
description: Hårdvarufakta om Sonoff NSPanel Pro 86P, en kvadratisk panel på 480 × 480 med Rockchip PX30 och inbyggd Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 tum, 480 × 480, endast stående
support: Fullt stöd
root: userdebug, inget adb-lösenord. su krävs för att släcka bakgrundsbelysningen
webview_ships_with: 'Chromium 107 med firmware 1.5.0 och 3.5.1, Chromium 131 med 4.0.12'
webview_can_reach: 'Chromium 138. Manuell installation verifierad med öppen userdebug-firmware. Det här är den högsta huvudversionen för Android 8 och 9.'
released: '2022-09 (uppskattat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
---

<a id="turn-on-debugging"></a>

## Aktivera felsökning

För att ansluta en dator följer du [felsökningsstegen för NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access) för din firmwareversion. Prova först att ansluta via nätverket eftersom USB-porten sitter inuti höljet. Om panelen inte ansluter via nätverket följer du stegen för USB.

På [sidan om NSPanel Pro](/sv/hardware/panels/sonoff/) beskrivs även WebView-uppdateringen, lysdioden, sensorerna, Zigbee och särskilda egenskaper hos olika firmwareversioner.

<a id="specifications"></a>

## Specifikationer

|           |                                                                                                                                                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **PX30**                                                                                                                                                                                        |
| CPU       | 4 × **Cortex-A35** upp till **1,512 GHz**                                                                                                                                                                |
| GPU       | **Mali-G31**                                                                                                                                                                                             |
| Skärm     | **Kvadratisk, 480 × 480** (1:1), cirka 4 tum, 160 dpi (mdpi, cirka 170 fysiska ppi), 60 Hz, visningsyta på **480 × 480 dp**                                                                              |
| RAM       | **2 GB** (cirka 1960 MB tillgängligt)                                                                                                                                                                    |
| Lagring   | eMMC, cirka 3,5 GB för `/data`                                                                                                                                                                           |
| Android   | 8.1 (API 27)                                                                                                                                                                                             |
| ABI       | arm64-v8a                                                                                                                                                                                                |
| Trådlöst  | **Zigbee 3.0** ([Silicon Labs EFR32-koordinator](/sv/hardware/panels/sonoff/#zigbee-gateway)), wifi och Bluetooth. Saknar NFC, IR, Ethernet och mobilnätsanslutning.                                     |
| Ljud      | Inbyggd **mikrofon** och **högtalare**. Mikrofonen fungerar med [röstassistenten](/sv/manage/voice-assistant/)                                                                                           |
| Lansering | Leveranserna var planerade att börja den 20 september 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

NSPanel Pro-serien har lägst prestanda bland panelerna med fullt stöd. Se [prestandajämförelsen](/sv/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Kontrollera vilken modell du har

**86P** är den kvadratiska modellen i första generationens NSPanel Pro och har fått sitt namn från den europeiska väggdosan på 86 mm. [120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/) är den höga modellen. [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) är också kvadratisk, men har två reläer och kör Android 11.

- **Skilj 86P från 120P via programvaran:** kör `adb shell getprop ro.product.version`. En 86P visar `NSPanel86P_x.y.z` eller `s6_android_x.y.z` med vissa firmwareversioner. Bortse från `ro.product.model` och `ro.product.device` eftersom båda panelerna rapporterar `px30_evb`.
- **Sonoffs modellnummer:** **NSPanel86PW** är vit och **NSPanel86PB** är mörkgrå ([Sonoffs modellista](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Säljs även som:** NSPanel Pro 86 och NSPanel Pro Gen1. Även 120P säljs som Gen1.
- **Andra namn:** SN-RKPX30-NSP-01 och nspanel-pro. Ibland anges NSPanel120P i produktlistningar för 86P, så kontrollera att skärmen är kvadratisk.

Korten Tuya S6E och T6E bygger på annan hårdvara. En enhet som tros vara en S6E [visade också `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) efter att dess firmware hade bytts ut.

## Firmware

Fullständiga ROM-avbildningar finns indexerade till och med **3.0.0** samt för **4.0.12**. Övriga versioner på [firmwaresidan](/sv/hardware/firmware/nspanel-pro/) är differensuppdateringar eller uppdateringar enbart för appen.

Med firmware **4.0.12** återfick 86P [avståndsmätningar med närhetssensorn](/sv/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
