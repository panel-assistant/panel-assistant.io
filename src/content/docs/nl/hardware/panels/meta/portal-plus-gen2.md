---
title: Meta Portal+ (2e generatie)
description: Hardwaregegevens en links voor het instellen van de Meta Portal+ (2e generatie), de 14-inch Portal uit 2021 die nog niet is getest met Panel Assistant.
vendor: Meta
model: Portal+ (2e gen.)
soc: Niet gepubliceerd
android: '10'
screen: 14 inch, 2160 × 1440
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Niet vastgesteld — de firmware accepteert alleen de WebView van Meta, dus alleen Meta kan de versie verhogen. Dit blijkt uit de firmware en is nog niet op een toestel gecontroleerd'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2e generatie)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Niet getest met Panel Assistant.**

Volg de stappen voor de geteste [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/). Naar verwachting gelden ze ook voor dit model, omdat beide dezelfde Meta-software op Android 10 gebruiken.

<a id="setup-and-use"></a>

## Instellen en gebruiken

1. Lees [Voordat je koopt](/nl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Je moet aangemeld blijven bij je Meta-account en standaard wordt ADB bij een herstart uitgeschakeld.
2. [Schakel ADB in](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installeer Panel Assistant](/nl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optioneel, met het profiel voor de Meta Portal-serie: ga naar **Configureren** en schakel bij de geavanceerde instellingen voor **Systeem** de optie **USB-ADB ingeschakeld houden** in. Na een herstart kan deze optie USB-foutopsporing weer inschakelen, maar foutopsporing via het netwerk niet.
5. [Stuur de codenaam door die je Portal meldt](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md). We hebben zelf nog geen codenaam van dit model gezien.

De app [kiest zelf het profiel](/nl/hardware/panels/meta/#how-to-tell-which-model-you-have). Als je Portal+ `cipher` of `omni` doorgeeft, gebruikt de app het profiel voor de Meta Portal-serie. Anders gebruikt de app het generieke profiel.

Onderzoek uit de community noemt `cipher` als codenaam voor dit model. In versies vóór 1.1.0-rc2 schakelt Panel Assistant de appcontrole van Meta op `cipher` niet uit, waardoor app-updates geweigerd kunnen worden.

Als laatste redmiddel werkt de procedure voor het [herstellen van de fabrieksinstellingen](/nl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) van het 10-inch model naar verwachting ook hier. Hiermee wis je alles. Om het toestel opnieuw in te stellen, moet je je bij Meta aanmelden.

## Hardware

|         | Portal+ (2e generatie)                                                            |
| ------- | --------------------------------------------------------------------------------- |
| Scherm  | 14 inch, 2160×1440, liggend, kantelbare standaard                                 |
| SoC     | Niet gepubliceerd                                                                 |
| Camera  | 12 MP, beeldhoek van 131°                                                         |
| Audio   | Vier microfoons, twee luidsprekers en een subwoofer                               |
| Privacy | Knop om camera en microfoon uit te schakelen, ingebouwde afdekking voor de camera |
| Netwerk | Dualband-wifi, Bluetooth 5.1                                                      |

Bekijk ter vergelijking de [specificaties van het 10-inch model](/nl/hardware/panels/meta/portal-10-gen2/#specifications). Het draaibare model van 15,6 inch is de [Portal+ (1e generatie)](/nl/hardware/panels/meta/portal-gen1/).

## Firmware

In de [firmwarecatalogus](/nl/hardware/firmware/builds/meta-portal-plus-gen2/) vind je builds en downloads.

Onderzoekers uit de community noemen firmware `4051355900018050` met kernel `4.9.227-perf+` als getest doelwit voor CVE-2026-43499. Panel Assistant heeft dit niet nodig en we hebben het zelf niet getest. Zie [de beperkingen en de bron](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Bronnen

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) en [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): scherm, camera, privacyfuncties en draadloze verbindingen.
- [Meta for Developers: Portal instellen voor Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-versie en ADB-procedure.
