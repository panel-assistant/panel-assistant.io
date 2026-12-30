---
title: Sonoff NSPanel Pro 120P
description: Hårdvarufakta om Sonoff NSPanel Pro 120P, en stående panel på 750 × 1334 med Rockchip RK3326-S och inbyggd Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 tum, 750 × 1334, stående, även liggande läge stöds
support: Fullt stöd
root: userdebug, inget adb-lösenord. su krävs för att släcka bakgrundsbelysningen
webview_ships_with: 'Chromium 129.0.6668.70 med firmware 4.0.12. Versionen i övrig firmware är obekräftad.'
webview_can_reach: 'Chromium 138. Manuell installation verifierad med öppen userdebug-firmware. Det här är den högsta huvudversionen för Android 8 och 9.'
released: '2024-08 (uppskattat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
---

**120P** är den höga varianten i serien [Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/) och har fått sitt namn från den europeiska väggdosan på 120 mm. Den har fullt stöd.

På [sidan om NSPanel Pro](/sv/hardware/panels/sonoff/) beskrivs rootåtkomst, WebView-uppdateringen och Zigbee. För att välja mellan de två storlekarna kan du [jämföra den med den kvadratiska 86P](/sv/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Aktivera felsökning

Följ [stegen för adb på NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access) för att installera appar från datorn. Prova först stegen för nätverksanslutning. Om adb är tillgängligt via nätverket (TCP-port 5555) beror på vilken firmware som är installerad.

:::caution
På en 120P startade en fabriksuppdatering när panelen fick ström via USB-porten. Uppdateringen raderade panelens appar och inställningar. Använd USB endast om nätverksåtkomst saknas och du är beredd att konfigurera panelen på nytt. Porten sitter dold inuti höljet.
:::

<a id="specification"></a>

## Specifikation

|           |                                                                                                                                                                                          |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, enhetsträd `rockchip,px30`)                                                                                                           |
| CPU       | 4 × **Cortex-A35** upp till **1,512 GHz** (408 MHz i vila)                                                                                                                               |
| GPU       | **Mali-G31**                                                                                                                                                                             |
| Skärm     | **750 × 1334** stående, **240 dpi** (ändrat till 250). Liggande läge finns. Omkring 1 cm smalare och längre än [86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/)                        |
| RAM       | **2 GB** (cirka 1960 MB tillgängligt)                                                                                                                                                    |
| Lagring   | eMMC, cirka 3,5 GB för `/data`                                                                                                                                                           |
| Android   | 8.1 (API 27)                                                                                                                                                                             |
| ABI       | arm64-v8a                                                                                                                                                                                |
| Trådlöst  | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [Zigbee-gateway](/sv/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi och Bluetooth. Saknar NFC, IR, Ethernet och mobilnätsanslutning. |
| Ljud      | Inbyggd **mikrofon** och **högtalare**. Mikrofonen fungerar med [röstassistenten](/sv/manage/voice-assistant/)                                                                           |
| Lansering | Omkring den 14 augusti 2024 (uppskattat, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                 |

NSPanel Pro-serien ligger **på instegsnivå prestandamässigt** bland panelerna med fullt stöd. Se [vad du kan förvänta dig av din instrumentpanel](/sv/hardware/panels/sonoff/#performance-expectations) och [prestandajämförelsen](/sv/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Kontrollera vilken modell du har

Kör `adb shell getprop ro.product.version`. På en 120P börjar svaret med `NSPanel120P_`. Bortse från `ro.product.model` och `ro.product.device`. Även 86P rapporterar `px30_evb` för båda.

<a id="firmware-differences"></a>

## Skillnader mellan firmwareversioner

- **Närhet:** Med firmware 4.x rapporterar sensorn bara nära eller långt bort. Se [Sensorer](/sv/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Fullständig ROM:** Endast **4.0.12** finns som fullständig ROM på [firmwaresidan](/sv/hardware/firmware/nspanel-pro/). Övriga versioner där är partiella uppdateringar (diff) eller enbart appuppdateringar.

<a id="also-sold-as"></a>

## Säljs även som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Även 86P säljs som Gen1. [NSPanel Pro Gen2](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) samt korten Tuya S6E och T6E bygger på annan hårdvara.
