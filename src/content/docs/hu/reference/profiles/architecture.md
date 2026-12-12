---
title: Az eszközprofilok felépítése
description: Hogyan választ a panelalkalmazás egy változtathatatlan profilt a szolgáltatás futásának idejére, hogyan azonosítja a paneleket, és hogyan választja szét a hardverleírást a beépített illesztőprogramoktól.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Minden támogatott panelhez egyetlen irányadó profil tartozik, amely megadja, miben kezeli a ha-paneld eltérően ezt a hardvert. Az általános funkciómodulok a kiválasztott profilt használják ahelyett, hogy magukba építenék az eszközútvonalakat és a sajátosságokat. Így egy helyen található meg, mit tesz a ha-paneld ennél a panelnél.

A profilok verziózott, futáskor betöltött YAML-dokumentumok. A ha-paneld változtathatatlan beépített profilokat szállít a projekt által karbantartott hardverhez, a rendszergazdák pedig az Android-alkalmazás újrafordítása nélkül megtekinthetnek, másolhatnak, importálhatnak és aktiválhatnak helyi verziókat. Mindkét forrás ugyanazt az elemzőt, ellenőrzőt, illesztőt és beépített illesztőprogram-katalógust használja. A futásidejű YAML egy helyen tartja a panel hardveradatait, az alkalmazás kiadási ciklusától függetlenül. Az egyes funkciók megvalósítása továbbra is a beépített illesztőkben marad.

A profil elkészítéséhez lásd a [Futásidejű panelprofilok](/hu/reference/profiles/) útmutatót. A dokumentum felépítését a [Profilformátum és kompatibilitás](/hu/reference/profiles/format/) ismerteti.

<a id="profile-versus-driver"></a>

## A profil és az illesztőprogram szerepe

A profil hardveradatokat ír le és mechanizmusokat választ. Az illesztőprogram megvalósít egy mechanizmust.

- **Profil:** a panelazonosság, az illesztési szabályok, a névvel ellátott firmware- vagy modellstratégiák, a lehetséges képességek, a típusos illesztőparaméterek, a kijelző, az érzékelők és a SoC metaadatai, a pusztán tájékoztató hivatkozások, valamint a frissítési és hozzáférési ajánlások.
- **Illesztőprogram:** lefordított kód, amely egy Android API-t, eszközcsomópontot, sysfs-osztályt, segédszolgáltatás-parancsot vagy más körülhatárolt mechanizmust vizsgál vagy használ.

Ez a szétválasztás biztonsági és karbantartási határt szab. Egy importált profil csak a futó alaprendszer által ismert illesztőket választhat. Nem tartalmazhat futtatható kódot, shellparancsot, segédszolgáltatás-műveletet, natív könyvtárat, ioctl-adatot vagy új protokollt. A HTTPS-terméklinkek és hivatkozások csak megjelenítésre szolgálnak. A rendszer nem kéri le és nem értelmezi őket telepítési utasításként. Új mechanizmushoz továbbra is szokásos ha-paneld-megvalósítás és kiadás kell. Miután bekerült a katalógusba, a későbbi panelek YAML-ból választhatják.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Egy kiválasztott profil a szolgáltatás teljes futására

Az előtérben futó szolgáltatás induláskor egyszer választ profilt. Az érzékelőknek, a hardvervezérlőknek, a HTTP-felületnek és a Panel Assistant-entitásoknak ugyanazt a változtathatatlan eredményt adja át. A profil aktiválása ezért újraindításhoz kötött. Egyes mezők futás közbeni cseréje esetén a hosszú életű vezérlők, az evdev-figyelők és a Home Assistant-entitások különbözően jellemeznék ugyanazt a panelt.

A panel saját aktiválási tranzakciója a kiadott 1.0-s önálló <span lang="en">**Profile**</span> (Profil) lapról így fut:

1. A rendszer elemzi és ellenőrzi a nem megbízhatónak tekintett YAML-t a futó állapot módosítása nélkül.
2. Megjeleníti a jelölt pontos kivonatát, a kompatibilitás és az illesztés eredményét, a kockázatokat és az aktív verziótól való eltéréseket.
3. Változtathatatlan, inaktív verziót ment. A mentés vagy importálás önmagában nem változtatja meg a kiválasztást.
4. Kifejezett aktiváláskor rögzíti a kívánt pontos verziót és generációt, elküldi a HTTP-választ, majd újraindítja a szolgáltatást.
5. A rendszer ebből a verzióból választja ki és hozza létre az összes vezérlőt.
6. Az aktiválást csak akkor tekinti sikeresnek, amikor az indulás eléri az előírt működőképességi pontot.
7. Ha a kiválasztás vagy az indulás sikertelen, vagy a szolgáltatás nem indul el, az utolsó ismerten működő verziót választja és óvatosan újraindul.

A 4. lépésben a HTTP-válasz az újraindítás _előtt_ érkezik meg, így a hívó megtudja az eredményt, mielőtt megszakadna a kapcsolat.

