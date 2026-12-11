---
title: Az indítás időigénye
description: Mennyi idővel hosszabbítja meg a Panel Assistant a Home Assistant indítását, mi csökkenti a várakozást, és hogyan mértük ezt az időt.
---

A Home Assistant megvárja, amíg minden integráció befejezi a beállítást, és csak utána jelzi, hogy elindult. Az oldal a Panel Assistant 1.1-es verzióján végzett mérések alapján mutatja be, hogy ebből a várakozásból mennyi jut a Panel Assistantra, és hogyan tartható röviden ez az idő.

<a id="what-it-costs"></a>

## Mennyi időt vesz igénybe

| Panelek száma | Minden panel válaszol | A panelek ki vannak kapcsolva | A panelek fogadják a csatlakozást, de sosem válaszolnak |
| ------------- | --------------------- | ----------------------------- | ------------------------------------------------------- |
| 1             | 0,3 s                 | 0,1 s                         | 2,6 s (az 1.0-s verzióban 11,7 s)                       |
| 10            | 0,3 s                 | 0,1 s                         | 2,6 s (az 1.0-s verzióban 11,7 s)                       |
| 30            | 0,4 s                 | 0,2 s                         | 2,6 s (az 1.0-s verzióban 11,7 s)                       |

Minden érték a Home Assistant által jelentett teljes Panel Assistant-beállítási idő mediánja egy új telepítés három indítása alapján. Körülbelül 0,14 s az egyszer elvégzett közös műveletekre jut, a panelek számától függetlenül. A fennmaradó időt a leglassabb panel határozza meg, mert a panelek beállítása párhuzamosan történik. Ha a panelek válaszolnak, ennek az időnek szinte az egésze a panel saját válaszideje. A további panelek ezért alig növelik az időt. 30 panel beállítása 0,06 s-mal tartott tovább, mint egyetlen panelé.

Ugyanezekben a mérésekben a Panel Assistant saját műveletei a beállítás alatt egyszer sem foglalták le a Home Assistant eseményhurkát 0,03 s-nál hosszabb időre. Így az ugyanakkor induló többi integráció folytatni tudta a munkát.

Egy nagy, éles Home Assistant-telepítésben, körülbelül 200 integráció és tíz panel mellett a Home Assistant 8,3 s-ot jelentett a Panel Assistant 1.1 javítások előtti fejlesztői buildjénél. Az adott indításkor az egyik panel éppen újraindult. Egy hét alatt 29 újraindításból egyszer lépte túl a Panel Assistant a Home Assistant 10 másodperces figyelmeztetési küszöbét.

<a id="how-it-is-kept-down"></a>

## Mi tartja röviden a várakozást

- **A panelek lekérdezése párhuzamos.** Minden panel működési állapotának és frissítési állapotának első lekérdezése egy időben történik a többi panelével. Ugyanazon a panelen a két lekérdezés is párhuzamosan fut.
- **A nem válaszoló panel legfeljebb a várakozási határig késleltetheti az indítást.** A beállítás legfeljebb 2,5 s-ot vár a panel első válaszára. Ez nagyjából kétszer annyi, mint a Home Assistantot futtató gépről egy valódi panelnél mért leglassabb első válasz ideje. Az 1.0-s verzióban egy olyan panel, amely fogadta a csatlakozást, de sosem válaszolt, 11,7 s-mal késleltette a Home Assistant indítását. A lekérdezés a háttérben folytatódik, és amint a panel válaszol, az entitásai frissülnek.
- **A Home Assistanthoz csatlakozó panel sosem jelenik meg nem elérhetőként.** Ha a panel akkor csatlakozik a Home Assistanthoz, amikor az első lekérdezés még válaszra vár, azonnal csatlakoztatottként jelenik meg.
- **Az új kiadások keresése a háttérben fut.** Az új kiadások ellenőrzése a beállításon kívül történik.
- **A határértékeket teszt ellenőrzi.** A Panel Assistant tesztkészlete 30 panelt állít be. A teszt sikertelen, ha egy sosem válaszoló panel feltartja a beállítást, vagy ha annak időtartama eléri a Home Assistant lassú beállításra vonatkozó 10 másodperces küszöbét. A teszt a válaszoló és a sosem válaszoló paneleket is lefedi.

A Home Assistant minden indításakor a Panel Assistant egy tájékoztatási szintű sort ír a naplóba. A sorban a saját beállítási ideje, a panelek száma, a leglassabb panelhez tartozó idő és a várakozási időn belül nem válaszoló panelek száma szerepel. A Home Assistant alapértelmezés szerint nem jeleníti meg a tájékoztatási szintű sorokat. A sor megjelenítéséhez add hozzá a következőt a `configuration.yaml` fájlhoz.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Hogyan mértük

- **Éles környezet, csak olvasás.** A Home Assistant saját beállítási időit a WebSocket API-ján (`integration/setup_info`) keresztül olvastuk ki. A mag naplója egy hét 29 újraindítását rögzítette. Minden panel helyi API-jának válaszidejét háromszor mértük meg a Home Assistantot futtató gépről.
- **Fejlesztői környezet.** Egy friss Home Assistant-telepítést használtunk a tesztkészletben használt Home Assistant-verzióval. 1, 10 és 30 Panel Assistant-bejegyzéssel indítottuk el, mindegyik beállítással háromszor. A paneleket ugyanazon a gépen szimuláltuk. A szimulált panelek az éles kiszolgálóról mért válaszidő után válaszoltak, vagy visszautasították a csatlakozást egy kikapcsolt panelt utánozva, vagy fogadták a csatlakozást válasz nélkül egy lefagyott panelt utánozva. Egy kis segédintegráció rögzítette a Panel Assistant beállításának szakaszait, az eseményhurok késéseit és a szimulált panelekhez beérkező összes kérést. Egy hibakeresési futás jelentette az eseményhurok minden olyan visszahívását, amely 0,02 s-nál tovább tartott.
- **Importálás.** A Panel Assistant kódjának betöltése körülbelül 0,45 s-ot vesz igénybe. A legtöbb időt a hangfunkciók által használt hangstreamelési könyvtár betöltése teszi ki. A Home Assistant ezt az eseményhurkon kívül, egy munkaszálon tölti be. A betöltés továbbra is a beállításkor történik. A Home Assistant már az indítás befejezése előtt fogadja a panelektől érkező csatlakozásokat, és a hangkiszolgáló elkészülte előtt csatlakozó panel azon a kapcsolaton nem kap hangstreamet.
