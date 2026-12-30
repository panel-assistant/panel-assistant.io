---
title: Sonoff NSPanel Pro 86P
description: 'Hardwareoplysninger om Sonoff NSPanel Pro 86P, et kvadratisk panel på 480×480 med Rockchip PX30 og indbygget Zigbee-radio.'
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: '4 tommer, 480 × 480, kun stående'
support: 'Fuld understøttelse'
root: 'userdebug, ingen adgangskode til adb. su til at slukke bagbelysningen'
webview_ships_with: 'Chromium 107 på firmware 1.5.0 og 3.5.1, 131 på 4.0.12'
webview_can_reach: 'Chromium 138, verificeret ved manuel installation på åben userdebug-firmware. Sidste hovedversion til Android 8/9'
released: '2022-09 (anslået)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Aktivér fejlfinding

For at tilslutte en computer skal du følge [vejledningen til fejlfinding på NSPanel Pro](/da/hardware/panels/sonoff/#gaining-adb-and-root-access) for din firmware. Prøv først at oprette forbindelse via netværket, da USB-porten sidder inde i kabinettet. Hvis panelet ikke kan oprette forbindelse via netværket, skal du følge USB-vejledningen.

[Siden om NSPanel Pro](/da/hardware/panels/sonoff/) beskriver også WebView-opdateringen, LED, sensorer, Zigbee og særlige forhold ved firmwaren.

<a id="specifications"></a>

## Specifikationer

|         |                                                                                                                                                                                            |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC     | Rockchip **PX30**                                                                                                                                                                          |
| CPU     | 4× **Cortex-A35** med op til **1,512 GHz**                                                                                                                                                 |
| GPU     | **Mali-G31**                                                                                                                                                                               |
| Skærm   | **480×480, kvadratisk** (1:1), ca. 4 tommer, 160 dpi (mdpi, ca. 170 fysiske ppi), 60 Hz, et visningsområde på **480×480 dp**                                                               |
| RAM     | **2 GB** (ca. 1960 MB til rådighed)                                                                                                                                                        |
| Lager   | eMMC. Ca. 3,5 GB til `/data`                                                                                                                                                               |
| Android | 8.1 (API 27)                                                                                                                                                                               |
| ABI     | arm64-v8a                                                                                                                                                                                  |
| Radioer | **Zigbee 3.0** ([Silicon Labs EFR32-koordinator](/da/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi og Bluetooth. Ingen NFC, IR, Ethernet eller mobilforbindelse.                         |
| Lyd     | Indbygget **mikrofon** og **højttaler**. Mikrofonen virker med [stemmeassistenten](/da/manage/voice-assistant/)                                                                            |
| Udgivet | Levering var planlagt fra 20. september 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

NSPanel Pro-serien ligger i den lave ende af ydelsesskalaen blandt de fuldt understøttede paneler. Se [sammenligningen af ydeevne](/da/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Tjek, hvilken model du har

**86P** er den kvadratiske NSPanel Pro fra første generation. Navnet henviser til den europæiske vægdåse på 86 mm. [120P](/da/hardware/panels/sonoff/nspanel-pro-120p/) er den høje model. [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) er også kvadratisk, men har to relæer og kører Android 11.

- **86P eller 120P i softwaren:** Kør `adb shell getprop ro.product.version`. En 86P viser `NSPanel86P_x.y.z` eller `s6_android_x.y.z` på visse firmwareversioner. Se bort fra `ro.product.model` og `ro.product.device`. Begge paneler rapporterer `px30_evb`.
- **Sonoffs modelnumre:** **NSPanel86PW** er hvid, og **NSPanel86PB** er mørkegrå ([Sonoffs modelliste](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Sælges også som:** NSPanel Pro 86 og NSPanel Pro Gen1. 120P sælges også som Gen1.
- **Andre navne:** SN-RKPX30-NSP-01 og nspanel-pro. I annoncer for 86P står der af og til NSPanel120P, så tjek, at skærmen er kvadratisk.

Tuya-kortene S6E og T6E er anden hardware. Et kort, der formodes at være et S6E, [viste også `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), efter at firmwaren blev udskiftet.

## Firmware

Der er registreret komplette ROM'er til og med **3.0.0** samt til **4.0.12**. De øvrige udgivelser på [firmwaresiden](/da/hardware/firmware/nspanel-pro/) er differensopdateringer eller rene appopdateringer.

Med firmware **4.0.12** kunne [nærhedssensoren](/da/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på 86P igen måle afstand.
