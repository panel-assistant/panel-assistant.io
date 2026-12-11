---
title: Sonoff NSPanel Pro 86P
description: 'Hardwareoplysninger om Sonoff NSPanel Pro 86P, et kvadratisk panel på 480×480 med Rockchip PX30 og indbygget Zigbee-radio.'
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: '4 tommer, 480 × 480, kun stående'
support: 'Fuld understøttelse'
root: 'userdebug, ingen adgangskode til ADB. su til at slukke bagbelysningen'
webview_ships_with: 'Chromium 107 på firmware 1.5.0 og 3.5.1, 131 på 4.0.12'
webview_can_reach: 'Chromium 138, verificeret ved manuel installation på åben userdebug-firmware. Sidste hovedversion til Android 8/9'
released: '2022-09 (estimat)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**86P** er den kvadratiske variant i [Sonoff NSPanel Pro-serien](/da/hardware/panels/sonoff/). Navnet henviser til den europæiske vægdåse på 86 mm. Her finder du modellens specifikationer og forskellene fra [120P](/da/hardware/panels/sonoff/nspanel-pro-120p/). [Seriens side](/da/hardware/panels/sonoff/) beskriver resten, herunder root, WebView-opdatering, LED, sensorer, Zigbee-gateway og særlige forhold ved firmwaren.

<a id="also-sold-as"></a>

## Sælges også som

Sonoff angiver **NSPanel86PW** for den hvide 86P og **NSPanel86PB** for den mørkegrå. Se [Sonoffs modelliste](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (navnet bruges af og til også i annoncer for 86P), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) har sin egen side. Tuya-kortene S6E og T6E er særskilt hardware.

|         |                                                                                                                                                                                                                                                                                                           |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **PX30**                                                                                                                                                                                                                                                                                         |
| CPU     | 4× **Cortex-A35** med op til **1,512 GHz** (408 MHz i tomgang)                                                                                                                                                                                                                                            |
| GPU     | **Mali-G31** (bekræftet på enheden)                                                                                                                                                                                                                                                                       |
| Skærm   | **480×480, kvadratisk** (1:1), ca. 4 tommer, 160 dpi (mdpi, tæt på de ca. 170 fysiske ppi), 60 Hz, et visningsområde på **480×480 dp**                                                                                                                                                                    |
| RAM     | **2 GB** (ca. 1960 MB til rådighed)                                                                                                                                                                                                                                                                       |
| Lager   | eMMC. Ca. 3,5 GB til `/data`                                                                                                                                                                                                                                                                              |
| Android | 8.1 (API 27)                                                                                                                                                                                                                                                                                              |
| ABI     | arm64-v8a                                                                                                                                                                                                                                                                                                 |
| Radioer | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriens side](/da/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi og Bluetooth. Ingen NFC, IR, Ethernet eller mobilforbindelse.                                                                                                                       |
| Udgivet | Ca. september 2022 (estimat). Forudbestillingen åbnede i august 2022 med planlagt levering fra 20. september 2022 ([omtale af forudbestillingen, CNX Software, august 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Både `ro.product.model` og `ro.product.device` rapporterer `px30_evb`. Det er et fælles navn for Rockchip-kortet og kan ikke bruges til sikkert at skelne 86P fra 120P. `ro.product.version` rapporterer `NSPanel86P_x.y.z` for 86P eller `s6_android_x.y.z` på noget firmware. OTA-opdateringer leveres som en komplet ROM til og med **4.0.12**. Senere indekserede udgivelser leveres som differensopdateringer eller opdaterer kun apps. Se [firmwaresiden](/da/hardware/firmware/nspanel-pro/). Firmwaren til 86P's nærhedssensor **gav igen målinger i et interval fra 4.0.12**. 120P blev ved med at give binære værdier på 4.x. Se [Sensorer](/da/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriens side.

:::note
Cortex-A35 er en energieffektiv kerne, der udfører væsentligt mindre arbejde pr. klokkeslag end A55 (TPA10) og A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro-serien **i den lave ende af ydelsesskalaen** blandt de fuldt understøttede paneler. Se [sammenligningen af ydeevne](/da/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

Netværks-ADB på TCP-port 5555 uden en computer afhænger af den installerede firmware. Der er ikke fundet en kontakt, der virker på alle versioner. Følg [de indledende ADB-trin til NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access), herunder USB-fremgangsmåden til din firmware, hvis netværksadgang ikke er tilgængelig. De efterfølgende trin til root kræver en fungerende fejlfindingsforbindelse.
