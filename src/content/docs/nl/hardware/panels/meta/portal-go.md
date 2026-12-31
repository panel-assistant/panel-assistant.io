---
title: Meta Portal Go
description: Wat je kunt verwachten als je Panel Assistant gebruikt op de Meta Portal Go, de 10,1-inch Portal uit 2021 met een accu. Nog niet getest.
vendor: Meta
model: Portal Go
soc: Niet gepubliceerd
android: '10'
screen: 10,1 inch, 1280 × 800
support: Niet getest
root: Geen root nodig; naar verwachting volstaat de ADB-schakelaar van Meta
webview_ships_with: 'Voor dit model niet vastgesteld'
webview_can_reach: 'Niet vastgesteld. De firmware accepteert alleen de WebView van Meta, dus alleen Meta kan de versie verhogen. Dit blijkt uit de firmware en is nog niet op een toestel gecontroleerd'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Niet getest:** Panel Assistant heeft nog op geen enkele Portal Go gedraaid. De links hieronder verwijzen naar instructies voor de [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/), het model dat we hebben getest. De meeste instructies zijn waarschijnlijk ook hier van toepassing, omdat beide modellen dezelfde software van Meta op Android 10 draaien.

Twee dingen kunnen op de Portal Go anders zijn:

- **In versies vóór 1.1.0-rc2 kunnen app-updates worden geweigerd.** Op toestellen met de codenaam `terry` schakelen eerdere versies de appcontrole van Meta, de schermbeveiliging en de balk voor omhoog vegen niet uit. Volgens onderzoek uit de community hoort die codenaam bij dit model.
- **Terugzetten naar de fabrieksinstellingen werkt mogelijk niet.** De eerste stap is de stroom loskoppelen en dit model heeft een accu. Bij het terugzetten wordt alles gewist. Om het toestel opnieuw in te stellen, moet je je bij Meta aanmelden.

<a id="setup"></a>

## Instellen

1. Lees [Voordat je koopt](/nl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Je moet aangemeld blijven met je Meta-account, anders kun je ADB mogelijk niet meer inschakelen.
2. [Schakel ADB in](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb) zodat je de app vanaf je computer via een USB-C-datakabel kunt installeren. De USB-C-poort zit achter een rubberen klepje.
3. [Installeer Panel Assistant](/nl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optioneel: schakel **USB-ADB ingeschakeld houden** in op de pagina **Configureren** van het paneel, bij de geavanceerde instellingen onder **Systeem**. Na een herstart kan deze optie USB-foutopsporing weer inschakelen, maar foutopsporing via het netwerk niet.

Zie ook [wat werkt](/nl/hardware/panels/meta/portal-10-gen2/#what-works), [huidige beperkingen](/nl/hardware/panels/meta/portal-10-gen2/#current-limitations), [updates](/nl/hardware/panels/meta/portal-10-gen2/#updates), [privacy](/nl/hardware/panels/meta/portal-10-gen2/#privacy) en [terugzetten naar de fabrieksinstellingen](/nl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Camera, spraak en accu

Geen van deze functies is op een Portal Go gecontroleerd.

- **Camera en spraakassistent:** beide staan in het begin uit. Je kunt ze inschakelen onder **Configureren** als Android een camera en een microfoon meldt.
- **Accu:** Home Assistant krijgt naar verwachting sensoren voor batterijniveau, batterijstatus, batterijtemperatuur en batterijconditie, plus de binaire sensor **Externe voeding aangesloten**. Hiervoor heb je Panel Assistant 1.1 nodig en een paneel dat `terry` doorgeeft.

Heb je een Portal Go? [Geef dan door](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [welke codenaam het toestel meldt](/nl/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|             | Portal Go                                        |
| ----------- | ------------------------------------------------ |
| Scherm      | 10,1 inch, 1280×800                              |
| SoC         | Niet gepubliceerd                                |
| Camera      | 12 MP ultragroothoek                             |
| Audio       | Vier microfoons, twee luidsprekers en een woofer |
| Voeding     | Accu van 44 Wh, laadstation                      |
| Android     | 10                                               |
| Uitgebracht | 2021                                             |

## Firmware

[Builds en downloads voor de Portal Go](/nl/hardware/firmware/builds/meta-portal-go/).

Volgens onderzoek uit de community is `terry` met firmware `5051355900018050` en kernel `4.9.227-perf+` getest op CVE-2026-43499. Panel Assistant heeft deze kwetsbaarheid niet nodig, maakt er geen gebruik van en heeft deze niet getest. Zie [de beveiligingsnotitie](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Bronnen

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) en [technische specificaties van Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): scherm, camera, audio en accu.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-versie, ADB en USB-C-poort.
