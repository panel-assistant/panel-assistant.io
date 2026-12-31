---
title: Shelly Wall Display X2i
description: Stel de Shelly Wall Display X2i in met Panel Assistant en bekijk wat er werkt op dit paneel van 6,9 inch met Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 inch, 1440 × 720
support: Volledig
root: 'Geen root nodig. Voor het instellen is USB-foutopsporing nodig. Hoe je die ontgrendelt, hangt af van de firmware'
webview_ships_with: 'Chromium 131.0.6778.200 op firmware 2.5.4'
webview_can_reach: 'Chromium 131 — bij metingen vóór firmware 2.8.5 was alleen de provider van de fabrikant beschikbaar. Er was geen nieuwere door Shelly ondertekende provider. Vanaf 2.8.5 kan de eigenaar zelf een WebView kiezen. De providers daarvan zijn niet op deze X2i geverifieerd. Chromium 131 krijgt geen beveiligingsupdates meer van het Chromium-project'
released: '2025-12 (geschat)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Blijf op firmware 2.8.5 of eerder]
**Werk je X2i voorlopig niet bij naar firmware 2.8.6 of hoger.** In versie 2.8.6 en 2.8.7 vervangt Shelly's launcher, de eigen startscherm-app van Shelly, Panel Assistant als startscherm. Je kunt deze updates niet terugdraaien via Instellingen en de X2i weigert oudere firmwareversies te installeren.

