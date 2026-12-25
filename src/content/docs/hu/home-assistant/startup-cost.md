---
title: Az indítás időigénye
description: Mennyi idővel hosszabbítja meg a Panel Assistant a Home Assistant indítását, és hogyan nézheted meg ezt a saját rendszereden.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

A tesztekben, amikor minden panel válaszolt, a Panel Assistant 1.1 beállítása 0,3–0,4 másodpercet vett igénybe a Home Assistant indításakor. Egy lefagyott panel körülbelül 2,6 másodpercig tarthatja fel a beállítást, az 1.0-s verzióban pedig 11,7 másodpercig. A további panelek alig növelik ezt az időt.

<a id="see-your-own-setup-time"></a>

## A beállítási idő megtekintése a saját rendszereden

Ehhez a Panel Assistant 1.1-es verziója szükséges. Add hozzá a következőt a `configuration.yaml` fájlhoz:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Indítsd újra a Home Assistantot. Nyisd meg a **Beállítások → Rendszer → Naplók** oldalt, és a menüben válaszd a **Nyers naplók megjelenítése** lehetőséget. A `Panel Assistant set up in` szöveget tartalmazó sorból megtudhatod:

- mennyi ideig tartott a Panel Assistant saját beállítása
- hány panel van
- mennyi ideig tartott a leglassabb panel beállítása
- hány panel nem válaszolt időben

<a id="what-it-costs"></a>

## Mennyi időt vesz igénybe?

| Panelek száma | Minden panel válaszol | A panelek be vannak kapcsolva, de az alkalmazásuk nem fut | A panelek lefagytak |
| ------------- | --------------------- | --------------------------------------------------------- | ------------------- |
| 1             | 0,3 s                 | 0,1 s                                                     | 2,6 s               |
| 10            | 0,3 s                 | 0,1 s                                                     | 2,6 s               |
| 30            | 0,4 s                 | 0,2 s                                                     | 2,6 s               |

Ezeket az értékeket a Panel Assistant 1.1-es verziójával, szimulált panelekkel mértük. Minden érték egy friss Home Assistant-telepítés három indításakor mért idők közül a középső.

Kikapcsolt panelekkel nem végeztünk mérést. A lefagyott panelekhez hasonlóan itt is legfeljebb 2,5 másodperces várakozásra számíthatsz.

Egy nagy, körülbelül 200 integrációval és tíz panellel működő Home Assistant-telepítés 8,3 másodperces beállítási időt jelzett, miközben az egyik panel éppen újraindult. Ekkor az 1.1-es verzió egy olyan fejlesztői változata futott, amely még a beállítási idő lerövidítését célzó munka előtt készült.

<a id="when-a-panel-does-not-answer"></a>

## Ha egy panel nem válaszol

A Panel Assistant 1.1 legfeljebb 2,5 másodpercet vár a panel első válaszára, majd válasz nélkül is folytatja a beállítást. Amint a panel válaszol, az entitásai frissülnek.
