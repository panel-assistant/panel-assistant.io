---
title: 'Javítások'
description: 'A Panel Assistant javítási üzeneteiben jelzett problémák megoldása a Home Assistantban.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A Home Assistantban nyisd meg a **Beállítások → Rendszer → Javítások** menüpontot, és válaszd ki a Panel Assistant üzenetét. A **További információ** hivatkozás az alábbiak közül a megfelelő szakaszt nyitja meg. Ha nincs ilyen, kövesd a javítási üzenet utasításait.

Ha egyik javítási üzenet sem ad magyarázatot a problémára, lásd a [Hibaelhárítás](/hu/manage/troubleshooting/) oldalt.

<a id="remove-panel-assistant-from-panel"></a>

## A Panel Assistant eltávolítása erről a panelről: &lt;panel&gt;

A megerősítésig semmi sem változik a panelen.

- **Az alkalmazás megtartásához:** válaszd a **Panel Assistant megtartása** lehetőséget.
- **Az eltávolításhoz:** válaszd a **Panel Assistant eltávolítása** lehetőséget, olvasd el, [mivel jár az eltávolítás, és hogyan telepítheted újra az alkalmazást](/hu/manage/removal-risks/), majd válaszd a **Mehet** lehetőséget.

Sikeres eltávolításkor a panel a Home Assistantból is törlődik. Ha a javítási üzenet arra kér, hogy engedélyezd a Home Assistantot a panelen, tedd meg, majd erősítsd meg újra az eltávolítást.

<a id="panel-app-too-old"></a>

## Túl régi a panel alkalmazása

