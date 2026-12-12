---
title: Kapplöpningen
description: Två likadana väggpaneler, samma kontrollpanel och samma tryck i samma ögonblick. Den ena kör Home Assistant Companion med den fasta programvarans webbmotor och den andra kör Panel Assistant. Vi filmade och mätte för att visa varför svarstiden betyder mer än tiden på stoppuret.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Den 25 oktober 2026 kördes två Sonoff NSPanel Pro 86 sida vid sida mot samma Home Assistant-instans. Båda visade en identisk kopia av samma kontrollpanel. Ett skript trycker samtidigt på båda skärmarna, sida efter sida. En klocka under varje panel stannar när skärmen har svarat. Den vänstra panelen kör Home Assistant Companion med webbmotorn som följer med dess fasta programvara. Den högra kör Panel Assistant med en kompatibel Chromium 138 WebView. Sedan byter panelerna roller och försöket upprepas, så att hastigheten hos en enskild panel inte avgör resultatet.

<a id="rendering-about-twice-as-fast"></a>

## Rendering ungefär dubbelt så snabb

![Film A. Den första panelen kör Companion och den andra kör Panel Assistant. De tävlar samtidigt.](/screenshots/drag-race-film-a.gif)

Sju tryck. Tre sidbyten, en återgång till startsidan och tre tryck på ett belysningskort. Tre körningar med varje fördelning. Filmerna visar mediankörningen och panelerna har ombytta roller i den andra filmen.

|                                                 | Companion med den fasta programvarans webbmotor | Panel Assistant med egen webbmotor |
| ----------------------------------------------- | ----------------------------------------------- | ---------------------------------- |
| Första uppställningen, median av tre körningar  | 11,7 s                                          | 6,4 s                              |
| Andra uppställningen, panelerna har bytt roller | 14,3 s                                          | 6,1 s                              |
| Processoranvändning för renderingsprocesserna   | 1,3 till 1,5 kärnor                             | 0,4 till 0,6 kärnor                |
| Sidans bildfrekvens i vila                      | 5 bilder per sekund                             | 59 bilder per sekund               |
| Entiteter som sidan följer                      | 4 118                                           | 54                                 |

I de här körningarna följde sidan i Panel Assistant bara de entiteter som den visade. I Companion tog den emot ändringar av tillstånd för tusentals entiteter. Även renderaren och WebView-motorn skilde sig åt. Mätningarna visar därför skillnaden mellan konfigurationerna som helhet.

![Film B. Panelerna har bytt roller. Den andra kör Companion och den första kör Panel Assistant.](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## Svarstiden märks mest

Dubbla hastigheten enligt stoppuret är en måttlig förbättring. Vid panelen märker du framför allt ögonblicket när du trycker på en knapp och ingenting händer.

Du trycker och väntar på att något ska ändras. När inget har hänt efter en dryg halv sekund tror du att du missade och trycker igen. Nu registreras båda trycken. Lampan tänds och släcks direkt igen, eller så visas sidan du bad om och byts genast ut mot sidan från ditt andra tryck. Du gjorde allt rätt och fick motsatt resultat. En sådan panel är oanvändbar, och efter en vecka litar ingen hemma på den.

![Samma tryck på samma lampa på båda panelerna. Om inget händer efter en sekund görs ett nytt tryck.](/screenshots/drag-race-double-press.gif)

Samma två paneler och samma belysningskort, med lampan släckt på båda. Ett finger trycker på kortet. Om ingenting ändras efter en sekund kommer ett nytt tryck, sammanlagt högst tre gånger.

|                                              | Companion med den fasta programvarans webbmotor                                                       | Panel Assistant med egen webbmotor   |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Till synligt tänd lampa, från första trycket | 15,2 s, efter tre tryck                                                                               | 0,3 s, efter ett tryck               |
| De två övriga tagningarna                    | 7 s efter ett tryck. Sidan laddades fortfarande i den andra tagningen, utan reaktion efter tre tryck. | 0,3 s efter ett tryck, båda gångerna |

Efter femton sekunder har du gett upp och gått därifrån, och lampan tänds bakom dig. I den filmade tagningen kom den synliga reaktionen i Companion först efter de upprepade trycken. Med Panel Assistant gav det första trycket en synlig reaktion efter 0,3 s.

<a id="how-it-was-measured"></a>

## Så gjordes mätningarna

- Två Sonoff NSPanel Pro 86 (fyrkärnig Rockchip PX30 och skärmar på 480 × 480) på en Home Assistant-instans i drift, med ungefär 4 100 entiteter och omkring 20 ändringar av tillstånd per sekund.
- Två kopior av samma kontrollpanel, identiska förutom lampan bakom ett kort, så att båda panelerna aldrig försöker styra samma entitet.
- Companion 2026.6.5 med testpanelernas webbmotor från den fasta programvaran, Chromium 107. Panel Assistant med Chromium 138, den kompatibla webbmotor som användes i försöken.
- Råa skärmhändelser matades in samtidigt på båda panelerna. Panelerna spelade själva in varje steg. Klockan gick från trycket tills skärmen slutade förändras. Om skärmen fortfarande förändrades när klippet tog slut räknades körningen bort.
- Tre körningar med varje fördelning, med mediankörningen på film. Ett musikkort som hämtade låttexter från internet togs bort eftersom panelapparna inte kan göra en extern tjänst snabbare. Kamerasidan utelämnades eftersom tiden där går åt till att starta videoströmmen snarare än till arbetet i kontrollpanelen.

Du kan granska processoranvändning, kontrollpanelens svarstider och strömmen av tillståndsändringar från Home Assistant i panelens webbgränssnitt under **Prestanda** i utvecklingsversion 1.1 (<span lang="en">**Performance**</span> i den utgivna panelappen 1.0). Se [Prestanda](/sv/manage/performance/) för hur du läser mätningarna.
