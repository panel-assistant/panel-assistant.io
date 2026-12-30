---
title: Sonoff NSPanel Pro 120P
description: Maskinvareopplysninger om Sonoff NSPanel Pro 120P, et stående panel på 750×1334 med Rockchip RK3326-S og innebygd Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 tommer, 750 × 1334, stående, kan brukes liggende
support: Full støtte
root: 'userdebug, uten adb-passord. su for å slå av bakbelysningen'
webview_ships_with: 'Chromium 129.0.6668.70 på fastvare 4.0.12. Ikke fastslått for annen fastvare.'
webview_can_reach: 'Chromium 138. Manuell installasjon er verifisert på åpen userdebug-fastvare. Dette er øvre hovedversjon for Android 8/9.'
released: '2024-08 (anslått)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** er den høye varianten i [Sonoff NSPanel Pro-serien](/nb/hardware/panels/sonoff/) og er oppkalt etter den europeiske veggboksen på 120 mm. Den har full støtte.

[Siden om NSPanel Pro](/nb/hardware/panels/sonoff/) dekker root-tilgang, WebView-oppdateringen og Zigbee. For å velge mellom de to størrelsene kan du [sammenligne den med den kvadratiske 86P](/nb/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Slå på feilsøking

For å installere apper fra datamaskinen følger du [adb-trinnene for NSPanel Pro](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access). Prøv først trinnene for nettverkstilkobling. Om adb er tilgjengelig over nettverket (TCP-port 5555), avhenger av fastvaren som er installert.

:::caution
På ett 120P-panel startet en fabrikkoppdatering da panelet fikk strøm via USB-porten. Oppdateringen slettet appene og innstillingene på panelet. Bruk bare USB hvis du ikke får tilgang via nettverket og er forberedt på å sette opp panelet på nytt. Porten er skjult inne i kabinettet.
:::

<a id="specification"></a>

## Spesifikasjoner

|         |                                                                                                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, enhetstre `rockchip,px30`)                                                                                                |
| CPU     | 4× **Cortex-A35** opptil **1,512 GHz** (408 MHz i hvile)                                                                                                                     |
| GPU     | **Mali-G31**                                                                                                                                                                 |
| Skjerm  | **750×1334** stående, **240 dpi** (overstyring 250), kan brukes liggende, ca. 1 cm smalere og lengre enn [86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/)                  |
| RAM     | **2 GB** (ca. 1960 MB tilgjengelig)                                                                                                                                          |
| Lagring | eMMC. `/data` er ca. 3,5 GB                                                                                                                                                  |
| Android | 8.1 (API 27)                                                                                                                                                                 |
| ABI     | arm64-v8a                                                                                                                                                                    |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32-koordinator, se [Zigbee-gateway](/nb/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Ingen NFC, IR, Ethernet eller mobilnett. |
| Lyd     | Innebygd **mikrofon** og **høyttaler**. Mikrofonen fungerer med [taleassistenten](/nb/manage/voice-assistant/)                                                               |
| Lansert | Rundt 14. august 2024 (anslag, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                               |

NSPanel Pro-serien ligger **i nedre ende av ytelsesskalaen** for paneler med full støtte. Se [hva du kan forvente av dashbordet ditt](/nb/hardware/panels/sonoff/#performance-expectations) og [ytelsessammenligningen](/nb/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Sjekk hvilken modell du har

Kjør `adb shell getprop ro.product.version`. På en 120P begynner svaret med `NSPanel120P_`. Se bort fra `ro.product.model` og `ro.product.device`, siden 86P rapporterer samme verdi, `px30_evb`.

<a id="firmware-differences"></a>

## Forskjeller i fastvaren

- **Nærhet:** Med fastvare 4.x rapporterer sensoren bare nær eller fjern. Se [Sensorer](/nb/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Komplett ROM:** Bare **4.0.12** er oppført som komplett ROM på [fastvaresiden](/nb/hardware/firmware/nspanel-pro/). De andre versjonene der er delvise oppdateringer (diff) eller rene appoppdateringer.

<a id="also-sold-as"></a>

## Selges også som

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. 86P selges også som Gen1. [NSPanel Pro Gen2](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) og kretskortene Tuya S6E og T6E er annen maskinvare.