A panelalkalmazás profilhiba esetén is elérhetően tartja a helyi kezelőfelületet. Ha egyetlen telepített panelspecifikus profil sem futtatható, a ha-paneld rendszerint a beépített `generic.yaml` tartalékprofilt választja. Ha ez a fájl is hiányzik vagy sérült, egy hardverképességeket nem deklaráló vészüzemi konfiguráció tartja fenn a helyi kezelést.

A kompatibilis Panel Assistant 1.1-es fejlesztői összeállításában a Home Assistant tárolja a központilag kezelt profilkönyvtárat. Az **Ellenőrzés** a kiválasztott panelen ad előnézetet a még nem mentett YAML-ról. A **Profil mentése** könyvtári verziót tárol, és előreléptetheti a hozzárendelt panelek által követett verziót. A panelenkénti felülbírálás elsőbbséget élvez a típus közös alapértelmezésével szemben. A kiküldés továbbra is a panel ellenőrzésén és újraindításhoz kötött aktiválásán megy át. A **Helyreállítás** elkülönül a könyvtártól. A központi hozzárendelés vagy az alapértelmezési szabály felülbírálhat vagy megakadályozhat helyreállítási műveletet.

<a id="sources-and-immutability"></a>

## Források és változtathatatlan verziók

A beépített verziók az APK-ban vannak, és nem szerkeszthetők vagy törölhetők. Szerkesztéshez teljes helyi másolat készül. A helyi fájl így nem függ a beépített példány rejtett, változó állapotától. A beépített fájlok a ha-paneld [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) könyvtárában találhatók.

A panel az importált verziókat stabil profilazonosító és a pontos YAML kisbetűs SHA-256-kivonata alapján tárolja. Az előnézeti tokenek a panel saját importálását az ellenőrzött bájtokhoz kötik. A panel katalógusának generációi megakadályozzák, hogy egy elavult művelet másik verziót válasszon, miután egy másik rendszergazda megváltoztatta a katalógust.

A panel kifejezetten rögzített verziót vagy automatikus találatot választ. Inaktív verzió panelre mentése nem változtatja meg a kiválasztást.

<a id="matching"></a>

## Illesztés

Az automatikus illesztés nem módosít állapotot, és csak változtathatatlan buildadatokat használ: Android-buildmodell, buildeszköz, gyártói termékverzió és Android-buildazonosító (`ro.build.display.id`, a profil YAML-jában `build_display`). Nem vizsgálja a sysfs-t, és nem futtat emelt jogosultságú parancsokat.

A rendszer előbb értékeli a beépített profilok pontos termékazonosítóit, és csak azután a beépített referenciaplatform-tartalékokat, például `px30`, `rk3326`, `rk3566` és `rk3576`, hiszen különböző gyártók is használhatják ugyanazt a SoC-t. A kiválasztó az illeszkedő csoportok legmagasabb prioritását nézi először, majd a profilprioritást. Pontos döntetlennél a beépített Generic profilra tér vissza, vagy ha az nem elérhető, a hardverképességeket nem deklaráló vészüzemi konfigurációra. Így egy profilban lehet pontos azonosító és alacsonyabb prioritású kompatibilitási tartalék, anélkül hogy a tág szabály megelőzné egy másik termék pontos szabályát. A helyi és közösségi illesztési szabályok csak az előnézethez adnak információt. Az automatikus kiválasztásban sosem vesznek részt. A helyi verzió csak kifejezett aktiválással írhatja felül a beépített felismerést. A panel a rögzítés után pontosan ezt a verziót használja, egy későbbi import nem értelmezi újra a kiválasztást.

A kiválasztás sorrendje:

1. Használja a kifejezetten rögzített verziót, ha van.
2. Egyébként kiolvassa a változtathatatlan buildadatokat, és összegyűjti azokat a beépített profilokat, amelyek pontos termékazonosítója vagy referenciaplatform-tartaléka illeszkedik.
3. A jelölteket az illeszkedő csoportok legmagasabb prioritása, majd a profilprioritás szerint rangsorolja.
4. Ha nincs találat vagy a legjobb jelöltek pontosan egyenrangúak, a beépített `generic.yaml` profilt választja.
5. Ha a beépített Generic hiányzik vagy érvénytelen, a hardverképességeket nem deklaráló vészüzemi konfigurációt használja.

Bizonytalan eredmény esetén a rendszer mindig a Generic profilra, majd szükség esetén a vészüzemi konfigurációra áll vissza. Nem találgat a hardverről.

Az alaprendszer névvel ellátott stratégiái ugyanebből a néhány tényből számíthatnak ki korlátozott számú értéket. Ilyen például a helyi modellcímkét vagy az ajánlott képpontsűrűséget megváltoztató termékváltozat. A séma nem támogat általános szkriptelést, tetszőleges kifejezéseket vagy feltételes módosítási szakaszt. A profil tárolhat mért közelségkalibrációt, többek között a szabad érzékelőtérben és a közeli helyzetben végzett méréseket, valamint ellenőrzött intésmintát. Használat előtt a futtatókörnyezet ellenőrzi az élő forrást.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## A profilok megbízhatóságának szabálya

