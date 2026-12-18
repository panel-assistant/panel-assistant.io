---
title: Meta Portal+ (2. generasjon)
description: Maskinvareopplysninger om Meta Portal+ (2. generasjon), 14-tommersmodellen fra 2021, og hva du kan forvente av Panel Assistant ut fra målingene på Portal 10" (2. generasjon).
vendor: Meta
model: Portal+ (2. generasjon)
soc: Ikke offentliggjort
android: '10'
screen: 14 tommer, 2160 × 1440
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fabrikkfastvarens begrensning til Metas egen WebView er bekreftet på Portal 10" (2. generasjon), ikke på denne modellen.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. generasjon)
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ikke testet.** Ingen Portal+ (2. generasjon) er kjørt med Panel Assistant ennå, og vi har ikke sett hvilket Android-kodenavn enheten rapporterer. Panelappen velger serieprofilen for Meta Portal hvis enheten oppgir `cipher`, kodenavnet brukere har funnet for denne modellen, eller `omni`. Ellers bruker den den generiske profilen.
:::

Portal+ (2. generasjon) er Portal-modellen med stor skjerm fra 2021. Den har en 14-tommers liggende skjerm på et stativ som kan vinkles. Den erstatter den dreibare 15,6-tommers [Portal+ (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/). Meta har ikke offentliggjort hvilken prosessor den bruker. Den kjører samme Portal-programvare for Android 10 som 10" (2. generasjon). Forskjellene som har betydning som veggpanel, er den større og skarpere skjermen og kameraet.

|            | Portal+ (2. generasjon)                                | Portal 10" (2. generasjon), målt |
| ---------- | ------------------------------------------------------ | -------------------------------- |
| Skjerm     | 14 tommer, 2160×1440, liggende, stativ som kan vinkles | 10,1 tommer, 1280×800            |
| SoC        | Ikke offentliggjort                                    | Qualcomm QCS605                  |
| Kamera     | 12 MP, 131° synsfelt                                   | 13 MP-sensor                     |
| Personvern | Av-knapp for kamera og mikrofon, innebygd kameradeksel | Skyvebryter med tre posisjoner   |
| Nettverk   | Tobånds Wi-Fi, Bluetooth 5.1                           | Wi-Fi, Bluetooth LE              |
| Android    | 10                                                     | 10                               |
| Lansert    | 2021                                                   | 2019                             |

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

Brukernes undersøkelser rapporterer at Portal+ (2. generasjon) med `cipher`, fastvare `4051355900018050` og kjerne `4.9.227-perf+` er testet for CVE-2026-43499. Se [sikkerhetsmerknaden og merknaden om oppsett på seriesiden](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordeler, begrensninger og kilden. Panel Assistant har ikke testet utnyttelsen uavhengig.

Se [fastvarekatalogen for Portal+ (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-plus-gen2/) for indekserte bygg, Metas opprinnelige nedlastingsadresser og kopier i Internet Archive.

<a id="sources"></a>

## Kilder

- [Test fra Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) og [test fra Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) beskriver skjermen, kameraet, personvernbryterne og radioene.
- [Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver Android-versjonen og ADB-fremgangsmåten.
