---
title: Adaptív közelségérzékelés és ébresztés kézmozdulatra
description: Hogyan tanulja meg a panel a közelségérzékelő működését, mit küld a Home Assistantnak, és hogyan ébred fel a képernyő egy kézmozdulatra.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Az androidos falipanelek közelségérzékelői eltérő skálán működnek. Egyesek távolságot mérnek, mások csak két értéket adnak. A polaritás fordított is lehet, és a nyugalmi érték készülékenként és firmware-verziónként eltérhet. A panelalkalmazás az aktív érzékelőprofil kalibrált modelljét vagy az irányított beállítás során mentett modellt használja az alapérték, a közeli referenciaérték és a polaritás értelmezéséhez.

![A panel irányított közelségbeállításának 3. lépése a hétből. A panel visszaszámlál, és arra kér, hogy a szokásos módon közelíts hozzá.](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Irányított beállítás

A **Beállítás** lapon nyisd meg a **Jelenlét és ébresztés** részt. Itt láthatod, hogy az aktív érzékelőprofilhoz van-e használható modell. Ha elérhető, válaszd a **Közelségérzékelés beállítása a panelen** lehetőséget, és kövesd a panel saját képernyőjén látható utasításokat. A beállítás megméri a jelet, amikor nincs semmi az érzékelő előtt, valamint szándékos kézmozdulatok közben. Ellenőrizd az eredményt, majd mentsd a panelen.

**A profil alapértékeinek visszaállítása** a profil alapértékeire cseréli a mentett kalibrációt, ha vannak ilyen értékek. Használható modell nélküli érzékelőnél irányított beállítás szükséges, mielőtt a közelségre ébresztés működhet. Az érintésre ébresztés továbbra is elérhető azokon a paneleken, ahol ennek működését ellenőrizték.

<a id="home-assistant-entities"></a>

## Home Assistant-entitások

Ha a megtanult modell megbízható, és az aktív hardverprofil használható közelségérzékelési forrást tesz elérhetővé, a panel eszköze a következő entitásokat kapja a Home Assistantban.

- `binary_sensor.<panel>_proximity`, a megtanult modell szerinti közeli vagy távoli állapot.
- `sensor.<panel>_proximity_level`, minden panelen azonos skálára normalizált érték 0 (távol) és 100 (közel) között.

Mindkét entitás elérhetetlen marad, amíg nincs elegendő adat, vagy az érzékelő hibásan működik. A panel csak megbízhatónak ítélt modellből közöl értéket. Egy kétértékű érzékelő is jelezheti a jelenlétet és az ébresztő kézmozdulatokat. Szintérték csak akkor jelenik meg, ha a jelből ténylegesen meghatározható.

<a id="wake-on-wave"></a>

## Ébresztés kézmozdulatra

Az **Ébresztés kézmozdulattal** az érzékelőprofilban vagy az irányított beállítás során ellenőrzött kézközelítési vagy integetési mintát használja. Egyetlen mozdulatnál a kéz közeledésekor ébreszt. Kettős mozdulatnál mindkét mozdulatot ellenőrzi az ébresztés előtt. A beállítás és a nyugalmi jel rövid ingadozása nem vált ki ébresztést.

Ehhez működő közelségérzékelési forrás és használatra kész, megtanult modell kell. A forrás lehet egy szokásos androidos érzékelő vagy a hardverprofil által kiválasztott hozzáférési mód. A panel webes felülete és diagnosztikája mutatja, hogy a panel melyik hozzáférési módot használja ténylegesen, és az készen áll-e. Az érzékelő profilbeli megadása önmagában nem teszi elérhetővé.
