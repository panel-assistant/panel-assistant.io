---
title: De dragrace
description: Twee identieke wandpanelen, hetzelfde dashboard en dezelfde aanrakingen op hetzelfde moment. Het ene draait de Home Assistant Companion-app op de webengine van de paneelfirmware. Het andere draait Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant verwerkte zeven aanrakingen in ongeveer de helft van de tijd die de Home Assistant Companion-app nodig had. Voor de test zijn twee Sonoff NSPanel Pro 86-panelen gebruikt. Zodra je paneel Panel Assistant draait, kun je zelf metingen doen. Volg daarvoor de stappen onder [Prestaties](/nl/manage/performance/).

<a id="rendering"></a>

## Weergave

![Film A: het eerste paneel met de Companion-app en het tweede met Panel Assistant, die tegelijk van start gaan](/screenshots/drag-race-film-a.gif)

De zeven aanrakingen bestaan uit drie paginawisselingen, een terugkeer naar de startpagina en drie tikken op een lichtkaart. Elke film toont de middelste tijd van drie metingen.

|                                              | Companion-app, webengine van de firmware | Panel Assistant, eigen webengine |
| -------------------------------------------- | ---------------------------------------- | -------------------------------- |
| Zeven aanrakingen, mediaan van drie metingen | 11,7 s                                   | 6,4 s                            |
| Zeven aanrakingen, panelen gewisseld         | 14,3 s                                   | 6,1 s                            |
| Processorgebruik van de tekenprocessen       | 1,3 tot 1,5 kernen                       | 0,4 tot 0,6 kernen               |
| Beeldsnelheid van het dashboard in rust      | 5 beelden per seconde                    | 59 beelden per seconde           |
| Entiteiten die de pagina volgde              | 4.118                                    | 54                               |

Het [entiteitenfilter](/nl/manage/performance/) van Panel Assistant stond aan, waardoor de pagina alleen de entiteiten volgde die ze toonde. Ook de webengine en de dashboardrenderer verschilden. De tijden vergelijken dus de volledige opstellingen, niet alleen de apps.

Voor de tweede film wisselden de panelen van rol.

![Film B: de panelen gewisseld, het tweede met de Companion-app en het eerste met Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## De eerste tik

Als een paneel traag reageert, denk je dat je ernaast hebt getikt en tik je opnieuw. Beide tikken tellen dan mee, waardoor het licht aangaat en meteen weer uitgaat. Bij Panel Assistant was in alle drie de opnamen 0,3 s na één tik te zien dat het licht aan was.

![De dubbele tik: dezelfde tik op hetzelfde licht op beide panelen, waarbij je zoals gewoonlijk na een seconde zonder reactie opnieuw tikt](/screenshots/drag-race-double-press.gif)

Op beide panelen wordt op hetzelfde licht getikt. Als er na een seconde niets is veranderd, wordt er opnieuw getikt, tot drie keer in totaal.

| Tijd totdat te zien was dat het licht aan was | Companion-app                                     | Panel Assistant   |
| --------------------------------------------- | ------------------------------------------------- | ----------------- |
| Gefilmde poging                               | 15,2 s, na drie tikken                            | 0,3 s, na één tik |
| Andere poging                                 | 7 s, na één tik                                   | 0,3 s, na één tik |
| Andere poging                                 | Niet aan na drie tikken, pagina nog aan het laden | 0,3 s, na één tik |

<a id="how-it-was-measured"></a>

## Hoe het is gemeten

- **Datum:** 25 oktober 2026.
- **Panelen:** twee Sonoff NSPanel Pro 86-panelen, elk met een Rockchip PX30 met vier kernen en een scherm van 480 bij 480.
- **Home Assistant:** één productiesysteem met ongeveer 4.100 entiteiten en zo’n 20 toestandswijzigingen per seconde.
- **Dashboard:** twee kopieën, identiek op de lamp die met één van de kaarten wordt bediend na.
- **Companion-app:** versie 2026.6.5 op de webengine van de firmware, Chromium 107.
- **Panel Assistant:** een compatibele webengine, Chromium 138.
- **Tijdmeting:** vanaf een gelijktijdige aanraking op beide panelen totdat het scherm niet meer verandert.
- **Weggelaten:** een muziekkaart die songteksten van internet ophaalde en de pagina met live camerabeelden.
