---
title: Két falipanel gyorsasági próbája
description: Két egyforma falipanel ugyanazt az irányítópultot mutatja, és egyszerre kapja ugyanazokat az érintéseket. Az egyiken a Home Assistant Companion alkalmazás fut a panel firmware-ének webmotorján, a másikon a Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A Panel Assistant nagyjából feleannyi idő alatt dolgozta fel a hét érintést, mint a Home Assistant Companion alkalmazás. A próbához két Sonoff NSPanel Pro 86 panelt használtunk. Ha a saját paneleden már fut a Panel Assistant, a [Teljesítmény](/hu/manage/performance/) útmutató alapján te is elvégezheted a mérést.

<a id="rendering"></a>

## Megjelenítés

![Az A jelű felvétel. Az első panelen a Companion alkalmazás, a másodikon a Panel Assistant fut. A próba egyszerre zajlik.](/screenshots/drag-race-film-a.gif)

Hét érintés: három oldalváltás, visszatérés a kezdőlapra és három koppintás egy világításkártyán. Mindkét felvételen a három próba közül a középső időeredményt adó próba látható.

|                                            | Companion alkalmazás a firmware webmotorjával | Panel Assistant a saját webmotorjával |
| ------------------------------------------ | --------------------------------------------- | ------------------------------------- |
| Hét érintés, három futás mediánja          | 11,7 mp                                       | 6,4 mp                                |
| Hét érintés, felcserélt panelek            | 14,3 mp                                       | 6,1 mp                                |
| A megjelenítő folyamatok CPU-használata    | 1,3–1,5 mag                                   | 0,4–0,6 mag                           |
| Az irányítópult képkockasebessége tétlenül | 5 képkocka másodpercenként                    | 59 képkocka másodpercenként           |
| Az oldal által követett entitások          | 4 118                                         | 54                                    |

A Panel Assistant [entitásszűrője](/hu/manage/performance/) be volt kapcsolva, így az oldal csak a megjelenített entitásokat követte. A webmotor és az irányítópult megjelenítője is különbözött, így a mért idők a teljes összeállításokat hasonlítják össze, nem csupán az alkalmazásokat.

A második felvételhez a panelek szerepet cseréltek.

![A B jelű felvétel. A panelek szerepe felcserélődött. A másodikon a Companion alkalmazás, az elsőn a Panel Assistant fut.](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Az első koppintás

Ha a panel lassan reagál, azt hiszed, mellényúltál, és újra koppintasz. Aztán mindkét koppintás számít, így a lámpa felkapcsol, majd azonnal lekapcsol. A Panel Assistantban mindhárom próbánál egyetlen koppintás után 0,3 másodperccel már látszott, hogy a lámpa be van kapcsolva.

![Ismételt érintés. Mindkét panelen ugyanarra a lámpára koppintunk. Ha egy másodperc múlva sincs reakció, újra megérintjük.](/screenshots/drag-race-double-press.gif)

Mindkét panelen ugyanarra a lámpára koppintunk. Ha egy másodperc után sincs változás, újra koppintunk, összesen legfeljebb háromszor.

| Mennyi idő múlva látszott, hogy a lámpa be van kapcsolva? | Companion alkalmazás                                                    | Panel Assistant            |
| --------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------- |
| A felvételen látható próba                                | 15,2 mp, három koppintás után                                           | 0,3 mp, egy koppintás után |
| Másik próba                                               | 7 mp, egy koppintás után                                                | 0,3 mp, egy koppintás után |
| Másik próba                                               | Három koppintás után sem látszott bekapcsoltnak, az oldal még töltődött | 0,3 mp, egy koppintás után |

<a id="how-it-was-measured"></a>

## Hogyan mértük?

- **Dátum:** 2026. október 25.
- **Panelek:** két Sonoff NSPanel Pro 86, négymagos Rockchip PX30 processzorral és 480 × 480 képpontos képernyővel.
- **Home Assistant:** egy éles rendszer mintegy 4 100 entitással és másodpercenként hozzávetőleg 20 állapotváltozással.
- **Irányítópult:** két azonos másolat, csak az egyik kártyához tartozó lámpa különbözött.
- **Companion alkalmazás:** a 2026.6.5-ös verzió a firmware gyári Chromium 107-es webmotorján.
- **Panel Assistant:** kompatibilis Chromium 138-as webmotor.
- **Időmérés:** a két panel egyidejű megérintésétől addig, amíg a képernyő már nem változik.
- **Kihagytuk:** az internetről dalszöveget letöltő zenekártyát és az élő kameraképet mutató oldalt.
