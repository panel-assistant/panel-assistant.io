---
title: Sonoff NSPanel Pro 120P
description: Hårdvarufakta om Sonoff NSPanel Pro 120P, en stående panel på 750 × 1334 med Rockchip RK3326-S och inbyggd Zigbee-radio.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 tum, 750 × 1334, stående med liggande läge tillgängligt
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

**120P** är den höga varianten i serien [Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/) och har fått sitt namn från den europeiska väggdosan på 120 mm. Här finns modellens specifikation och de uppgifter som skiljer sig från [86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/). På [seriesidan](/sv/hardware/panels/sonoff/) beskrivs de gemensamma uppgifterna om rootåtkomst, WebView-uppdatering, lysdiod, sensorer, Zigbee-gateway och särskilda firmwareegenskaper.

<a id="also-sold-as"></a>

## Säljs även som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. NSPanel Pro Gen2 samt korten Tuya S6E och T6E bygger på annan hårdvara.

|           |                                                                                                                                                                                                                                   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **RK3326-S** (samma PX30/RK3326-familj som 86P, `ro.board.platform=rk3326`, enhetsträd `rockchip,px30`)                                                                                                                  |
| CPU       | 4 × **Cortex-A35** upp till **1,512 GHz** (408 MHz i vila)                                                                                                                                                                        |
| GPU       | **Mali-G31** (bekräftat på enheten)                                                                                                                                                                                               |
| Skärm     | **750 × 1334** stående, **240 dpi** (åsidosatt värde 250). Liggande läge finns. Omkring 1 cm smalare och längre än 86P.                                                                                                           |
| RAM       | **2 GB** (cirka 1960 MB tillgängligt)                                                                                                                                                                                             |
| Lagring   | eMMC, cirka 3,5 GB för `/data`                                                                                                                                                                                                    |
| Android   | 8.1 (API 27)                                                                                                                                                                                                                      |
| ABI       | arm64-v8a                                                                                                                                                                                                                         |
| Trådlöst  | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriesidan](/sv/hardware/panels/sonoff/#zigbee-gateway)), wifi och Bluetooth. Saknar NFC, IR, Ethernet och mobilnätsanslutning.                                               |
| Lansering | Omkring augusti 2024 (uppskattat). Började säljas på Sonoffs webbplats omkring den 14 augusti 2024 ([haade.fr om lanseringen, augusti 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)). |

Både `ro.product.model` och `ro.product.device` rapporterar `px30_evb`, namnet på ett Rockchip-kort som delas av 120P och 86P. Det räcker därför inte för att skilja modellerna åt. `ro.product.version` rapporterar `NSPanel120P_x.y.z` för 120P (OTA-kanal `nspanel-pro-ver120`, fullständig ROM-avbildning `SN_3326S_750X1334_…`). I övrigt följer OTA-uppdateringarna samma format som på 86P. Se [firmwaresidan](/sv/hardware/firmware/nspanel-pro/). Närhetssensorns firmware på 120P fortsatte att ge **binära avläsningar i 4.x**. 86P återfick graderade värden med 4.0.12. Modellerna använder olika kärnor. Se [Sensorer](/sv/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriesidan. På en 120P i drift med firmware `NSPanel120P_3.7.1` verifierades `wm size` 750 × 1334, densitet 240 och `ro.board.platform=rk3326`.

:::note
Cortex-A35 är en strömsnål kärna med märkbart lägre prestanda per klockcykel än A55 (TPA10) och A72 (WF1589T). Med 2 GB RAM är NSPanel Pro-serien **den minst kraftfulla bland panelerna med fullt stöd**. Se [prestandajämförelsen](/sv/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

Möjligheten att använda ADB via nätverket på TCP-port 5555 utan dator beror på vilken firmware som är installerad. Något reglage som fungerar för alla versioner har inte bekräftats. Följ [stegen för första ADB-åtkomst på NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access), inklusive USB-förfarandet för din firmware när nätverksåtkomst saknas. De efterföljande stegen för rootåtkomst kräver en befintlig felsökningsanslutning.
