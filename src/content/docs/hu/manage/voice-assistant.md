---
title: Hangasszisztens
description: A panel mikrofonja a Home Assistant Assist hangasszisztenseként. Ébresztőszavak, folyamatok, közlemények és hibaelhárítás.
---

A mikrofonnal felszerelt panel a Home Assistant [Assist](https://www.home-assistant.io/voice_control/) hangasszisztenseként is működhet. Figyeli az ébresztőszót, továbbítja a parancsodat a Home Assistantnak, majd a panel hangszóróján mondja el a választ. Külön eszközt nem kell hozzáadni. A hangasszisztens `assist_satellite.<panel>` entitásként jelenik meg a panel meglévő Home Assistant-eszközén, és a hang a panel meglévő kapcsolatán halad.

:::note
A **Hangvezérlés** kártya akkor érhető el, ha a készülékprofil mikrofont ad meg, vagy ha a profil nem nyilatkozik róla, de az Android beépített mikrofont jelez. A még nem ellenőrzött mikrofonnak át kell mennie a panel hangrögzítési próbáján a figyelés megkezdése előtt. Ha a profil kifejezetten kizárja a mikrofont, a **Hangvezérlés** kártya nem érhető el.
:::

<a id="turn-it-on"></a>

## A hangasszisztens bekapcsolása

Új telepítésnél a hangasszisztens alapból be van kapcsolva, ha a panel készülékprofilja mikrofont ad meg. A korábban mentett beállítások megmaradnak. Ha más panelen is elérhető a **Hangvezérlés** kártya, kapcsold be a **Hangasszisztens** beállítást a használatához. Kapcsold ki, ha nem szeretnéd, hogy a panel figyelje az ébresztőszót. Az 1.0.7-es panelalkalmazás a zárójelben szereplő angol feliratokat használja. A magyar feliratok az 1.1-es előzetes verzióból származnak.

1. A panel Home Assistant-eszközoldalán válaszd az **Eszköz kezelőfelülete** lehetőséget, majd nyisd meg a **Beállítás** (**Configure**) oldalt (az alapértelmezett porttal például `http://<panel>:8888/`).
2. A **Hangvezérlés** (**Voice**) kártyán kapcsold be a **Hangasszisztens** (**Voice assistant**) beállítást.
3. Az **Ébresztőszavak** (**Wake words**) alatt jelöld be, mely szavakra figyeljen a panel.
4. Az **Ébresztőszóhoz rendelt folyamatok** (**Wake word pipelines**) alatt válassz Assist-folyamatot minden bejelölt ébresztőszóhoz.

A hangasszisztens kikapcsolásakor felszabadulnak a mikrofonfoglalásai. Ha egy csatlakoztatott, kompatibilis panel jelzi, hogy a hangasszisztens ki van kapcsolva, a Panel Assistant-integráció letiltja a hozzá tartozó Assist-entitást a Home Assistantban. Más bekapcsolt funkció, például a kamera szobahangja, továbbra is használhatja a mikrofont.

<a id="wake-words-and-pipelines"></a>

## Ébresztőszavak és Assist-folyamatok

A panelen négy ébresztőszó érhető el: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** és **Alexa**. Egyszerre többet is bekapcsolhatsz, és mindegyikhez más Assist-folyamatot rendelhetsz. Így az egyik más nyelven válaszolhat, vagy más beszélgetési ügynöknek adhatja át a parancsot, mint a másik. Ha az ébresztőszónál az alapértelmezést hagyod meg, a Home Assistant mindenkori előnyben részesített folyamatát használja. Akkor is ehhez tér vissza, ha később törlöd a hozzárendelt folyamatot.

A bekapcsolt ébresztőszavakat közvetlenül a Home Assistantban is módosíthatod. Az Assist-entitás beállításai a **Beállítások → Asszisztensek** alatt vagy a panel eszközoldalán ugyanazt a listát mutatják, és a módosításokat visszaírják a panelre. Az ébresztőszavakhoz tartozó folyamatokat a panel **Beállítás** oldalán választhatod ki.

Az ébresztőszavakat maga a panel ismeri fel, a felhő és a Home Assistant-kiszolgáló nélkül. A panel csak akkor kezd hangot küldeni a Home Assistantnak, amikor meghallja az ébresztőszót, és csak addig küldi, amíg a beszédfelismerő fogadja a parancsot. A továbbítás leáll, amint a Home Assistant jelzi, hogy a parancs véget ért. Amíg az **Ébresztési hangrészletek mentése** be van kapcsolva, a panel elküldi a beszélgetést indító ébresztéseket közvetlenül megelőző 3 másodperc hangját is. Így visszahallgathatod, mi váltotta ki az ébresztést. Lásd az [Ébresztési hangrészletek](#ébresztési-hangrészletek) részt.

Másik ébresztőszót szeretnél használni? Lásd az [egyéni ébresztőszavakat](/hu/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Amit a panel jelez

Rövid jelzőhang és egy hullám jelzi, hogy a panel meghallotta az ébresztőszót. Figyelés, feldolgozás vagy válaszadás közben a képernyő széle finoman, lassan lüktető színt kap. A szín jelzi, melyik folyamat válaszol. A Panel Assistant az első paneles használatkor színt rendel a folyamathoz, és ezt megőrzi, így ugyanaz a folyamat a ház minden paneljén ugyanolyan színű. Ehhez nem kell semmit beállítanod.

Ha a folyamat beszélgetési ügynöke visszakérdez, a panel magától újra figyelni kezd. Az ébresztőszót nem kell megismételned.

A Panel Assistant 1.1-ben, ha a Home Assistant folyamatosan küldi a felolvasott válasz hangját, a panel már az első hangrészlet megérkezésekor megszólalhat. Ha az ügynök visszakérdez, a panel a válasz lejátszása után újra figyelni kezd.

<a id="announcements-and-starting-a-conversation"></a>

## Közlemények és beszélgetés indítása

Bekapcsolt hangasszisztensnél az `assist_satellite.announce` bármely automatizálásból vagy szkriptből felolvas egy üzenetet a panelen, igény szerint rövid jelzőhang után. Az `assist_satellite.start_conversation` felolvas egy felszólítást, majd figyeli a választ. A Home Assistant ezt csak olyan beszélgetési ügynökkel engedi, amely önállóan tud beszélgetést kezdeményezni. A beépített Home Assistant-ügynök erre nem képes. Mindkét művelethez be kell kapcsolni a hangasszisztenst. Ha a panelen nincs mikrofon, vagy a hangasszisztens ki van kapcsolva, a panel médialejátszóján bármelyik szövegfelolvasó hangot használhatod. Lásd a [Szövegfelolvasás](/hu/manage/text-to-speech/#use-a-text-to-speech-voice) oldalt.

## Többi lejátszó a helyiségben

A Panel Assistant 1.1-ben a panel Home Assistant-beállításainak **Hangvezérlés** lépésében alapból be van kapcsolva **A területen lévő többi lejátszó halkítása, amíg a panel figyel** beállítás. A rendszer a beszélgetés idejére lehalkítja vagy elnémítja a panel területén éppen lejátszó médialejátszókat, függetlenül attól, melyik integrációhoz tartoznak. Ezután visszaállítja a korábbi hangerőt vagy némítási állapotot. A több eszköz közül csak az ébresztőszóra válaszoló panel halkítja le a többi lejátszót.

<a id="several-assistants-in-one-room"></a>

## Több hangasszisztens egy helyiségben

Ha két eszköz két másodpercen belül ugyanazt az ébresztőszót jelenti ugyanannak a Home Assistant-példánynak az Assist funkciójához, az Assist figyelmen kívül hagyja a második jelzést. Ez akkor is érvényes, ha az eszközök különböző területekhez tartoznak. Adj nekik különböző ébresztőszavakat, hogy hanggal választhasd ki, melyik eszköz válaszoljon.

<a id="the-dashboards-own-assist-button"></a>

## Az irányítópult saját Assist gombja

A panelalkalmazás 1.1-es verziójától a Home Assistant saját Assist gombja HTTP-n vagy HTTPS-en keresztül elindíthatja a panel hangasszisztensét, ha a **Hangasszisztens** be van kapcsolva és a mikrofon használható. Ha a panelen nincs natív Assist, a Home Assistant a saját Assist párbeszédablakát nyitja meg.

Böngészős hangrögzítéshez a Home Assistantot HTTPS-en kell megnyitni. A mikrofont csak a Home Assistanttal azonos eredetű oldalak használhatják. A más eredetű oldalak az irányítópultba ágyazva sem rögzíthetnek hangot. Az ébresztőszavak figyelése a rögzítés idejére szünetel, majd újraindul.

A böngészős hangrögzítés leállításához kapcsold ki **Az irányítópult mikrofonja** beállítást a **Beállítás → Irányítópult** alatt. Ez a beállítás csak a böngészős hangrögzítést szabályozza.

<a id="settings"></a>

## Beállítások

A **Hangvezérlés** kártyán az ébresztőszavak listáján kívül néhány finomhangolási lehetőség is van.

- **Ébresztési érzékenység** (**Wake sensitivity**) lehet **Alacsony** (**Low**), **Normál** (**Normal**) vagy **Magas** (**High**). A **Magas** csökkenti az ébresztőszó felismerési küszöbét, így a panel könnyebben ébred, de gyakoribb lehet a téves aktiválás is. Az **Alacsony** egyértelműbb egyezést vár.
- **Mikrofonerősítés (dB)** (**Microphone gain (dB)**) csak a Home Assistantnak átírásra küldött hangot erősíti. Az ébresztőszó felismerésére szolgáló hangot ez a beállítás nem módosítja. Növeld az erősítést, ha az ébresztőszó biztosan működik, de a szoba távolabbi részéből kimondott parancsokat az asszisztens kihagyja vagy félreérti.
- **Hangforrás** (**Audio source**) a mikrofon rögzítéséhez használt androidos hangforrás. Hagyd az alapértelmezett értéken (`voice_recognition`), hacsak nem kaptál más utasítást.

A Panel Assistant 1.1 és az 1.1-es panelalkalmazás a következő beállításokkal bővíti a **Hangvezérlés** kártyát.

- **Mikrofon némítása**: leállítja a mikrofon használatát az ébresztőszavak figyeléséhez, az Assist használatához, a kamera szobahangjához és az irányítópult oldalain. Az irányítópulton folytatott hívás, például egy kaputelefon-kártyán, kapcsolatban marad, de csak csendet továbbít. Ezért az Android továbbra is jelezheti a mikrofon használatát. A funkció kapcsolóként is megjelenik a panel Home Assistant-eszközoldalán, így automatizálásból is némíthatod a panelt. Az Android saját mikrofonnémítása külön beállítás, ha elérhető a panelen.
- **Helyiség zajérzékelője** (alapértelmezés szerint kikapcsolva): a **Helyiség zajszintje** érzékelőn jelzi a Home Assistantnak, hogy a szoba zaja hány decibellel haladja meg a panel saját csendes referenciaszintjét. A panel csak a számértéket továbbítja. Hangot nem rögzít és nem továbbít. Kikapcsolt hangasszisztensnél a mikrofont kizárólag a méréshez nyitja meg.
- **Adaptív beszédhangerő** (alapértelmezés szerint kikapcsolva): a helyiség mért zajszintje alapján csendben halkabban játssza le a válaszokat és a közleményeket, zajban pedig a panel hangerejéig emeli a beszéd hangerejét. Ehhez be kell kapcsolni a helyiség zajérzékelőjét. A zene és más médiatartalom továbbra is a panel hangerején szól. Az **Adaptív hangerő csendes szobában (%)** adja meg a csendes szobában használt szintet, alapból a panel hangerejének 40%-át.

## Ébresztési hangrészletek

Az **Ébresztési hangrészletek mentése** a beszélgetést indító ébresztéseket közvetlenül megelőző 3 másodperc hangját menti, és elküldi a Home Assistantnak. Visszahallgathatod, mi váltotta ki az ébresztést, például téves ébresztésnél vagy [ébresztőszó betanításakor](/hu/manage/custom-wake-words/#testing-and-tuning). Ehhez a Panel Assistant 1.1 és az 1.1-es panelalkalmazás szükséges. A lehetőség csak akkor jelenik meg, ha a panel csatlakozik a Panel Assistanthoz.

A **Hangvezérlés** kártyán válaszd ki, hogy 1 órán, 1 napon vagy 7 napon át gyűjtse a hangrészleteket. A kiválasztott időtartam határozza meg, mikor áll le automatikusan a gyűjtés. A Home Assistant a rögzítés után 30 nappal törli az egyes részleteket, és nem teszi őket bele a biztonsági mentéseibe. A Panel Assistantban a panel **Beállítás** oldalán egyenként lejátszhatod vagy törölheted, illetve egyszerre letöltheted vagy törölheted az összes részletet. Minden részletnél látható az ébresztőszó, a pontszáma és az, hogy követte-e parancs. A gyűjtést csak a panel tulajdonosa indíthatja el. A Panel Assistant, a profilok és az importált beállítások nem kapcsolhatják be.

<a id="troubleshooting"></a>

## Hibaelhárítás

**A panel nem ébred fel.** Ellenőrizd, hogy a **Hangasszisztens** be van-e kapcsolva, és a kimondott szó be van-e jelölve az **Ébresztőszavak** alatt. Próbáld a **Magas** értéket az **Ébresztési érzékenység** alatt, és onnan beszélj, ahonnan általában használod a panelt, ne közvetlenül a mikrofon mellől.

**Felébred, de nem érti a parancsot.** Növeld kissé a **Mikrofonerősítés (dB)** értékét, és próbáld újra. Ez csak az átírásra küldött hangra hat, így önmagában nem könnyíti meg az ébresztést. Ha saját ébresztőszót tanítasz be, a panel naplója a küszöbértéket megközelítő próbálkozásokat és pontszámukat is rögzíti. Ebből látszik a legközvetlenebbül, mennyin múlt egy fel nem ismert ébresztőszó. Lásd az [egyéni ébresztőszavakat](/hu/manage/custom-wake-words/#testing-and-tuning).

**Az Assist-entitás nem érhető el, vagy le van tiltva.** Ellenőrizd, hogy a panel kapcsolódik-e a Home Assistanthoz, és a **Hangasszisztens** be van-e kapcsolva. Ha a panelalkalmazás és az integráció is legalább 1.0.0-s verziójú, az Assist-entitás újbóli engedélyezése a Home Assistantban bekapcsolhatja a hangasszisztenst egy csatlakoztatott, kompatibilis panelen. Ez akkor működik, ha az integráció azért tiltotta le az entitást, mert a hangasszisztens ki volt kapcsolva. Ha a panel **Beállítás** oldalán elérhető a **Hangasszisztens** lehetőség, ott is bekapcsolhatod.
