---
title: Meta Portal Mini
description: Sådan konfigurerer du Panel Assistant på den endnu ikke testede Meta Portal Mini på 8 tommer. Se også oplysninger om hardwaren.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tommer, 1280 × 800
support: Ikke testet
root: Ingen root. Metas ADB-kontakt forventes at være tilstrækkelig
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået. Firmwaren accepterer kun Metas egen WebView, så kun Meta kan hæve versionen. Det fremgår af firmwaren, men er endnu ikke kontrolleret på en enhed'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ikke testet.** Der er endnu ikke kørt Panel Assistant på nogen Portal Mini.

Følg trinnene for [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/). De forventes også at virke her.

<a id="set-it-up"></a>

## Opsætning

1. Læs [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du skal forblive logget ind på din Facebook-konto, ellers kan du muligvis ikke slå ADB til igen.
2. [Slå ADB til](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-fejlfinding). Som standard slås ADB fra ved genstart.
3. [Installér Panel Assistant](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). **Zoom (%)** starter på 100 på en Portal Mini, ikke 85. Skift kun værdien, hvis dashboardet ser forkert ud.
4. Valgfrit: Aktivér indstillingen **Hold USB-ADB slået til** i panelappen. Efter en genstart kan den genaktivere USB-fejlfinding, men ikke netværksfejlfinding.

Almindelige [opdateringer](/da/hardware/panels/meta/portal-10-gen2/#updates) kræver hverken USB- eller netværksfejlfinding.

Se derefter [hvad der virker](/da/hardware/panels/meta/portal-10-gen2/#what-works), [aktuelle begrænsninger](/da/hardware/panels/meta/portal-10-gen2/#current-limitations) og [privatliv](/da/hardware/panels/meta/portal-10-gen2/#privacy).

Brug kun [nulstilling til fabriksindstillinger](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) som sidste udvej. Det sletter alt, også panelappen og dens indstillinger. Du skal logge ind hos Meta for at konfigurere enheden igen.

En ejer rapporterer, at Portal Mini identificerer sig som `omni` og derfor får [profilen for Meta Portal-serien](/da/hardware/panels/meta/#how-to-tell-which-model-you-have). Hvis du har en Portal Mini, må du gerne [indsende enhedens kodenavn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|             | Portal Mini                                         |
| ----------- | --------------------------------------------------- |
| Skærm       | 8 tommer, 1280×800                                  |
| SoC         | Qualcomm QCS605                                     |
| RAM         | 3 GB LPDDR4X                                        |
| Lager       | 8 GB                                                |
| Android     | 10                                                  |
| Lyd         | Højttaler, mikrofoner ikke bekræftet                |
| Tilslutning | Wi-Fi 5, Bluetooth 5.0, USB-C bag højttalergitteret |
| Udgivet     | 2019                                                |

## Firmware

Find firmwareversioner i [firmwarekataloget for Portal Mini](/da/hardware/firmware/builds/meta-portal-mini-8/).

Ifølge undersøgelser i fællesskabet er udnyttelsen af [CVE-2026-43499](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) afprøvet på firmware `3051355900018050`. Panel Assistant har hverken brug for denne metode eller testet den.

<a id="sources"></a>

## Kilder

- [TechInsights' adskillelse af Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) viser QCS605-processoren.
- [Wikipedia om Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) beskriver skærm, hukommelse, lager, Android-version, tilslutning og udgivelse.