A Home Assistantban nyisd meg a **Beállítások → Rendszer → Frissítések** menüpontot, telepítsd a panelhez tartozó alkalmazásfrissítést, és várd meg, amíg a panel újra csatlakozik. Ha nincs elérhető frissítés, kövesd a [nem frissíthető panelekhez készült útmutatót](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Ne próbálkozz találomra egy régebbi verzió telepítésével.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## A panelen még a régi alkalmazás fut

A Panel Assistant 1.0-s és újabb verziói nem tudják automatikusan áttelepíteni a régi ha-paneld alkalmazást. A cserét követően a panel új eszközként jelenik meg a Home Assistantban, és az előzményeinek rögzítése elölről kezdődik.

1. A régi alkalmazás webes felületén nyisd meg a **Telepítés** oldalt, és válaszd a **Beállítások exportálása** lehetőséget. A 0.9.5 előtti verziókban ehelyett a **Konfigurálás** oldalon válaszd a **Csomag exportálása** lehetőséget.

   Az alkalmazás eltávolítása előtt mentsd el a fájlt. Alapértelmezés szerint nem tartalmazza a jelszavakat és a tokeneket, ezért jegyezd fel azokat, amelyekre később szükséged lesz.

2. A kezdőképernyő módosítása előtt olvasd el, [milyen hatással lehet az eltávolítás a panelre](/hu/manage/removal-risks/). Hagyd engedélyezve a hálózati ADB-t az **5555**-ös porton, hogy a Panel Assistant telepíthesse az új alkalmazást.

   A régi alkalmazás eltávolítása és az új telepítése között ne indítsd újra a panelt. Egyes kezdőképernyőkről nem lehet megnyitni az Android beállításait. Ilyen például a Shelly Wall Display panelek és a 4.0.0-nál régebbi firmware-t futtató Sonoff NSPanel Pro panelek kezdőképernyője.

   Szükséged lesz az Android beállításaira, ha a panel nem szerepel a Panel Assistantban, vagy ha a régi alkalmazás verziója 0.9.8-nál korábbi. Most ellenőrizd, hogy [meg tudod-e nyitni az Android beállításait a régi alkalmazásból](/hu/manage/removal-risks/#opening-android-settings-from-ha-paneld). Ha nem, itt állj meg, és használd tovább a régi alkalmazást.

   Ha a régi alkalmazással letiltottad a gyártó alkalmazásait, nyisd meg a régi alkalmazás **Telepítés** oldalát, és válaszd a **Kezdőképernyő visszaállítása** lehetőséget. A 0.9.8 előtti verziókban ehelyett a **Gyártói csomagok** alatt minden alkalmazás mellett válaszd az **Újbóli engedélyezés** lehetőséget (a 0.9.5 előtti verziókban a **Konfigurálás** oldalon).

3. Távolítsd el a régi alkalmazást. Ha a panel szerepel a Panel Assistantban, és a régi alkalmazás 0.9.8-as vagy újabb verziója fut rajta, nyisd meg a panel **Konfigurálás** menüjét a Home Assistantban.

   Válaszd az **Eltávolítás erről a panelről**, majd a **Mehet** lehetőséget. Ezzel eltávolítod a régi alkalmazást, és törlöd a panelt a Home Assistantból.

   Egyéb esetben, vagy ha az eltávolítás olyan hibával áll le, amelyet nem tudsz elhárítani, nyisd meg az Android beállításait a régi alkalmazásból. Az Alkalmazások menüpontban először válassz másik kezdőképernyő-alkalmazást alapértelmezettként. Ezután nyisd meg a ha-paneld adatlapját, és válaszd az **Eltávolítás** lehetőséget.

   Ha nem tudod megnyitni az Android beállításait, vagy nincs másik választható kezdőképernyő-alkalmazás, ne távolítsd el a régi alkalmazást. Használd tovább. Ne állítsd alaphelyzetbe a panelt.

4. Ha a panelnek még van bejegyzése a Panel Assistantban, távolítsd el. Ezután a Panel Assistant aktuális verziójával [add hozzá a panelt](/hu/install/installing-ha-paneld/). Amikor verziót kér, válaszd a legújabb 1.0-s verziót. Az alkalmazás 1.1.0-rc2-es és újabb verziói nem tudják importálni a régi alkalmazás beállításait.

   Fejezd be a panel beállítását a hivatkozott oldalon, majd térj vissza a Home Assistantba, és válaszd a **Mehet** lehetőséget.

5. Az új alkalmazás webes felületén nyisd meg a **Telepítés** oldalt, válaszd a **Beállítások importálása…** lehetőséget, majd jelöld ki az exportált fájlt. Alkalmazás előtt tekintsd át a módosításokat.

   Az MQTT-beállítások nem kerülnek át. A régi alkalmazás alapértelmezett beállításai felülírhatják az újakat, ezért a **Konfigurálás** oldalon ellenőrizd a hangasszisztens és az entitásszűrő beállításait.

6. Nyisd meg a **Konfigurálás → Home Assistant-kapcsolat** menüpontot, és a **Böngészős bejelentkezés** mellett válaszd az **Újracsatlakozás** lehetőséget. Az importálás törölheti a bejelentkezési adatok egy részét.

   Ellenőrizd, hogy betöltődik-e az irányítópult, és csatlakozik-e a panel a Home Assistanthoz. Ezután frissítsd a régi entitásokat használó automatizálásokat.

<a id="panel-permissions"></a>

## A panel engedélyei

A panel egyes funkciói csak akkor működnek, ha az Android engedélyezi őket. Az irányítópult továbbra is működik.

1. A panelen nyisd meg az Android Beállítások → Alkalmazások → Panel Assistant menüpontját. Engedélyezd a kamera és a mikrofon használatát, valamint az értesítéseket, ha szerepelnek a listán.
2. A Speciális alkalmazás-hozzáférés menüpontban engedélyezd a Rendszerbeállítások módosítása és a Megjelenítés más alkalmazások felett lehetőséget.
3. A Kisegítő lehetőségek menüpontban engedélyezd a Panel Assistantot.
4. Térj vissza a javítási üzenethez, és válaszd a **Mehet** lehetőséget.

Amíg a kamera be van kapcsolva, engedélyezni kell a használatát. A mikrofon használatát addig kell engedélyezni, amíg a kamera vagy a hangasszisztens be van kapcsolva.

<a id="finish-setting-up"></a>

## A beállítás befejezése

1. Győződj meg róla, hogy a panel be van kapcsolva, és csatlakozik a hálózathoz. Ha szükséges, végezd el a beállítási varázsló hátralévő lépéseit.
2. Várd meg, amíg a panelen minden folyamatban lévő telepítés vagy frissítés befejeződik.
3. Nyisd meg a javítási üzenetet, válaszd a **Beállítás befejezése most** lehetőséget, ha elérhető, majd válaszd a **Mehet** lehetőséget.
4. Ha a panel kéri, hagyd jóvá rajta a Home Assistantot. Ha az Android eszközadminisztrátori hozzáférést kér, engedélyezd, hogy az alkalmazás zárolhassa a képernyőt.

Ha továbbra sem sikerül a beállítás, hárítsd el a javítási üzenet **Az ellenőrzés eredménye** részében jelzett problémát, majd próbáld újra.

Ha a panelt változatlanul szeretnéd hagyni, válaszd a **Ne kérdezz rá újra** lehetőséget, ha elérhető. Amikor legközelebb telepítést vagy frissítést indítasz ehhez a panelhez, a beállítási lépés újra lefut.

<a id="panel-proximity-setup"></a>

## A panel közelségérzékelőjének beállítása

A közelségérzékelő beállításáig a panel nem ébreszthető fel kézintéssel. Az érintéses ébresztést támogató panelek érintésre továbbra is felébrednek.

1. A panel **Konfigurálás** oldalán nyisd meg a **Jelenlét és ébresztés** részt, és válaszd a **Közelségérzékelő beállítása a panelen** lehetőséget.
2. Állj a panel elé, és kövesd a rajta megjelenő utasításokat.

Ha ezt nem szeretnéd, vagy a beállítást nem lehet befejezni, kapcsold ki az **Ébresztés kézintéssel** funkciót, vagy válaszd a javítási üzenetnél a **Figyelmen kívül hagyás** lehetőséget.

Az automatikus altatáshoz is szükség lehet ugyanerre a beállításra, ha a **Jelenlét** beállítása **Automatikus**, **Kézi** vagy **Hibrid**. Az automatikus altatás az érzékelő kalibrálásáig szünetel. Egyes paneleken az **Automatikus** és a **Hibrid** mód tanulhat az érintéseidből.

<a id="dashboard-unfiltered"></a>

## Szűretlen irányítópult

A panel a Home Assistant összes entitását betölti, ahelyett, hogy csak az irányítópultján használtakat töltené be.

1. A Panel Assistant oldalsávjában nyisd meg a panelt, majd az **Entitások** oldalt, hogy lásd, mire vár a panel.
2. Ha a megjelölt szabályokról döntést kell hoznod, tedd meg ezen az oldalon.
3. Ha a Home Assistant elutasította a bejelentkezést, jelentkezz be újra a **Konfigurálás** oldalról.
4. Ha a Panel Assistant újabb böngészőmotort kínál a panelhez, telepítsd.

A panel ezután visszatér a szűrt irányítópulthoz, és a javítási üzenet automatikusan eltűnik.

<a id="voice-microphone-silent"></a>

## A hangasszisztens mikrofonja néma

A panel nem figyeli az ébresztőszót, mert a mikrofon ellenőrzése során csak csendet vagy állandó háttérzajt rögzített.

1. A Panel Assistant oldalsávjában nyisd meg a panelt, majd a **Konfigurálás → Hangasszisztens** menüpontot.
2. Újabb ellenőrzés indításához kapcsold ki, majd vissza a hangasszisztenst.
3. Ha az ellenőrzés továbbra is sikertelen, módosítsd a **Hangforrás** beállítást ugyanazon a kártyán, a speciális beállítások között.

Sikeres ellenőrzés után a javítási üzenet eltűnik. Akkor is eltűnik, ha kikapcsolod a hangasszisztenst.

<a id="voice-microphone-no-audio"></a>

## Nem érkezik hang a hangasszisztens mikrofonjáról

A panel nem figyeli az ébresztőszót, mert a mikrofon ellenőrzése során nem érkezett hang. Kövesd az [A hangasszisztens mikrofonja néma](#voice-microphone-silent) című szakasz lépéseit.

<a id="voice-microphone-no-audio-detail"></a>

## Nem érkezik hang a hangasszisztens mikrofonjáról – részletek

A mikrofon ellenőrzése során nem érkezett hang, és a javítási üzenetben látható a panel által jelentett hiba. Kövesd az [A hangasszisztens mikrofonja néma](#voice-microphone-silent) című szakasz lépéseit.

<a id="wake-word-kept"></a>

## Ébresztőszó megtartva

A panelen ugyanezzel az ébresztőszó-azonosítóval saját modell található, ezért a panel nem a megosztott modellt használja. Ha ezt szeretted volna, hagyd így.

A megosztott modell használatához nyisd meg a panelt a Panel Assistantban, majd válaszd a **Beállítás**, azon belül az **Ébresztőszavak** lehetőséget. Az 1.1-es verzióban először jelenítsd meg a **Hangvezérlés** kártya speciális beállításait.

Itt importáld a megosztott modellhez tartozó .json leírófájlt és .tflite fájlt. Ezzel lecseréled a megosztott példányt, és más panelek is frissülhetnek.

Ha a panelen ehelyett a **Módosítás az összes panelen** lehetőség jelenik meg, kövesd [a megosztott ébresztőszó cseréjének lépéseit](/hu/manage/custom-wake-words/#replacing-a-shared-wake-word). Mindkét fájlra és egy új névre lesz szükséged. Ha nincsenek meg a fájlok, hagyd változatlanul a beállítást.

<a id="wake-word-refused"></a>

## A panel elutasította az ébresztőszót

Ez a panel elutasította a megosztott ébresztőszót. A többi ébresztőszava továbbra is működik.

1. A javítási értesítésben megadott ok alapján javítsd ki vagy tanítsd újra a microWakeWord modellt.
2. Nyisd meg ezt a panelt a Panel Assistantban, majd válaszd a **Beállítás**, azon belül az **Ébresztőszavak** lehetőséget.
3. Az 1.1-es verzióban először jelenítsd meg a **Hangvezérlés** kártya speciális beállításait. Importáld a modellhez tartozó .json leírófájlt és .tflite fájlt. Ezzel lecseréled a megosztott példányt, és más panelek is frissülhetnek.
4. Jelöld ki az ébresztőszót, ha szeretnéd, hogy a panel figyeljen rá.

Ha a panelen ehelyett a **Módosítás az összes panelen** lehetőség jelenik meg, kövesd [a megosztott ébresztőszó cseréjének lépéseit](/hu/manage/custom-wake-words/#replacing-a-shared-wake-word) a javított fájlokkal. Tartsd meg a régi ébresztőszót, amíg az új működni nem kezd, mert ha eltávolítod, minden panelről törlődik.

<a id="volume-number-removed"></a>

## Megszűnt a hangerőt szabályozó szám típusú entitás

A panel hangerejét mostantól a médialejátszója szabályozza, a hangerő beállítására szolgáló külön szám típusú entitás megszűnt.

1. Nyisd meg az Automatizálások vagy a Szkriptek oldalt, és keresd meg a javítási értesítésben felsorolt elemeket.
2. Az eltávolított szám típusú entitást célzó number.set_value műveleteket cseréld le a panel médialejátszóját célzó media_player.volume_set műveletekre.
3. A volume_level értékét 0 és 1 között add meg, például 50%-os hangerőhöz 0.5 értéket használj.
4. Frissítsd a régi szám típusú entitásra mutató összes többi hivatkozást is, mentsd a módosításokat, és ellenőrizd, hogy mindegyik működik-e. Ezután hagyd figyelmen kívül a javítási értesítést.

<a id="restart-required"></a>

## Újraindítás szükséges

A Home Assistant még a Panel Assistant előző verzióját futtatja. Nyisd meg a javítási értesítést, és amikor készen állsz a Home Assistant újraindítására, válaszd a **Mehet** lehetőséget.

<a id="panel-user-mismatch"></a>

## A panel felhasználója nem egyezik

Egy bejelentkezett Home Assistant-felhasználó e panelként szeretne csatlakozni. Csak akkor válaszd a **Mehet** lehetőséget, ha te állítottad be a javítási értesítésben megnevezett felhasználót ehhez a panelhez. Ha nem számítottál a kérésre, zárd be a párbeszédablakot, és hagyd figyelmen kívül a javítási értesítést.

Ha a panelhez már tartozik egy másik fiók, a megerősítés után a rendszer azt a fiókot többé nem fogadja el.

<a id="no-update-route"></a>

## Nincs elérhető frissítési mód

Kövesd [a nem frissíthető panelekhez készült útmutatót](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Csak akkor állítsd helyre a hibakeresési hozzáférést vagy csatlakozz újra USB-n keresztül, amikor az útmutató ezt kéri.

A panel tovább működik az alkalmazás jelenlegi verziójával.

<a id="merged-panel-identity"></a>

## Összevont panelazonosító

Több panel ugyanazt az azonosítót küldi, ezért a Home Assistant nem tudja megkülönböztetni őket.

1. Frissítsd az alkalmazást minden érintett panelen, hogy mindegyik a saját azonosítóját küldje.
2. Töröld az összevont eszközt a Home Assistantban. Ezzel az eszköz vezérlőit, érzékelőit, tárhelyhasználati előzményeit és ébresztési hangfelvételeit is törlöd, de a panelen lévő alkalmazás és annak beállításai megmaradnak.
3. Add hozzá újra a paneleket egyenként.
4. Nézd át azokat az entitásokat, amelyeket egy korábbi kiadás letiltott. Ezek nem állnak vissza automatikusan.

<a id="installer-failure"></a>

## Telepítőhiba

Nyisd meg a javítási értesítésben található [támogatási jelentést](/hu/home-assistant/support-report/#copy-the-report-instead), szüntesd meg a hiba ott megadott okát, majd válaszd az **Újrapróbálkozás** lehetőséget.

Amíg nem tudod, mi van telepítve, ne indíts új automatikus telepítést, ne távolítsd el az alkalmazást, és ne állítsd alaphelyzetbe a panelt. Lásd [a telepítés helyreállításáról szóló útmutatót](/hu/manage/troubleshooting/#a-network-install-stopped-partway).

A **Hiba törlése** törli a jelentést, és semmit sem módosít a panelen.

<a id="installer-failure-authorization-failed"></a>

## Telepítőhiba: sikertelen engedélyezés

A telepítés még azelőtt leállt, hogy bármi megváltozott volna a panelen. Add hozzá újra a panelt ugyanazzal a címmel, és ha a panel kéri, engedélyezd rajta a Home Assistant hozzáférését. Ha ez sem sikerül, küldj [támogatási jelentést](/hu/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Telepítőhiba: sikertelen előzetes ellenőrzés

Az alkalmazás nem települt, mert a panel nem ment át az egyik ellenőrzésen. Hárítsd el a [támogatási jelentésben](/hu/home-assistant/support-report/#copy-the-report-instead) megnevezett problémát. Ellenőrizd, hogy továbbra is a kiválasztott panelre szeretnéd-e telepíteni a kiválasztott kiadást, majd válaszd az **Újrapróbálkozás** lehetőséget.

<a id="installer-failure-artifact-rejected"></a>

## Telepítőhiba: a telepítőcsomag elutasítva

Az alkalmazás nem települt, mert nem sikerült ellenőrizni vagy előkészíteni a kiadást. Hárítsd el a [támogatási jelentésben](/hu/home-assistant/support-report/#copy-the-report-instead) megnevezett problémát, majd próbálkozz újra a javítási értesítésből.

<a id="installer-failure-transport-failed"></a>

## Telepítőhiba: sikertelen adatátvitel

A Home Assistant nem tudta befejezni az alkalmazás átvitelét vagy telepítését. Állítsd helyre a panel kapcsolatát, majd válaszd az **Újrapróbálkozás** lehetőséget. A Panel Assistant a folytatás előtt ellenőrzi a panelt.

<a id="installer-failure-install-failed"></a>

## Telepítőhiba: sikertelen telepítés

Az Android elutasította a telepítést. Hárítsd el a [támogatási jelentésben](/hu/home-assistant/support-report/#copy-the-report-instead) szereplő Android-hibát, majd válaszd az **Újrapróbálkozás** lehetőséget.

<a id="installer-failure-launch-failed"></a>

## Telepítőhiba: sikertelen indítás

Az alkalmazás települt, de nem indult el. Nyisd meg a Panel Assistantot a panel alkalmazáslistájából, majd válaszd az **Újrapróbálkozás** lehetőséget. Ha az alkalmazás nem nyílik meg, olvasd el a [támogatási jelentést](/hu/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Telepítőhiba: sikertelen állapotellenőrzés

A Home Assistant nem kapott választ az alkalmazástól a 8888-as TCP-porton.

1. Ellenőrizd, hogy a panel be van-e kapcsolva, és csatlakozik-e a megszokott hálózatához, majd nyisd meg rajta a Panel Assistantot.
2. Az útválasztó beállításaiban ellenőrizd, hogy a panel címe megegyezik-e a Home Assistantban megadott címmel.
3. Ha megegyezik, a tűzfal- vagy hálózati szabályokban engedélyezd, hogy a Home Assistant elérje a panelt a 8888-as TCP-porton.
4. Add hozzá újra a panelt a jelenlegi címével.
5. Ha ezután is megjelenik a javítási értesítés, válaszd a **Hiba törlése** lehetőséget.

<a id="installer-failure-ambiguous-mutation"></a>

## Telepítőhiba: nem állapítható meg, hogy történt-e módosítás

A Panel Assistant nem tudja megállapítani, hogy a sikertelen próbálkozás módosított-e bármit a panelen. Az üzenet eltüntetése érdekében ne távolítsd el az alkalmazást, ne töröld az adatait, és ne állítsd alaphelyzetbe a panelt.

Olvasd el a javítási értesítésben található [támogatási jelentést](/hu/home-assistant/support-report/#copy-the-report-instead).

Ha a Panel Assistant telepítve van a panelen, és megnyílik, válaszd az **Újrapróbálkozás** lehetőséget. Ellenkező esetben [kérj segítséget](/hu/manage/troubleshooting/#the-install-may-have-changed-the-panel), mielőtt újra próbálkoznál.

<a id="installer-failure-verification-required"></a>

## Telepítőhiba: ellenőrzés szükséges

A Panel Assistantnak ellenőriznie kell a panelt, mielőtt bármi mást telepítene.

Az üzenet eltüntetése érdekében ne távolítsd el az alkalmazást, ne töröld az adatait, és ne állítsd alaphelyzetbe a panelt. Olvasd el a [támogatási jelentést](/hu/home-assistant/support-report/#copy-the-report-instead).

Ha a Panel Assistant telepítve van a panelen, és megnyílik, válaszd az **Újrapróbálkozás** lehetőséget. Ellenkező esetben [kérj segítséget](/hu/manage/troubleshooting/#the-install-may-have-changed-the-panel), mielőtt újra próbálkoznál.

<a id="installer-failure-update"></a>

## Telepítőhiba: frissítés

A Home Assistant nem tudta megerősíteni, hogy a frissítés befejeződött. Lehet, hogy az alkalmazás már frissült, de a böngészőmotorja (WebView) még nem. Amíg nem vagy biztos benne, ne távolítsd el az alkalmazást, és ne állítsd alaphelyzetbe a panelt.

1. Ha a javítási értesítés felkínálja a **Frissítések engedélyezése** lehetőséget, ezzel engedélyezd a Home Assistant hozzáférését a panelen.
2. Olvasd el a [támogatási jelentést](/hu/home-assistant/support-report/#copy-the-report-instead), és hárítsd el a benne megadott kapcsolódási vagy telepítési problémát.
3. Válaszd az **Újrapróbálkozás** lehetőséget. Ha már csak a böngészőmotor frissítése van hátra, és az alkalmazás verzióját sikerült ellenőrizni, az alkalmazás nem települ újra.

Ha a böngészőmotor nem frissíthető, lásd a [WebView útmutatóját](/hu/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Telepítőhiba: az újrapróbálkozás felfüggesztve

Egy biztonsági ellenőrzés vagy váratlan hiba miatt az újrapróbálkozás szünetel. Amíg nem tudod biztosan, mi van telepítve, ne telepítsd újra az alkalmazást, ne távolítsd el, és ne állítsd alaphelyzetbe a panelt.

Szüntesd meg a hiba [támogatási jelentésben](/hu/home-assistant/support-report/#copy-the-report-instead) megadott okát. Ellenőrizd, hogy továbbra is a kiválasztott panelre szeretnéd-e telepíteni a kiválasztott kiadást, majd válaszd az **Újrapróbálkozás** lehetőséget.

<a id="panel-address-unreachable"></a>

## A panel címe nem érhető el

A Home Assistant továbbra is tudja vezérelni a panelt, de a panel már nem válaszol a mentett címén. Csatlakoztasd újra a panelt a hálózatodhoz, vagy [add hozzá újra ugyanazt a panelt](/hu/install/installing-ha-paneld/) a jelenlegi címén. Ne hagyj jóvá másik panelt ezen a címen.

<a id="panel-address-unverified"></a>

## A panel címe nincs ellenőrizve

A Home Assistant továbbra is tudja vezérelni a panelt, de nem tudta ellenőrizni a panel címét. Csatlakoztasd újra a panelt a hálózatodhoz, vagy [add hozzá újra ugyanazt a panelt](/hu/install/installing-ha-paneld/) a jelenlegi címén. Ne hagyj jóvá másik panelt ezen a címen.

<a id="panel-identity-mismatch"></a>

## A panel azonosítója nem egyezik

Lehet, hogy a panel címén egy másik panel vagy telepítés válaszol, ezért a rendszer nem fogadja el az állapotadatait, és nem engedélyezi a vezérlését.

Ellenőrizd a panelt és a címét. Ha megváltozott a panel címe, add hozzá újra a jelenlegi címén. Soha ne hagyj jóvá más azonosítójú panelt pusztán azért, mert a régi címet használja.

<a id="panel-link-shared"></a>

## Megosztott panelkapcsolat

A Panel Assistant nem tudja megállapítani, melyik meglévő bejegyzéshez tartozik az újratelepített panel. Tartsd meg a még használt panelek bejegyzéseit. Csak a használaton kívüli bejegyzéseket távolítsd el, vagy add hozzá külön az újratelepített panelt.

<a id="panel-identity-confirmation"></a>

## A panel azonosítójának megerősítése

A Panel Assistant nem tudta párosítani az új azonosítójú paneleket a meglévő konfigurációikkal. Ellenőrizd a listában szereplő összes panel nevét és címét. Csak akkor válaszd a **Mehet** gombot, ha minden felsorolt panel a meglévő konfigurációjához tartozik.

<a id="installer-failure-adb-authorization"></a>

## Telepítőhiba: ADB-engedélyezés

1. A javításban válaszd a **Frissítések engedélyezése** lehetőséget, majd a **Mehet** gombot.
2. A megadott panelen jelöld be a **Mindig engedélyezze erről a számítógépről** négyzetet, majd koppints az **Engedélyezés** gombra.
3. Térj vissza a javításhoz, és válaszd az **Újrapróbálkozás** lehetőséget.

<a id="adb-update-authorization"></a>

## Frissítés engedélyezése ADB-n keresztül

A Home Assistant nem tudja frissíteni ezt a panelt, amíg a panel nem engedélyezi. Nyisd meg a javítást, és válaszd a **Mehet** gombot. A megadott panelen jelöld be a **Mindig engedélyezze erről a számítógépről** négyzetet, majd koppints az **Engedélyezés** gombra.

<a id="home-assistant-certificate"></a>

## A Home Assistant tanúsítványa

A panel be van jelentkezve, de nem tudja ellenőrizni a beállított Home Assistant-címen elérhető tanúsítványt. A tanúsítvány helyreállításához a Panel Assistant 1.1 és egy ezt támogató panelalkalmazás szükséges.

1. Ha a javítás szerint folyamatban van a helyreállítás, adj időt a panelnek az újracsatlakozásra.
2. Ellenkező esetben ellenőrizd, hogy a panelen beállított cím a saját Home Assistant-példányodra mutat-e.
3. Ellenőrizd, hogy a tanúsítvány érvényes-e, és erre a címre is kiterjed-e.
4. Ha a tanúsítványt fordított proxy szolgáltatja, állíts be a proxyn olyan tanúsítványt, amelyben a panel már megbízik. Használhatsz megbízható tanúsítvánnyal rendelkező Home Assistant-címet is.

Egyes panelek öt percnyi kapcsolatkimaradás után újra megnyithatják a felügyelt hálózati ADB-hozzáférést a tanúsítvány helyreállításához. Újracsatlakozáskor ismét lezárják.

<a id="local-https-for-new-panels"></a>

### Helyi HTTPS új panelekhez

Ha a Home Assistant titkosítatlan HTTP-t használ, külön HTTPS-címet adhatsz meg az új panelekhez. Ehhez a Panel Assistant 1.1.0-rc2 vagy újabb verziója és egy ezt támogató panelalkalmazás szükséges.

1. A Home Assistantban nyisd meg a **Beállítások → Eszközök és szolgáltatások → Panel Assistant** oldalt, majd bármelyik panelnél válaszd a **Beállítás** lehetőséget.
2. Válaszd a **Helyi HTTPS** lehetőséget, kapcsold be a **Helyi HTTPS engedélyezése új panelekhez** beállítást, majd válaszd a **Küldés** lehetőséget.

A cím a Home Assistant észlelt privát IP-címén a 8124-es TCP-portot használja. A jelenlegi HTTP-port, a meglévő kliensek és a már beállított panelek változatlanok maradnak.

Fejezd be a bejelentkezést az új panelen, hogy használni tudja a címet és a tanúsítványt.

<a id="panel-storage-low"></a>

## Kevés a szabad tárhely a panelen

A panel továbbra is működik, de a következő alkalmazásfrissítéshez kevés lehet a hely.

1. Indítsd újra a panelt, és kérésre oldd fel a zárolását.
2. Ha tíz perc múlva még látható a javítás, távolítsd el a nem használt alkalmazásokat a panel Android-beállításaiban.

Tartsd meg a Panel Assistant alkalmazást és adatait a panelen. Az alkalmazásadatok törlése a beállításokat és a párosítást is eltávolítja.

<a id="another-home-assistant"></a>

## Másik Home Assistant-példány

Ez a panel egy másik Home Assistant-példányhoz van beállítva. Ha itt hozzáadod, a rajta mentett kiszolgáló és fiók nem változik.

Ha a panel a másik kiszolgálóhoz tartozik, hagyd változatlanul a beállításait, és hagyd figyelmen kívül ezt a javítást. Ha inkább ide szeretnéd csatlakoztatni:

1. A panel saját képernyőjén nyisd meg a **Beállítás**, majd a **Home Assistant-kapcsolat** menüpontot.
2. Add meg ennek a Home Assistant-példánynak a címét, majd mentsd a beállítást.
3. Csatlakozz újra, és jelentkezz be azzal a fiókkal, amelyet a panelnek használnia kell.

<a id="entity-filter-not-converged"></a>

## Az entitásszűrő még nincs szinkronban

A panel legalább 30 perce nem fogadja el az entitásszűrő ugyanazon frissítését. Az irányítópultja továbbra is a korábbi entitáskészletet használja. Ez a javítás a Panel Assistant 1.1-es verziójától érhető el.

Ha valami hiányzik az irányítópultról, vagy nem naprakész, indítsd újra a panelt. Ha kéri, oldd fel a képernyőzárat. A javítási értesítés eltűnik, amint a panel elfogadja a frissítést.

<a id="entity-filter-analysis-unavailable"></a>

## Az entitásszűrő elemzése nem érhető el

A Panel Assistant nem tudott beolvasni vagy elemezni egy irányítópultot. Ellenőrizd, hogy az irányítópult megnyílik-e a Home Assistantban. Ha az állapot nem változik, keresd meg a Panel Assistant hibáit a **Beállítások → Rendszer → Naplók** menüpontban.

Ez az állapot a Panel Assistant 1.1-es verziójától érhető el.

<a id="panel-storage-writes"></a>

## Írás a panel tárhelyére

A panel továbbra is működik. Az utóbbi időben olyan sok adatot írt a tárhelyére, hogy az idő előtt elhasználódhat. A javítás megmutatja a naponta írt adatmennyiséget és az erre a panelre vonatkozó határértéket.

1. Telepíts minden alkalmazásfrissítést, amelyet a Home Assistant ehhez a panelhez kínál. Az alkalmazás újabb verziói kevesebb adatot írnak.
2. A panel Android-beállításaiban távolítsd el a nem használt alkalmazásokat. A Panel Assistantot és az adatait hagyd a panelen.
3. Ha a javítás egy hét múlva is látható, nyisd meg, válaszd a **Kérdezd a fejlesztőt** lehetőséget, hagyd kijelölve az **Automatikus** beállítást, majd válaszd a **Mehet** gombot.

Ha a panel egyetlen napon sok adatot ír, például egy alkalmazásfrissítés miatt, az általában még nem váltja ki ezt a javítást. A javítás akkor jelenik meg, ha a három–hét napra számított átlag magas, és magától eltűnik, amint az átlag lecsökken. Ez több napig is eltarthat.

Ha hamarabb szeretnéd látni, hogy segített-e egy módosítás, nézd meg a panel eszközoldalán a **Naponta a tárhelyre írt adat** értékét. Ez az elmúlt nap adatait mutatja.

Ez a javítás a Panel Assistant 1.1-es verziójától érhető el.

<a id="home-screen-kept"></a>

## A kezdőképernyő változatlan maradt

Ezen a panelen az Android továbbra is a saját alkalmazásindítóját használja kezdőképernyőként. A Panel Assistant továbbra is fut, a beállítás befejeződött. Válaszd a **Figyelmen kívül hagyás** lehetőséget.

<a id="root-access-lost"></a>

## Megszűnt a rootjogosultság

A rootjogosultság visszaszerzéséhez indítsd újra a panelt. Ha nincs beállítva képernyőzár, a Home Assistant a javítási értesítésből újra tudja indítani a panelt. Ellenkező esetben indítsd újra kézzel, és oldd fel a képernyőzárat.
