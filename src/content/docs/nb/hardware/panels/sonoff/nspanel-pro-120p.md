---
title: Sonoff NSPanel Pro 120P
description: Maskinvareopplysninger om Sonoff NSPanel Pro 120P, et stående panel på 750×1334 med Rockchip RK3326-S og innebygd Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 tommer, 750 × 1334, stående, kan brukes liggende
support: Full støtte
root: 'userdebug, uten ADB-passord. su for å slå av bakbelysningen'
webview_ships_with: 'Chromium 129.0.6668.70 på fastvare 4.0.12. Ikke fastslått for annen fastvare.'
webview_can_reach: 'Chromium 138. Manuell installasjon er verifisert på åpen userdebug-fastvare. Dette er øvre hovedversjon for Android 8/9.'
released: '2024-08 (anslag)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**120P** er den høye varianten i [Sonoff NSPanel Pro-serien](/nb/hardware/panels/sonoff/) og er oppkalt etter den europeiske veggboksen på 120 mm. Her finner du spesifikasjonene for 120P og forskjellene fra [86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/). Root-tilgang, WebView-oppdatering, LED, sensorer, Zigbee-gateway og særegenheter ved fastvaren er dokumentert på [seriesiden](/nb/hardware/panels/sonoff/), som avsnittene her viser tilbake til.

<a id="also-sold-as"></a>

## Selges også som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. NSPanel Pro Gen2 og kretskortene Tuya S6E og T6E er annen maskinvare.

|         |                                                                                                                                                                                                                  |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S** (samme PX30/RK3326-serie som 86P, `ro.board.platform=rk3326`, enhetstre `rockchip,px30`)                                                                                                   |
| CPU     | 4× **Cortex-A35** opptil **1,512 GHz** (408 MHz i hvile)                                                                                                                                                         |
| GPU     | **Mali-G31** (bekreftet på enheten)                                                                                                                                                                              |
| Skjerm  | **750×1334** stående, **240 dpi** (overstyring 250), kan brukes liggende, ca. 1 cm smalere og lengre enn 86P                                                                                                     |
| RAM     | **2 GB** (ca. 1960 MB tilgjengelig)                                                                                                                                                                              |
| Lagring | eMMC. `/data` er ca. 3,5 GB                                                                                                                                                                                      |
| Android | 8.1 (API 27)                                                                                                                                                                                                     |
| ABI     | arm64-v8a                                                                                                                                                                                                        |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [seriesiden](/nb/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Ingen NFC, IR, Ethernet eller mobilnett.                                         |
| Lansert | Rundt august 2024 (anslag). Kom i salg på Sonoffs nettsted rundt 14. august 2024 ([lanseringsomtale, haade.fr, august 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)) |

Både `ro.product.model` og `ro.product.device` rapporterer `px30_evb`, et felles Rockchip-kortnavn som ikke kan brukes til å skille 120P fra 86P pålitelig. `ro.product.version` har den modellspesifikke formen `NSPanel120P_x.y.z` (OTA-kanal `nspanel-pro-ver120`, komplett ROM `SN_3326S_750X1334_…`). OTA-formatet følger ellers 86P (se [fastvaresiden](/nb/hardware/firmware/nspanel-pro/)). Nærhetssensorens fastvare på 120P **fortsatte å rapportere binære verdier med 4.x** (86P fikk graderte målinger tilbake i 4.0.12. Kjernene er forskjellige fra modell til modell). Se [Sensorer](/nb/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) på seriesiden. Bekreftet på en 120P i drift med fastvare `NSPanel120P_3.7.1`: `wm size` 750×1334, tetthet 240, `ro.board.platform=rk3326`.

:::note
Cortex-A35 er en strømeffektiv kjerne med merkbart lavere ytelse per klokkesyklus enn A55 (TPA10) eller A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro-serien **i nedre ende av ytelsesskalaen** for paneler med full støtte. Se [ytelsessammenligningen](/nb/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Førstegangstilgang til feilsøking

Om ADB over nettverket på TCP-port 5555 kan slås på uten datamaskin, avhenger av fastvaren som er installert. Ingen felles bryter er bekreftet. Følg [de første ADB-trinnene for NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access), med USB-fremgangsmåten for din fastvare hvis nettverkstilgang er utilgjengelig. De senere trinnene for root krever en feilsøkingstilkobling som allerede fungerer.
