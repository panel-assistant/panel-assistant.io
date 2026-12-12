---
title: Cursa comparativă
description: Două panouri de perete identice, același tablou de bord și aceleași atingeri în același timp. Pe unul rulează aplicația Home Assistant Companion cu motorul web din firmware, iar pe celălalt Panel Assistant. Am măsurat și filmat diferențele ca să arătăm de ce întârzierea răspunsului contează mai mult decât cronometrul.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

La 25 octombrie 2026, două panouri Sonoff NSPanel Pro 86 au funcționat în paralel cu aceeași instanță Home Assistant, fiecare afișând o copie identică a aceluiași tablou de bord. Un script atinge ambele ecrane în același moment, pagină după pagină, iar cronometrul de sub fiecare panou se oprește când ecranul a răspuns. Pe panoul din stânga rulează aplicația Home Assistant Companion cu motorul web furnizat în firmware. Pe cel din dreapta rulează Panel Assistant cu un WebView compatibil, bazat pe Chromium 138. Apoi panourile își schimbă rolurile, iar cursa se repetă, ca viteza proprie a unuia dintre panouri să nu influențeze rezultatul.

<a id="rendering-about-twice-as-fast"></a>

## Randare de aproximativ două ori mai rapidă

![Filmarea A: primul panou cu aplicația Companion, al doilea cu Panel Assistant, în cursă simultană](/screenshots/drag-race-film-a.gif)

Șapte atingeri: trei schimbări de pagină, o revenire la pagina de pornire și trei atingeri pe cardul unei lumini. Am făcut câte trei încercări în fiecare configurație. Filmările arată încercarea mediană, iar panourile își schimbă rolurile între cele două filmări.

|                                                          | Aplicația Companion, motorul web din firmware | Panel Assistant, motorul web propriu |
| -------------------------------------------------------- | --------------------------------------------- | ------------------------------------ |
| Prima configurație, mediana a trei încercări             | 11,7 s                                        | 6,4 s                                |
| A doua configurație, cu panourile schimbate între ele    | 14,3 s                                        | 6,1 s                                |
| Consum CPU al proceselor de randare                      | 1,3–1,5 nuclee                                | 0,4–0,6 nuclee                       |
| Frecvența cadrelor pe pagina tabloului de bord în repaus | 5 cadre pe secundă                            | 59 de cadre pe secundă               |
| Entități urmărite de pagină                              | 4.118                                         | 54                                   |

În aceste încercări, pagina din Panel Assistant urmărea doar entitățile afișate. În aplicația Companion, pagina primea modificări de stare pentru mii de entități. Comparația a schimbat atât motorul de randare, cât și motorul WebView, așa că măsurătorile arată diferența dintre cele două configurații în ansamblu.

![Filmarea B: panourile și-au schimbat rolurile, al doilea rulează Companion, iar primul Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## Întârzierea care face panoul greu de folosit

De două ori mai rapid la cronometru este o îmbunătățire modestă. La panoul de pe perete îți sare în ochi clipa în care apeși un buton și nu se întâmplă nimic.

Apeși. Te aștepți să se schimbe ceva. După mai bine de o jumătate de secundă fără reacție, crezi că ai ratat butonul și apeși din nou. Acum se execută ambele apăsări: lumina se aprinde și se stinge imediat sau pagina cerută la prima apăsare apare, apoi este înlocuită cu cea cerută la a doua. Ai făcut totul corect și ai obținut opusul a ceea ce voiai. Un asemenea panou devine inutilizabil. După o săptămână, nimeni din casă nu mai are încredere în el.

![Apăsarea repetată: aceeași atingere pe aceeași lumină pe ambele panouri, cu o nouă atingere după o secundă fără reacție](/screenshots/drag-race-double-press.gif)

Aceleași două panouri, același card, lumina stinsă pe amândouă. Cineva atinge cardul și face ce ar face oricine: dacă după o secundă nu s-a schimbat nimic, atinge din nou, până la trei atingeri în total.

|                                                           | Aplicația Companion, motorul web din firmware                                                   | Panel Assistant, motorul web propriu           |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Când se vede lumina aprinsă, măsurat de la prima atingere | 15,2 s, după trei atingeri                                                                      | 0,3 s, după o atingere                         |
| Celelalte două încercări                                  | 7 s după o atingere. În cealaltă, pagina se încărca încă și nu a reacționat după trei atingeri. | De fiecare dată, 0,3 s după o singură atingere |

După cincisprezece secunde, ai renunțat și ai plecat de lângă panou, iar lumina se aprinde în urma ta. În încercarea filmată, răspunsul vizibil în configurația cu aplicația Companion a apărut după atingerile repetate. În configurația cu Panel Assistant, prima atingere a produs un răspuns vizibil în 0,3 s.

<a id="how-it-was-measured"></a>

## Cum am măsurat

- Două panouri Sonoff NSPanel Pro 86 (Rockchip PX30 cu patru nuclee, ecrane de 480 × 480) pe o singură instanță Home Assistant de producție, cu aproximativ 4.100 de entități și în jur de 20 de schimbări de stare pe secundă.
- Două copii ale aceluiași tablou de bord, identice cu excepția luminii controlate de un card, astfel încât panourile să nu comande aceeași entitate.
- Aplicația Companion 2026.6.5 cu Chromium 107, motorul web din firmware-ul panourilor testate. Panel Assistant cu Chromium 138, motorul web compatibil folosit în aceste încercări.
- Atingeri transmise ca evenimente brute de ecran în același moment pe ambele panouri. Fiecare pas este înregistrat de panou, iar cronometrul curge de la atingere până când ecranul nu se mai schimbă. Încercarea este invalidată dacă imaginea încă se schimbă la sfârșitul secvenței unui pas.
- Trei încercări în fiecare configurație, cu încercarea mediană filmată. Am scos din cursă un card muzical care prelua versuri de pe internet, deoarece aplicația panoului nu poate accelera un serviciu extern. Am omis și pagina cu imaginea live a camerei, deoarece timpul ei ține de pornirea fluxului video.

Poți vedea consumul CPU, viteza de răspuns a tabloului de bord și fluxul de modificări ale stării din Home Assistant în secțiunea <span lang="en">**Performance**</span> a interfeței web (în versiunea de dezvoltare 1.1, **Performanță**) a panoului. Vezi [Performanță](/ro/manage/performance/) pentru interpretarea măsurătorilor.
