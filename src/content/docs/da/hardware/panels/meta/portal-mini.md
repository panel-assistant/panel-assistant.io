---
title: 'Meta Portal Mini'
description: 'Hardwareoplysninger om Meta Portal Mini, en 8-tommers Portal af 2. generation på samme Qualcomm QCS605-platform som den målte Portal 10" (2. generation), og hvad du kan forvente af Panel Assistant.'
vendor: Meta
model: 'Portal Mini'
soc: 'Qualcomm QCS605'
android: '10'
screen: '8 tommer, 1280 × 800'
support: 'Ikke testet'
root: 'Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig'
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Begrænsningen til Metas egen WebView på fabriksfirmwaren er verificeret på Portal 10" (2. generation), ikke denne model'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: 'Portal Mini'
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Der er endnu ikke kørt Panel Assistant på nogen Portal Mini. En ejer rapporterer, at den identificerer sig som `omni`, samme Android-platform som [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/). I så fald får den profilen for Meta Portal-serien.
:::

Portal Mini er den mindste Portal af 2. generation med en skærm på 8 tommer. En offentliggjort adskillelse af enheden viser samme Qualcomm **QCS605**-processor og samme mængde hukommelse som på den testede 10" (2. generation). Derfor forventes den at fungere som den model bortset fra skærmen.

|             | Portal Mini                                         | Portal 10" (2. generation), målt |
| ----------- | --------------------------------------------------- | -------------------------------- |
| Skærm       | 8 tommer, 1280×800                                  | 10,1 tommer, 1280×800            |
| SoC         | Qualcomm QCS605 (adskilt af TechInsights)           | Qualcomm QCS605                  |
| RAM         | 3 GB LPDDR4X                                        | Ca. 3 GB                         |
| Lager       | 8 GB                                                | 6,7 GB til apps og data          |
| Android     | 10                                                  | 10                               |
| Tilslutning | Wi-Fi 5, Bluetooth 5.0, USB-C bag højttalergitteret | Wi-Fi, Bluetooth LE, USB-C       |
| Udgivet     | 2019                                                | 2019                             |

<a id="setup-and-use"></a>

## Opsætning og brug

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/da/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Det er ikke kontrolleret på denne model. Læs afsnittene på den side.

- [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) beskriver, hvorfor Meta-kontoen skal forblive logget ind, og hvorfor ADB skal slås til igen efter genstart.
- [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb) og [installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Det virker](/da/hardware/panels/meta/portal-10-gen2/#what-works) og [aktuelle begrænsninger](/da/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Opdateringer](/da/hardware/panels/meta/portal-10-gen2/#updates), [privatliv](/da/hardware/panels/meta/portal-10-gen2/#privacy) og [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Ved første opstart vælger panelappen en profil ud fra det, enheden rapporterer. Se [hvordan panelappen genkender en Portal](/da/hardware/panels/meta/#how-to-tell-which-model-you-have). Det mest nyttige, en ejer kan [indsende](https://github.com/panel-assistant/android/issues), er det enhedskodenavn, som modellen rapporterer.

<a id="firmware"></a>

## Firmware

I brugernes undersøgelser er Portal Mini rapporteret som afprøvet for CVE-2026-43499 med enhedskodenavnet `omni`, firmware `3051355900018050` og kerne `4.9.227-perf+`. Se [seriens afsnit om sikkerhed og opsætning](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordele, begrænsninger og kilden. Panel Assistant har ikke selv testet, om sårbarheden kan udnyttes.

Se [firmwarekataloget for Portal Mini](/da/hardware/firmware/builds/meta-portal-mini-8/) for indekserede builds, Metas oprindelige downloadadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [TechInsights' adskillelse af Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) viser QCS605-processoren.
- [Wikipedia om Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) beskriver skærm, hukommelse, lager, Android-version, tilslutning og udgivelse.
