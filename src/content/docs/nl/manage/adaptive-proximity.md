---
title: Adaptieve nabijheidsdetectie en wekken door zwaaien
description: Stel de nabijheidssensor van het paneel in, wek het scherm door te zwaaien en kies wanneer het in de slaapstand gaat.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Om het scherm te wekken door te zwaaien, open je **Configureren** in de [webinterface van het paneel](/nl/home-assistant/custom-integration/). Open **Gedrag** en schakel **Wekken door zwaaien** in. Deze optie staat standaard uit.

Hiervoor moet het paneel een werkende nabijheidssensor hebben waarvan het de signalen heeft leren interpreteren. Geeft de webinterface niet aan dat de sensor gereed is, doorloop dan de begeleide configuratie.

Bij sommige panelen gaat het scherm aan zodra je een hand dichterbij brengt. Bij andere moet je twee keer zwaaien. Het sensorprofiel of de begeleide configuratie bepaalt welke beweging nodig is.

<a id="guided-setup"></a>

## Begeleide configuratie

1. Open **Configureren** en vervolgens **Aanwezigheid & wekken**.
2. Kies **Nabijheidsdetectie op het paneel instellen** als die optie beschikbaar is.
3. Volg de instructies op het scherm van het paneel zelf.
4. Bekijk het resultaat en sla het op het paneel op.

![De begeleide configuratie van nabijheidsdetectie op het paneel, bij stap 3 van 7, waarin je wordt gevraagd op je gebruikelijke manier naar het paneel toe te lopen terwijl het aftelt](/screenshots/proximity-setup-screen-480.gif)

De configuratie is optioneel als **Aanwezigheid** op **Automatisch** staat en de sensor een afstand doorgeeft. Een sensor die alleen dichtbij of ver weg doorgeeft, moet je configureren, tenzij het sensorprofiel standaardwaarden bevat.

**Profielstandaarden herstellen** vervangt je opgeslagen kalibratie door de standaardwaarden van het sensorprofiel, voor zover beschikbaar.

<a id="screen-sleep"></a>

## Scherm uitschakelen

Zoek onder **Configureren** de kaart **Automatische slaapstand**. Met **Automatische slaapstand** aan schakelt het paneel het scherm uit als er niemand in de buurt is. Onder **Aanwezigheid** kies je hoe het paneel dat vaststelt:

- **Automatisch** leert de signalen van een afstandssensor te interpreteren aan de hand van je aanrakingen. Andere sensoren gebruiken de standaardwaarden van het profiel of de begeleide configuratie.
- **Home Assistant-apparaat** gebruikt aanwezigheidsapparaten in de ruimte van het paneel.
- **Handmatig** gebruikt de meetwaarden uit de begeleide configuratie.
- **Hybride** begint met die meetwaarden en blijft bijleren.

Als het paneel een aanwezigheidssensor gebruikt, wacht het minstens 10 minuten nadat het voor het laatst aanwezigheid of een aanraking heeft gedetecteerd. Het kan leren langer te wachten, tot een uur.

Staat Aanwezigheid op **Uit** of is er voor **Home Assistant-apparaat** geen bruikbaar apparaat, dan gaat het scherm uit na de **Wachttijd zonder aanraking**. De standaardwaarde is 30 seconden zonder aanraking.

<a id="room-lights"></a>

### Verlichting in de ruimte

Voor **Verlichting in de ruimte telt als aanwezigheid** heb je Panel Assistant 1.1 en versie 1.1 van de paneelapp nodig. Deze optie staat standaard uit. Ze werkt in alle aanwezigheidsmodi, maar alleen als de automatische slaapstand aanstaat.

De lampen in de ruimte van het paneel tellen mee, of de lampen die je zelf kiest. Zodra een van die lampen aangaat, ontwaakt het scherm. Zolang er een lamp aanblijft, telt dat als aanwezigheid.

Zijn alle lampen uit en wordt er niemand gedetecteerd, dan gaat het scherm uit zodra de hierboven beschreven wachttijd is verstreken.

<a id="home-assistant-entities"></a>

## Home Assistant-entiteiten

Een paneel met een werkende nabijheidssensor waarvan het de signalen heeft leren interpreteren, voegt de volgende entiteiten toe:

- `binary_sensor.<panel>_proximity`: dichtbij of ver weg.
- `sensor.<panel>_proximity_level`: van 0 (ver weg) tot 100 (dichtbij). Een sensor die alleen dichtbij of ver weg doorgeeft, geeft alleen 0 of 100 door.

Zolang het paneel verbonden is, tonen beide entiteiten **Onbekend** als er onvoldoende gegevens zijn of de sensor niet goed werkt.

Panel Assistant 1.1 voegt ook de getalentiteit Wachttijd zonder aanraking toe. Deze is bij het aanmaken uitgeschakeld.
