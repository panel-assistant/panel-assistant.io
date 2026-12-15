---
title: Közösségi panelprofilok
description: A panelalkalmazáshoz nem mellékelt, közösségi panelprofilok, biztonságos importálásuk és a profilban nem szereplő kamera engedélyezése.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Ez a katalógus a ha-paneldhez nem mellékelt közösségi profilokat sorolja fel. Egy profil feltüntetése nem jelenti azt, hogy a ha-paneld a megnevezett, bolti állapotú hardveren fut. A profil a gyári szoftver helyett konkrét újratelepítésre, firmware-módosításra vagy egyetlen dokumentált telepítésre vonatkozhat.

A közösségi profilok nem vesznek részt a panelalkalmazás beépített automatikus illesztésében. Töltsd le az adott YAML-fájlt, és nézd át az eredetét, a tesztelt firmware-t és a korlátokat. Kövesd az alábbi, a verziódhoz tartozó lépéseket.

Mentés előtt ellenőrizd, hogy az előnézet vagy ellenőrzés szerint egy teljes illesztési csoport minden feltétele egyezik a panel változtathatatlan eszközadataival. Egy névegyezés önmagában kevés. A panel saját aktiválása szigorúan ellenőrzi az azonosságot és elutasítja az érintőképernyő nem biztonságos kizárólagos lefoglalását. Nem ellenőrzi előzetesen az összes élő, emelt jogosultságú útvonalat. A vezérelt újraindítás után az egyes képességek futó illesztői inicializáláskor vagy használatkor ellenőrzik a saját interfészüket és jogosultságukat. A nem elérhető képesség továbbra sem érhető el. Az indulás ellenőrzése dönti el, hogy a jelölt aktív marad-e, vagy a rendszer visszaáll. Egy sikeres ellenőrzés, importálás vagy aktiválás nem bizonyítja, hogy minden deklarált képesség működik.

<a id="trying-a-community-profile-safely"></a>

## Közösségi profil biztonságos kipróbálása

**A kiadott 1.0-s panelalkalmazásban**

1. Nyisd meg a panel eszközoldalát a Home Assistantban, válaszd az **Eszköz kezelőfelülete** (<span lang="en">**Visit**</span>) műveletet, majd nyisd meg a <span lang="en">**Profile**</span> (Profil) lapot. Exportáld az aktív verziót, és készíts friss, teljes mentést a panelről. Közvetlen kapcsolatnál a panel által jelentett HTTP-portot használd. Az alapértelmezett porttal a cím `http://<panel-ip>:8888/profiles`.
2. Töltsd le és vizsgáld meg a YAML-t. Ellenőrizd, hogy az abban feltételezett pontos firmware és módosítások megfelelnek az előtted lévő panelnek.
3. Használd az <span lang="en">**Import**</span> (Importálás) és a <span lang="en">**Validate YAML**</span> (YAML ellenőrzése) műveletet a <span lang="en">**Profile**</span> lapon. Ne folytasd, ha az azonosság nem egyezik teljesen, hiányzik egy szükséges beépített illesztőprogram, vagy az ellenőrzés nem biztonságos bemeneti hozzárendelést jelez. Az ellenőrzés nem bizonyítja az élő hardverhozzáférést.
4. Az <span lang="en">**Save revision**</span> (Verzió mentése) művelettel tárolj inaktív helyi verziót. A mentés nem módosítja a futó profilt.
5. A [profiltesztelési ellenőrzőlista](/hu/reference/profiles/testing/) szerint tesztelj, és csak akkor használd az <span lang="en">**Activate**</span> (Aktiválás) műveletet, ha valaki látja és meg tudja érinteni a panelt. Az aktiválás a pontos profilazonosítóhoz, verzióhoz és tartalmi kivonathoz kötött.
6. Újraindulás után nézd át az élő képességeredményeket, és ellenőrizd az aktív verziót, a várt kezelőszerveket és a Home Assistant-entitásokat. A nem használható útvonalnak nem elérhetőként kell megjelennie. A profil felügyelet nélküli használata előtt próbáld ki a <span lang="en">**Rollback**</span> (Visszagörgetés) műveletet. Ha az indulás ellenőrzése sikertelen, a panel automatikusan visszaállhat az utolsó ismerten működő verzióra.

