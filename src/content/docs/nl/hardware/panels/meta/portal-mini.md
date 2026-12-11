---
title: Meta Portal Mini
description: Hardwaregegevens van de Meta Portal Mini, een 8-inch Portal van de 2e generatie op hetzelfde Qualcomm QCS605-platform als de gemeten Portal 10 inch (2e generatie), en wat je kunt verwachten als je er Panel Assistant op gebruikt.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 inch, 1280 × 800
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Voor dit model niet vastgesteld. Dat de standaardfirmware alleen Meta als WebView-aanbieder toestaat, is bevestigd op de Portal 10 inch (2e generatie).'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Niet getest.** Panel Assistant is nog op geen enkele Portal Mini gebruikt. Volgens één eigenaar meldt het apparaat zich als `omni`, hetzelfde Android-platform als de [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/). Daardoor krijgt het apparaat het profiel voor de Meta Portal-serie.
:::

De Portal Mini is met zijn 8-inch scherm het kleinste model uit de 2e generatie. Een gepubliceerde demontagebeschrijving noemt dezelfde Qualcomm **QCS605**-processor als in de gemeten Portal 10" (2e generatie) en evenveel geheugen. Afgezien van het scherm zal de Mini zich naar verwachting dan ook hetzelfde gedragen.

|              | Portal Mini                                                 | Portal 10" (2e generatie), gemeten |
| ------------ | ----------------------------------------------------------- | ---------------------------------- |
| Scherm       | 8 inch, 1280×800                                            | 10,1 inch, 1280×800                |
| SoC          | Qualcomm QCS605 (demontage door TechInsights)               | Qualcomm QCS605                    |
| RAM          | 3 GB LPDDR4X                                                | Ongeveer 3 GB                      |
| Opslag       | 8 GB                                                        | 6,7 GB voor apps en gegevens       |
| Android      | 10                                                          | 10                                 |
| Verbindingen | Wi-Fi 5, Bluetooth 5.0, USB-C achter het luidsprekerrooster | Wi-Fi, Bluetooth LE, USB-C         |
| Uitgebracht  | 2019                                                        | 2019                               |

## Installatie en gebruik

Alles hieronder is gemeten op de [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/). Naar verwachting geldt het ook voor de Mini, die dezelfde Meta-software op hetzelfde Android 10-platform gebruikt. Op de Mini is dit nog niet gecontroleerd. Lees de volgende onderdelen op die pagina:

- [Voordat je koopt](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop): je moet aangemeld blijven bij je Meta-account en ADB na een herstart weer inschakelen.
- [ADB inschakelen](/nl/hardware/panels/meta/portal-10-gen2/#adb-inschakelen) en [Panel Assistant installeren](/nl/hardware/panels/meta/portal-10-gen2/#panel-assistant-installeren).
- [Wat werkt](/nl/hardware/panels/meta/portal-10-gen2/#wat-werkt) en [huidige beperkingen](/nl/hardware/panels/meta/portal-10-gen2/#huidige-beperkingen).
- [Updates](/nl/hardware/panels/meta/portal-10-gen2/#updates), [privacy](/nl/hardware/panels/meta/portal-10-gen2/#privacy) en [fabrieksinstellingen herstellen](/nl/hardware/panels/meta/portal-10-gen2/#herstel-fabrieksinstellingen).

Bij de eerste start kiest de paneel-app een profiel op basis van wat de Portal over zichzelf meldt. Lees [hoe de paneel-app een Portal herkent](/nl/hardware/panels/meta/#how-to-tell-which-model-you-have). Het nuttigste gegeven dat een eigenaar kan [doorgeven](https://github.com/panel-assistant/android/issues), is de apparaatcodenaam die dit model meldt.

## Firmware

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

De [firmwarecatalogus voor de Portal Mini](/nl/hardware/firmware/builds/meta-portal-mini-8/) bevat een overzicht van builds, de oorspronkelijke downloadlinks van Meta en kopieën in het Internet Archive.

## Bronnen

- [TechInsights, demontage van de Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): de QCS605-processor.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): scherm, geheugen, opslag, Android-versie, verbindingen en jaar van uitgave.
