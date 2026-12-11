---
title: Adaptív fényerő
description: A panel megtanulja a helyiség fényviszonyait, és Home Assistant-automatizálás nélkül állítja be a képernyő fényerejét.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Az adaptív fényerő a panel opcionális funkciója. Megtanulja, hogyan változik általában a környezeti fény, és ennek megfelelően állítja be a képernyőt, Home Assistant-automatizálás nélkül. Alapértelmezés szerint ki van kapcsolva. A fényerőt ettől függetlenül kézzel vagy a Home Assistantból is beállíthatod.

![A panel webes felületének Beállítás lapja. A Kijelző kártyán a környezeti fényforrás, az automatikus fényerő, a legkisebb fényerő, az érzékenység és a napi fényviszonyokat mutató grafikon látható.](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## A fényforrás kiválasztása

A **Beállítás** lapon nyisd meg a **Kijelző** kártyát, és állítsd be a **Környezeti fény forrása** mezőt.

- Hagyd üresen, ha a panel saját fényérzékelőjét szeretnéd használni. Ehhez az aktív hardverprofilnak és a panel futásidejű képességellenőrzésének is elérhetőnek kell jeleznie az érzékelőt.
- Válassz egy Home Assistant-entitást, amely a megvilágítást méri, ha a panelnek nincs alkalmas érzékelője, vagy ha a helyiség más pontján lévő érzékelő pontosabban tükrözi az emberek által érzékelt fényt.

A panel csak a kiválasztott Home Assistant-entitás változásaira iratkozik fel, így nem kell a teljes állapotfolyamot fogadnia. Ha egyik forrás sem érhető el, a panelalkalmazás nem kínál adaptív vezérlést, és a napszakból sem próbál következtetni a fényviszonyokra.

Ha a fényforrás egy Home Assistant-entitás, a panel az entitás meglévő előzményeiből legfeljebb hét nap adatait használhatja fel a tanulás indításához. Így az automatikus fényerő már az új mérések felgyűlése előtt használható mintát kap. Ehhez a Home Assistantnak naplóznia kell az entitást, és elérhetőnek kell lennie az előzményszolgáltatásnak. Ha nem érkeznek használható előzmények, a panel az új mérésekből kezd tanulni.

<a id="turn-it-on-and-tune-it"></a>

## Bekapcsolás és finomhangolás

Kapcsold be az **Automatikus fényerő** beállítást ugyanezen a Kijelző kártyán. A vezérlő legfeljebb hét napnyi fényadatot tárol a panelen, és megtanulja az egyes napszakokra jellemző mintát. A fény átmeneti erősödése, például ha felkapcsolsz egy lámpát, a jellemző érték fölé emelheti a javasolt fényerőt.

A **Legkisebb fényerő** az automatikus vezérlés által javasolható legalacsonyabb fényerő. A vezérlő a megtanult értéktartományt a **Legkisebb fényerő** és a **Legnagyobb fényerő** közé skálázza. A legkisebb fényerő 4% és 99% között állítható. A 4% a háttérvilágítás saját alsó határa, ahol a képernyő továbbra is világít. Ennél alacsonyabb határ csak a vezérlő értékét módosítaná, a kijelző fényerejét már nem. Kézzel továbbra is beállíthatsz kisebb értéket.

A **Legnagyobb fényerő** az automatikus fényerő felső határa. 5% és 100% között állítható, a kiválasztott minimumnál magasabbra. A kézi beállítást nem korlátozza.

Az **Érzékenység** azt szabályozza, hogy a vezérlő a megtanult mintától való eltérés mekkora részét érvényesítse a képernyőn, miután az eltérést valósnak ítélte. 0%-nál kizárólag a megtanult mintát használja. Alacsonyabb értéknél egyenletesebb a reakció, az alapértelmezett 50% pedig mindkét irányban ugyanannyi mozgásteret hagy. A vezérlő csak akkor reagál az átmeneti fényerősödésre, ha az elég sokáig tart vagy elég meredeken emelkedik. A kezdeti tanulási szakaszban a képernyő a simított mérési értéket követi az érzékenységtől függetlenül. Ahogy a modell tovább tanul, a beállítás érvénybe lép.

A hétnapos grafikon a vezérlő bekapcsolása előtt és működés közben is megmutatja a mért tartományt, a megtanult alapértéket és a javasolt fényerőt. A legkisebb fényerő, a legnagyobb fényerő és az érzékenység mentetlen módosításai megjelennek az előnézetben, a tárolt előzmények pedig megmaradnak.

Az előzmények a kiválasztott forráshoz, valamint a Home Assistant helyadatai és időzónája alapján meghatározott hozzávetőleges hely- és időkörnyezethez tartoznak. A hely, az időzóna vagy a forrás érdemi változásakor a panel külön előzményt indít, így nem alkalmazza automatikusan a más körülmények között tanultakat.

<a id="manual-changes-and-recovery"></a>

## Kézi módosítás és visszaállítás

Ha kézzel módosítod a fényerőt, a vezérlő négy órára megjegyzi az átmeneti beállítást, így nem írja felül azonnal a választásodat. Az automatikus vezérlés eleinte 20%-os súllyal érvényesül, majd négy óra alatt fokozatosan visszanyeri a teljes befolyását. A **Vissza teljesen automatikus módba** lehetőséggel azonnal megszüntetheted az átmeneti beállítást.

Válaszd **A megtanult előzmények törlése** lehetőséget, ha áthelyezted a panelt, megváltoztattad a fényforrást, vagy az elmúlt hét már nem jellemző a helyiségre. Megerősítés után a panel törli az aktuális forráshoz és környezethez tartozó hétnapos fényelőzményeket, és újrakezdi a tanulást. A kiválasztott forrás és az Automatikus fényerő beállítása megmarad.

Az adaptív fényerő az Android szokásos képernyőfényerő-beállítását használja, és rootjog nélkül működik. A fényérzékelő leolvasása az adott hardver hozzáférési módjától függhet. Erről az aktív profil és a futásidejű képességellenőrzés dönt.

<a id="home-assistant-control"></a>

## Vezérlés a Home Assistantból

Ha a panel elérhetővé teszi, a `switch.<panel>_auto_brightness` ugyanezt a vezérlőt kapcsolja be vagy ki. A képernyő fényerejét továbbra is a `light.<panel>_screen` entitás kezeli. A Home Assistantból végzett fényerő-módosítás ezért ugyanúgy átmeneti beállítást hoz létre, mint a panelen végzett módosítás. A Beállítás lapon a **Vissza teljesen automatikus módba** lehetőséggel azonnal visszatérhetsz a megtanult szinthez.
