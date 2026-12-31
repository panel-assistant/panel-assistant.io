---
title: Hangasszisztens
description: A panel hangasszisztensének bekapcsolása a Home Assistant Assist használatához, ébresztőszavak és folyamatok kiválasztása, gyakori hibák elhárítása.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A mikrofonnal felszerelt panel hangparancsokat fogadhat a Home Assistant [Assist](https://www.home-assistant.io/voice_control/) számára, és felolvashatja a válaszokat.

<a id="turn-it-on"></a>

## A hangasszisztens bekapcsolása

Olyan Assist-folyamatra van szükséged, amelyben a beszédfelismerés és a szövegfelolvasás is be van állítva. A Home Assistant asszisztensnek nevezi a folyamatot, és előfordulhat, hogy az általa létrehozott asszisztensben egyik sincs beállítva. A hozzáadásukhoz kövesd a [Home Assistant Assist dokumentációját](https://www.home-assistant.io/voice_control/).

1. A panel Home Assistant-eszközoldalán válaszd az **Eszköz kezelőfelülete** lehetőséget, majd nyisd meg a **Beállítás** oldalt.
2. A **Hangvezérlés** kártyán kapcsold be a **Hangasszisztens** beállítást. Új telepítés után előfordulhat, hogy már be van kapcsolva.
3. Válaszd ki az ébresztőszavakat:
   - **Ha a Hangvezérlés kártyán a Módosítás az Összes panel alatt felirat látható**, nyisd meg a Panel Assistant oldalsávján az **Összes panel → Beállítások** menüpontot. A **Hangasszisztens** kártyán jelöld be az ébresztőszavakat.
   - **Egyébként** a panel **Hangvezérlés** kártyáján, az **Ébresztőszavak** alatt jelöld be őket.
4. Ha egy ébresztőszóhoz külön folyamatot szeretnél rendelni, például egy másik nyelvhez, nyisd le az adott kártya speciális beállításait. A panel **Hangvezérlés** kártyáján használd az **Ébresztőszóhoz rendelt folyamatok** beállítást.

Ha nincs **Hangasszisztens** kapcsoló, a panel nem jelez mikrofont. A panel [hardveroldalán](/hu/hardware/) megtalálhatod a mikrofonjára és a hangszórójára vonatkozó adatokat.

Kapcsold ki a **Hangasszisztens** beállítást, ha nem szeretnéd, hogy a panel figyelje az ébresztőszót. Más funkció, például a kamera szobahangja, továbbra is használhatja a mikrofont.

A panel minden hangfigyelési funkciójának leállításához kapcsold be a [**Mikrofon némítása**](#settings) beállítást (Panel Assistant 1.1 az 1.1-es panelalkalmazással). Az 1.0-s panelalkalmazásban a **Beállítás** oldalon kapcsold ki a **Hangasszisztens** beállítást, és ha látható, a **Kamera** beállítást is.

<a id="wake-words-and-pipelines"></a>

## Ébresztőszavak és Assist-folyamatok

A panel négy beépített ébresztőszava az **Okay Nabu**, a **Hey Jarvis**, a **Hey Mycroft** és az **Alexa**. Egyszerre többet is használhatsz, vagy [egyéni ébresztőszavakat](/hu/manage/custom-wake-words/) adhatsz hozzá és [finomhangolhatod](/hu/manage/custom-wake-words/#testing-and-tuning) őket. Ha nem választasz másik folyamatot, az ébresztőszó a Home Assistant előnyben részesített folyamatát használja.

- **Panel Assistant 1.1 az 1.1-es panelalkalmazással:** a mikrofonnal felszerelt panelek közös ébresztőszó- és folyamatlistát használnak. A listára kezdetben az összes ilyen panelen már használt ébresztőszó felkerül, így egy panel új szóra is figyelni kezdhet. A lista létrejötte után az Assist-entitás beállításaiban már nem módosíthatod az ébresztőszavakat.
- **1.0-s panelalkalmazás:** minden panelnek saját ébresztőszavai és folyamatai vannak a Beállítás oldalán.
- **Panel Assistant 1.0:** a **Beállítások > Asszisztensek** alatt is módosíthatod az ébresztőszavakat, de a hozzájuk rendelt folyamatokat nem.

Az ébresztőszavakat maga a panel ismeri fel. Amíg a hangasszisztens az ébresztőszóra vár, a panel nem küld hangot a Home Assistantnak.

Ébresztés után a panel a parancsod végéig továbbítja a hangot. Ha az [**Ébresztési hangrészletek mentése**](#wake-clips) be van kapcsolva, az ébresztés előtti 3 másodperc hangját is elküldi.

Az 1.1.0-rc2 verziótól a Home Assistant Labs **Új generációs hangvezérlés** beállításának hatására is elküldi a panel azt a 3 másodpercnyi hangot. Ilyenkor egy szuszra mondd ki az ébresztőszót és a parancsot, mert a panel nem ad ébresztőhangot.

Nincs szükség ébresztőszóra, ha az asszisztens visszakérdez, ha automatizálás indít beszélgetést, vagy ha az irányítópult Assist gombját használod. Az irányítópult hangrögzítése és a kamera szobahangja is használhatja a mikrofont.

<a id="during-a-conversation"></a>

## Beszélgetés közben

Rövid jelzőhang és egy hullám jelzi, hogy a panel meghallotta az ébresztőszót. A képernyő széle a folyamatot azonosító színben lüktet. Ha a beszélgetési ügynök visszakérdez, a panel az ébresztőszó nélkül is újra figyelni kezd. Ha a képernyő széle folyamatosan narancssárgán világít, éppen egy közlemény hallható, vagy bejövő hívás miatt csörög a panel.

A Panel Assistant 1.1 a beszélgetés idejére lehalkítja vagy elnémítja a panel területén éppen működő médialejátszókat, majd visszaállítja a korábbi állapotukat. Ha ezt nem szeretnéd, nyisd meg a Home Assistantban a panel beállításainak **Hangvezérlés** lépését. Kapcsold ki **A területen lévő többi lejátszó halkítása, amíg a panel figyel** beállítást.

Ha két eszköz két másodpercen belül ugyanazt az ébresztőszót jelenti, csak az egyik válaszol, akkor is, ha az eszközök különböző területekhez tartoznak. Az azonos területen lévő, 1.1.0-rc2 verziójú panelalkalmazást futtató panelek közül az válaszol, amelyik a legjobban hallotta az ébresztőszót.

Adj nekik különböző ébresztőszavakat, hogy kiválaszthasd, melyik válaszoljon. Ha az **Összes panel** közös listáját használják, kapcsold ki a **Hangasszisztens** beállítást azon a panelen, amelyiknek nem kell válaszolnia.

<a id="announcements-and-starting-a-conversation"></a>

## Közlemények és beszélgetés indítása

A következő műveletekhez be kell kapcsolni a **Hangasszisztens** beállítást:

- **`assist_satellite.announce`** felolvas egy üzenetet, igény szerint rövid jelzőhang után.
- **`assist_satellite.start_conversation`** felolvas egy felszólítást, majd figyeli a választ. A beszélgetési ügynöknek támogatnia kell ezt a műveletet. A Home Assistant beépített ügynöke erre nem képes.

Mikrofon vagy hangasszisztens nélkül használd a [szövegfelolvasást](/hu/manage/text-to-speech/#use-a-text-to-speech-voice).

Az 1.1.0-rc2 verziótól a **Panel Assistant Bemondás** kártyával közleményt küldhetsz a paneljeidre, vagy felhívhatod őket. Ehhez telefonon vagy számítógépen még otthon is HTTPS-en keresztül kell megnyitnod a Home Assistantot. A panel saját irányítópultjához nincs szükség HTTPS-re.

<a id="the-dashboards-own-assist-button"></a>

## Az irányítópult saját Assist gombja

A panelalkalmazás 1.1-es verziójától a Home Assistant saját Assist gombja HTTP-n vagy HTTPS-en keresztül elindíthatja a panel hangasszisztensét. Ehhez a **Hangasszisztens** beállításnak bekapcsolva, a mikrofonnak pedig használható állapotban kell lennie. Egyébként a Home Assistant a saját Assist párbeszédablakát nyitja meg. Ha a mikrofon el van némítva, a panel szól, hogy nem tud figyelni.

A panelalkalmazás 1.1-es verziójától az irányítópult oldalai hangot rögzíthetnek, ha a Home Assistant HTTPS-en keresztül töltődik be. Az ébresztőszó figyelése a rögzítés idejére szünetel. Az irányítópult hangrögzítésének leállításához kapcsold ki **Az irányítópult mikrofonja** beállítást a Beállítás → Irányítópult alatt.

<a id="settings"></a>

## Beállítások

A következő lehetőségekhez nyisd le a **Hangvezérlés** kártya speciális beállításait:

- **Ébresztési érzékenység:** Alacsony, Normál vagy Magas. Magas érzékenységnél a panel könnyebben ébred, de gyakoribb a téves ébresztés is.
- **Mikrofonerősítés (dB):** növeld az erősítést, ha a panel felébred, de félreérti a szoba távolabbi részéből kimondott parancsokat.
- **Hangforrás:** hagyd a **Hangfelismerés** beállításon, hacsak nem kaptál más utasítást.

A Panel Assistant 1.1 és az 1.1-es panelalkalmazás a következő beállításokkal bővíti a Hangvezérlés kártyát:

- **Mikrofon némítása:** a panelen minden hangfigyelést leállít. Ez az ébresztőszó figyelésére, az Assistra, a kamera szobahangjára és az irányítópult oldalaira is vonatkozik. Kapcsolóként is megjelenik a panel Home Assistant-eszközoldalán.
- **Helyiség zajérzékelője** (alapértelmezés szerint kikapcsolva): a Helyiség zajszintje érzékelőn jelzi, hogy a szoba zaja hány decibellel haladja meg a panel saját csendes referenciaszintjét. Hangot nem rögzít és nem továbbít. Az érzékelő kikapcsolt hangasszisztens mellett is használja a mikrofont.
- **Adaptív beszédhangerő** (alapértelmezés szerint kikapcsolva): csendes szobában halkabban olvassa fel a válaszokat és a közleményeket. Ehhez be kell kapcsolni a helyiség zajérzékelőjét. Az **Adaptív hangerő csendben (%)** beállítással adhatod meg a hangerőt, amely alapértelmezés szerint a panel hangerejének 70%-a.

<a id="wake-clips"></a>

## Ébresztési hangrészletek

Az **Ébresztési hangrészletek mentése** funkcióval visszahallgathatod, mi váltotta ki az ébresztést. A panel minden beszélgetést indító ébresztéskor elküldi a Home Assistantnak az ébresztést megelőző 3 másodperc hangját.

Ehhez a Panel Assistant 1.1 és az 1.1-es panelalkalmazás szükséges. A lehetőség csak akkor jelenik meg, ha a panel csatlakozik a Panel Assistanthoz.

1. Magán a panelen vagy a Panel Assistantban a panel Beállítás oldalán nyisd le a **Hangvezérlés** kártya speciális beállításait.
2. Válaszd ki, hogy a panel 1 órán, 1 napon vagy 7 napon át gyűjtse a hangrészleteket. Ezután a gyűjtés automatikusan leáll.
3. A Panel Assistantban a panel Beállítás oldalán lejátszhatod, letöltheted vagy törölheted a hangrészleteket.

A Home Assistant minden hangrészletet a beérkezése után körülbelül 30 nappal töröl. A hangrészletek nem kerülnek bele a Home Assistant biztonsági mentéseibe.

<a id="troubleshooting"></a>

## Hibaelhárítás

**A panel nem ébred fel.** Ellenőrizd, hogy a **Hangasszisztens** be van-e kapcsolva, és az ébresztőszavad be van-e jelölve. Ezután állítsd az [**Ébresztési érzékenység**](#settings) értékét Magasra.

**A panel felébred, de nem érti a parancsot, vagy a „Nem értettem” üzenetet mutatja.** Ellenőrizd, hogy az ébresztőszóhoz rendelt folyamatban a beszédfelismerés és a szövegfelolvasás is be van-e állítva. Ezután növeld kissé a [**Mikrofonerősítés (dB)**](#settings) értékét.

**Az Assist-entitás nem érhető el, vagy le van tiltva.** Ellenőrizd, hogy a panel kapcsolódik-e a Home Assistanthoz, és a **Hangasszisztens** be van-e kapcsolva. A Panel Assistant letiltja az entitást, ha egy csatlakoztatott, kompatibilis panel jelzi, hogy a hangasszisztens ki van kapcsolva.
