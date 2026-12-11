---
title: Sonoff NSPanel Pro 120P
description: 'Hardwareoplysninger om Sonoff NSPanel Pro 120P, et stående panel på 750×1334 med Rockchip RK3326-S og indbygget Zigbee-radio.'
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: '4,7 tommer, 750 × 1334, stående, også mulighed for liggende visning'
support: 'Fuld understøttelse'
root: 'userdebug, ingen adgangskode til ADB. su til at slukke bagbelysningen'
webview_ships_with: 'Chromium 129.0.6668.70 på firmware 4.0.12. Andre firmwareversioner er ikke fastslået'
webview_can_reach: 'Chromium 138, verificeret ved manuel installation på åben userdebug-firmware. Sidste hovedversion til Android 8/9'
released: '2024-08 (estimat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**120P** er den høje variant i [Sonoff NSPanel Pro-serien](/da/hardware/panels/sonoff/). Navnet henviser til den europæiske vægdåse på 120 mm. Her finder du modellens specifikationer og forskellene fra [86P](/da/hardware/panels/sonoff/nspanel-pro-86p/). [Seriens side](/da/hardware/panels/sonoff/) beskriver resten, herunder root, WebView-opdatering, LED, sensorer, Zigbee-gateway og særlige forhold ved firmwaren.

<a id="also-sold-as"></a>

## Sælges også som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. NSPanel Pro Gen2 og Tuya-kortene S6E og T6E er særskilt hardware.

|         |                                                                                                                                                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S** (samme PX30/RK3326-serie som 86P, `ro.board.platform=rk3326`, enhedstræ `rockchip,px30`)                                                                                                                   |
| CPU     | 4× **Cortex-A35** med op til **1,512 GHz** (408 MHz i tomgang)                                                                                                                                                                   |
| GPU     | **Mali-G31** (bekræftet på enheden)                                                                                                                                                                                              |
| Skærm   | **750×1334** stående, **240 dpi** (tilsidesat værdi 250). Liggende visning er mulig. Ca. 1 cm smallere og længere end 86P                                                                                                        |
| RAM     | **2 GB** (ca. 1960 MB til rådighed)                                                                                                                                                                                              |
| Lager   | eMMC. Ca. 3,5 GB til `/data`                                                                                                                                                                                                     |
| Android | 8.1 (API 27)                                                                                                                                                                                                                     |
| ABI     | arm64-v8a                                                                                                                                                                                                                        |
| Radioer | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriens side](/da/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi og Bluetooth. Ingen NFC, IR, Ethernet eller mobilforbindelse.                                              |
| Udgivet | Ca. august 2024 (estimat). Modellen kom til salg på Sonoffs websted omkring 14. august 2024 ([omtale af lanceringen, haade.fr, august 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)) |

Både `ro.product.model` og `ro.product.device` rapporterer `px30_evb`. Det er et fælles navn for Rockchip-kortet og kan ikke bruges til sikkert at skelne 86P fra 120P. `ro.product.version` rapporterer `NSPanel120P_x.y.z` for 120P (OTA-kanal `nspanel-pro-ver120`, komplet ROM `SN_3326S_750X1334_…`). Formen for OTA-opdateringer følger ellers 86P. Se [firmwaresiden](/da/hardware/firmware/nspanel-pro/). Firmwaren til 120P's nærhedssensor **blev ved med at give binære værdier på 4.x**. 86P fik igen målinger i et interval med 4.0.12. Kernerne er forskellige for de to modeller. Se [Sensorer](/da/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriens side. På en 120P med firmwaren `NSPanel120P_3.7.1` blev følgende verificeret på selve enheden: `wm size` 750×1334, tæthed 240 og `ro.board.platform=rk3326`.

:::note
Cortex-A35 er en energieffektiv kerne, der udfører væsentligt mindre arbejde pr. klokkeslag end A55 (TPA10) og A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro-serien **i den lave ende af ydelsesskalaen** blandt de fuldt understøttede paneler. Se [sammenligningen af ydeevne](/da/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

Netværks-ADB på TCP-port 5555 uden en computer afhænger af den installerede firmware. Der er ikke fundet en kontakt, der virker på alle versioner. Følg [de indledende ADB-trin til NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access), herunder USB-fremgangsmåden til din firmware, hvis netværksadgang ikke er tilgængelig. De efterfølgende trin til root kræver en fungerende fejlfindingsforbindelse.
