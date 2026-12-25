---
title: Meta Portal Mini
description: Slik setter du opp Panel Assistant på Meta Portal Mini med 8-tommers skjerm. Se maskinvareopplysningene for denne modellen, som ennå ikke er testet.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-bryter forventes å være tilstrekkelig.
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått. Fastvaren godtar bare Metas egen WebView, så bare Meta kan øke versjonsnummeret. Dette fremgår av fastvaren, men er ennå ikke sjekket på en enhet.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ikke testet.** Ingen har kjørt Panel Assistant på en Portal Mini ennå.

Følg trinnene for [Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/). De forventes å fungere her også.

<a id="set-it-up"></a>

## Slik setter du den opp

1. Les [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du må forbli pålogget Facebook-kontoen din, ellers kan du miste muligheten til å slå på ADB igjen.
2. [Slå på ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-feilsøking). Som standard slås ADB av ved omstart.
3. [Installer Panel Assistant](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). **Zoom (%)** er som standard satt til 100 på Portal Mini, ikke 85. Endre verdien bare hvis dashbordet ser feil ut.
4. Valgfritt: Slå på innstillingen **Hold USB-ADB på** i panelappen. Etter en omstart kan den slå på USB-feilsøking igjen, men ikke nettverksfeilsøking.

Vanlige [oppdateringer](/nb/hardware/panels/meta/portal-10-gen2/#updates) krever verken USB-feilsøking eller nettverksfeilsøking.

Se deretter [hva som fungerer](/nb/hardware/panels/meta/portal-10-gen2/#what-works), [gjeldende begrensninger](/nb/hardware/panels/meta/portal-10-gen2/#current-limitations) og [personvern](/nb/hardware/panels/meta/portal-10-gen2/#privacy).

Bruk [tilbakestilling til fabrikkinnstillinger](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) bare som en siste utvei. Det sletter alt, inkludert panelappen og innstillingene. Du må logge på hos Meta for å sette opp enheten på nytt.

Én eier rapporterer at Portal Mini identifiserer seg som `omni` og derfor får [serieprofilen for Meta Portal](/nb/hardware/panels/meta/#how-to-tell-which-model-you-have). Hvis du har en Portal Mini, kan du gjerne [sende inn enhetens kodenavn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Maskinvare

|            | Portal Mini                                         |
| ---------- | --------------------------------------------------- |
| Skjerm     | 8 tommer, 1280×800                                  |
| SoC        | Qualcomm QCS605                                     |
| RAM        | 3 GB LPDDR4X                                        |
| Lagring    | 8 GB                                                |
| Android    | 10                                                  |
| Lyd        | Høyttaler, mikrofoner ikke bekreftet                |
| Tilkobling | Wi-Fi 5, Bluetooth 5.0, USB-C bak høyttalergitteret |
| Lansert    | 2019                                                |

<a id="firmware"></a>

## Fastvare

Du finner fastvareversjoner i [fastvarekatalogen for Portal Mini](/nb/hardware/firmware/builds/meta-portal-mini-8/).

Ifølge undersøkelser i brukermiljøet er utnyttelse av [CVE-2026-43499](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) testet på fastvare `3051355900018050`. Panel Assistant trenger ikke å utnytte denne sårbarheten og har ikke testet metoden.

<a id="sources"></a>

## Kilder

- [TechInsights, demontering av Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) identifiserer QCS605-prosessoren.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) gir opplysninger om skjerm, minne, lagring, Android-versjon, tilkobling og lansering.
