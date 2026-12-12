---
title: De snelheidsrace
description: Twee identieke wandpanelen, hetzelfde dashboard en dezelfde aanrakingen op hetzelfde moment. Het ene draait de Home Assistant Companion-app op de webengine van de paneelfirmware. Het andere draait Panel Assistant. Gemeten, gefilmd en waarom vertraging belangrijker is dan de stopwatch.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Op 25 oktober 2026 draaiden twee Sonoff NSPanel Pro 86-panelen naast elkaar op dezelfde Home Assistant, elk met een identieke kopie van hetzelfde dashboard. Een script raakt beide schermen op hetzelfde moment aan, pagina na pagina. Een klok onder elk paneel stopt wanneer dat scherm heeft gereageerd. Het linkerpaneel draait de Home Assistant Companion-app op de webengine die met de paneelfirmware wordt geleverd. Het rechterpaneel draait Panel Assistant op een compatibele Chromium 138-WebView. Daarna wisselen de panelen van rol en begint de race opnieuw, zodat de eigen snelheid van geen van beide panelen het resultaat kan vertekenen.

## Tekenen: ongeveer tweemaal zo snel

![Film A: het eerste paneel met de Companion-app en het tweede met Panel Assistant, op hetzelfde moment in de race](/screenshots/drag-race-film-a.gif)

Zeven aanrakingen: drie paginawisselingen, terug naar de startpagina en drie tikken op een lichtkaart. Drie runs in elke richting; de films tonen de middelste run en de panelen wisselen tussen de films van rol.

|                                              | Companion-app, webengine van de firmware | Panel Assistant, eigen webengine |
| -------------------------------------------- | ---------------------------------------- | -------------------------------- |
| Eerste opstelling, mediaan van drie runs     | 11.7 s                                   | 6.4 s                            |
| Tweede opstelling, panelen gewisseld         | 14.3 s                                   | 6.1 s                            |
| Processorgebruik van de tekenprocessen       | 1.3 tot 1.5 kernen                       | 0.4 tot 0.6 kernen               |
| Beeldsnelheid van de dashboardpagina in rust | 5 beelden per seconde                    | 59 beelden per seconde           |
| Entiteiten die de pagina volgt               | 4,118                                    | 54                               |

Tijdens deze tests volgde de pagina onder Panel Assistant alleen de entiteiten die ze toonde. Onder de Companion-app ontving ze toestandswijzigingen voor duizenden entiteiten. In de vergelijking verschilden ook de renderer en de WebView-engine. Deze metingen tonen daarom het verschil tussen de twee opstellingen als geheel.

![Film B: de panelen gewisseld, het tweede met de Companion-app en het eerste met Panel Assistant](/screenshots/drag-race-film-b.gif)

## Vertraging: het echte probleem

Tweemaal zo snel op een stopwatch is een bescheiden verbetering. Dat is niet wat je aan de muur merkt. Je merkt het moment waarop je op een knop drukt en er niets gebeurt.

Je drukt. Je verwacht verandering. Na meer dan een halve seconde zonder reactie denk je dat je miste en druk je opnieuw. Nu komen beide aanrakingen aan: het licht gaat aan en meteen weer uit, of de gevraagde pagina verschijnt en wordt vervangen door die van je tweede druk. Je deed alles goed en kreeg het tegenovergestelde. Zo’n paneel is niet traag; het is onbruikbaar, en na een week vertrouwt niemand in huis het meer.

![De dubbele druk: dezelfde tik op hetzelfde licht op beide panelen, met de menselijke regel om na een seconde zonder reactie opnieuw te tikken](/screenshots/drag-race-double-press.gif)

Dezelfde twee panelen, dezelfde lichtkaart, het licht op beide uit. Een vinger tikt op het licht en volgt de regel die iedereen volgt: is na een seconde niets veranderd, tik dan opnieuw, tot drie keer.

|                                      | Companion-app, webengine van de firmware                     | Panel Assistant, eigen webengine |
| ------------------------------------ | ------------------------------------------------------------ | -------------------------------- |
| Licht zichtbaar aan na de eerste tik | 15.2 s, na drie tikken                                       | 0.3 s, na één tik                |
| De andere twee opnamen               | 7 s na één tik; pagina nog aan het laden, drie tikken, niets | 0.3 s na één tik, elke keer      |

Vijftien seconden is geen traag paneel. Het is een paneel dat je hebt opgegeven en waarvan je bent weggelopen, waarna achter je het licht aangaat. In de gefilmde poging kwam de zichtbare reactie bij de opstelling met de Companion-app na de herhaalde tikken. Bij de opstelling met Panel Assistant gaf de eerste tik na 0,3 s een zichtbare reactie.

## Hoe het is gemeten

- Twee Sonoff NSPanel Pro 86-panelen (vierkern Rockchip PX30, schermen van 480 bij 480) op één Home Assistant-productie-installatie met ongeveer 4,100 entiteiten en zo’n 20 toestandswijzigingen per seconde.
- Twee kopieën van één dashboard, identiek op het licht achter één kaart na, zodat de panelen nooit om één entiteit strijden.
- De Companion-app 2026.6.5 draaide op Chromium 107, de webengine in de firmware van de testpanelen. Panel Assistant draaide op Chromium 138, de compatibele webengine voor deze tests.
- Aanrakingen op beide panelen op hetzelfde moment als ruwe schermgebeurtenissen ingevoerd. Elke stap door het paneel zelf vastgelegd; de klok loopt van de aanraking totdat het scherm niet meer verandert. Een stap die aan het einde van de clip nog verandert, maakt de run ongeldig.
- Drie runs in elke richting, de middelste run gefilmd. Een muziekkaart die songteksten van internet ophaalde, is verwijderd, omdat geen paneel-app een externe dienst sneller kan maken. De livecamerapagina is weggelaten omdat die tijd voor het opzetten van de stream meet, in plaats van dashboardwerk.

Dezelfde cijfers zijn live op elk Panel Assistant-paneel te zien onder **Prestaties** in de webinterface; zie [Prestaties](/nl/manage/performance/) om ze op je eigen hardware te lezen.
