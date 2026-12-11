---
title: Sonoff NSPanel Pro 86P
description: Hårdvarufakta om Sonoff NSPanel Pro 86P, en kvadratisk panel på 480 × 480 med Rockchip PX30 och inbyggd Zigbee-radio.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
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

**86P** är den kvadratiska varianten i serien [Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/) och har fått sitt namn från den europeiska väggdosan på 86 mm. Här finns modellens specifikation och de uppgifter som skiljer sig från [120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/). På [seriesidan](/sv/hardware/panels/sonoff/) beskrivs de gemensamma uppgifterna om rootåtkomst, WebView-uppdatering, lysdiod, sensorer, Zigbee-gateway och särskilda firmwareegenskaper.

<a id="also-sold-as"></a>

## Säljs även som

Sonoff listar den vita 86P som **NSPanel86PW** och den mörkgrå som **NSPanel86PB**. Se [Sonoffs modellista](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (förekommer även i vissa produktlistningar för 86P), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) har en egen sida. Tuya S6E och T6E bygger på annan hårdvara.

|           |                                                                                                                                                                                                                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **PX30**                                                                                                                                                                                                                                                                                                         |
| CPU       | 4 × **Cortex-A35** upp till **1,512 GHz** (408 MHz i vila)                                                                                                                                                                                                                                                                |
| GPU       | **Mali-G31** (bekräftat på enheten)                                                                                                                                                                                                                                                                                       |
| Skärm     | **Kvadratisk, 480 × 480** (1:1), cirka 4 tum, 160 dpi (mdpi, väl anpassat till cirka 170 fysiska ppi), 60 Hz, visningsyta på **480 × 480 dp**                                                                                                                                                                             |
| RAM       | **2 GB** (cirka 1960 MB tillgängligt)                                                                                                                                                                                                                                                                                     |
| Lagring   | eMMC, cirka 3,5 GB för `/data`                                                                                                                                                                                                                                                                                            |
| Android   | 8.1 (API 27)                                                                                                                                                                                                                                                                                                              |
| ABI       | arm64-v8a                                                                                                                                                                                                                                                                                                                 |
| Trådlöst  | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriesidan](/sv/hardware/panels/sonoff/#zigbee-gateway)), wifi och Bluetooth. Saknar NFC, IR, Ethernet och mobilnätsanslutning.                                                                                                                                       |
| Lansering | Omkring september 2022 (uppskattat). Förhandsbeställning öppnade i augusti 2022 med planerade leveranser från den 20 september 2022 ([CNX Software om förhandsbeställningen, augusti 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)). |

Både `ro.product.model` och `ro.product.device` rapporterar `px30_evb`, namnet på ett Rockchip-kort som delas av 86P och 120P. Det räcker därför inte för att skilja modellerna åt. `ro.product.version` rapporterar `NSPanel86P_x.y.z` för 86P, eller `s6_android_x.y.z` med vissa firmwareversioner. OTA-uppdateringar distribuerades som fullständiga ROM-avbildningar till och med **4.0.12**. Senare indexerade utgåvor distribueras som differensuppdateringar eller uppdateringar enbart för appen. Se [firmwaresidan](/sv/hardware/firmware/nspanel-pro/). Med firmware **4.0.12 återfick 86P graderade avläsningar från närhetssensorn**. På 120P förblev de binära i 4.x. Se [Sensorer](/sv/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriesidan.

:::note
Cortex-A35 är en strömsnål kärna med märkbart lägre prestanda per klockcykel än A55 (TPA10) och A72 (WF1589T). Med 2 GB RAM är NSPanel Pro-serien **den minst kraftfulla bland panelerna med fullt stöd**. Se [prestandajämförelsen](/sv/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

Möjligheten att använda ADB via nätverket på TCP-port 5555 utan dator beror på vilken firmware som är installerad. Något reglage som fungerar för alla versioner har inte bekräftats. Följ [stegen för första ADB-åtkomst på NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access), inklusive USB-förfarandet för din firmware när nätverksåtkomst saknas. De efterföljande stegen för rootåtkomst kräver en befintlig felsökningsanslutning.
