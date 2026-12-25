---
title: Meta Portal Mini
description: Konfigurera Panel Assistant på Meta Portal Mini med 8-tumsskärm och se enhetens hårdvarufakta. Modellen är otestad.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tum, 1280 × 800
support: Otestad
root: Ingen rootåtkomst krävs. Metas ADB-reglage förväntas räcka.
webview_ships_with: 'Inte fastställt för den här modellen'
webview_can_reach: 'Inte fastställt. Firmwaren godtar bara Metas egen WebView, så bara Meta kan höja versionen. Det framgår av firmwaren men har ännu inte kontrollerats på en enhet.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

**Otestad.** Panel Assistant har ännu inte körts på någon Portal Mini.

Följ stegen för [Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/). De förväntas fungera även här.

<a id="set-it-up"></a>

## Konfigurera enheten

1. Läs [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du måste vara inloggad på ditt Facebook-konto hela tiden, annars kanske du inte kan aktivera ADB igen.
2. [Aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-felsökning). Som standard stängs ADB av vid omstart.
3. [Installera Panel Assistant](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Standardvärdet för **Zoom (%)** på Portal Mini är 100, inte 85. Ändra bara värdet om instrumentpanelen ser fel ut.
4. Valfritt: aktivera inställningen **Håll USB-ADB aktiverat** i panelappen. Efter en omstart kan den återaktivera USB-felsökning men inte nätverksfelsökning.

Vanliga [uppdateringar](/sv/hardware/panels/meta/portal-10-gen2/#updates) kräver varken USB-felsökning eller nätverksfelsökning.

Läs sedan om [vad som fungerar](/sv/hardware/panels/meta/portal-10-gen2/#what-works), [aktuella begränsningar](/sv/hardware/panels/meta/portal-10-gen2/#current-limitations) och [integritet](/sv/hardware/panels/meta/portal-10-gen2/#privacy).

Gör bara en [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) som en sista utväg. Den raderar allt, inklusive panelappen och dess inställningar. Du måste logga in hos Meta för att konfigurera enheten igen.

En ägare uppger att Portal Mini identifierar sig som `omni` och därför får [den gemensamma profilen för Meta Portal](/sv/hardware/panels/meta/#how-to-tell-which-model-you-have). Om du har en Portal Mini får du gärna [rapportera enhetens kodnamn](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Hårdvara

|              | Portal Mini                                         |
| ------------ | --------------------------------------------------- |
| Skärm        | 8 tum, 1280×800                                     |
| SoC          | Qualcomm QCS605                                     |
| RAM          | 3 GB LPDDR4X                                        |
| Lagring      | 8 GB                                                |
| Android      | 10                                                  |
| Ljud         | Högtalare, mikrofoner inte bekräftade               |
| Anslutningar | Wi-Fi 5, Bluetooth 5.0, USB-C bakom högtalargallret |
| Lansering    | 2019                                                |

## Firmware

Du hittar byggen i [firmwarekatalogen för Portal Mini](/sv/hardware/firmware/builds/meta-portal-mini-8/).

Enligt en undersökning från användargemenskapen har [CVE-2026-43499](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) testats på firmware `3051355900018050`. Panel Assistant behöver inte den här exploiten och har inte testat den.

<a id="sources"></a>

## Källor

- [TechInsights demontering av Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) för QCS605-processorn.
- [Wikipedia om Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) för skärm, minne, lagring, Android-version, anslutningar och lansering.