Az önálló 1.0-s munkafolyamatban a <span lang="en">**Use automatic**</span> (Automatikus kiválasztás) visszaállítja a panelt a beépített illesztésre vagy a Generic profilra.

**A Panel Assistant 1.1-es fejlesztői verziójában, kompatibilis panelalkalmazással**

1. Készíts friss, teljes mentést a panelről, és őrizd meg az aktív profil és a jelölt pontos YAML-ját. A Home Assistantban nyisd meg az **Összes panel** → **Profilok** menüpontot. Az **Ellenőrzés ezen a panelen** mezőben válaszd ki a célpanelt, illeszd a szerkesztőbe az átnézett YAML-t, majd válaszd az **Ellenőrzés** műveletet. Mentés előtt ugyanúgy ellenőrizd az azonosságot, a kompatibilitást és a bemeneteket.
2. A **Profil mentése** gombbal tárolj önálló profilt a könyvtárban. Ha ehelyett megosztott profilt szerkesztesz, a mentés frissítheti a hozzárendelt paneleket.
3. Miközben valaki fizikailag a panelnél van, válaszd a tesztpanel nevét feltüntető **Kipróbálás ezen a panelen** gombot. Az alkalmazás visszatérése után ellenőrizd a futó verziót, a képességeket és az entitásokat.
4. A **Paneleszközök** alatt válaszd ki a panelt, majd nyisd meg a **Helyreállítás** részt. Központi hozzárendelés vagy alapértelmezési szabály felülbírálhatja vagy megakadályozhatja a helyreállítást. Még a helyszíni jelenlét alatt ellenőrizd és próbáld ki a helyreállítási lehetőséget, mielőtt felügyelet nélkül használod a profilt.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Kamera engedélyezése olyan panelen, amelynek profilja nem deklarálja

A kamera minden kamerával felszerelt panelen megjelenik, akár a profil deklarálja a `hardware.camera` mezővel, akár az Android sorolja fel, amikor a profil nem nyilatkozik róla. Működő kamerahardverhez ezért általában nem kell profilbejegyzés. A <span lang="en">**Camera**</span> (az 1.1-es fejlesztői alkalmazásban **Kamera**) csoport megjelenik a <span lang="en">**Configure**</span> (az 1.1-es fejlesztői panelalkalmazásban **Beállítás**) lapon YAML-szerkesztés nélkül.

Három okból mégis hiányozhat. A kamerakártya ilyenkor jelzi az okot ahelyett, hogy eltűnne.

- **A profil letiltja.** A `hardware.camera: false` külön, szándékos állapot. A kulcs elhagyásától eltérően azt jelenti, hogy a felsorolt eszköz nem használható helyiségkameraként, például mert HDMI-rögzítő bemenet. A kamera felkínálásához töröld a sort, vagy állítsd `true` értékre.
- **Az Android nem sorolt fel kamerát.** Ha a panelen mégis van kamera, add meg a profilban a `hardware.camera: true` értéket. A deklaráció elsőbbséget élvez az üres listával szemben. Ez akkor is működik, ha a kameraszolgáltatás jelen van, de a felsorolása megbízhatatlan.
- **A felsorolás még nem válaszolt.** Ebből nem lehet következtetni a hardverre. Várj néhány másodpercet, és töltsd újra a beállítási lapot. Szerkeszteni nem kell.

Ha a profil olyan kamerát deklarál, amelyet az eszköz nem tesz elérhetővé, az nem veszélyezteti a panelt. A képességjelentéshez egy kis terhelésű futásidejű próba kiolvassa az Android kameraazonosítóinak listáját. A deklarált kamerát a felület továbbra is felkínálja. Kamera nélküli panelen a megnyitás `no_camera_id` hibával áll le, amelynek javasolt teendője jelzi a hibás profilt. Ettől a panel működése nem válik instabillá.