Zie de [firmwarewaarschuwing](/nl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Panel Assistant installeren

1. [Ontgrendel de ontwikkelaarsmodus](#unlocking-developer-mode) en schakel USB-foutopsporing in. Als je het paneel op een bureau instelt, kan de USB-kabel uit stap 2 het van stroom voorzien. Je hebt dan geen netspanning nodig.
2. Sluit het paneel aan op je computer met een **USB-A-naar-USB-C-kabel** die gegevens kan overdragen. Een USB-C-naar-USB-C-kabel werkt niet.
3. Start het [USB-installatieprogramma](/nl/install/install-over-usb/) vanuit Home Assistant. Als het paneel vraagt om een sleutel van de computer te accepteren, accepteer die dan.
4. Maak verbinding met wifi zodra het installatieprogramma de wifi-instellingen op het paneel opent. Gebeurt dat niet of sla je deze stap over, gebruik dan later **Netwerkinstellingen** op het paneel.
5. Als het paneel je vraagt een startscherm-app te kiezen, volg dan de aanwijzing op het scherm.
6. Maak de handbewegingen waar tijdens het instellen om wordt gevraagd. Zo leert het paneel herkennen wanneer iemand in de buurt is.

Als het installatieprogramma het paneel niet kan vinden, [probeer dan een andere kabel](/nl/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Vanaf versie 1.0 stelt Panel Assistant de weergavegrootte en tekstgrootte in. Ook schakelt het de kleine Shelly-bediening uit die boven elke app verschijnt.

Om Shelly's eigen app te openen, maak je de navigatiebalk zichtbaar en laat je **Launcher-app** onder **Configureren** op de automatische keuze staan. Open vervolgens **Launcher** en kies Shelly's app als die in de lijst staat.

<a id="unlocking-developer-mode"></a>

## Ontwikkelaarsmodus ontgrendelen

Deze verborgen ontgrendelingsmethode werkte op eerdere firmwareversies, waaronder 2.5.4. Een [eigenaar meldt dat de methode op 2.8.4 niet meer werkt](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Open **Instellingen → Algemeen → Over apparaat**.
2. Tik in de onderstaande volgorde op de **waarden** rechts in deze twee rijen. Tik in een gelijkmatig tempo, want als je een paar seconden niet tikt, verschijnt het startscherm weer.

   > **Firmwareversie:**, **Hardwarerevisie:**, **Firmwareversie:**, **Firmwareversie:**, **Hardwarerevisie:**, **Firmwareversie:**, **Hardwarerevisie:**, **Hardwarerevisie:**

   ![Het scherm Over apparaat van de X2i. De kaart Hardware-informatie toont het serienummer, de apparaat-ID, de numerieke apparaat-ID en de hardwarerevisie. De eerste drie waarden zijn in deze schermafbeelding onzichtbaar gemaakt. De kaart Software-informatie eronder toont de firmwareversie, firmwaredatum, WebView en WebView-versie. In de rij Hardwarerevisie op de bovenste kaart en de rij Firmwareversie op de onderste kaart staat om de waarde rechts een doorgetrokken lijn en om het label links een onderbroken lijn. Onder de kaarten staan een schakelaar voor crashrapporten en een knop om op updates te controleren.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Als er niets opengaat, herhaal je dezelfde reeks op de twee **labels** met een onderbroken lijn eromheen.
4. Schakel USB-foutopsporing in onder **Ontwikkelaarsopties**. Deze opties staan nu in Instellingen.

Als het ontgrendelen niet lukt, vraag Shelly dan hoe je de ontwikkelaarsmodus voor jouw exacte model en firmwareversie ontgrendelt. We kennen geen manier om ADB via het netwerk zonder computer in te schakelen. Voor de eerste installatie heb je dus USB nodig.

<a id="screen-off-and-waking"></a>

## Scherm uitschakelen en wekken

Vanaf Panel Assistant 1.0 kan de paneel-app de achtergrondverlichting volledig uitschakelen zonder root. Zo wek je het scherm:

- **Aanraken:** raak het scherm één keer aan.
- **Naderen:** zwaai of loop naar het paneel toe. Hiervoor moet je tijdens het instellen de handbewegingen hebben gemaakt.
- **Home Assistant:** zet het scherm handmatig of vanuit een automatisering aan.

Vanaf 1.1.0-rc2 gebruikt het paneel in plaats daarvan de schermtime-out of schermvergrendeling van Android als de wachtwoordbeveiliging van Shelly aanstaat. Als geen van beide werkt, kan het paneel het scherm alleen dimmen.

Met een Shelly-wachtwoord ingesteld werd ons paneel niet wakker van een gesimuleerde tik. Een echte aanraking hebben we niet getest. Nadat we het wachtwoord hadden verwijderd, kon Home Assistant het scherm weer inschakelen.

<a id="relays"></a>

## Relais

Vanaf versie 1.0.1 van de paneel-app kan Panel Assistant de relais in de voedingsvoet zonder root schakelen. Dit werkte op de X2i die we hebben getest. De relaisbediening verschijnt in Home Assistant als het profiel en de firmware van het paneel die ondersteunen.

- **De relais werken niet als het paneel via USB wordt gevoed.** Ze hebben netspanning via de voedingsvoet nodig.
- Een firmware-update van Shelly kan de relaisbediening blokkeren.
- Vanaf 1.1.0-rc2 schakelt een drukknop op de SW-aansluiting Relais 1 in of uit, ook zonder Home Assistant. Met Shelly-firmware 2.8.6 of nieuwer werkt dit alleen als het scherm aanstaat. Je kunt dit niet uitschakelen.

<a id="what-this-panel-does-not-have"></a>

## Wat dit paneel niet heeft

- **Recente apps:** de firmware heeft geen taakwisselaar.
- **Hardware:** geen camera, temperatuur- of luchtvochtigheidssensor of fysieke knoppen.
- **Root:** de standaardfirmware biedt geen ondersteunde manier om root te krijgen. Herstarten vanuit de paneel-app vereist root.

Via de toegankelijkheidsservice kun je zonder root schermafbeeldingen maken en op afstand tikken. Of je op afstand kunt tikken, hangt ook af van je beveiligingsinstellingen.

De rootmethode van de community wijzigt de opstartpartitie en we hebben geen geverifieerde image om die te herstellen. Schrijf nooit de partitie `security` of `trust` van een ander exemplaar naar je paneel. Lees de [Shelly-opmerkingen over firmwareback-ups](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes) voordat je een partitie kopieert.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware en waarom de meegeleverde versie ertoe doet

Deze resultaten komen van één X2i die met firmware 2.5.4 werd geleverd.

| Firmware                 | Wat we op dat paneel hebben vastgesteld                                                                                                                                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                    | Geen apparaateigenaar of apparaatbeheerder                                                                                                                                                                                                           |
| 2.7.4                    | Shelly's launcher krijgt in Android de rol van 'apparaateigenaar' en kan niet meer worden uitgeschakeld. De launcher legde andere apps geen beperkingen op. Panel Assistant bleef het startscherm en bleef draaien                                   |
| 2.8.2                    | Bij een app-update via Home Assistant bleven de instellingen en het startscherm behouden                                                                                                                                                             |
| 2.8.3                    | Een nieuwe installatie via het netwerk is voltooid. App-updates via Home Assistant zijn op deze versie niet getest                                                                                                                                   |
| 2.8.2 en 2.8.3           | Instellingen herstellen, de helderheid behouden na een herstart en het scherm uitschakelen (zonder Shelly-wachtwoord) werkten. Bij het herstellen worden de instellingen voor het dempen van de opstarttoon en voor ADB via het netwerk overgeslagen |
| 2.8.4 en 2.8.5           | Gedeeltelijk getest. Zie de [familiepagina](/nl/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                                                          |
| Beveiligingspakket 2.8.5 | Door deze aparte download vroeg het paneel om de sleutel van de computer op het scherm te accepteren. De standaardupdate naar 2.8.5 deed dat niet                                                                                                    |

Op 2.8.2 en 2.8.3 hebben we niet getest of een echte vingeraanraking het scherm wekt. Ook hebben we de nabijheids- en lichtsensoren niet doorgemeten.

Firmware 2.8.0 tot en met 2.8.5 heeft de optie **Alle updates verwijderen**. Daarmee zet je Shelly's app terug naar de meegeleverde versie. **Als je paneel met firmware ouder dan 2.6.2 is geleverd, worden ook de fabrieksinstellingen hersteld.** We hebben niet geverifieerd of Panel Assistant daarbij behouden blijft.

Maak eerst aparte back-ups van de instellingen van Panel Assistant en Shelly. Geen van beide is een volledige Android-back-up. Lees daarna de [herstelnotities](/nl/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specificaties

De firmware heeft de codenaam **Jenna** en gebruikt het updatekanaal **WallDisplayV2**. Het paneel kan de ingebouwde AppStore van Shelly gebruiken.

|             |                                                                                                                                                                                                                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | RK3326-S volgens Shelly's specificatie. De chip meldt de RK3326-familie en vier Cortex-A35-kernen                                                                                                                                                                                                                     |
| Scherm      | **1440×720**, 6,9 inch, 240 dpi                                                                                                                                                                                                                                                                                       |
| Android     | 11 (API 30), arm64-v8a, `user`-build                                                                                                                                                                                                                                                                                  |
| WebView     | Chromium **131.0.6778.200** zoals meegeleverd met 2.5.4, boven het minimum van Panel Assistant. Vóór 2.8.5 alleen de provider van de fabrikant. Vanaf firmware 2.8.5 kun je zelf een WebView kiezen. Dit is op deze X2i niet geverifieerd. Chromium 131 krijgt geen beveiligingsupdates meer van het Chromium-project |
| Sensoren    | Nabijheid en omgevingslicht (Sensortek STK3A5x). Voor geen van beide is een machtiging nodig                                                                                                                                                                                                                          |
| Microfoon   | Ingebouwd. Spraak werkt dicht bij het paneel, maar aan de andere kant van de kamer vangt de microfoon weinig op                                                                                                                                                                                                       |
| Luidspreker | Ingebouwd                                                                                                                                                                                                                                                                                                             |
| Relais      | Verwisselbare voet met standaard 1 uitgang, optioneel een voet met 2 uitgangen                                                                                                                                                                                                                                        |
| Uitgebracht | Rond 22 december 2025 in Europa (schatting; [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                 |

Bron: [Kennisbank Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
