---
title: Két falipanel gyorsasági próbája
description: Két egyforma falipanel ugyanazt az irányítópultot mutatja, és egyszerre kapja ugyanazokat az érintéseket. Az egyiken a Home Assistant Companion fut a gyári webmotoron, a másikon a Panel Assistant. Mérések és felvételek arról, miért fontosabb a reakcióidő a stoppernél.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

2026. október 25-én két Sonoff NSPanel Pro 86 panel működött egymás mellett ugyanazzal a Home Assistanttal, ugyanannak az irányítópultnak egy-egy azonos másolatával. Egy szkript oldalról oldalra egyszerre érinti meg a két képernyőt. A panel alatt látható időmérő akkor áll meg, amikor az adott képernyő reagált. A bal oldali panelen a Home Assistant Companion alkalmazás fut a firmware-rel szállított webmotoron. A jobb oldalin a Panel Assistant fut egy kompatibilis, Chromium 138-alapú WebView-val. Ezután a panelek szerepet cserélnek, és a próba megismétlődik, hogy az egyes készülékek saját sebessége ne torzítsa az eredményt.

<a id="rendering-about-twice-as-fast"></a>

## Megjelenítés nagyjából kétszer gyorsabban

![A felvétel. Az első panelen a Companion alkalmazás, a másodikon a Panel Assistant fut. A próba egyszerre zajlik.](/screenshots/drag-race-film-a.gif)

Hét érintés: három oldalváltás, visszatérés a kezdőlapra és három koppintás egy világításkártyán. Mindkét kiosztásban három futás készült. A felvételeken a középső idejű futás látható. A két felvétel között a panelek szerepet cserélnek.

|                                            | Companion alkalmazás a gyári webmotorral | Panel Assistant a saját webmotorjával |
| ------------------------------------------ | ---------------------------------------- | ------------------------------------- |
| Első kiosztás, három futás mediánja        | 11,7 mp                                  | 6,4 mp                                |
| Második kiosztás, felcserélt panelek       | 14,3 mp                                  | 6,1 mp                                |
| A megjelenítő folyamatok CPU-használata    | 1,3–1,5 mag                              | 0,4–0,6 mag                           |
| Az irányítópult képkockasebessége tétlenül | 5 képkocka másodpercenként               | 59 képkocka másodpercenként           |
| Az oldal által követett entitások          | 4 118                                    | 54                                    |

Ezekben a futásokban a Panel Assistant alatt az oldal csak a megjelenített entitásokat követte. A Companion alkalmazás alatt több ezer entitás állapotváltozásait kapta meg. A megjelenítő és a WebView-motor is különbözött, így a mérések a két teljes összeállítás közötti különbséget mutatják.

![B felvétel. A panelek szerepe felcserélődött. A másodikon a Companion alkalmazás, az elsőn a Panel Assistant fut.](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## A késleltetés a döntő

Stopperrel mérve a kétszeres sebesség mérsékelt javulás. A falon azt veszed észre, hogy megnyomsz egy gombot, és nem történik semmi.

Megnyomod, és várod a változást. Több mint fél másodpercig nincs reakció, ezért azt hiszed, mellényúltál, és újra megnyomod. Aztán mindkét érintés célba ér. A lámpa felkapcsol, majd azonnal lekapcsol, vagy megjelenik a kért oldal, és rögtön átadja a helyét a második koppintással kért oldalnak. Mindent jól csináltál, mégis az ellenkezője történt annak, amit szerettél volna. Egy ilyen panelt nem lehet megbízhatóan használni. Egy hét múlva a házban már senki nem bízik benne.

![Ismételt érintés. Mindkét panelen ugyanarra a lámpára koppintunk. Ha egy másodperc múlva sincs reakció, újra megérintjük.](/screenshots/drag-race-double-press.gif)

Ugyanaz a két panel, ugyanaz a lámpakártya, és a lámpa mindkettőn ki van kapcsolva. Egy ujj rákoppint a lámpára. Ha egy másodperc után sincs változás, újra koppint, összesen legfeljebb háromszor.

|                                                           | Companion alkalmazás a gyári webmotorral                                                      | Panel Assistant a saját webmotorjával |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------- |
| A lámpa láthatóan bekapcsol az első koppintástól számítva | 15,2 mp, három koppintás után                                                                 | 0,3 mp, egy koppintás után            |
| A másik két felvétel                                      | 7 mp egy koppintás után, illetve még töltött az oldal, és három koppintásra sem történt semmi | Mindkétszer 0,3 mp egy koppintás után |

Tizenöt másodperc után már feladtad, és elsétáltál, mire mögötted felkapcsol a lámpa. A felvételen a Companion alkalmazással működő összeállítás csak az ismételt koppintások után adott látható választ. A Panel Assistanttal működő összeállításban már az első koppintásra, 0,3 másodperc alatt látszott a reakció.

<a id="how-it-was-measured"></a>

## Hogyan mértük?

- Két Sonoff NSPanel Pro 86 panel (négymagos Rockchip PX30, 480 × 480 képpontos képernyő) egy éles Home Assistanton, mintegy 4 100 entitással és másodpercenként hozzávetőleg 20 állapotváltozással.
- Ugyanannak az irányítópultnak két másolata, egyetlen kártya mögötti lámpát kivéve azonos tartalommal. A két panel így nem versengett egy entitásért.
- A Companion alkalmazás 2026.6.5-ös verziója a tesztpanelek gyári Chromium 107-es webmotorján futott. A Panel Assistant a próbákhoz használt kompatibilis Chromium 138-on futott.
- A rendszer a nyers képernyőeseményeket egyszerre küldte mindkét panelnek. Minden lépést maga a panel rögzített. Az idő az érintéstől a képernyő változásainak megszűnéséig telt. Ha egy lépés képe a felvétel végén még változott, a futás érvénytelen volt.
- Mindkét kiosztásban három futás készült. A felvétel a középső idejű futást mutatja. Az internetről dalszöveget letöltő zenekártyát kivettük a próbából, mert a panelalkalmazás nem gyorsíthatja fel a külső szolgáltatást. Az élő kameraképet is kihagytuk, mert annak ideje a videókapcsolat felépítését méri.

A panel webes felületének <span lang="en">**Performance**</span> (az 1.1-es fejlesztői panelalkalmazásban **Teljesítmény**) részében megnézheted a CPU-használatot, az irányítópult válaszkészségét és a Home Assistant állapotváltozásait. A mérések értelmezéséről lásd a [Teljesítmény](/hu/manage/performance/) útmutatót.
