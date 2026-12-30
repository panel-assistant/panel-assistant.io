---
title: Sonoff NSPanel Pro 86P
description: Maskinvareopplysninger om Sonoff NSPanel Pro 86P, et kvadratisk panel på 480×480 med Rockchip PX30 og innebygd Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 tommer, 480 × 480, bare stående
support: Full støtte
root: 'userdebug, uten adb-passord. su for å slå av bakbelysningen'
webview_ships_with: 'Chromium 107 på fastvare 1.5.0 og 3.5.1, 131 på 4.0.12'
webview_can_reach: 'Chromium 138. Manuell installasjon er verifisert på åpen userdebug-fastvare. Dette er øvre hovedversjon for Android 8/9.'
released: '2022-09 (anslått)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Slå på feilsøking

For å koble til en datamaskin følger du [feilsøkingstrinnene for NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access) for din fastvare. Prøv først å koble til via nettverket, siden USB-porten sitter inne i kabinettet. Hvis panelet ikke kobler seg til via nettverket, følger du trinnene for USB.

[Siden om NSPanel Pro](/nb/hardware/panels/sonoff/) tar også for seg WebView-oppdateringen, LED-lyset, sensorene, Zigbee og særegenheter ved fastvaren.

<a id="specifications"></a>

## Spesifikasjoner

|         |                                                                                                                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **PX30**                                                                                                                                                                           |
| CPU     | 4× **Cortex-A35** på opptil **1,512 GHz**                                                                                                                                                   |
| GPU     | **Mali-G31**                                                                                                                                                                                |
| Skjerm  | **Kvadratisk, 480×480** (1:1), ca. 4 tommer, 160 dpi (mdpi, ca. 170 fysiske ppi), 60 Hz, en visningsflate på **480×480 dp**                                                                 |
| RAM     | **2 GB** (ca. 1960 MB tilgjengelig)                                                                                                                                                         |
| Lagring | eMMC. `/data` er ca. 3,5 GB                                                                                                                                                                 |
| Android | 8.1 (API 27)                                                                                                                                                                                |
| ABI     | arm64-v8a                                                                                                                                                                                   |
| Radio   | **Zigbee 3.0** ([Silicon Labs EFR32-koordinator](/nb/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Ingen NFC, IR, Ethernet eller mobilnett.                                   |
| Lyd     | Innebygd **mikrofon** og **høyttaler**. Mikrofonen fungerer med [taleassistenten](/nb/manage/voice-assistant/)                                                                              |
| Lansert | Utsending var planlagt fra 20. september 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

NSPanel Pro-serien ligger i nedre ende av ytelsesskalaen for paneler med full støtte. Se [ytelsessammenligningen](/nb/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Sjekk hvilken modell du har

**86P** er den kvadratiske modellen i første generasjon av NSPanel Pro, oppkalt etter den europeiske veggboksen på 86 mm. [120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/) er den høye modellen. [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) er også kvadratisk, men har to releer og kjører Android 11.

- **Sjekk om du har 86P eller 120P i programvaren:** Kjør `adb shell getprop ro.product.version`. En 86P viser `NSPanel86P_x.y.z`, eller `s6_android_x.y.z` med enkelte fastvareversjoner. Se bort fra `ro.product.model` og `ro.product.device`. Begge panelene rapporterer `px30_evb`.
- **Sonoffs modellnumre:** **NSPanel86PW** er hvit og **NSPanel86PB** er mørkegrå ([Sonoffs modelliste](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Selges også som:** NSPanel Pro 86 og NSPanel Pro Gen1. 120P selges også som Gen1.
- **Andre navn:** SN-RKPX30-NSP-01 og nspanel-pro. I annonser for 86P står det av og til NSPanel120P, så sjekk at skjermen er kvadratisk.

Tuya S6E og T6E er kretskort med annen maskinvare. En enhet som trolig var en S6E, [viste også `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) etter at fastvaren ble byttet ut.

<a id="firmware"></a>

## Fastvare

Det finnes komplette ROM-er i oversikten til og med **3.0.0** og for **4.0.12**. De øvrige utgavene på [fastvaresiden](/nb/hardware/firmware/nspanel-pro/) er differanseoppdateringer eller oppdaterer bare apper.

Med fastvare **4.0.12** kunne nærhetssensoren på 86P igjen rapportere [avstandsmålinger](/nb/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
