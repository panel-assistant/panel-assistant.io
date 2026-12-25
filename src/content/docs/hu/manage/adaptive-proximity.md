---
title: Adaptív közelségérzékelés és ébresztés kézmozdulatra
description: Állítsd be a panel közelségérzékelőjét, ébreszd fel a képernyőt egy kézmozdulattal, és válaszd ki, mikor kapcsoljon ki.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ha kézmozdulattal szeretnéd felébreszteni a képernyőt, nyisd meg a **Beállítás** lapot a [panel webes felületén](/hu/home-assistant/custom-integration/). Nyisd meg a **Viselkedés** részt, és kapcsold be az **Ébresztés kézmozdulattal** beállítást. Alapértelmezés szerint ki van kapcsolva.

Ehhez működő közelségérzékelő kell, amelynek viselkedését a panel már megtanulta. Ha a webes felület nem jelzi, hogy az érzékelő használatra kész, futtasd az irányított beállítást.

Egyes panelek már akkor felébrednek, amikor közelíted a kezed. Másoknál kétszer kell intened. Ezt az érzékelőprofil vagy az irányított beállítás határozza meg.

<a id="guided-setup"></a>

## Irányított beállítás

1. Nyisd meg a **Beállítás** lapot, majd a **Jelenlét és ébresztés** részt.
2. Ha elérhető, válaszd a **Közelségérzékelés beállítása a panelen** lehetőséget.
3. Kövesd a panel saját képernyőjén látható utasításokat.
4. Ellenőrizd az eredményt, majd mentsd a panelen.

![A közelségérzékelés irányított beállításának 3. lépése a 7-ből. A panel visszaszámlál, és arra kér, hogy a megszokott módon sétálj felé.](/screenshots/proximity-setup-screen-480.gif)

A beállítás nem kötelező, ha a **Jelenlét** beállítása **Automatikus**, és az érzékelő távolságértéket jelez. Ha az érzékelő csak közeli vagy távoli állapotot jelez, beállításra van szükség, kivéve, ha a profilja tartalmaz alapértékeket.

**A profil alapértékeinek visszaállítása** az érzékelőprofil alapértékeire cseréli a mentett kalibrációt, ha vannak ilyen értékek.

<a id="screen-sleep"></a>

## A képernyő alvó módja

A **Beállítás** lapon keresd meg az **Automatikus alvás** kártyát. Ha az **Automatikus alvás** be van kapcsolva, a panel kikapcsolja a képernyőt, amikor senki nincs a közelben. A **Jelenlét** beállítástól függ, hogyan érzékeli a panel a jelenlétet:

- **Automatikus** módban a panel az érintéseid alapján tanulja meg a távolságérzékelő viselkedését. Más érzékelőknél a profil alapértékeit vagy az irányított beállítást használja.
- **Home Assistant-eszköz** módban a panel a saját területéhez tartozó jelenlétérzékelő eszközöket használja.
- **Kézi** módban az irányított beállításkor mért értékekre támaszkodik.
- **Hibrid** módban ezekből az értékekből indul ki, és tovább tanul.

Jelenlétérzékelő használatakor a panel az utolsó észlelt jelenlét vagy érintés után legalább 10 percet vár. Megtanulhat hosszabb ideig, akár egy óráig is várni.

Ha a Jelenlét beállítása **Kikapcsolva**, vagy a **Home Assistant-eszköz** módban nincs használható eszköz, a képernyő az **Érintés nélküli várakozási idő** leteltével kapcsol ki. Alapértelmezés szerint ez 30 másodperc érintés nélkül.

<a id="room-lights"></a>

### A szoba világítása

A Panel Assistant 1.1 és a panelalkalmazás 1.1-es verziója szükséges **A szoba világítása jelenlétnek számít** beállítás használatához. Alapértelmezés szerint ki van kapcsolva. Minden jelenléti módban működik, de csak akkor, ha az Automatikus alvás be van kapcsolva.

A panel a saját területéhez tartozó vagy az általad kiválasztott lámpákat figyeli. Ha valamelyik felkapcsolódik, a képernyő felébred. Ha valamelyik égve marad, az jelenlétnek számít.

Ha minden lámpa ki van kapcsolva, és a panel senkit sem érzékel, a képernyő a fenti várakozási idő leteltével kikapcsol.

<a id="home-assistant-entities"></a>

## Home Assistant-entitások

Ha a panelnek van működő közelségérzékelője, és már megtanulta annak viselkedését, a következő entitásokat adja hozzá:

- `binary_sensor.<panel>_proximity`: közeli vagy távoli állapot.
- `sensor.<panel>_proximity_level`: 0 (távol) és 100 (közel) közötti érték. Ha az érzékelő csak közeli vagy távoli állapotot jelez, az érték csak 0 vagy 100 lehet.

Amíg a panel csatlakozik, mindkét entitás állapota **Ismeretlen**, ha nincs elegendő adat, vagy az érzékelő nem működik megfelelően.

A Panel Assistant 1.1 az Érintés nélküli várakozási idő nevű, szám típusú entitást is hozzáadja. Az entitás letiltva jön létre.
