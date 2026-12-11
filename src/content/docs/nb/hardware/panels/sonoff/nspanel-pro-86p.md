---
title: Sonoff NSPanel Pro 86P
description: Maskinvareopplysninger om Sonoff NSPanel Pro 86P, et kvadratisk panel på 480×480 med Rockchip PX30 og innebygd Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 tommer, 480 × 480, bare stående
support: Full støtte
root: 'userdebug, uten ADB-passord. su for å slå av bakbelysningen'
webview_ships_with: 'Chromium 107 på fastvare 1.5.0 og 3.5.1, 131 på 4.0.12'
webview_can_reach: 'Chromium 138. Manuell installasjon er verifisert på åpen userdebug-fastvare. Dette er øvre hovedversjon for Android 8/9.'
released: '2022-09 (anslag)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**86P** er den kvadratiske varianten i [Sonoff NSPanel Pro-serien](/nb/hardware/panels/sonoff/) og er oppkalt etter den europeiske veggboksen på 86 mm. Her finner du spesifikasjonene for 86P og forskjellene fra [120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/). Root-tilgang, WebView-oppdatering, LED, sensorer, Zigbee-gateway og særegenheter ved fastvaren er dokumentert på [seriesiden](/nb/hardware/panels/sonoff/), som avsnittene her viser tilbake til.

<a id="also-sold-as"></a>

## Selges også som

Sonoff oppgir den hvite 86P som **NSPanel86PW** og den mørkegrå som **NSPanel86PB**. [Sonoffs modelliste](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (dette navnet brukes av og til også i annonser for 86P), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) har sin egen side. Tuya S6E og T6E er egne kretskort med annen maskinvare.

|         |                                                                                                                                                                                                                                                                                                           |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **PX30**                                                                                                                                                                                                                                                                                         |
| CPU     | 4× **Cortex-A35** opptil **1,512 GHz** (408 MHz i hvile)                                                                                                                                                                                                                                                  |
| GPU     | **Mali-G31** (bekreftet på enheten)                                                                                                                                                                                                                                                                       |
| Skjerm  | **Kvadratisk, 480×480** (1:1), ca. 4 tommer, 160 dpi (mdpi, som passer godt til ca. 170 ppi fysisk), 60 Hz, en visningsflate på **480×480 dp**                                                                                                                                                            |
| RAM     | **2 GB** (ca. 1960 MB tilgjengelig)                                                                                                                                                                                                                                                                       |
| Lagring | eMMC. `/data` er ca. 3,5 GB                                                                                                                                                                                                                                                                               |
| Android | 8.1 (API 27)                                                                                                                                                                                                                                                                                              |
| ABI     | arm64-v8a                                                                                                                                                                                                                                                                                                 |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriesiden](/nb/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Ingen NFC, IR, Ethernet eller mobilnett.                                                                                                                                  |
| Lansert | Rundt september 2022 (anslag). Forhåndsbestilling åpnet i august 2022, med planlagt utsending fra 20. september 2022 ([omtale av forhåndssalget, CNX Software, august 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Både `ro.product.model` og `ro.product.device` rapporterer `px30_evb`, et felles Rockchip-kortnavn som ikke kan brukes til å skille 86P fra 120P pålitelig. `ro.product.version` har den modellspesifikke formen `NSPanel86P_x.y.z`, eller `s6_android_x.y.z` med enkelte fastvareversjoner. OTA-oppdateringer kom som en komplett ROM til og med **4.0.12**. Senere indekserte utgaver er differanseoppdateringer eller oppdaterer bare apper (se [fastvaresiden](/nb/hardware/firmware/nspanel-pro/)). Nærhetssensorens fastvare på 86P **begynte å rapportere graderte målinger igjen i 4.0.12** (120P forble binær med 4.x). Se [Sensorer](/nb/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriesiden.

:::note
Cortex-A35 er en strømeffektiv kjerne med merkbart lavere ytelse per klokkesyklus enn A55 (TPA10) eller A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro-serien **i nedre ende av ytelsesskalaen** for paneler med full støtte. Se [ytelsessammenligningen](/nb/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

Om ADB over nettverket på TCP-port 5555 kan slås på uten datamaskin, avhenger av fastvaren som er installert. Ingen felles bryter er bekreftet. Følg [de første ADB-trinnene for NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access), med USB-fremgangsmåten for din fastvare hvis nettverkstilgang er utilgjengelig. De senere trinnene for root krever en feilsøkingstilkobling som allerede fungerer.
