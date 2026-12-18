---
title: Een goed paneel vinden
description: Een koopgids voor wie nog geen wandpaneel heeft. Lees waarom een paneel van een weinig bekende fabrikant vaak een betere koop is dan een slim scherm van een groot merk, welke zorgen terecht zijn en wat je vóór aankoop moet controleren.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**In het dagelijks gebruik heb je vaak het meeste gemak van een paneel van een fabrikant waar je nog nooit van hebt gehoord.** De advertentie geeft weinig informatie, het paneel wordt onder verschillende merknamen verkocht en meestal zit er geen documentatie bij. Maar het is gemaakt voor aan de muur en draait vaak op een gewone versie van Android waarop de fabrikant toegang tot foutopsporing openlaat. Die toegang is nodig om Panel Assistant te installeren.

Bij een slim scherm van een bekend merk is het precies andersom. De hardware is degelijk, maar de software is erop gericht het scherm binnen het ecosysteem van de fabrikant te houden. Bij sommige schermen krijg je onder voorwaarden toegang. Op andere kun je Panel Assistant met de fabrieksfirmware helemaal niet installeren.

<a id="two-kinds-of-panel"></a>

## Twee soorten panelen

|                | Een paneel van een weinig bekende fabrikant                                                                                                                                                                                                      | Een slim scherm van een groot merk                                                                                                                                                                                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vóór aankoop   | Er is weinig informatie. Op onze [hardwarepagina’s](/nl/hardware/) staat wat er in elk paneel zit dat we kennen en onder welke [andere namen](/nl/install/supported-panels/#paneelondersteuning-en-ervaringen-van-eigenaren) het wordt verkocht. | Er is veel informatie van de fabrikant en uit reviews.                                                                                                                                                                                                                                                      |
| Installatie    | Op de meeste panelen op [Een paneel kiezen](/nl/install/supported-panels/) kun je Panel Assistant installeren met de fabrieksfirmware.                                                                                                           | De [Aqara Panel Hub S1 Plus](/nl/hardware/panels/aqara/panel-hub-s1-plus/), de [Echo Show](/nl/hardware/panels/amazon/echo-show-5-gen2/) met Fire OS en de [Lenovo ThinkSmart View](/nl/hardware/panels/lenovo/thinksmart-view/) zijn bij levering vergrendeld. De eigenaar moet Android zelf voorbereiden. |
| Voorwaarden    | Na installatie stelt de fabrikant geen voorwaarden.                                                                                                                                                                                              | Op een [Meta Portal](/nl/hardware/panels/meta/) kun je Panel Assistant installeren, maar alleen met een Meta-account dat aangemeld blijft. Bij elke herstart valt de verbinding voor foutopsporing weg.                                                                                                     |
| Gemaakt voor   | Aan de muur, met montage in een inbouwdoos en bij sommige modellen relais, leds, knoppen en klimaatsensoren.                                                                                                                                     | Op tafel, met de assistent van de fabrikant en videogesprekken.                                                                                                                                                                                                                                             |
| Browser-engine | Bij levering vaak verouderd. Op veel modellen [kun je die bijwerken](/nl/hardware/guides/update-the-webview/).                                                                                                                                   | Je bent aangewezen op wat de fabrikant toestaat. Op de Portal 10" (2e generatie) is dat Chromium 138, dat geen beveiligingsupdates meer krijgt.                                                                                                                                                             |
| Waar te koop   | Nieuw, via verkopers op online marktplaatsen.                                                                                                                                                                                                    | Vaak alleen tweedehands. Meta stopte in 2022 met de verkoop van de Portal.                                                                                                                                                                                                                                  |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panelen die werken met de fabrieksfirmware

Op al deze panelen heeft Panel Assistant gedraaid met de firmware van de fabrikant. We hebben ze ingedeeld op basis van de vraag of hun hardwarepagina de eerste stap beschrijft, namelijk het inschakelen van foutopsporing. De ondersteuningsniveaus komen overeen met die op de [hardwarepagina’s](/nl/hardware/#panelen).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Installatie met de fabrieksfirmware, met beschreven stappen

| Paneel                                                                                                                        | Ondersteuning                       | Eerst controleren                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/) en [120P](/nl/hardware/panels/sonoff/nspanel-pro-120p/) | Volledig                            | Vanaf firmware 1.4 staat de ontwikkelaarsmodus niet meer in de instellingen. De [versietabel](/nl/hardware/panels/sonoff/#firmware-quirks-by-version) laat zien wat elke versie toestaat.                                                               |
| [Tuya TPA10](/nl/hardware/panels/tuya/tpa10/)                                                                                 | Volledig                            | Zowel de toegang tot foutopsporing als de browser-engine hangt af van de firmwareversie. Op de hardwarepagina staan de versies die eigenaren hebben gemeld.                                                                                             |
| [Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/)                                                       | Volledig                            | Of je de ontwikkelaarsmodus kunt ontgrendelen, [hangt af van de firmware](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                       |
| [Meta Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/)                                                    | Voorlopig                           | Je hebt een Meta-account nodig dat aangemeld blijft en je moet foutopsporing na elke herstart opnieuw inschakelen. Lees [Vóór je aankoop](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop).                                                    |
| [Smatek S9E](/nl/hardware/panels/smatek/s9e/)                                                                                 | Getest door de community            | Foutopsporing via het netwerk op poort 5555 staat bij het opstarten op beide onderzochte builds aan. Controleer vóór aankoop welke voeding de uitvoering nodig heeft (netspanning of PoE/gelijkspanning).                                               |
| [Electron WF2489T](/nl/hardware/panels/electron/wf2489t/), ook verkocht als Apolosign WF2489T en ZHICAI SMT1019               | Getest door de community            | De fabrieksbuild V1.0A gebruikt de standaard ontwikkelaarsopties van Android 14. Op leveranciersbuild V2.0 staan USB-foutopsporing en foutopsporing op poort 5555 bij het opstarten al aan. Fabrieks- en leveranciersbuilds verschillen in roottoegang. |
| [Sunworld YC-SM55P](/nl/hardware/panels/sunworld/yc-sm55p/)                                                                   | Getest door de community            | Bij de onderzochte Android 14-build staan USB-foutopsporing en foutopsporing op poort 5555 bij het opstarten al aan. Verkopers bieden ook Android 11 of 13 aan. Controleer welke versie je koopt.                                                       |
| [Sonoff NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Alleen een melding van een eigenaar | De onderzochte firmware 4.8.0–4.9.6 gebruikt dezelfde procedure voor de eWeLink-ontwikkelaarsmodus. De meldingen op echte hardware gaan nog steeds over twee exemplaren van een eigenaar met 4.6.0 en 4.7.0.                                            |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Werkt, maar de eerste stap is nog niet beschreven

Vraag de verkoper hoe je USB-foutopsporing inschakelt op de meegeleverde firmware en controleer of de USB-poort gegevens kan overdragen.

| Paneel                                                                                            | Ondersteuning                       | Eerst controleren                                                                                            |
| ------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/nl/hardware/panels/electron/wf1589t/)                                         | Volledig                            | Hoe je foutopsporing inschakelt. Alle volgende stappen zijn beschreven.                                      |
| [Electron SMT156](/nl/hardware/panels/electron/smt156/)                                           | Getest door de community            | Hoe je foutopsporing inschakelt.                                                                             |
| [Portworld YC-SM10P](/nl/hardware/panels/portworld/yc-sm10p/), ook verkocht als Sunworld YC-SM10P | Getest door de community            | Onder deze naam worden twee varianten verkocht. De ervaringen gaan over de variant met RK3566 en Android 11. |
| [Electron SMT97T](/nl/hardware/panels/electron/smt97t/)                                           | Alleen een melding van een eigenaar | Een melding van één eigenaar.                                                                                |

<a id="where-you-live"></a>

## Waar je woont

Drie zaken hangen af van waar je woont.

- **De inbouwdoos.** De maten verschillen per land. De [Sonoff NSPanel Pro](/nl/hardware/panels/sonoff/) wordt verkocht als 86P en 120P, vernoemd naar de inbouwdozen van 86 mm en 120 mm. De [NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) is gemaakt voor een EU-inbouwdoos van 86 mm. Controleer of de achterkant van het paneel in je inbouwdoos past.
- **Voeding en relais.** Eén model kan uitvoeringen hebben voor netspanning, Power over Ethernet en laagspanning. De [Smatek S9E](/nl/hardware/panels/smatek/s9e/) is te koop voor AC 100–240 V en als S9PE-NZ voor PoE of DC 9–24 V. Controleer of de relais geschikt zijn voor de belasting die je wilt schakelen. Voor de NSPanel Pro Gen2 86 geeft de fabrikant bij een ohmse belasting 5 A per relais en 10 A in totaal op. Bij andere soorten belasting kan de toegestane stroom lager zijn. De relais werken alleen als het paneel op netspanning is aangesloten. Op de [Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/) doen ze niets bij voeding via USB.
- **De naam in de advertentie.** De [Aqara Panel Hub S1 Plus](/nl/hardware/panels/aqara/panel-hub-s1-plus/) heeft één model-ID voor Europa, de VS, Australië en Korea en een andere voor China. De [Tuya T6E](/nl/hardware/panels/tuya/t6e/) wordt ook verkocht door Smatek, Zemismart, Avatto en MOES. Op [Een paneel kiezen](/nl/install/supported-panels/) staan alle namen die we kennen. Ze leiden elk naar dezelfde pagina voor die hardware.

<a id="what-about-a-tablet"></a>

## En een tablet?

We raden nog steeds af om een tablet aan de muur te hangen. Je moet er een voedingskabel naartoe trekken en die is lastig weg te werken. De batterij blijft jarenlang aan de lader en een lithiumbatterij kan brandgevaar opleveren. Een oude tablet lijkt goedkoop, maar krijgt vaak geen beveiligingsupdates meer en heeft moeite met een modern dashboard. Een wandpaneel past in een inbouwdoos, krijgt stroom uit de muur zonder dat er een batterij hoeft op te laden en ziet er strak uit.

<a id="the-fears-honestly"></a>

## Welke zorgen zijn terecht?

De meeste schrikverhalen komen neer op een paar problemen. Sommige zijn reëel, de meeste zijn al opgelost.

<a id="real-so-check-before-you-buy"></a>

### Reële problemen om vóór aankoop te controleren

- **Kassaterminals zien er geschikt uit, maar zijn de slechtste keuze.** Een betaal- of bestelterminal (EPOS) kan op een strak wandpaneel lijken, maar zulke terminals behoren vrijwel zeker tot de sterkst vergrendelde Android-apparaten die te koop zijn. De kans dat Panel Assistant erop draait is het kleinst.
- **Sommige panelen zijn vergrendeld.** Bij een aantal staat foutopsporing bij levering uit en is er geen instelling om die aan te zetten. Op Een paneel kiezen staan ze onder [De eigenaar moet Android zelf voorbereiden](/nl/install/supported-panels/). Met hun fabrieksfirmware kun je Panel Assistant niet installeren. Apparaten die voor iets anders zijn gebouwd, zoals de [Lenovo ThinkSmart View](/nl/hardware/panels/lenovo/thinksmart-view/) voor vergaderruimtes, zijn het vaakst vergrendeld.
- **Sommige 4-inch Tuya-panelen zien eruit als de Android-versie, maar draaien Linux.** Verkopers gebruiken de naam “4-inch Tuya Smart Control Panel” voor zowel Android 8.1-panelen met Rockchip PX30 (zoals de [Tuya T6E](/nl/hardware/panels/tuya/t6e/), [Smatek S6E](/nl/hardware/panels/smatek/s6e/) en Sznaner 86M, FX en F7, met 1–2 GB RAM en 8 GB eMMC) als uiterlijk identieke `TPP01-Z`- en Smatek `P6EL`-series met Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Panel Assistant draait alleen op de varianten met Android 8.1 en PX30. Op `TPP01-Z` met RK3308 en Linux werken Android-apps niet. Controleer vóór het bestellen of de specifieke aanbieding Android 8.1, PX30 en minstens 1 GB RAM en 8 GB opslag vermeldt.
- **De firmware bepaalt de toegang.** In [sommige firmwareversies van de Sonoff NSPanel Pro](/nl/hardware/panels/sonoff/) is de schakelaar voor foutopsporing verborgen. Op de Shelly Wall Display X2i [hangt het ontgrendelen af van de firmware](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Op elke hardwarepagina staat met welke firmware het paneel is gecontroleerd.
- **De fabrikant kan later dingen veranderen.** Een update kan veranderen wat het paneel toestaat. Op de NSPanel Pro-pagina staat [wat elke firmwareversie toestaat](/nl/hardware/panels/sonoff/#firmware-quirks-by-version). Meta publiceert geen manier om een Portal-update terug te draaien. Daarom stelt [de hardwarepagina](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop) voor om de download tijdens de eerste installatie te weigeren.
- **Sommige browser-engines kun je niet bijwerken.** Alleen Meta kan de engine op de Portal 10" (2e generatie) bijwerken. Meta bracht die in november 2026 naar Chromium 138. Panelen met Android 8 en 9 komen ook niet verder dan Chromium 138, dat geen beveiligingsupdates meer krijgt. Een nieuwere Android-versie biedt meer mogelijkheden.
- **Het geheugen is de beperkende factor bij kleine panelen.** Met 2 GB RAM loop je bij een zwaar dashboard tegen grenzen aan. De [prestatievergelijking](/nl/hardware/#performance-comparison) zet een instapmodel, een middenklasser en een topmodel naast elkaar.

<a id="mostly-solved"></a>

### Grotendeels opgelost

- **‘Het dashboard blijft leeg’ of ‘browser niet ondersteund’.** Meestal komt dit door een verouderde systeem-WebView. Panel Assistant kan tijdens de installatie op ondersteunde panelen een geverifieerde WebView installeren. [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/) behandelt de overige gevallen.
- **‘Mijn model staat nergens op de lijst.’** Ook een paneel dat niet wordt genoemd, draait Panel Assistant als het aan [de vereisten](/nl/install/supported-panels/#wat-een-paneel-nodig-heeft) voldoet. Het gaat om Android 8.0 of nieuwer op ARM, met toegang tot foutopsporing. Het generieke profiel ondersteunt het dashboard, de helderheid, het uitschakelen van het scherm, audio en de standaardsensoren.
- **‘Niemand documenteert deze panelen.’** Onze [hardwarepagina’s](/nl/hardware/) doen dat wel. Daar staat wat er in elk paneel zit, waar de informatie vandaan komt en alle namen waaronder het wordt verkocht.
- **‘Ik moet het paneel rooten.’** Voor de installatie heb je toegang nodig tot de foutopsporing van Android via USB of het netwerk. Roottoegang is alleen nodig voor een paar extra functies op sommige modellen. Op elke hardwarepagina staat om welke functies het gaat.
- **‘Het heeft een vast adres nodig op mijn netwerk.’** Dat hoeft niet. Panel Assistant blijft het paneel vinden als het adres verandert.

<a id="check-before-you-buy"></a>

## Controleer dit vóór aankoop

1. **Android 8.0 of nieuwer op ARM.** De advertentie vermeldt meestal welke Android-versie erop staat. Controleer bij 4-inch Tuya-panelen (`T6E`, `S6E`, `86M`) ook of ze een PX30, 1–2 GB RAM en 8 GB opslag hebben. Zo voorkom je dat je een uiterlijk identieke `TPP01-Z` met RK3308 en Linux zonder Android krijgt.
2. **Zoek een van de namen op bij [Een paneel kiezen](/nl/install/supported-panels/).** Staat het paneel op de lijst, lees dan de hardwarepagina en kijk ook met welke firmware het is gecontroleerd. Staat het in de groep waarvoor de eigenaar Android moet voorbereiden, dan kun je Panel Assistant niet installeren met de fabrieksfirmware.
3. **Staat het paneel niet op de lijst?** Vraag de verkoper dan of USB-foutopsporing of foutopsporing via het netwerk (ADB) kan worden ingeschakeld op de meegeleverde firmware. Alleen de aanwezigheid van Ontwikkelaarsopties in Instellingen is niet genoeg. Fabrikanten kunnen de foutopsporingsverbinding die het installatieprogramma gebruikt beperken.
4. **Controleer de maat en voeding.** Kijk naar de maat van de inbouwdoos, voeding via netspanning, PoE of DC, en de toegestane relaisbelasting als je iets wilt schakelen.
5. **Kies wat bij je dashboard past.** Een klein vierkant scherm is geschikt voor een paar bedieningselementen. Een scherm van 10 inch met meer RAM past bij een volledig dashboard.
6. **Koop je tweedehands een scherm van een groot merk?** Lees eerst op de hardwarepagina welke voorwaarden de fabrikant stelt. Voor een Meta Portal heb je bijvoorbeeld een Meta-account nodig dat aangemeld blijft.

Zodra het paneel er is, leidt [Het paneel voorbereiden](/nl/install/prepare-a-panel/) je door de twee controles die je uitvoert voordat je het toevoegt.
