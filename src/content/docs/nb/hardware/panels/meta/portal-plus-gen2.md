---
title: Meta Portal+ (2. generasjon)
description: Maskinvareopplysninger og lenker til oppsett for Meta Portal+ (2. generasjon), 14-tommersmodellen fra 2021, som ikke er testet med Panel Assistant.
vendor: Meta
model: Portal+ (2. generasjon)
soc: Ikke offentliggjort
android: '10'
screen: 14 tommer, 2160 × 1440
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fastvaren godtar bare Metas egen WebView, så bare Meta kan oppgradere den. Dette fremgår av fastvaren, men er ennå ikke bekreftet på en enhet.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. generasjon)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Ikke testet med Panel Assistant.**

Følg fremgangsmåten for [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/), som er testet. Den forventes å fungere her også, fordi begge modellene kjører samme Meta-programvare på Android 10.

<a id="setup-and-use"></a>

## Oppsett og bruk

1. Les [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-kontoen må forbli pålogget, og som standard slås ADB av ved omstart.
2. [Slå på ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installer Panel Assistant](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valgfritt med serieprofilen for Meta Portal: Slå på **Hold USB ADB på** på siden **Konfigurer** under avanserte innstillinger for **System**. Etter en omstart kan dette slå på USB-feilsøking igjen, men ikke nettverksfeilsøking.
5. [Send inn kodenavnet](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) som Portal-enheten din rapporterer. Vi har ikke selv sett et kodenavn fra denne modellen.

Appen [velger profil](/nb/hardware/panels/meta/#how-to-tell-which-model-you-have) automatisk. Hvis Portal+ rapporterer `cipher` eller `omni`, bruker appen serieprofilen for Meta Portal. Ellers bruker den den generiske profilen.

Brukere som har undersøkt denne modellen, oppgir `cipher` som kodenavn. Før 1.1.0-rc2 slår ikke Panel Assistant av Metas appkontroll på `cipher`, så appoppdateringer kan bli avvist.

Som en siste utvei forventes [tilbakestilling til fabrikkinnstillinger](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) for 10-tommersmodellen å fungere her også. Dette sletter alt, og du må logge på Meta-kontoen for å konfigurere enheten på nytt.

<a id="hardware"></a>

## Maskinvare

|            | Portal+ (2. generasjon)                                |
| ---------- | ------------------------------------------------------ |
| Skjerm     | 14 tommer, 2160×1440, liggende, stativ som kan vinkles |
| SoC        | Ikke offentliggjort                                    |
| Kamera     | 12 MP, 131° synsfelt                                   |
| Lyd        | Fire mikrofoner, to høyttalere og en subwoofer         |
| Personvern | Av-knapp for kamera og mikrofon, innebygd kameradeksel |
| Nettverk   | Tobånds Wi-Fi, Bluetooth 5.1                           |

Se [spesifikasjonene for 10-tommersmodellen](/nb/hardware/panels/meta/portal-10-gen2/#specifications) for å sammenligne. Den dreibare 15,6-tommersmodellen er [Portal+ (1. generasjon)](/nb/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Fastvare

[Fastvarekatalogen](/nb/hardware/firmware/builds/meta-portal-plus-gen2/) viser tilgjengelige bygg og nedlastinger.

Ifølge undersøkelser i brukermiljøet er fastvare `4051355900018050` med kjerne `4.9.227-perf+` testet som mål for CVE-2026-43499. Panel Assistant trenger ikke å utnytte sårbarheten, og vi har ikke testet dette. Se [begrensninger og kilde](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) og [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) beskriver skjermen, kameraet, personvernbryterne og radioene.
- [Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver Android-versjonen og ADB-fremgangsmåten.
