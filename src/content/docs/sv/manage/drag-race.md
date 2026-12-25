---
title: Kapplöpningen
description: Två likadana väggpaneler, samma kontrollpanel och samma tryck i samma ögonblick. Den ena kör appen Home Assistant Companion-appen med den fasta programvarans webbmotor. Den andra kör Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant klarade sju tryck på ungefär halva den tid som appen Home Assistant Companion behövde. I testet användes två Sonoff NSPanel Pro 86. Följ anvisningarna i [Prestanda](/sv/manage/performance/) för att göra egna mätningar när din panel kör Panel Assistant.

## Rendering

![Film A. Den första panelen kör Companion-appen och den andra kör Panel Assistant. De tävlar samtidigt.](/screenshots/drag-race-film-a.gif)

De sju trycken består av tre sidbyten, en återgång till startsidan och tre tryck på ett belysningskort. Varje film visar den av tre körningar som hade mediantiden.

|                                               | Companion-appen med den fasta programvarans webbmotor | Panel Assistant med egen webbmotor |
| --------------------------------------------- | ----------------------------------------------------- | ---------------------------------- |
| Sju tryck, median av tre körningar            | 11,7 s                                                | 6,4 s                              |
| Sju tryck, panelerna har bytt roller          | 14,3 s                                                | 6,1 s                              |
| Processoranvändning för renderingsprocesserna | 1,3 till 1,5 kärnor                                   | 0,4 till 0,6 kärnor                |
| Kontrollpanelens bildfrekvens i vila          | 5 bilder per sekund                                   | 59 bilder per sekund               |
| Entiteter som sidan följde                    | 4 118                                                 | 54                                 |

Panel Assistants [entitetsfilter](/sv/manage/performance/) var aktiverat, så sidan följde bara de entiteter som den visade. Även webbmotorn och kontrollpanelens renderare skilde sig åt. Tiderna jämför därför konfigurationerna som helhet, inte bara apparna.

Inför den andra filmen bytte panelerna roller.

![Film B. Panelerna har bytt roller. Den andra kör Companion-appen och den första kör Panel Assistant.](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Första trycket

När en panel reagerar långsamt tror du att du missade och trycker igen. Då registreras båda trycken, så lampan tänds och släcks direkt igen. I alla tre tagningarna visade Panel Assistant lampan som tänd 0,3 s efter ett enda tryck.

![Dubbeltrycket. Samma tryck på samma lampa på båda panelerna. Om inget händer efter en sekund trycker man igen, som man brukar göra.](/screenshots/drag-race-double-press.gif)

På båda panelerna trycker man på samma lampa. Om inget har ändrats efter en sekund trycker man igen, sammanlagt högst tre gånger.

| Tid tills lampan visades som tänd | Companion-appen                                       | Panel Assistant        |
| --------------------------------- | ----------------------------------------------------- | ---------------------- |
| Filmad tagning                    | 15,2 s, efter tre tryck                               | 0,3 s, efter ett tryck |
| En annan tagning                  | 7 s, efter ett tryck                                  | 0,3 s, efter ett tryck |
| En annan tagning                  | Inte tänd efter tre tryck, sidan laddades fortfarande | 0,3 s, efter ett tryck |

<a id="how-it-was-measured"></a>

## Så gjordes mätningarna

- **Datum:** 25 oktober 2026.
- **Paneler:** två Sonoff NSPanel Pro 86 med en fyrkärnig Rockchip PX30 och en skärm på 480 × 480 vardera.
- **Home Assistant:** en instans i drift med ungefär 4 100 entiteter och omkring 20 tillståndsändringar per sekund.
- **Kontrollpanel:** två kopior, identiska förutom lampan bakom ett kort.
- **Companion-appen:** version 2026.6.5 med den fasta programvarans webbmotor, Chromium 107.
- **Panel Assistant:** en kompatibel webbmotor, Chromium 138.
- **Tidtagning:** från ett samtidigt tryck på båda panelerna tills skärmen slutar förändras.
- **Utelämnat:** ett musikkort som hämtade låttexter från internet och sidan med direktsänd kamerabild.
