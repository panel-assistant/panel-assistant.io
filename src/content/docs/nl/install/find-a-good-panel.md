---
title: Welk paneel kun je het beste kopen?
description: Waar je vóór aankoop van een wandpaneel op moet letten en op welke panelen Panel Assistant met de fabrieksfirmware draait.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Zoek een wandpaneel met Android 8.0 of nieuwer op ARM waarop je foutopsporing kunt inschakelen.** Sommige slimme schermen van bekende merken zijn vergrendeld.

<a id="check-before-you-buy"></a>

## Controleer dit vóór aankoop

1. **Zoek het paneel op bij [Wordt mijn paneel ondersteund?](/nl/install/supported-panels/)** onder een van de namen waaronder het wordt verkocht. Lees op de hardwarepagina met welke firmware het paneel is gecontroleerd. Een latere update kan veranderen wat het paneel toestaat.
   - Op panelen onder **De eigenaar moet Android zelf voorbereiden** kun je Panel Assistant niet installeren met de fabrieksfirmware.
2. **Controleer of de advertentie Android 8.0 of nieuwer op ARM vermeldt.**
3. **Staat het paneel niet op de lijst? Vraag de verkoper dan naar foutopsporing.** Kun je met de meegeleverde firmware foutopsporing via USB of het netwerk (ADB) inschakelen?
   - Alleen de aanwezigheid van Ontwikkelaarsopties in Instellingen is niet genoeg. Fabrikanten kunnen foutopsporing nog steeds beperken.
4. **Controleer de inbouwdoos.** De maten, zoals 86 mm en 120 mm, verschillen per land. Controleer of de achterkant van het paneel in je inbouwdoos past.
5. **Controleer de voeding.** Eén model kan uitvoeringen hebben voor netspanning, Power over Ethernet (PoE) en laagspanning.
6. **Controleer de toegestane relaisbelasting als je een belasting wilt schakelen.** Voor de [NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) geeft de fabrikant bij een ohmse belasting 5 A per relais en 10 A in totaal op.
   - Bij andere soorten belasting kan de toegestane stroom lager zijn. De relais werken alleen als het paneel op netspanning is aangesloten.
7. **Kies wat bij je dashboard past.** Een klein vierkant scherm is geschikt voor een paar bedieningselementen. Met 2 GB RAM loop je bij een zwaar dashboard tegen grenzen aan.

