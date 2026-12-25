---
title: A kijelző méretezése
description: A logikai képpontsűrűség és a szövegméret beállítása, hogy a Home Assistant-irányítópult úgy jelenjen meg a panelen, mint az asztali böngészőben.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ha a panelen a kártyák túl nagyok, a szélük levágódik vagy túl kicsik, módosítsd a képpontsűrűséget és a szövegméretet.

1. Nyisd meg ugyanazt az irányítópultot egy asztali böngészőben.
2. A Home Assistantban válaszd ki a panelt a Panel Assistant oldalsávján. Nyisd meg a **Telepítés**, majd a **Kijelző méretezése** menüpontot.
3. Módosítsd a **Logikai sűrűség (dpi)** értékét, amíg az elrendezés meg nem egyezik az asztali nézettel. Nagyobb képpontsűrűségnél minden nagyobb lesz, kisebbnél pedig kisebb.
4. Állítsd be a **Szövegméret** értékét, amíg a szöveg mérete meg nem egyezik az asztali nézetben láthatóval. Ez a beállítás az irányítópult szövegére hat, a képpontsűrűség pedig a teljes elrendezésre.

A módosítások azonnal érvénybe lépnek, és újraindítás után is megmaradnak. A **Visszaállítás** a képpontsűrűséget az Android gyári alapértékére, a szövegméretet pedig 1.0-ra állítja vissza.

<a id="if-display-sizing-is-locked"></a>

## Ha a Kijelző méretezése zárolva van

Az alkalmazás jelenleg nem tudja módosítani ezeket a beállításokat ezen a panelen. Ha a panel a [beépített megjelenítőt](/hu/manage/built-in-renderer/) használja, módosítsd helyette a **Konfigurálás** lapon a **Nagyítás (%)** értékét.

A kijelző méretezéséhez általában a gyártó által biztosított root-hozzáférés (`su`) vagy a [rootsegéd](https://github.com/panel-assistant/android/blob/main/helper/README.md) szükséges. Ezek nélkül is működhet, ha a panel firmware-e engedélyezi.

<a id="recommended-values"></a>

## Ajánlott értékek

Egyes támogatott modellekhez ajánlott képpontsűrűség tartozik, többségükhöz pedig ajánlott szövegméret is. Ha a panelen sem `su`, sem rootsegéd nincs, és a panel ajánlott értékeket jelez, a Panel Assistant az ADB-s beállítás során megpróbálja alkalmazni őket. Az [alkalmazás eltávolításakor](/hu/manage/removal-risks/) megpróbálja visszaállítani a korábbi értékeket.
