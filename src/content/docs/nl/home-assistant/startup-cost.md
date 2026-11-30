---
title: Extra opstarttijd
description: Hoeveel tijd Panel Assistant toevoegt aan het opstarten van Home Assistant, hoe die tijd beperkt blijft en hoe die is gemeten.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant wacht tot alle integraties hun initialisatie hebben voltooid voordat het meldt dat het is opgestart. Op deze pagina lees je hoeveel van die wachttijd Panel Assistant 1.1 volgens de metingen in beslag neemt en wat die tijd kort houdt.

## Hoeveel tijd het kost

| Panelen | Alle panelen antwoorden | Panelen uitgeschakeld | Panelen accepteren een verbinding maar antwoorden nooit |
| ------- | ----------------------- | --------------------- | ------------------------------------------------------- |
| 1       | 0.3 s                   | 0.1 s                 | 2.6 s (11.7 s in 1.0)                                   |
| 10      | 0.3 s                   | 0.1 s                 | 2.6 s (11.7 s in 1.0)                                   |
| 30      | 0.4 s                   | 0.2 s                 | 2.6 s (11.7 s in 1.0)                                   |

Elk getal is de totale initialisatietijd van Panel Assistant zoals Home Assistant die rapporteert, als mediaan van drie opstarts van een nieuwe installatie. Ongeacht het aantal panelen kost het gezamenlijke werk dat maar één keer gebeurt ongeveer 0,14 s. De rest van de tijd wordt bepaald door het traagste paneel, omdat de panelen parallel worden geïnitialiseerd. Bij panelen die antwoorden komt bijna al die tijd voor rekening van de reactietijd van het paneel zelf. Extra panelen kosten daardoor vrijwel geen tijd. Dertig panelen duurden 0,06 s langer dan één.

In dezelfde metingen hield geen enkel onderdeel van het eigen werk van Panel Assistant de eventloop van Home Assistant tijdens de initialisatie langer dan 0,03 s achtereen bezet. Andere integraties die tegelijk opstarten hoeven daardoor niet te wachten.

Bij een grote productie-installatie van Home Assistant met ongeveer 200 integraties en tien panelen rapporteerde Home Assistant 8,3 s voor een ontwikkelbuild van Panel Assistant 1.1 van vóór deze optimalisatie. Tijdens die opstart was een van de panelen zelf aan het herstarten. Bij 29 herstarts in een week overschreed Panel Assistant één keer de waarschuwingsgrens van 10 seconden van Home Assistant.

## Hoe de opstarttijd beperkt blijft

- **Panelen worden parallel uitgelezen.** Bij alle panelen worden de eerste gezondheidsstatus en de eerste updatestatus tegelijk opgevraagd. Ook de twee uitlezingen per paneel lopen parallel.
- **Een paneel dat niet antwoordt, kan het opstarten niet blijven ophouden.** De initialisatie wacht maximaal 2,5 s op het eerste antwoord van een paneel. Dat is ongeveer tweemaal de langste wachttijd op een eerste antwoord van een echt paneel, gemeten vanaf een Home Assistant-host. In 1.0 hield een paneel dat de verbinding accepteerde maar nooit antwoordde het opstarten van Home Assistant 11,7 s op. De uitlezing gaat op de achtergrond door en de entiteiten van het paneel worden bijgewerkt zodra het antwoordt.
- **Een verbonden paneel blijft als beschikbaar zichtbaar.** Als een paneel verbinding maakt met Home Assistant terwijl de eerste uitlezing nog op antwoord wacht, verschijnt het meteen als verbonden.
- **Controles op nieuwe versies houden niets op.** Het zoeken naar nieuwe versies gebeurt op de achtergrond, buiten de initialisatie.
- **Een test bewaakt dit gedrag.** De testsuite van Panel Assistant initialiseert 30 panelen. De test mislukt als een paneel dat nooit antwoordt de initialisatie ophoudt of als de initialisatie de waarschuwingsgrens van 10 seconden van Home Assistant bereikt. Dit wordt getest met panelen die antwoorden en met panelen die nooit antwoorden.

Telkens als Home Assistant opstart, schrijft Panel Assistant één regel op infoniveau naar het logboek met zijn eigen initialisatietijd, het aantal panelen, het traagste paneel en het aantal panelen dat binnen de wachttijd nog niet had geantwoord. Home Assistant verbergt inforegels standaard. Voeg het volgende toe aan `configuration.yaml` om die regel te zien.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Hoe de metingen zijn uitgevoerd

- **Productie, alleen-lezen.** De initialisatietijden van Home Assistant zijn uitgelezen via de eigen WebSocket-API (`integration/setup_info`). De metingen omvatten ook het Home Assistant Core-logboek van 29 herstarts in een week en de reactietijd van de lokale API van elk paneel, driemaal gemeten vanaf de Home Assistant-host.
- **Ontwikkeling.** Een nieuwe Home Assistant-installatie met dezelfde Home Assistant-versie als de testsuite is drie keer opgestart voor elk van de aantallen 1, 10 en 30 Panel Assistant-vermeldingen. Op dezelfde machine draaiden gesimuleerde panelen. Die antwoordden na de vanaf de productiehost gemeten reactietijd, weigerden de verbinding (een uitgeschakeld paneel) of accepteerden de verbinding en antwoordden nooit (een vastgelopen paneel). Een kleine aanvullende integratie registreerde de initialisatiefasen van Panel Assistant, de vertragingen van de eventloop en alle verzoeken die de gesimuleerde panelen ontvingen. Een debugrun rapporteerde elke eventloopcallback die langer duurde dan 0,02 s.
- **Imports.** Het laden van de code van Panel Assistant kost ongeveer 0,45 s, grotendeels door de audiostreamingbibliotheek die de spraakfuncties gebruiken. Home Assistant laadt de code op een afzonderlijke workerthread buiten de eventloop. Dat gebeurt nog steeds tijdens de initialisatie. Home Assistant accepteert paneelverbindingen voordat het volledig is opgestart. Een paneel dat verbinding maakt voordat de spraakserver beschikbaar is, krijgt voor die verbinding geen spraakstreaming.
