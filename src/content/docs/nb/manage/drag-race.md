---
title: Kappløpet
description: To identiske veggpaneler med samme dashbord og samme trykk i samme øyeblikk. Det ene kjører Home Assistant Companion-appen på fastvarens nettlesermotor. Det andre kjører Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant brukte omtrent halvparten så lang tid som Home Assistant Companion-appen på sju trykk. Testen ble utført med to Sonoff NSPanel Pro 86. Følg veiledningen under [Ytelse](/nb/manage/performance/) for å måle ytelsen på ditt eget panel når det kjører Panel Assistant.

<a id="rendering"></a>

## Gjengivelse

![Film A: Det første panelet kjører Companion-appen og det andre Panel Assistant. De kjører testen samtidig.](/screenshots/drag-race-film-a.gif)

De sju trykkene er tre sideskift, en retur til startsiden og tre trykk på et lyskort. Hver film viser det av tre forsøk som hadde den midterste tiden.

|                                   | Companion-appen med fastvarens nettlesermotor | Panel Assistant med egen nettlesermotor |
| --------------------------------- | --------------------------------------------- | --------------------------------------- |
| Sju trykk, median av tre forsøk   | 11,7 s                                        | 6,4 s                                   |
| Sju trykk, panelene byttet roller | 14,3 s                                        | 6,1 s                                   |
| Prosessorbruk for tegneprosessene | 1,3 til 1,5 kjerner                           | 0,4 til 0,6 kjerner                     |
| Dashbordets bildefrekvens i hvile | 5 bilder i sekundet                           | 59 bilder i sekundet                    |
| Antall entiteter siden fulgte     | 4 118                                         | 54                                      |

[Entitetsfilteret](/nb/manage/performance/) i Panel Assistant var slått på, så siden fulgte bare entitetene den viste. Nettlesermotoren og måten dashbordet ble gjengitt på, var også forskjellige. Tidene sammenligner derfor de to oppsettene som helhet, ikke bare appene.

Deretter byttet panelene roller i den andre filmen.

![Film B: Panelene har byttet roller. Det andre kjører Companion-appen og det første Panel Assistant.](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Det første trykket

Når et panel reagerer tregt, tror du at du bommet, og trykker igjen. Begge trykkene registreres, så lyset slås på og straks av igjen. I alle tre forsøkene viste Panel Assistant at lyset var på 0,3 s etter ett trykk.

![Dobbelttrykket: Samme trykk på samme lys på begge panelene. Hvis ingenting skjer etter ett sekund, trykker personen igjen.](/screenshots/drag-race-double-press.gif)

Det trykkes på samme lys på begge panelene. Hvis ingenting har endret seg etter ett sekund, trykkes det på nytt, opptil tre trykk til sammen.

| Tid før panelet viste at lyset var på | Companion-appen                                | Panel Assistant       |
| ------------------------------------- | ---------------------------------------------- | --------------------- |
| Det filmede forsøket                  | 15,2 s etter tre trykk                         | 0,3 s etter ett trykk |
| Et annet forsøk                       | 7 s etter ett trykk                            | 0,3 s etter ett trykk |
| Et annet forsøk                       | Ikke på etter tre trykk, siden lastet fortsatt | 0,3 s etter ett trykk |

<a id="how-it-was-measured"></a>

## Slik ble det målt

- **Dato:** 25. oktober 2026.
- **Paneler:** to Sonoff NSPanel Pro 86 med en firekjerners Rockchip PX30 og en skjerm på 480 × 480.
- **Home Assistant:** ett produksjonssystem med omtrent 4 100 entiteter og rundt 20 tilstandsendringer i sekundet.
- **Dashbord:** to kopier, identiske bortsett fra lyset bak det ene kortet.
- **Companion-appen:** versjon 2026.6.5 på fastvarens nettlesermotor, Chromium 107.
- **Panel Assistant:** en kompatibel nettlesermotor, Chromium 138.
- **Tidtaking:** fra et samtidig trykk på begge panelene til skjermen slutter å endre seg.
- **Utelatt:** et musikkort som hentet sangtekster fra internett, og kamerasiden med direktesending.