Zodra het paneel er is, [bereid je het voor](/nl/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panelen die werken met de fabrieksfirmware

Op al deze panelen heeft Panel Assistant gedraaid. De hardwarepagina legt de [ondersteuningsniveaus](/nl/hardware/#panels) uit.

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Installatie vanaf de fabrieksfirmware met gedocumenteerde stappen

| Paneel                                                                                                                        | Ondersteuning                  | Eerst controleren                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/) en [120P](/nl/hardware/panels/sonoff/nspanel-pro-120p/) | Volledig                       | Probeer de ontwikkelaarsmodus in de eWeLink-app op je telefoon. Ontbreekt die, dan heb je voor de [andere stappen](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) een computer en een USB-kabel nodig.        |
| [Tuya TPA10](/nl/hardware/panels/tuya/tpa10/)                                                                                 | Volledig                       | De toegang tot foutopsporing en de browser-engine hangen af van de firmwareversie. Op de hardwarepagina staan de gemelde versies.                                                                                       |
| [Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/)                                                       | Volledig                       | Of je de ontwikkelaarsmodus kunt ontgrendelen, [hangt af van de firmware](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). De relais werken niet bij voeding via USB.                            |
| [Meta Portal 10" (2nd gen)](/nl/hardware/panels/meta/portal-10-gen2/)                                                         | Voorlopig                      | Lees hieronder de waarschuwing over de Meta Portal.                                                                                                                                                                     |
| [Smatek S9E](/nl/hardware/panels/smatek/s9e/)                                                                                 | Getest door de community       | Foutopsporing via het netwerk op poort 5555 staat bij het opstarten op beide onderzochte builds aan. Controleer welke uitvoering je koopt (netspanning of PoE/gelijkspanning).                                          |
| [Electron WF2489T](/nl/hardware/panels/electron/wf2489t/), ook verkocht als Apolosign WF2489T en ZHICAI SMT1019               | Getest door de community       | De fabrieksbuild V1.0A gebruikt de ontwikkelaarsopties van Android 14. Op leveranciersbuild V2.0 staan USB-foutopsporing en foutopsporing op poort 5555 bij het opstarten al aan. De builds verschillen in roottoegang. |
| [Sunworld YC-SM55P](/nl/hardware/panels/sunworld/yc-sm55p/)                                                                   | Getest door de community       | Bij de onderzochte Android 14-build staan USB-foutopsporing en foutopsporing op poort 5555 bij het opstarten al aan. Verkopers bieden ook Android 11 of 13 aan. Controleer welke versie je koopt.                       |
| [Sonoff NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Alleen meldingen van eigenaren | Voor de onderzochte firmware 4.8.0–4.9.6 gelden dezelfde stappen voor de ontwikkelaarsmodus van eWeLink. De praktijkmeldingen gaan over twee panelen van eigenaren met 4.6.0 en 4.7.0.                                  |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Werkt, maar de eerste stap is nog niet beschreven

Vraag de verkoper hoe je USB-foutopsporing inschakelt op de meegeleverde firmware en of de USB-poort gegevens kan overdragen.

| Paneel                                                                                            | Ondersteuning                       | Eerst controleren                                                                                            |
| ------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/nl/hardware/panels/electron/wf1589t/)                                         | Volledig                            | Hoe je foutopsporing inschakelt. Alle volgende stappen zijn beschreven.                                      |
| [Electron SMT156](/nl/hardware/panels/electron/smt156/)                                           | Getest door de community            | Hoe je foutopsporing inschakelt.                                                                             |
| [Portworld YC-SM10P](/nl/hardware/panels/portworld/yc-sm10p/), ook verkocht als Sunworld YC-SM10P | Getest door de community            | Onder deze naam worden twee varianten verkocht. De ervaringen gaan over de variant met RK3566 en Android 11. |
| [Electron SMT97T](/nl/hardware/panels/electron/smt97t/)                                           | Alleen een melding van een eigenaar | Een melding van één eigenaar.                                                                                |

<a id="think-twice-about-these"></a>

## Denk bij deze apparaten twee keer na

- **4-inch Tuya-panelen.** De uiterlijk identieke Linux-varianten kunnen geen Android-apps draaien. Controleer of de specifieke aanbieding Android 8.1 of nieuwer, PX30 en minstens 1 GB RAM en 8 GB opslag vermeldt.
  - Tot de Android-varianten behoren de [Tuya T6E](/nl/hardware/panels/tuya/t6e/), [Smatek S6E](/nl/hardware/panels/smatek/s6e/) en Sznaner 86M. Voor geen van deze modellen is nog bevestigd dat Panel Assistant erop draait.
  - Vermijd de Linux-modellen `TPP01-Z` en Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB opslag).
- **Vergrendelde slimme schermen.** Voor de [Aqara Panel Hub S1 Plus](/nl/hardware/panels/aqara/panel-hub-s1-plus/), de [Echo Show](/nl/hardware/panels/amazon/echo-show-5-gen2/) met Fire OS en de [Lenovo ThinkSmart View](/nl/hardware/panels/lenovo/thinksmart-view/) moet de eigenaar Android zelf voorbereiden.
- **Voor een [Meta Portal](/nl/hardware/panels/meta/) heb je een Meta-account nodig dat aangemeld blijft.** Bij elke herstart wordt foutopsporing uitgeschakeld. Met de instelling **USB-ADB ingeschakeld houden** in de paneelapp kun je USB-foutopsporing weer inschakelen, maar foutopsporing via het netwerk niet.
  - Meta publiceert geen manier om een update terug te draaien. [Weiger daarom de download tijdens de installatie](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb) als dat kan.
- **Kassaterminals (EPOS).** Ze kunnen op wandpanelen lijken, maar zijn vrijwel zeker vergrendeld. De kans dat Panel Assistant erop draait, is het kleinst.
- **Panelen met Android 8 en 9.** Hun browser-engine komt niet verder dan Chromium 138, dat geen beveiligingsupdates meer krijgt. Ook de Portal 10" (2nd gen) gebruikt Chromium 138. Alleen Meta kan de browser-engine bijwerken.
- **Tablets.** We raden af om een tablet aan de muur te hangen. Een lithiumbatterij die jarenlang aan de lader blijft, kan brandgevaar opleveren.

<a id="common-worries"></a>

## Veelvoorkomende zorgen

- **Het dashboard blijft leeg of je ziet ‘browser niet ondersteund’.** Meestal komt dit door een verouderde systeem-WebView. Panel Assistant kan tijdens de installatie op ondersteunde panelen een geverifieerde WebView installeren. Op veel andere modellen kun je [de WebView zelf bijwerken](/nl/hardware/guides/update-the-webview/).
- **Je model staat niet op de lijst.** Ook dan draait Panel Assistant erop als het aan [de vereisten](/nl/install/supported-panels/#what-a-panel-needs) voldoet.
- **Roottoegang.** Voor de installatie heb je geen roottoegang nodig. Voor [een paar extra functies](/nl/hardware/guides/root-access/) op sommige modellen wel.
