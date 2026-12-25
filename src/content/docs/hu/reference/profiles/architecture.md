---
title: Az eszközprofilok felépítése
description: Hogyan választ profilt a panelalkalmazás, mire képes egy profil és mire nem, valamint mi történik profilhiba esetén.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A profilok írásához, teszteléséhez vagy módosításához kövesd a [Futásidejű panelprofilok](/hu/reference/profiles/) útmutatót.

A profil egy YAML-fájl, amely egy paneltípus adatait tartalmazza. A panel egyszerre egy profilt futtat. Az alkalmazás a következő sorrendben választ:

1. A panelhez kiválasztott pontos profilverzió. Ez a rögzített profil.
2. A panelhez legjobban illeszkedő beépített profil.
3. A beépített `generic.yaml`, ha nincs találat, vagy a legjobb találatok pontosan egyenrangúak.
4. Hardverfunkciók nélküli vészüzemmód, ha a `generic.yaml` hiányzik vagy érvénytelen. A panelt helyileg továbbra is kezelheted.

Ha a panel nem a megfelelő profilt futtatja, vagy egy új profil rosszul működik, válassz másikat:

- **Panel Assistant 1.1 az 1.1-es panelalkalmazással:** a Home Assistantban nyisd meg az **Összes panel** → **Profilok** menüpontot. Keresd meg a panelt a **Saját panelek** alatt, majd válaszd az **Automatikus** beállítást vagy [egy másik profilt](/hu/reference/profiles/#panel-assistant-11).
- **1.0-s panelalkalmazás:** nyisd meg a panel [**Profil** lapját](/hu/reference/profiles/#panel-app-10), válassz másik profilt, majd kattints az **Aktiválás** gombra. A **Visszaállítás** gombbal visszatérhetsz az előző működő profilhoz.

<a id="before-you-save-or-activate"></a>

## Mentés vagy aktiválás előtt

A Panel Assistant 1.1-ben az **Ellenőrzés** megmutatja az érvényesítési problémákat és a kiválasztott panel aktív profiljától való eltéréseket. Az alábbi kockázatos beállításokra nem figyelmeztet. Mentés előtt keresd meg őket a YAML-ban, mert a mentés frissítheti a profilt követő paneleket:

- rootjogosultsággal kezelt útvonalak;
- relé- vagy GPIO-írások;
- evdev-olvasás és kizárólagos hozzáférés;
- csomagok letiltására javasolt intentek;
- régi WebView-csomagok metaadatai;
- beépített profil azonosítóját újrahasználó helyi profil.

Az 1.0-s **Profil** lap előnézete jelzi ezeket.

<a id="profile-versus-driver"></a>

## A profil és az illesztőprogram szerepe

- **Profil**: tartalmazza a panel azonosító adatait, az illesztési szabályokat, a névvel ellátott stratégiákat, a lehetséges képességeket, az illesztőprogramok beállításait és [egyéb mezőket](/hu/reference/profiles/format/).
- **Illesztőprogram**: az alkalmazásba épített kód, amely egy hardvermechanizmust ellenőriz vagy működtet.

A profil csak a futó alkalmazásban már meglévő illesztőprogramokat választhatja ki. Nem tartalmazhat kódot, szkriptet, kifejezést, feltételes módosítást, shellparancsot, a segédszolgáltatásnak szóló parancsot, natív könyvtárat, ioctl-adatot vagy új protokollt. Az új mechanizmust előbb be kell építeni az alkalmazás valamelyik kiadásába.

Az 1.0-s **Profil** lapon a **YAML ellenőrzése** jelzi, ha egy illesztőprogram hiányzik az alkalmazásból. Az 1.1-es szerkesztőben a kiválasztott panel ellenőrzi a YAML-t.

A termékekre és referenciaanyagokra mutató hivatkozások HTTPS-t használnak, és csak megjelenítésre szolgálnak. Az alkalmazás sosem kéri le a tartalmukat.

<a id="activation"></a>

## Aktiválás

A profilváltás újraindítja az alkalmazás szolgáltatását. Az 1.0-s **Profil** lapon a folyamat a következő:

1. Az alkalmazás a futó panel állapotának módosítása nélkül ellenőrzi a YAML-t.
2. Megjeleníti a javasolt profilverzió kivonatát, a kompatibilitást, az illesztés eredményét, a kockázatokat és az aktív verziótól való eltéréseket.
3. Mentéskor vagy importáláskor egy nem szerkeszthető, inaktív verziót tárol.
4. Amikor aktiválod a kiválasztott pontos verziót, az alkalmazás rögzíti a választásodat, és újraindítja a szolgáltatást.
5. Az alkalmazás csak akkor jelöli sikeresnek az aktiválást, ha az indítás során az alkalmazás eléri az előírt állapot-ellenőrzési pontot.
6. Ha a profil nem tölthető be, vagy az indulás sikertelen, az alkalmazás kiválasztja a legutóbbi igazoltan működő verziót, és újraindul.

### Panel Assistant 1.1

Az 1.1-es panelalkalmazás használatakor a Home Assistant tárolja a profilkönyvtárat:

- A **Profil mentése** új verziót ment a profilkönyvtárba, és frissítheti a profilhoz rendelt paneleket.
- Az adott panelhez beállított profil elsőbbséget élvez a paneltípus alapértelmezett profiljával szemben.
- A panel továbbra is ellenőrzi a profilt, és az aktiváláshoz újraindul.
- A **Helyreállítás** elkülönül a könyvtártól. A központi hozzárendelés vagy alapértelmezés felülbírálhat vagy megakadályozhat egy helyreállítási műveletet.

<a id="sources"></a>

## Források

A [beépített profilok](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) az APK-ban vannak, és nem szerkeszthetők vagy törölhetők. Szerkesztéskor helyi másolat készül.

A panel minden importált verziót a profilazonosító és a pontos YAML kisbetűs SHA-256-kivonata alapján tárol. A panelen végzett importálás csak az előnézetben megtekintett YAML-t menti, változtatás nélkül.

<a id="matching"></a>

## Illesztés

Az illesztés során az alkalmazás kiolvassa az Android-build modelljét, eszköznevét és megjelenített azonosítóját, valamint a gyártói termékverziót. A `ro.build.display.id` neve a YAML-ban `build_display`. Az 1.1-es panelalkalmazás további adatokat is használ, például az alaplapot, a hardvert és az OEM márkanevét. Lásd a [teljes listát](/hu/reference/profiles/format/#match).

Több alaplap is `px30_evb` azonosítót ad meg, ezért az 1.1-es verzió a telepített csomagokat, bizonyos rendszerfájlokat, valamint a képernyő méretét és képpontsűrűségét is ellenőrzi. Az illesztés nem ír a hardverre, és nem futtat emelt jogosultságú parancsokat.

A pontos termékegyezések elsőbbséget élveznek a beépített, platformspecifikus tartalékprofilokkal (például `px30`, `rk3326`, `rk3566` és `rk3576`) szemben. Az alkalmazás először az illeszkedő csoportok legmagasabb prioritását hasonlítja össze, majd a profilok prioritását.

A helyi és közösségi profilokat aktiválnod kell, vagy hozzá kell rendelned a panelhez. A panel elutasítja azokat, amelyek illesztési szabályainak nem felel meg. Az 1.1-es verzióban a panel másik modellhez készült beépített profilt is elfogadhat, ezért előbb ellenőrizd a modellt. A panel a rögzített profilverziót akkor is megtartja, ha újabb verziót importálsz.

Az alkalmazásba épített, névvel ellátott stratégiák ezekből az adatokból beállíthatnak néhány értéket, például a modellcímkét vagy a képpontsűrűséget.

<a id="live-checks"></a>

## Futásidejű ellenőrzések

Ahol az Android megbízható ellenőrzést tesz lehetővé, az illesztőprogram ellenőrzi, hogy a hardver jelen van-e és elérhető-e.

- **A Generic óvatosan működik.** Használhatja például a szabványos Android-érzékelőket és az elérhető CPU-frekvenciaszabályozókat. Kihagyja a reléket, az evdev-gombokat, a gyártói rádiókat, a klímavezérlő chipeket és a frissítőcsomagokat.
- **A Generic használhat rootjogosultságot.** Ha a panelen elérhető a szokásos Android `su` parancs, a Generic megpróbálja használni például képernyőkép készítéséhez és a CPU sebességének beállításához.
- **A profil nem ad roothozzáférést.** A rootjogosultságot igénylő illesztőprogram nem érhető el, ha az `su` vagy a segédszolgáltatás futásidejű ellenőrzése sikertelen.
- **A rendszer jelzi a hiányzó funkciókat.** A felület és a diagnosztika megmutatja, mi működik, és mikor hiányzik a hozzáférés.

Egyes adatok nem deríthetők fel, ezért ezeket a profilnak kell megadnia:

- a SoC típusa és a CPU-magok osztálya;
- a gombok háttérvilágításának külön csomópontja;
- az evdev-gombok hozzárendelése;
- az érzékelők firmware-függő működése;
- a kijelző fizikai PPI-értéke;
- egy igazoltan működő frissítőcsomag azonosítója. A csomag URL-je, verziója és az aláíró kivonata az alkalmazásba van építve.

A profil a közelségérzékelő méréssel meghatározott kalibrációs adatait is tartalmazhatja. Az alkalmazás az adatok használata előtt ellenőrzi az érzékelő működését.

<a id="generic-passive-draft"></a>

## Passzív vázlat a Generic profilból

A Generic profilt futtató panel 1.0-s **Profil** lapján az **Eszközvázlat készítése** gombbal kiindulási profilt hozhatsz létre. Nem ír a hardverre, és nem végez rajta aktív vizsgálatot. Beállításokat sem módosít, nem futtat `su` parancsot, és nem hívja meg a segédszolgáltatást.

A vázlat jelöli az ismeretlen értékeket. Lásd a [Kiindulás a Generic profilból](/hu/reference/profiles/#starting-from-generic) szakaszt.

A Panel Assistant 1.1 szerkesztőjében nincs ilyen gomb. Indulj ki a [minimális közösségi példából](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Séma és kompatibilitás

- Csak a 2-es séma fogadható el. A tárolt 1-es sémájú verziók azonosíthatók, exportálhatók és törölhetők, de nem aktiválhatók és visszaállításhoz sem használhatók.
- Ismeretlen mező esetén az ellenőrzés sikertelen. A szükséges illesztőprogram- és eljárásazonosítóknak létezniük kell a futó alkalmazásban.
- Frissítés után az alkalmazás újra ellenőrzi a telepített profilokat. Inkompatibilis helyi verzió nem válthat fel működő aktív profilt.

A roothozzáférésről, a segédszolgáltatásról és a hálózati hozzáférésről a [biztonsági áttekintésben](/hu/reference/security/) olvashatsz.
