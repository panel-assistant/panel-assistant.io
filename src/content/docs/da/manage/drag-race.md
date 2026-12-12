---
title: Kapløbet
description: To identiske vægpaneler med samme betjeningspanel og samtidige tryk. Det ene kører Home Assistant Companion på firmwarens webmotor, det andet Panel Assistant. Se målingerne, optagelserne og betydningen af svartiden.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Den 25. oktober 2026 kørte to Sonoff NSPanel Pro 86-paneler side om side på samme Home Assistant. Begge viste en identisk kopi af det samme betjeningspanel. Et script trykker på begge skærme samtidig, side efter side, og uret under hvert panel stopper, når skærmen har reageret. Panelet til venstre kører Home Assistant Companion-appen på den webmotor, der følger med panelets firmware. Til højre kører Panel Assistant på en kompatibel Chromium 138 WebView. Derefter bytter panelerne roller, og kapløbet gentages, så forskelle mellem de fysiske paneler ikke skævvrider resultatet.

<a id="rendering-about-twice-as-fast"></a>

## Visning omtrent dobbelt så hurtig

![Film A: Det første panel kører Companion-appen, det andet Panel Assistant. Begge får samme tryk samtidigt.](/screenshots/drag-race-film-a.gif)

Syv tryk: tre sideskift, tilbage til startsiden og tre tryk på et lyskort. Der er tre gennemløb med hver rollefordeling. Filmene viser gennemløbet med mediantiden, og panelerne bytter roller mellem de to film.

|                                                | Companion-appen med firmwarens webmotor | Panel Assistant med egen webmotor |
| ---------------------------------------------- | --------------------------------------- | --------------------------------- |
| Første rollefordeling, median af tre gennemløb | 11,7 s                                  | 6,4 s                             |
| Anden rollefordeling, panelerne byttet         | 14,3 s                                  | 6,1 s                             |
| Processorforbrug for visningsprocesserne       | 1,3 til 1,5 kerner                      | 0,4 til 0,6 kerner                |
| Billedfrekvens, når siden er i ro              | 5 billeder i sekundet                   | 59 billeder i sekundet            |
| Entiteter, som siden følger                    | 4.118                                   | 54                                |

I disse forsøg fulgte siden under Panel Assistant kun de entiteter, den viste. Under Companion-appen modtog den tilstandsændringer for tusindvis af entiteter. Både visningsmotor og WebView var forskellige, så målingerne viser forskellen mellem de to opsætninger som helhed.

![Film B: Panelerne har byttet roller. Det andet kører Companion-appen, det første Panel Assistant.](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## Svartiden afgør, om panelet er til at bruge

Dobbelt hastighed på et stopur er en beskeden forbedring. Det, du mærker, når panelet hænger på væggen, er øjeblikket, hvor du trykker på en knap, og der ingenting sker.

Du trykker og forventer, at noget ændrer sig. Efter mere end et halvt sekund uden reaktion går du ud fra, at du ramte forkert, og trykker igen. Nu registreres begge tryk. Lyset tændes og slukkes straks igen, eller den side, du bad om, afløses med det samme af siden fra dit andet tryk. Du gjorde alting rigtigt og fik det modsatte af det, du ønskede. Sådan et panel er ubrugeligt, og efter en uge stoler ingen i huset på det.

![Dobbelttrykket: Samme tryk på samme lys på begge paneler, med et nyt tryk efter ét sekund uden reaktion.](/screenshots/drag-race-double-press.gif)

De samme to paneler, det samme lyskort, og lyset er slukket på begge. En finger trykker på lyset og gør som de fleste: Hvis der stadig ikke er sket noget efter et sekund, trykker den igen, højst tre gange i alt.

|                                           | Companion-appen med firmwarens webmotor                                             | Panel Assistant med egen webmotor |
| ----------------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------- |
| Tid fra første tryk til synligt tændt lys | 15,2 s, efter tre tryk                                                              | 0,3 s, efter ét tryk              |
| De to øvrige optagelser                   | 7 s efter ét tryk. Siden indlæses stadig i det andet forsøg, tre tryk uden reaktion | 0,3 s efter ét tryk hver gang     |

Femten sekunder er så længe, at du har opgivet og er gået videre, da lyset tændes bag dig. På optagelsen reagerede opsætningen med Companion-appen synligt efter de gentagne tryk. Med Panel Assistant gav det første tryk en synlig reaktion efter 0,3 s.

<a id="how-it-was-measured"></a>

## Sådan målte vi

- To Sonoff NSPanel Pro 86-paneler med en firekernet Rockchip PX30 og skærme på 480 × 480. Begge var tilsluttet samme Home Assistant i drift med ca. 4.100 entiteter og omtrent 20 tilstandsændringer i sekundet.
- To kopier af samme betjeningspanel, kun med forskelligt lys bag det ene kort, så begge paneler aldrig styrer samme entitet i forsøget.
- Companion-appen 2026.6.5 på forsøgspanelernes firmwarewebmotor, Chromium 107. Panel Assistant kørte på Chromium 138, den kompatible webmotor i disse forsøg.
- Trykkene blev sendt som rå skærmhændelser på samme tidspunkt til begge paneler. Panelet optog selv hvert trin. Uret målte tiden fra trykket, til skærmen holdt op med at ændre sig. Var skærmen stadig i forandring, da det tilhørende klip sluttede, blev gennemløbet kasseret.
- Tre gennemløb for hver rollefordeling, med gennemløbet med mediantiden på film. Et musikkort, der hentede sangtekster fra internettet, blev taget ud, da en panelapp ikke kan gøre en ekstern tjeneste hurtigere. Siden med livekamera blev også udeladt, da dens tid går til at oprette streamen.

Du kan se dit eget panels CPU-forbrug, betjeningspanelets svartid og strømmen af tilstandsændringer fra Home Assistant under <span lang="en">**Performance**</span> i 1.0 eller **Ydeevne** i 1.1-udviklingsversionens webgrænseflade. Se [Ydeevne](/da/manage/performance/) for at læse tallene.
