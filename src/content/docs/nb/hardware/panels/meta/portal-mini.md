---
title: Meta Portal Mini
description: Maskinvareopplysninger om Meta Portal Mini, en 8-tommers Portal av andre generasjon med samme Qualcomm QCS605-plattform som den målte Portal 10" (2. generasjon), og hva du kan forvente av Panel Assistant.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fabrikkfastvarens begrensning til Metas egen WebView er bekreftet på Portal 10" (2. generasjon), ikke på denne modellen.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Ingen Portal Mini er kjørt med Panel Assistant ennå. Én eier rapporterer at den identifiserer seg som `omni`, samme Android-plattform som [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/). Den får da serieprofilen for Meta Portal.
:::

Portal Mini er den minste Portal-modellen av andre generasjon, med en skjerm på 8 tommer. En publisert demontering identifiserer samme Qualcomm **QCS605**-prosessor som vi målte i 10" (2. generasjon), og like mye minne. Bortsett fra skjermen forventes den derfor å oppføre seg som den modellen.

|            | Portal Mini                                         | Portal 10" (2. generasjon), målt |
| ---------- | --------------------------------------------------- | -------------------------------- |
| Skjerm     | 8 tommer, 1280×800                                  | 10,1 tommer, 1280×800            |
| SoC        | Qualcomm QCS605 (demontering fra TechInsights)      | Qualcomm QCS605                  |
| RAM        | 3 GB LPDDR4X                                        | Ca. 3 GB                         |
| Lagring    | 8 GB                                                | 6,7 GB til apper og data         |
| Android    | 10                                                  | 10                               |
| Tilkobling | Wi-Fi 5, Bluetooth 5.0, USB-C bak høyttalergitteret | Wi-Fi, Bluetooth LE, USB-C       |
| Lansert    | 2019                                                | 2019                             |

<a id="setup-and-use"></a>

## Oppsett og bruk

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/nb/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Dette er ikke sjekket på denne modellen. Les de aktuelle avsnittene på den siden:

- [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) omtaler Meta-kontoen som må forbli pålogget, og at ADB ikke forblir aktivert etter omstart.
- [Slå på ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb) og [installer Panel Assistant](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Hva som fungerer](/nb/hardware/panels/meta/portal-10-gen2/#what-works) og [gjeldende begrensninger](/nb/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Oppdateringer](/nb/hardware/panels/meta/portal-10-gen2/#updates), [personvern](/nb/hardware/panels/meta/portal-10-gen2/#privacy) og [tilbakestilling til fabrikkinnstillinger](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Ved første oppstart velger panelappen profil ut fra opplysningene enheten selv rapporterer. Se [hvordan panelappen gjenkjenner en Portal](/nb/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest nyttige en eier kan [sende inn](https://github.com/panel-assistant/android/issues), er kodenavnet enheten rapporterer.

<a id="firmware"></a>

## Fastvare

Brukernes undersøkelser rapporterer at Portal Mini med `omni`, fastvare `3051355900018050` og kjerne `4.9.227-perf+` er testet for CVE-2026-43499. Se [sikkerhetsmerknaden og merknaden om oppsett på seriesiden](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordeler, begrensninger og kilden. Panel Assistant har ikke testet utnyttelsen uavhengig.

Se [fastvarekatalogen for Portal Mini](/nb/hardware/firmware/builds/meta-portal-mini-8/) for indekserte bygg, Metas opprinnelige nedlastingsadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [TechInsights, demontering av Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) identifiserer QCS605-prosessoren.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) oppgir skjerm, minne, lagring, Android-versjon, tilkobling og lansering.