A kamera csak akkor használható, ha a panel a helyiségben láthatóan tudja jelezni, hogy a kamera nyitva van. Kikapcsolt képernyő mellett ehhez a kijelzőtől független jelzés kell. Kikapcsolt képernyő melletti rögzítéshez biztosíts működő LED-jelzést. Bekapcsolt képernyőn a képernyős jelző LED nélkül is teljesítheti a feltételt. A `hardware.camera_lens_offset_px` értékét úgy állítsd be, hogy a jelzés az objektív alatt jelenjen meg, ne mellette.

A kamera deklarálására szolgáló mező egyébként nem változtatja meg a kamera működését. A kamera bekapcsolásig kikapcsolva marad, a kapcsoló sosem ajánlott alapbeállítás, és ha a Home Assistant kameraentitása kapcsolja be, a panel a saját képernyőjén jóváhagyást kér. A beállítási lap kamerakapcsolója külön tulajdonosi beállítási útvonal.

<a id="catalogue"></a>

## Katalógus

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (és az 1.1.0+ verzióban a `checkers`, `cronos`, `crown` és `rook` modellekhez a `community-amazon-echo-show-lineageos18.yaml`): tervezetek a tulajdonos által MT8163 Echo Show 5 / 8 és Echo Spot készülékekre telepített LineageOS 18.1-hez. A gyári Fire OS nem támogatott. A hivatkozott 1.0-s `cronos` tervezet `brightness-zero` képernyő-kikapcsolást használ, és az 1.1.0 LineageOS-ellenőrzései előtt készült; az 1.1.0+ verzióban mindkét tervezet a `ro.product.system.device` és egy LineageOS-buildazonosító együttesét igényli (így a gyári Fire OS soha nem felel meg), a képernyő-kikapcsolást `KEYCODE_SLEEP` eseményre állítja, mert a MediaTek LED-osztályú háttérvilágításának nincs `bl_power` csomópontja, és a kamera-adatvédelmi takaró kapcsolóját csak olvashatóként kezeli. A feloldás, a firmware cseréje és a ROM karbantartása kívül esik a projekt hatókörén. Lásd [a profilhoz tartozó bizonyítékokat](/hu/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): tervezet a tulajdonos által Lenovo ThinkSmart View készülékre telepített LineageOS 15.1-hez (Android 8.1). A hivatkozott `0.3.0` tervezet a `lenovo starview` / `starfire` azonosítókhoz illeszkedik, és a `KEYCODE_SLEEP` Android-alvást választja, mert nulla fényerő mellett a képernyő még láthatóan világít; a profil `0.4.0` revíziója (az 1.1.0+ panelalkalmazáshoz) hozzáadja a `ro.lineage.device=starfire` feltételt, így a gyári Lenovo firmware soha nem felel meg. Rögzíti, hogy az érintés nem ébreszti fel a panelt, de a hangerőgomb igen, és hogy a közreműködő igazolta a kijelző fényerejének csökkentését és teljes kikapcsolását, valamint a panel felébresztését a Home Assistantból. Lásd [a profilhoz tartozó bizonyítékokat](/hu/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): egy közreműködő 5,5 hüvelykes, Portworld P76S01 alaplapos Sunworld YC-SM55P készülékének profilvázlata. A profil firmware-adatokkal igazolt RK3576S-azonosságot és óvatos Android-vezérlési módokat rögzít. A választható érzékelők és a kamera a fizikai tesztelésig letiltva maradnak. Az általános Rockchip-buildazonosság nem alkalmas biztonságos automatikus kiválasztásra. Lásd [a profilhoz tartozó bizonyítékokat](/hu/reference/profiles/community/sunworld-yc-sm55p/) (angolul).

A profilformátumhoz, a bizalmi határokhoz és a közreműködési feltételekhez lásd a [Futásidejű panelprofilok](/hu/reference/profiles/) útmutatót, a [formátumleírást](/hu/reference/profiles/format/), a [tesztelési ellenőrzőlistát](/hu/reference/profiles/testing/) és a [megosztási útmutatót](/hu/reference/profiles/sharing/).