A profil **lehetséges képességeket és sajátosságokat** deklarál. A funkció illesztője futás közben külön ellenőriz, ha a platform megbízható vizsgálatot tesz lehetővé. A profil megmondja, hol vagy hogyan kell keresni, a próba pedig megmutatja, hogy az interfész ténylegesen létezik és elérhető-e.

Egyes tényeket nem lehet általános módszerrel felderíteni, ezért kifejezetten a profilban maradnak. Ilyen a SoC típusa és a CPU-magok osztálya, a külön gomb-háttérvilágítási csomópont, az evdev-gomb hozzárendelése, a firmware-függő érzékelőműködés, a kijelző fizikai PPI-értéke vagy egy igazolt, alaprendszer által kezelt frissítőcsomag-azonosító. A csomag címe, verziója és aláírói kivonata az alaprendszerbe fordítva marad. A YAML nem adhatja meg őket. Profil megosztásakor e tényekhez bizonyíték és kompatibilitási adatok kellenek.

- **A Generic óvatosan működik.** A szabványos Android-érzékelők, az elérhető CPU-szabályozók és más biztonságos útvonalak megfigyelhetők. Relék, evdev-gombok, gyártói rádiók, klímaérzékelők, frissítőcsomagok és emelt jogosultságú útvonalak csak felülvizsgált profil deklarációja után jelennek meg.
- **A deklaráció nem ad jogosultságot.** A root illesztő nem érhető el, ha az élő `su` vagy segédszolgáltatás-ellenőrzés sikertelen.
- **A hiányzó képességet a felület jelzi.** A felület és a diagnosztika megkülönbözteti a deklarációt, a valós elérhetőséget és a hozzáférési út hiányát.
- **A profil sosem bővíti a segédszolgáltatás protokollját.** A root és a segédszolgáltatás parancsai a YAML-tól függetlenül beépítettek, hitelesítettek, engedélyezési listához kötöttek és korlátozottak maradnak.

<a id="generic-passive-draft"></a>

## Passzív vázlat a Generic profilból

Az ismeretlen panel kizárólag passzív bizonyítékból készült vázlatot exportálhat. A vázlatkészítés a változtathatatlan azonosító adatokat és korlátozott körű Android-megfigyeléseket olvassa. Nem írhat a hardverre, nem módosíthat beállítást, nem futtathat `su` parancsot, nem hívhatja a segédszolgáltatást, és nem végezhet felderítő aktív vizsgálatot.

A vázlat szándékosan tartalmaz ismeretlen és kitöltendő értékeket. Biztonságos, megismételhető kiindulópontot ad a közösségi szerzőnek. Fájlnevek és kereskedelmi állítások nem igazolnak működő képességet. Lásd a [Kiindulás a Generic profilból](/hu/reference/profiles/#starting-from-generic) szakaszt.

<a id="schema-and-compatibility"></a>

## Séma és kompatibilitás

A profilséma leírója és az illesztőprogram-katalógus a futtatókörnyezet típusos ellenőrzési szerződése. Az 1.0-s önálló <span lang="en">**Profile**</span> lap megjeleníti ezt az információt. Az 1.1-es fejlesztői szerkesztőben a kiválasztott panel adja a sémát és ellenőrzi a YAML-t. A szabványos mezők között az ismeretlenek hibát okoznak. A megkövetelt illesztő- és eljárásazonosítóknak létezniük kell a futó alaprendszerben. Csak a 2-es séma fogadható el dokumentumformátumként. A panelen tárolt 1-es sémájú verziók továbbra is azonosíthatók, exportálhatók és törölhetők, de nem aktiválhatók és nem használhatók visszagörgetési célként.

A profil saját tartalmi verziója független a dokumentum sémájától. Egy alkalmazásfrissítés után a rendszer újraellenőrzi a telepített profilokat. Inkompatibilis helyi verzió nem válthat fel működő aktív profilt.

<a id="risks-highlighted-before-import"></a>

## Importálás előtt jelzett kockázatok

Az ellenőrzés a szokásos metaadatoktól külön jelöli a jelentős következményekkel járó viselkedéseket. Az előnézet kiemeli a root által vezérelt útvonalakat, relé- vagy GPIO-írásokat, evdev-olvasást és kizárólagos hozzáférést, javasolt csomagletiltásokat, régi WebView-csomagok metaadatait és a beépített találatot felülíró helyi profilokat. Ezek az ellenőrzést segítik. Az aktiváláshoz továbbra is a pontos verzió jóváhagyása kell, és minden illesztőprogram elvégzi a saját paraméter- és futásidejű ellenőrzéseit.

:::note
A profilimport, a root segédszolgáltatás, az `su` és a helyi HTTP-szolgáltatás bizalmi határait a [biztonsági referencia](/hu/reference/security/) ismerteti.
:::
