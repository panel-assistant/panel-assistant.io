---
title: Meta Portal Go
description: Maskinvareopplysninger om Meta Portal Go, den batteridrevne 10,1-tommers Portal-modellen fra 2021, og hva du kan forvente av Panel Assistant ut fra målingene på Portal 10" (2. generasjon).
vendor: Meta
model: Portal Go
soc: Ikke offentliggjort
android: '10'
screen: 10,1 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fabrikkfastvarens begrensning til Metas egen WebView er bekreftet på Portal 10" (2. generasjon), ikke på denne modellen.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Ingen Portal Go er kjørt med Panel Assistant ennå, og prosjektet har ikke sett hvilket Android-kodenavn enheten rapporterer. I Panel Assistant 1.1 har Portal Go en egen profil. Panelappen velger den når enheten oppgir `terry`, kodenavnet brukere har funnet for modellen. Profilen er ennå ikke bekreftet på en fysisk enhet og holder kameraet og mikrofonen avslått til de er sjekket på denne modellen. Profilen angir et batteri, så panelet gir Home Assistant sensorer for batterinivå, batteristatus, batteritemperatur og batteritilstand samt en binærsensor for tilkoblet ekstern strøm.
:::

Portal Go er den bærbare Portal-modellen fra 2021. Den har samme skjermstørrelse på 10,1 tommer og 1280×800 som 10" (2. generasjon), et batteri på 44 Wh og en ladestasjon. Som veggpanel vil den vanligvis stå i ladestasjonen. Det betyr først og fremst at batteriet holdes fulladet hvis panelet alltid er på. Metas ADB-dokumentasjon dekker modellen, som har USB-C-port bak et gummideksel.

|         | Portal Go                                          | Portal 10" (2. generasjon), målt |
| ------- | -------------------------------------------------- | -------------------------------- |
| Skjerm  | 10,1 tommer, 1280×800                              | 10,1 tommer, 1280×800            |
| SoC     | Ikke offentliggjort                                | Qualcomm QCS605                  |
| Kamera  | 12 MP ultravidvinkel                               | 13 MP-sensor                     |
| Lyd     | Fire mikrofoner, to høyttalere og en basshøyttaler | To mikrofoner, én høyttaler      |
| Strøm   | 44 Wh-batteri, ladestasjon                         | Strømadapter                     |
| Android | 10                                                 | 10                               |
| Lansert | 2021                                               | 2019                             |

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

Brukernes undersøkelser rapporterer at Portal Go med `terry`, fastvare `5051355900018050` og kjerne `4.9.227-perf+` er testet for CVE-2026-43499. Se [sikkerhetsmerknaden og merknaden om oppsett på seriesiden](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordeler, begrensninger og kilden. Panel Assistant har ikke testet utnyttelsen uavhengig.

Se [fastvarekatalogen for Portal Go](/nb/hardware/firmware/builds/meta-portal-go/) for indekserte bygg, Metas opprinnelige nedlastingsadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) og [Metas tekniske spesifikasjoner for Portal Go](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) beskriver skjermen, kameraet, lyden og batteriet.
- [Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver Android-versjonen, ADB-fremgangsmåten og USB-C-porten.
