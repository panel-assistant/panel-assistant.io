---
title: Meta Portal Mini
description: Lees hoe je Panel Assistant instelt op de nog niet geteste Meta Portal Mini van 8 inch en bekijk de hardwaregegevens.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 inch, 1280 × 800
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Niet vastgesteld. De firmware accepteert alleen de WebView van Meta, dus alleen Meta kan de versie verhogen. Dit blijkt uit de firmware en is nog niet op een apparaat gecontroleerd'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Niet getest.** Panel Assistant is nog op geen enkele Portal Mini gebruikt.

Volg de stappen voor de [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/). Naar verwachting werken ze ook op dit model.

<a id="set-it-up"></a>

## Instellen

1. Lees [Voordat je koopt](/nl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Je moet aangemeld blijven bij je Facebook-account, anders kun je ADB mogelijk niet meer inschakelen.
2. [Schakel ADB in](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-foutopsporing). Standaard staat ADB na een herstart weer uit.
3. [Installeer Panel Assistant](/nl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). **Zoom (%)** staat op een Portal Mini standaard op 100, niet op 85. Pas dit alleen aan als het dashboard er niet goed uitziet.
4. Optioneel: schakel in de paneel-app de instelling **USB-ADB ingeschakeld houden** in. Na een herstart kan de app USB-foutopsporing weer inschakelen, maar geen netwerkfoutopsporing.

Voor gewone [updates](/nl/hardware/panels/meta/portal-10-gen2/#updates) heb je geen USB- of netwerkfoutopsporing nodig.

Bekijk daarna [wat werkt](/nl/hardware/panels/meta/portal-10-gen2/#what-works), de [huidige beperkingen](/nl/hardware/panels/meta/portal-10-gen2/#current-limitations) en [privacy](/nl/hardware/panels/meta/portal-10-gen2/#privacy).

Gebruik [fabrieksinstellingen herstellen](/nl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) alleen als laatste redmiddel. Hiermee wis je alles, ook de paneel-app en de bijbehorende instellingen. Om het apparaat opnieuw in te stellen, moet je je bij Meta aanmelden.

Volgens één eigenaar meldt de Portal Mini zich als `omni`. Daardoor krijgt het apparaat het [profiel voor de Meta Portal-serie](/nl/hardware/panels/meta/#how-to-tell-which-model-you-have). Heb je een Portal Mini, [geef dan de codenaam van je apparaat door](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|              | Portal Mini                                                 |
| ------------ | ----------------------------------------------------------- |
| Scherm       | 8 inch, 1280×800                                            |
| SoC          | Qualcomm QCS605                                             |
| RAM          | 3 GB LPDDR4X                                                |
| Opslag       | 8 GB                                                        |
| Android      | 10                                                          |
| Audio        | Luidspreker; aanwezigheid van microfoons niet bevestigd     |
| Verbindingen | Wi-Fi 5, Bluetooth 5.0, USB-C achter het luidsprekerrooster |
| Uitgebracht  | 2019                                                        |

## Firmware

Je vindt de builds in de [firmwarecatalogus voor de Portal Mini](/nl/hardware/firmware/builds/meta-portal-mini-8/).

Volgens onderzoek van de community is [CVE-2026-43499](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) getest op firmware `3051355900018050`. Panel Assistant heeft deze exploit niet nodig en heeft hem niet getest.

<a id="sources"></a>

## Bronnen

- [TechInsights, demontage van de Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): de QCS605-processor.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): scherm, geheugen, opslag, Android-versie, verbindingen en jaar van uitgave.
