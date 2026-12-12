---
title: Kijelzőméretezés
description: A logikai képpontsűrűség és a szövegméret beállítása, hogy a Home Assistant-irányítópult úgy jelenjen meg a panelen, mint az asztali böngészőben.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Egy asztali böngészőben megtervezett Home Assistant-irányítópult mérete gyakran eltér egy androidos falipanelen. A kártyák túl nagyok lehetnek, ezért a szélük levágódik, vagy túl kicsik maradnak. Telefonon a méretezés általában hasonló az asztali böngészőéhez. A falipanelek gyártói viszont gyakran a fizikai kijelzőhöz rosszul illeszkedő rendszersűrűséget és betűméretezést állítanak be. A panelalkalmazás **Telepítés** lapján a **Megjelenítési méretezés** kártya két beállítást ad az elrendezés és a szöveg igazításához, a **Logikai sűrűség (dpi)** és a **Szövegméret** lehetőséget. Általában mindkettőt érdemes beállítani.

:::caution[Kísérleti funkció]
A beállítások működnek, de az egyes panelekhez megfelelő értékek még nincsenek véglegesítve. Próbálj ki különböző képpontsűrűségeket és szövegméreteket. Szívesen fogadunk visszajelzést arról, hogy az egyes paneleken mely értékek váltak be.
:::

<a id="using-it"></a>

## Használat

A panel **Telepítés** lapján a **Megjelenítési méretezés** kártyán megadhatod az egyéni logikai képpontsűrűséget és szövegméretet, azonnal alkalmazhatod az értékeket, vagy visszaállíthatod az Android gyári képpontsűrűségi alapértékét. Mindkét beállítás megmarad újraindítás után, mert az Android rendszerbeállításai közé tartozik.

:::note
Ehhez jóváhagyott, emelt jogosultságú hozzáférés kell, általában a gyártói `su` vagy a [rootsegéd](https://github.com/panel-assistant/android/blob/main/helper/README.md). Kompatibilis, root nélküli panelen ugyanezek a konkrét kijelzőmódosítások akkor is elvégezhetők, ha az opcionális kibővített hozzáférést már jóváhagytad a panelen. Ha egyik támogatott hozzáférési mód sem áll készen, a kártya látható marad, de zárolva lesz.
:::

A finomhangoláshoz nyisd meg ugyanazt az irányítópultot egy asztali böngészőben. Csökkentsd a képpontsűrűséget, amíg az elrendezés egyezik és több kártya elfér, majd igazítsd a szövegméretet. A megfelelő értékek a modellen kívül a telepítés körülményeitől is függenek, például a felbontástól, a nézési távolságtól és az irányítópult felépítésétől.

Egyes támogatott modellekhez ajánlott képpontsűrűség tartozik, többségükhöz pedig ajánlott szövegméret is. Ha az emelt jogosultságú hozzáférés nélküli panel az ADB-s beállítás során ajánlott értékeket jelez, a Panel Assistant megpróbálja alkalmazni őket ADB-n keresztül. Módosítás előtt elmenti a korábbi értékeket, és az alkalmazás eltávolításakor megpróbálja visszaállítani őket. Ha a visszaállítás nem sikerül, a hiba bekerül a naplóba, az eltávolítás pedig így is befejeződhet.

<a id="the-two-controls"></a>

## A két beállítás

| Beállítás                 | Hatása                                                                                                                                                                                                                                     | Megvalósítás                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| **Logikai sűrűség (dpi)** | A teljes elrendezés. A tényleges nézetméret dp-ben `physical px ÷ (density / 160)`. Kisebb képpontsűrűségnél több tartalom fér el, így a nézet közelebb kerül a szélesebb asztali nézethez. Nagyobb képpontsűrűségnél az elemek nagyobbak. | `wm density <n>`                     |
| **Szövegméret**           | Az irányítópult szövege. Az Android rendszerének betűméretezéséből származik a WebView `textZoom` értéke (`textZoom = scale × 100`).                                                                                                       | `settings put system font_scale <f>` |

Az Android `wm density` kimenetében a gyári alapérték neve `Physical density`. A név félrevezető, mert ez azt a sűrűséget jelenti, amellyel az Android az egyéni felülbírálás törlése után az elrendezést számítja. Ez az érték nem a kijelző hüvelykenkénti képpontszáma. A panelalkalmazás ezt az értéket a **gyári alapérték** megnevezéssel tünteti fel. A fizikai PPI-t csak azoknál a hardverprofiloknál jeleníti meg, amelyek kijelzőméreteit függetlenül ellenőrizték.

A képpontsűrűség átállítása átméretezi az elrendezést, de a szöveg mérete továbbra is eltérhet az asztali nézettől. Ezt a betűméretezés igazítja ki. A két beállítást együtt hangolva a panel megjelenése illeszkedik ahhoz a böngészőhöz, amelyben az irányítópult készült.
