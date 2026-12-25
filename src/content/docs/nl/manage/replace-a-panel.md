---
title: Een defect paneel vervangen
description: Vervang een defect wandpaneel en behoud je entiteits-ID's, geschiedenis en de meeste automatiseringen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Een nieuw paneel kan de entiteits-ID's van het oude paneel gebruiken. Zo blijven je dashboards en de meeste automatiseringen werken en loopt je geschiedenis door.

:::caution
Voer stap 1 en 2 uit voordat je het oude paneel verwijdert. In Panel Assistant 1.0 verwijder je daarmee ook de back-ups van het paneel.
:::

Weet je niet zeker of het paneel defect is? Probeer dan eerst [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="1-write-down-its-details"></a>

## 1. Noteer de gegevens van het paneel

Ga in Home Assistant naar de apparaatpagina van het oude paneel en noteer:

- de naam, de ruimte en de entiteits-ID's die je gebruikt. Je vindt de ID's in de instellingen van elke entiteit
- de automatiseringen, scripts en scènes die daar staan
- de entiteiten die je hebt hernoemd, verborgen of ingeschakeld, de relais die als lamp, slot of ventilator worden weergegeven en de helpers

Heb je het paneel al verwijderd? Open je automatiseringen, scripts en dashboardkaarten om ze te bewerken en zoek de entiteits-ID's van het paneel op. Noteer bij welke een onbekend apparaat staat.

<a id="2-save-its-last-backup"></a>

## 2. Bewaar de laatste back-up

Sla deze stap over in Panel Assistant 1.1. Back-ups blijven 30 dagen bewaard nadat je het paneel hebt verwijderd.

Kopieer in 1.0 de map `panel_assistant/backups` uit de configuratiemap van Home Assistant naar je computer. Dat kan met een app voor het delen van bestanden uit **Instellingen**, **Apps**. Houd de kopie privé, want die bevat inloggegevens.

Geen back-up? Je kunt de instellingen opnieuw handmatig kiezen.

<a id="3-delete-the-old-panel"></a>

## 3. Verwijder het oude paneel

Ga naar **Instellingen**, **Apparaten en diensten**, **Panel Assistant**. Open het menu met de drie puntjes van het oude paneel en kies **Verwijderen**.

<a id="4-add-the-new-panel"></a>

## 4. Voeg het nieuwe paneel toe

Is het paneel aangesloten op het lichtnet? Schakel dan de groep uit voordat je de panelen verwisselt. [Voeg daarna het nieuwe paneel toe](/nl/install/installing-ha-paneld/). Kies in de installatiewizard de volgende instellingen:

- **Weergavenaam:** gebruik de naam uit de oude entiteits-ID's. Bij `sensor.hallway_wall_panel_temperature` is Hallway de ruimte en Wall Panel de naam.
- **Ruimte:** kies de oude ruimte alleen als die in de oude ID's vóór de volledige naam staat. Bij `sensor.porch_panel_temperature` is Porch Panel de naam en is er geen ruimte opgegeven. Laat het veld anders leeg, zowel hier als in het laatste venster van Home Assistant, en stel de ruimte na stap 6 in.

<a id="5-check-the-entity-ids"></a>

## 5. Controleer de entiteits-ID's

Wijken de ID's af van wat je hebt genoteerd? Open dan de apparaatpagina van het nieuwe paneel:

1. Stel de ruimte in als die ontbreekt, tenzij je het veld volgens stap 4 leeg moest laten.
2. Open het menu met de drie puntjes en kies **Entiteits-ID's opnieuw aanmaken**. Je ziet de nieuwe ID's voordat er iets verandert.
3. Krijg je zo meer van je oude ID's terug? Kies dan **Bijwerken**. Kies anders **Annuleren**.
4. Wijzig de ID's die nog afwijken in de instellingen van de betreffende entiteit.

<a id="6-restore-the-settings"></a>

## 6. Herstel de instellingen

Sla deze stap over als het nieuwe paneel een ander model is en je handmatig het hardwareprofiel van het oude paneel hebt gekozen.

- **1.1:** open in de zijbalk van Panel Assistant **Alle panelen**, **Back-ups**. Kies op de kaart van het nieuwe paneel **Herstellen vanaf een ander paneel**. Ontbreekt die optie of het oude paneel? Kies de instellingen dan handmatig.
- **1.0:** kies in de zijbalk van Panel Assistant het nieuwe paneel en daarna **Installeren**. Kies onder **Back-up en herstel** het nieuwste bestand waarvan het voorbeeld het oude paneel toont en kies daarna **Deze bundel nu herstellen**.

<a id="7-redo-the-rest"></a>

## 7. Stel de rest opnieuw in

Samen met het oude paneel verwijdert Home Assistant ook het volgende:

- de namen, pictogrammen en labels die je aan de entiteiten hebt gegeven en de instellingen voor welke entiteiten je hebt verborgen of ingeschakeld
- je keuze van wat Assist mag gebruiken. Controleer dus of er geen privégegevens opnieuw toegankelijk zijn
- de weergave van relais als lamp, slot of ventilator en sommige helpers

Automatiseringen en scripts die het paneel als apparaat gebruiken, werken ook niet meer, soms **zonder waarschuwing**. Open ze een voor een, kies het nieuwe paneel en sla de wijzigingen op.
