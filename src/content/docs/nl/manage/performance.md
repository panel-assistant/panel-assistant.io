---
title: Prestaties
description: Maak een traag wandpaneel sneller door de entiteiten te filteren en ga daarna na wat nog traag is.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Is je paneel traag, schakel dan eerst **Entiteitsfiltering** in. Home Assistant stuurt het paneel dan alleen de entiteiten waarvan het heeft geleerd dat het dashboard ze gebruikt. Wil je eerst meten, ga dan naar [Nagaan wat nog traag is](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. De entiteiten filteren

Het filter werkt alleen met de [ingebouwde renderer](/nl/manage/built-in-renderer/). Blijf je andere dashboardapp gebruiken als je Android-pushmeldingen van de Companion-app nodig hebt.

Bij het automatisch leren kan een entiteit worden gemist die een aangepaste kaart of dynamische template nodig heeft. Wordt die kaart dan niet meer bijgewerkt of wordt ze als niet beschikbaar weergegeven, [zet dan de entiteit vast](#if-a-card-stops-updating). Heb je meerdere panelen, begin dan met een paneel waarvan je niet afhankelijk bent.

Selecteer **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en kijk of er een tabblad **Entiteiten** is. Ontbreekt dat tabblad, dan [beheert Panel Assistant 1.1 het filter](#if-panel-assistant-manages-the-filter).

Is het tabblad er wel, volg dan deze stappen. Verdwijnt het tabblad tussendoor, dan heeft Panel Assistant 1.1 het beheer overgenomen en kun je de rest overslaan.

1. Gebruikt het paneel een andere dashboardapp, open dan **Configureren** en toon de geavanceerde instellingen op de kaart **Dashboard**. Selecteer onder **Dashboard-app** de optie **Ingebouwde renderer (Panel Assistant)**.
2. Schakel op de pagina **Configureren** op de kaart **Ingebouwde renderer** de optie **Entiteitsfiltering** in en laat die aanstaan.
3. Open het tabblad **Entiteiten** en selecteer **Dashboard nu scannen**. Staat er **Bezig met scannen…** op de knop, wacht dan tot die scan klaar is.
4. Bezoek elk dashboardtabblad en gebruik de bedieningselementen, pop-ups en voorwaardelijke inhoud.
5. Controleer de lijsten met huidige, voorgestelde en verouderde of veelvuldig bijgewerkte entiteiten. Stel elke entiteit die [een aangepaste kaart of template nodig heeft](/nl/manage/built-in-renderer/#templates-and-manual-pins) maar die in de lijsten ontbreekt, in op **Vastgezet**.
6. Los eventuele problemen op die de entiteitsfiltercontroles boven de lijsten melden. Perk een brede of dynamische dashboardregel in of maak een expliciete keuze en accepteer de waarschuwing.
7. Staat er **Beleidsset toepassen** of **Automatische updates inschakelen** op de knop naast **Dashboard nu scannen**, selecteer die knop dan en bevestig je keuze. Staat er **Abonnement is up-to-date**, dan is het filter al in gebruik.

<a id="if-a-card-stops-updating"></a>

### Als een kaart niet meer wordt bijgewerkt

Laat het filter aanstaan. Zoek de entiteit van de kaart op het tabblad **Entiteiten** en stel die in op **Vastgezet**. Ontbreekt dat tabblad, [zet de entiteit dan vast in Panel Assistant](#if-panel-assistant-manages-the-filter).

Wil je weer alle entiteiten ontvangen, schakel dan **Entiteitsfiltering** uit op de pagina **Configureren** als die optie er staat en herlaad het dashboard. Beheert Panel Assistant 1.1 het filter, zet dan de ontbrekende entiteit vast.

Komen de lijsten niet meer overeen met het dashboard, [reset dan de geleerde gegevens](/nl/manage/built-in-renderer/#reset-learned-data). Daarmee maak je ook alle vastgezette entiteiten los.

<a id="if-panel-assistant-manages-the-filter"></a>

### Als Panel Assistant het filter beheert

Hiervoor heb je Panel Assistant 1.1 en versie 1.1 van de paneel-app nodig. Panel Assistant neemt het beheer pas over als **Entiteitsfiltering** aanstaat. Het tabblad **Entiteiten** en de instelling **Entiteitsfiltering** van het paneel zelf verdwijnen dan.

1. Staat **Entiteitsfiltering** op de pagina **Configureren** van het paneel nog uit, schakel die optie dan in.
2. Open **Panel Assistant** in de zijbalk van Home Assistant, ga naar **Alle panelen → Entiteitsfilter** en kies het dashboard.
3. Wordt een kaart niet meer bijgewerkt, zet dan daar de entiteit van die kaart vast. De wijziging wordt doorgevoerd op elk paneel dat dit dashboard gebruikt. Dat kan een paar minuten duren.

<a id="2-lighten-the-dashboard"></a>

## 2. Het dashboard lichter maken

- Splits een vol dashboard in gerichte weergaven en verwijder kaarten die het paneel nooit nodig heeft.
- Geef ingebouwde kaarten de voorkeur boven aangepaste kaarten die voortdurend animaties tonen of veel JavaScript uitvoeren.
- Test camera- en grafiekkaarten afzonderlijk. Ze kunnen traag zijn, ook als het filter werkt.
- Vereenvoudig elke weergave die veel trager is dan de rest. **Dashboard herladen** op de apparaatpagina van het paneel biedt tijdelijk uitkomst.

<a id="3-slow-down-noisy-entities"></a>

## 3. Entiteiten met veel updates minder vaak laten bijwerken

Het filter heeft geen invloed op hoe vaak de entiteiten op je dashboard worden bijgewerkt. Vermogensmeters, Bluetooth-afstandssensoren en snel veranderende templates kunnen heel vaak updates sturen.

Verlaag de updatefrequentie waar de integratie dat toelaat. Gebruik de throttle- en deltafilters van ESPHome, Zigbee-rapportage-intervallen, `scan_interval` of minder frequente template-updates. Controleer of je automatiseringen en geschiedenisweergaven nog werken voordat je meer verandert.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Het dashboard afstemmen op de hardware

PX30- en RK3566-panelen kunnen een gericht dashboard goed draaien, maar hebben meestal maar 2 GB RAM. Vermijd grote camerastreams, complexe animaties en zeer grote geschiedenisgrafieken. De [hardwarepagina’s](/nl/hardware/) vergelijken de ondersteunde panelen.

<a id="find-what-is-still-slow"></a>

## Nagaan wat nog traag is

Selecteer **Bezoeken** en open het tabblad **Dashboard** van de paneel-app. Gebruik vóór en na elke wijziging ongeveer even lang dezelfde dashboardweergave. Vergelijk daarna de cijfers.

Gebruik altijd **Bezoeken** zodra Panel Assistant 1.1 het paneel beheert. Op het eigen adres van het paneel tonen de eerste drie onderdelen hieronder geen livecijfers, tenzij **REST API** aanstaat.

- **Reactiesnelheid dashboard**: laadtijd, onverwachte herladingen en tikvertraging, voor zover WebView-metingen beschikbaar zijn.
- **Home Assistant-statusstream**: updates per seconde en het aantal entiteiten. De kaart kan ook maximaal drie entiteiten met het meeste verkeer tonen.
- **Prestaties** en **Topprocessen**: CPU, RAM, temperatuur en de drukste processen, voor zover beschikbaar.
- **Camerastream**, op een paneel dat een camera aanbiedt: kijkers, bitrate en beeldsnelheid.

Bij een afzonderlijke dashboardapp kan de paneel-app de tikvertraging niet meten. Alleen met root of de helper toont de paneel-app het CPU-gebruik van de renderer en de Android-rendercijfers.

Als er bij de ingebouwde renderer één oorzaak uitspringt, zie je onder **Reactiesnelheid dashboard** bij **Waarschijnlijke oorzaak** welke dat is en hoe zeker die inschatting is.

| Wat je ziet                                                                                                                   | Waarschijnlijke oorzaak                                                    |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Vertraagde tikken of haperend scrollen bij veel updates per seconde                                                           | Een grote entiteitenstroom, soms ook zware kaarten                         |
| Vertraagde tikken of haperend scrollen bij weinig updates                                                                     | Zware kaarten                                                              |
| Eén weergave is veel trager dan de rest                                                                                       | Zware kaarten, camera’s of geschiedenisgrafieken                           |
| De weergave wordt leeg of de renderer herlaadt steeds opnieuw                                                                 | Geheugendruk in WebView of een rendererfout                                |
| Entiteiten worden niet meer bijgewerkt en daarna komen veel updates tegelijk binnen                                           | Een verbroken verbinding of een renderer die het niet kan bijhouden        |
| Een NSPanel Pro met originele firmware wordt ongeveer tien uur na het opstarten traag en `guard_process.sh` gebruikt één kern | [Het defect in de Zigbee-watchdog](#nspanel-pro-check-the-zigbee-watchdog) |

Veranderen de cijfers niet meer doordat het dashboard overbelast is, [meet dan vanaf een computer](/nl/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Blijft de oorzaak onduidelijk, kopieer dan het **Diagnoserapport** (`/diag`) op de kaart **Mogelijkheden** naar een bugrapport.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: de Zigbee-watchdog controleren

Oudere originele firmware voor de Sonoff NSPanel Pro kan een fout bevatten in het script `guard_process.sh` van de fabrikant. Let op de volgende signalen op een paneel dat verder niets doet:

- `guard_process.sh` blijft rond 100% van één CPU-kern gebruiken. Het proces groeit tot ver boven de normale grootte van ongeveer 9 MB.
- `zgateway` ontbreekt of herstelt niet meer, waardoor Zigbee niet beschikbaar is.
- Herstarten helpt, maar de belasting komt ongeveer tien uur later terug.

Het defecte script voert elke vijf seconden `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` uit.

Een [onderzoek door de community](https://github.com/panel-assistant/android/issues/34) bevestigde het defect op een NSPanel Pro 120 met originele firmware 3.8.0.

Ook andere firmwareversies van 1.x tot en met 3.x kunnen getroffen zijn, maar dat is niet geverifieerd. Bij onderzoek van firmware 4.0.12 en 4.6.0 vond de community het defect niet.

De [Zigbee-statussensor](/nl/hardware/panels/sonoff/#zigbee-gateway) van het paneel waarschuwt voor precies deze regel.

:::caution
In het gekoppelde issue beschrijft de melder een tijdelijke oplossing die met root en ADB het script van de fabrikant wijzigt. Het project heeft deze oplossing niet onafhankelijk gevalideerd. Pas de oplossing niet toe tenzij deze exacte regel precies één keer in dat script voorkomt.
:::

Als je het script toch repareert:

1. Controleer eerst of je een geldige, niet-lege back-up hebt. Stop voordat je iets wijzigt als de gevonden regel niet overeenkomt met wat je verwacht.
2. Behoud de eigenaar, modus en SELinux-metadata van het bestand.
3. Draai de wijziging terug als het herstarten of de verificatie mislukt.
4. Zet `/vendor` weer op alleen-lezen.
5. Controleer `zgateway` en de beschikbaarheid ervan in Home Assistant.

Een firmware-update die `/vendor` herschrijft, maakt de reparatie ongedaan. Het defect keert alleen terug als de nieuwe firmware de regel nog bevat.

<a id="remote-webview-debugging"></a>

## WebView-foutopsporing op afstand

Gebruik de kaart **WebView-foutopsporing op afstand** alleen om de paginabron te bekijken. De netwerkrelay vereist root. Druk bij beide soorten dashboards op **Stoppen** op de kaart als je klaar bent.

Schakel bij een afzonderlijke dashboardapp eerst de eigen instelling voor WebView-foutopsporing op afstand van die app in en start het dashboard daarna opnieuw.

Bij de ingebouwde renderer heeft de relay **Netwerk-ADB** nodig. Zolang die optie aanstaat, kan mogelijk iedereen op je netwerk het paneel bedienen.

1. Schakel op de pagina **Configureren** van het paneel **Netwerk-ADB** in, een geavanceerde instelling onder **Systeem**.
2. Start het paneel opnieuw op.
3. Schakel **Netwerk-ADB** weer uit als je klaar bent.
