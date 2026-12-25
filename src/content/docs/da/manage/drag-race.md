---
title: Kapløbet
description: To identiske vægpaneler med samme betjeningspanel og de samme tryk på samme tidspunkt. Det ene kører Home Assistant Companion-appen på firmwarens webmotor. Det andet kører Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant klarede syv tryk på omtrent halvdelen af den tid, Home Assistant Companion-appen brugte. Vi testede to Sonoff NSPanel Pro 86-paneler. Når dit eget panel kører Panel Assistant, kan du følge vejledningen under [Ydeevne](/da/manage/performance/) for at måle dets ydeevne.

<a id="rendering"></a>

## Visning

![Film A: Det første panel kører Companion-appen, det andet Panel Assistant. Begge får samme tryk samtidigt.](/screenshots/drag-race-film-a.gif)

De syv tryk er tre sideskift, et tryk for at vende tilbage til startsiden og tre tryk på et lyskort. Hver film viser det af de tre gennemløb, der havde den midterste tid.

|                                           | Companion-appen med firmwarens webmotor | Panel Assistant med egen webmotor |
| ----------------------------------------- | --------------------------------------- | --------------------------------- |
| Syv tryk, median af tre gennemløb         | 11,7 s                                  | 6,4 s                             |
| Syv tryk, panelerne har byttet roller     | 14,3 s                                  | 6,1 s                             |
| Processorforbrug for visningsprocesserne  | 1,3 til 1,5 kerner                      | 0,4 til 0,6 kerner                |
| Betjeningspanelets billedfrekvens i hvile | 5 billeder i sekundet                   | 59 billeder i sekundet            |
| Entiteter, som siden fulgte               | 4.118                                   | 54                                |

Panel Assistants [entitetsfilter](/da/manage/performance/) var slået til, så siden fulgte kun de entiteter, den viste. Webmotoren og den motor, der tegnede betjeningspanelet, var også forskellige. Tiderne sammenligner derfor de samlede opsætninger, ikke kun de to apps.

Derefter byttede panelerne roller til den anden film.

![Film B: Panelerne har byttet roller. Det andet kører Companion-appen, det første Panel Assistant.](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Det første tryk

Når et panel reagerer langsomt, tror du, at du ramte forkert, og trykker igen. Begge tryk registreres så, og lyset tændes og slukkes straks igen. Med Panel Assistant blev lyset vist som tændt 0,3 s efter ét tryk i alle tre optagelser.

![Dobbelttrykket: Der trykkes på det samme lys på begge paneler. Hvis der ikke er nogen reaktion efter ét sekund, trykker man igen, som man typisk ville gøre.](/screenshots/drag-race-double-press.gif)

Der trykkes på det samme lys på begge paneler. Hvis intet har ændret sig efter et sekund, trykkes der igen, højst tre gange i alt.

| Tid til lyset blev vist som tændt | Companion-appen                                  | Panel Assistant     |
| --------------------------------- | ------------------------------------------------ | ------------------- |
| Optagelsen i filmen               | 15,2 s efter tre tryk                            | 0,3 s efter ét tryk |
| En anden optagelse                | 7 s efter ét tryk                                | 0,3 s efter ét tryk |
| En anden optagelse                | Ikke tændt efter tre tryk, siden indlæses stadig | 0,3 s efter ét tryk |

<a id="how-it-was-measured"></a>

## Sådan målte vi

- **Dato:** 25. oktober 2026.
- **Paneler:** to Sonoff NSPanel Pro 86, hver med en firekernet Rockchip PX30 og en skærm på 480 × 480.
- **Home Assistant:** ét system i drift med ca. 4.100 entiteter og omtrent 20 tilstandsændringer i sekundet.
- **Betjeningspanel:** to identiske kopier bortset fra lyset bag det ene kort.
- **Companion-appen:** version 2026.6.5 på firmwarens webmotor, Chromium 107.
- **Panel Assistant:** en kompatibel webmotor, Chromium 138.
- **Tidtagning:** fra et samtidigt tryk på begge paneler, til skærmen holder op med at ændre sig.
- **Udeladt:** et musikkort, der hentede sangtekster fra internettet, og siden med livekamera.
