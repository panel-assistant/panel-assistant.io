---
title: Kappløpet
description: To identiske veggpaneler med samme dashbord og samme trykk i samme øyeblikk. Det ene kjører Home Assistant Companion på fastvarens nettlesermotor, det andre kjører Panel Assistant. Se målingene og filmene, og hvorfor treg respons betyr mer enn stoppeklokka.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

25. oktober 2026 kjørte to Sonoff NSPanel Pro 86 side om side mot samme Home Assistant-instans. Hvert panel viste en identisk kopi av det samme dashbordet. Et skript trykker på begge skjermene i samme øyeblikk, side for side. En klokke under hvert panel stopper når skjermen har svart. Det venstre panelet kjører Home Assistant Companion-appen på nettlesermotoren som følger med panelets fastvare. Det høyre kjører Panel Assistant på en kompatibel Chromium 138 WebView. Deretter bytter panelene roller og kjører testen på nytt, slik at forskjeller mellom selve panelene ikke påvirker resultatet ensidig.

<a id="rendering-about-twice-as-fast"></a>

## Gjengivelse: omtrent dobbelt så rask

![Film A: første panel kjører Companion-appen og det andre Panel Assistant. De kjører testen samtidig.](/screenshots/drag-race-film-a.gif)

Sju trykk: tre sideskift, tilbake til startsiden og tre trykk på et lyskort. Det ble kjørt tre forsøk med hver rollefordeling. Filmene viser medianforsøket, og panelene bytter roller mellom filmene.

|                                              | Companion-appen med fastvarens nettlesermotor | Panel Assistant med egen nettlesermotor |
| -------------------------------------------- | --------------------------------------------- | --------------------------------------- |
| Første rollefordeling, median av tre forsøk  | 11,7 s                                        | 6,4 s                                   |
| Andre rollefordeling, panelene byttet roller | 14,3 s                                        | 6,1 s                                   |
| Prosessorbruk for tegneprosessene            | 1,3 til 1,5 kjerner                           | 0,4 til 0,6 kjerner                     |
| Dashbordsidens bildefrekvens i hvile         | 5 bilder i sekundet                           | 59 bilder i sekundet                    |
| Antall entiteter siden følger                | 4 118                                         | 54                                      |

I disse forsøkene fulgte siden i Panel Assistant bare entitetene den viste. I Companion-appen mottok den tilstandsendringer for tusenvis av entiteter. Sammenligningen brukte også ulik gjengivelse og WebView-motor, så målingene viser forskjellen mellom de to oppsettene som helhet.

![Film B: Panelet som kjørte Companion-appen, kjører nå Panel Assistant, og omvendt.](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## Treg respons er det virkelige problemet

Dobbelt så rask på stoppeklokka er en moderat forbedring. På veggen er det øyeblikket der du trykker på en knapp og ingenting skjer, du legger merke til.

Du trykker og forventer en endring. Når det har gått mer enn et halvt sekund uten reaksjon, antar du at du bommet, og trykker igjen. Nå slår begge trykkene inn. Lyset slås på og straks av igjen, eller siden du ba om, dukker opp og erstattes av siden det andre trykket ba om. Du gjorde alt riktig og fikk det motsatte av det du ville ha. Et slikt panel er ubrukelig. Etter en uke er det ingen i huset som stoler på det.

![Dobbelttrykket: samme trykk på samme lys på begge paneler. Hvis ingenting skjer etter ett sekund, trykker personen igjen.](/screenshots/drag-race-double-press.gif)

Samme to paneler, samme lyskort, lyset av på begge. En finger trykker på lyset. Hvis ingenting har endret seg etter ett sekund, trykker den på nytt, opptil tre trykk til sammen.

|                                    | Companion-appen med fastvarens nettlesermotor                                                  | Panel Assistant med egen nettlesermotor |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------- |
| Lyset synlig på etter første trykk | 15,2 s, etter tre trykk                                                                        | 0,3 s, etter ett trykk                  |
| De to andre opptakene              | 7 s etter ett trykk. I det andre opptaket lastet siden fortsatt, uten respons etter tre trykk. | 0,3 s etter ett trykk, hver gang        |

På femten sekunder rekker du å gi opp og gå din vei før lyset kommer på bak deg. I det filmede forsøket kom den synlige responsen i Companion-oppsettet etter de gjentatte trykkene. I oppsettet med Panel Assistant ga det første trykket en synlig reaksjon etter 0,3 s.

<a id="how-it-was-measured"></a>

## Slik ble det målt

- To Sonoff NSPanel Pro 86 (firekjerners Rockchip PX30, skjermer på 480 × 480) mot én Home Assistant-instans i bruk, med omtrent 4 100 entiteter og rundt 20 tilstandsendringer i sekundet.
- To kopier av ett dashbord, identiske bortsett fra lyset bak det ene kortet, slik at panelene aldri konkurrerer om samme entitet.
- Companion-appen 2026.6.5 på testpanelenes medfølgende nettlesermotor, Chromium 107. Panel Assistant på Chromium 138, den kompatible nettlesermotoren som ble brukt i disse forsøkene.
- Rå skjermhendelser sendt til begge paneler i samme øyeblikk. Hvert trinn registreres av panelet selv. Klokka går fra trykket til skjermen slutter å endre seg. Hvis skjermen fortsatt endrer seg når klippet for trinnet slutter, forkastes forsøket.
- Tre forsøk med hver rollefordeling. Medianforsøket ble filmet. Et musikkort som hentet sangtekster fra internett, ble tatt ut fordi ingen panelapp kan gjøre den eksterne tjenesten raskere. Kamerasiden med direktesending ble også tatt ut fordi tiden går med til oppstart av strømmen, ikke til arbeid med dashbordet.

Du kan se prosessorbruk, responstid på dashbordet og Home Assistants strøm av tilstandsendringer for ditt eget panel under **Ytelse** (<span lang="en">**Performance**</span> i 1.0) i panelets nettgrensesnitt. Se [Ytelse](/nb/manage/performance/) for hvordan du leser målingene.
