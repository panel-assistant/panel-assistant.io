---
title: Adaptív fényerő
description: A panel megtanulja a helyiség fényviszonyait, és Home Assistant-automatizálás nélkül állítja be a képernyő fényerejét.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Az adaptív fényerő megtanulja a panel környezetére jellemző fényviszonyokat, és ezekhez igazítja a képernyő fényerejét. Alapértelmezés szerint ki van kapcsolva.

<a id="turn-it-on"></a>

## Bekapcsolás

1. A Home Assistantban a panel eszközoldalán válaszd a **Felkeresés** lehetőséget, majd nyisd meg a **Beállítás** lapot.
2. Keresd meg a **Kijelző** kártyát. Ha nem látod rajta a **Környezeti fényadatok forrása** mezőt, válaszd a **Haladó** lehetőséget az oldal tetején.
3. Hagyd üresen a **Környezeti fényadatok forrása** mezőt a panel saját fényérzékelőjének használatához. Ha nincs ilyen érzékelő, nem megfelelő, vagy egy másik jobb helyen van, válaszd ki a Home Assistantból egy másik érzékelő megvilágítást mérő entitását.
4. Kapcsold be az **Automatikus fényerő** beállítást.

Működő fényadatforrás nélkül az adaptív fényerő nem érhető el. A képernyő fényerejének módosításához nincs szükség rootjogra, de a panel saját fényérzékelőjének leolvasása a modelltől függhet.

![A panel webes felületének Beállítás lapja. A Kijelző kártyán a környezeti fényadatok forrása, az automatikus fényerő, a legkisebb fényerő, a legnagyobb fényerő, az érzékenység és a napi fényviszonyok tanulását mutató grafikon látható.](/screenshots/ui-configure-dark.png)

A panel legfeljebb hét nap mérési adataiból tanulja meg az egyes napszakokra jellemző fényviszonyokat. Home Assistant-entitás használatakor a panel az entitás akár hét napra visszamenőleg rögzített adataiból is elkezdheti a tanulást.

<a id="tune-it"></a>

## Finomhangolás

Ezek a haladó beállítások az **Automatikus fényerő** bekapcsolása után jelennek meg. Ha nem látod őket, válaszd a **Haladó** lehetőséget az oldal tetején.

- A **Legkisebb fényerő** az automatikus vezérlés által választható legalacsonyabb fényerő. 4% és 99% között állítható. Növeld, ha a képernyő túl sötét lesz.
- A **Legnagyobb fényerő** az automatikus fényerő felső határa. 5% és 100% között állítható, a kiválasztott minimumnál magasabbra. Csökkentsd, ha a képernyő túl világos lesz.
- Az **Érzékenység** alapértelmezett értéke 50%. Azt szabályozza, hogy a képernyő fényereje milyen mértékben kövesse a környezeti fény tartós vagy hirtelen eltérését a megszokottól. Csökkentsd, ha egy lámpa felkapcsolásakor megugrik a képernyő fényereje. 0%-nál kizárólag a megtanult mintát követi.

Egyik határérték sem korlátozza a kézi fényerő-beállítást. A kezdeti tanulási szakaszban a képernyő az **Érzékenység** beállításától függetlenül a mért fényviszonyokat követi.

A hétnapos grafikon a mért tartományt, a megtanult alapértéket és a javasolt fényerőt mutatja.

<a id="change-brightness-by-hand"></a>

## A fényerő kézi módosítása

Kézi módosítás után az automatikus vezérlés eleinte csak kismértékben érvényesül, majd négy óra alatt fokozatosan visszatér a teljesen automatikus működéshez. Ha azonnal vissza szeretnél térni, a **Beállítás** lapon válaszd a **Vissza a teljesen automatikus módba** lehetőséget.

<a id="start-learning-again"></a>

## A tanulás újrakezdése

A panel áthelyezése után válaszd a **Vissza a teljesen automatikus módba** mellett található **Tanulási előzmények törlése** lehetőséget. Tedd ugyanezt, ha az elmúlt hét fényviszonyai már nem jellemzőek a helyiségre.

Megerősítés után a panel törli az aktuális adatforráshoz, helyhez és időzónához tartozó hétnapi fényadatokat. A kiválasztott adatforrás és az **Automatikus fényerő** beállítása megmarad.

A fényadatok forrásának módosításakor a panel külön előzményeket kezd gyűjteni. Ugyanez történik, ha a Home Assistantban jelentősen megváltozik a hely vagy az időzóna.

<a id="use-it-from-home-assistant"></a>

## Vezérlés a Home Assistantból

Ha a panel elérhetővé teszi, a `switch.<panel>_auto_brightness` kapcsolja be és ki az adaptív fényerőt. A `light.<panel>_screen` módosítása kézi módosításnak számít.
