---
title: Extra opstarttijd
description: Hoeveel tijd Panel Assistant toevoegt aan het opstarten van Home Assistant en hoe je dat op je eigen systeem kunt zien.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Bij tests waarbij alle panelen antwoordden, nam Panel Assistant 1.1 0,3 tot 0,4 s van de opstarttijd van Home Assistant in beslag. Een vastgelopen paneel kan de initialisatie ongeveer 2,6 s ophouden, of 11,7 s in versie 1.0. Extra panelen kosten vrijwel geen tijd.

<a id="see-your-own-setup-time"></a>

## Je eigen initialisatietijd bekijken

Hiervoor heb je Panel Assistant 1.1 nodig. Voeg het volgende toe aan `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Start Home Assistant opnieuw op. Open **Instellingen → Systeem → Logboeken** en kies **Ruwe logboeken weergeven** in het menu. De regel met `Panel Assistant set up in` toont:

- de initialisatietijd van Panel Assistant zelf
- het aantal panelen
- de initialisatietijd van het traagste paneel
- hoeveel panelen niet op tijd hadden geantwoord

<a id="what-it-costs"></a>

## Hoeveel tijd het kost

| Panelen | Alle panelen antwoorden | Panelen staan aan, maar de app draait niet | Panelen zijn vastgelopen |
| ------- | ----------------------- | ------------------------------------------ | ------------------------ |
| 1       | 0,3 s                   | 0,1 s                                      | 2,6 s                    |
| 10      | 0,3 s                   | 0,1 s                                      | 2,6 s                    |
| 30      | 0,4 s                   | 0,2 s                                      | 2,6 s                    |

Deze cijfers gelden voor Panel Assistant 1.1 met gesimuleerde panelen. Elk getal is de middelste meetwaarde van drie keer opstarten van een nieuwe Home Assistant-installatie.

Voor uitgeschakelde panelen zijn geen metingen gedaan. Reken op een wachttijd van maximaal 2,5 s, net als bij een vastgelopen paneel.

Een grote Home Assistant-installatie met ongeveer 200 integraties en tien panelen meldde 8,3 s terwijl een van de panelen opnieuw opstartte. Dit was een ontwikkelbuild van 1.1 van vóór de aanpassingen om de initialisatietijd te verkorten.

<a id="when-a-panel-does-not-answer"></a>

## Als een paneel niet antwoordt

Panel Assistant 1.1 wacht maximaal 2,5 s op het eerste antwoord van een paneel en gaat daarna zonder dat antwoord verder. De entiteiten van het paneel worden bijgewerkt zodra het antwoordt.
