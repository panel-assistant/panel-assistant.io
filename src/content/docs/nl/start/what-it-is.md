---
title: Hoe het werkt
description: Wat Panel Assistant op een paneel zet en wat in Home Assistant blijft.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant bestaat uit twee delen: een integratie in Home Assistant en een app op elk paneel. De integratie installeert de app voor je. Volg [Aan de slag](/nl/start/getting-started/) om te beginnen.

<a id="in-home-assistant-the-integration"></a>

## In Home Assistant: de integratie

In Home Assistant 2026.11 of nieuwer installeer je de integratie via de Marketplace. In versie 2026.8.3 tot en met 2026.10 [gebruik je HACS](/nl/home-assistant/custom-integration/).

Geef de integratie het netwerkadres van een nieuw paneel of sluit het paneel aan op je laptop. De integratie controleert het paneel, installeert de app, start die en maakt daarna het apparaat aan.

Als de app al op een paneel draait, voegt de integratie het paneel toe zonder de app opnieuw te installeren.

Elk paneel verschijnt als apparaat met zijn eigen status en diagnostische gegevens. Beheerders kunnen ook vanuit de Panel Assistant-zijbalk de eigen webinterface van een paneel openen.

<a id="on-the-panel-the-app"></a>

## Op het paneel: de app

- **Geeft je bestaande Home Assistant-dashboard weer.** Tijdens het instellen krijg je mogelijk de optie om entiteiten te filteren. Met die optie ingeschakeld vraagt de app alleen de entiteiten op die het dashboard gebruikt. Op een goedkoop paneel maakt dat grotendeels het verschil tussen haperen en niet haperen.
- **Bestuurt de hardware.** Het scherm, de LED’s, knoppen, relais en sensoren die je model heeft, verschijnen in Home Assistant als entiteiten. Een ontbrekende functie wordt weggelaten of als niet beschikbaar weergegeven, met de reden erbij.
- **Beheert het startscherm.** De app vervangt het startscherm van de fabrikant. Bij het [verwijderen](/nl/manage/removal-risks/#what-removal-does) wordt geprobeerd dat te herstellen. De app voegt navigatie op het scherm toe aan een paneel zonder knoppen en biedt een statuspagina op je netwerk.
- **Herstelt zichzelf** als er iets misgaat.

Sommige modellen hebben een eigen [hardwareprofiel](/nl/reference/profiles/), een bestand met platte tekst dat je in je browser kunt bewerken.

Een [compatibel paneel](/nl/install/supported-panels/#what-a-panel-needs) zonder eigen profiel start met het profiel Generic. Dat ondersteunt het dashboard, helderheid, audio, navigatie en standaard Android-sensoren, zoals licht- en nabijheidssensoren. Voor LED’s, knoppen en relais heb je een profiel voor je model nodig. Je kunt dat [aanvragen of zelf schrijven](/nl/install/supported-panels/#every-other-android-panel).

Op sommige pagina’s van deze site heet de app ha-paneld. Het is dezelfde app, dus je hoeft niets extra’s te installeren.

<a id="where-the-pieces-live"></a>

## Waar de onderdelen staan

De [integratie](https://github.com/panel-assistant/ha-integration) en de [app](https://github.com/panel-assistant/android) zijn gratis en open source en bevatten geen code van fabrikanten.

<a id="what-it-is-not"></a>

## Wat het niet is

Panel Assistant is bedoeld voor wandpanelen op netstroom die uitsluitend als bedieningspaneel dienen. Het kan op tablets en telefoons draaien, maar is daar niet voor ontworpen. Het draait de dashboards die je al hebt en maakt geen nieuwe.

Panel Assistant is nog niet af en de hardwareondersteuning verschilt per model. Kijk voor jouw model bij [Wordt mijn paneel ondersteund?](/nl/install/supported-panels/)
