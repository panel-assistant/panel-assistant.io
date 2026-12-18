---
title: Profilok tesztelése és hibaelhárítása
description: A panelprofil fokozatos ellenőrzése valódi hardveren, a rögzítendő bizonyítékok és a helyreállítás hibás működés esetén.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Az érvényes YAML-fájl még nem igazolt hardverprofil. Az ellenőrzés azt mutatja meg, hogy a dokumentum szerkezetét a ha-paneld biztonságosan értelmezheti. A fokozatos tesztelésből derül ki, hogy a dokumentált jellemzők és a kiválasztott illesztőprogramok megfelelnek-e a fizikai panelnek.

<a id="before-activation"></a>

## Aktiválás előtt

Legyen valaki fizikailag a panelnél, aki látja és meg tudja érinteni, ha a jelölt a képernyő tápellátását, a bemenetek elfogását, a LED-eket, reléket, indítókat, csomagokat vagy emelt jogosultságú hardvert érint. Profilteszt részeként távoli panelt ne indíts újra, ne távolítsd el róla az alkalmazást és ne írj rá firmware-t. Távoli, PIN-kóddal védett panelt ne indíts újra. Az Android fájlalapú titkosítása megakadályozhatja a ha-paneld indulását a zárolás feloldásáig.

Módosítás előkészítése előtt ellenőrizd, hogy az aktív verzió működik, és igazold a helyreállítási célt. A kiadott 1.0-s panelalkalmazásban az önálló <span lang="en">**Profile**</span> (Profil) lapot használd. A Panel Assistant 1.1-ben az 1.1-es panelalkalmazással nyisd meg az **Összes panel** → **Profilok** menüpontot, válaszd ki a panelt a **Paneleszközök** alatt, majd nyisd meg a **Helyreállítás** részt. Exportáld vagy őrizd meg az aktív verzió és a jelölt pontos YAML-ját. A képernyő viselkedésének tesztelése előtt ellenőrizd, hogy a panel a helyi kezelőfelületen elérhető, és be van állítva egy szokásos irányítópult.

<a id="staged-test-sequence"></a>

## Tesztelési sorrend

<a id="stage-1-identity-and-matching-only"></a>

### 1. szakasz. Azonosság és illesztés

Kezdd a metaadatokkal, a követelményekkel és a pontos illesztési szabályokkal. Az opcionális hardvert hagyd ki. Az 1.0-s <span lang="en">**Profile**</span> lapon importáld és ellenőrizd a profilt aktiválás nélkül. A Panel Assistant 1.1 szerkesztőjében válaszd ki a célpanelt az **Ellenőrzés ezen a panelen** mezőben, majd válaszd az **Ellenőrzés** műveletet a még nem mentett YAML célpanelen történő ellenőrzéséhez és összehasonlításához. Ellenőrizd, hogy a kívánt eszközazonosítók pontosan illeszkednek, a hasonló, de eltérő eszközök pedig nem, különösen közös Rockchip-referenciamodell esetén. Ha a profilnak tágabb tartalékszabálya is van, adj a csoportjának alacsonyabb ágprioritást, és tesztelj olyan ütközést, amelyben egy másik termék pontos szabályának kell nyernie.

Először ezt a minimális verziót aktiváld. Az 1.0-s változatban ments inaktív helyi verziót aktiválás előtt. A Panel Assistant 1.1 központilag kezelt munkafolyamatában ments önálló profilt, mielőtt a tesztpanelhez rendeled. Egy megosztott profil módosításainak mentése frissítheti az azt követő paneleket. Ellenőrizd, hogy a szolgáltatás visszatér, a kívánt verzió fut, a Generic profil biztonságos képességei tovább működnek és a visszagörgetés visszaállítja az előző verziót. Ellenőrizd a tényleges központi hozzárendelést vagy alapértelmezést, mielőtt arra számítasz, hogy a kezelt panel a helyreállított verzión marad.

<a id="stage-2-standard-android-capabilities"></a>

### 2. szakasz. Szabványos Android-képességek

Add meg a kijelző és az érzékelők leíró adatait, valamint a szokásos Android-mechanizmusokat. Ellenőrizd a fényerőt, a hangot, a navigációt, az irányítópult megjelenítését, az Androidból elérhető fény- és közelségérzékelőket és a képességjelentést. Ha az Android nem tesz elérhetővé egy választható érzékelőt, a profil a többi funkcióval továbbra is működjön.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### 3. szakasz. Passzív jelöltek és csak olvasással szerzett bizonyítékok

Add hozzá a passzív diagnosztikával alátámasztott lehetséges útvonalakat vagy firmware-változatokat. Ellenőrizd a diagnosztikában a deklarált és a tényleges eredményt. Egy lefordított illesztő vagy a firmware-ben talált csomópontnév önmagában nem elegendő. A célpanelen a futásidejű interfésznek valóban léteznie kell és elérhetőnek kell lennie.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### 4. szakasz. Egyszerre egy látható hardvervezérlő

Verziónként egy LED-, gomb-, relé- vagy képernyőmechanizmust tesztelj. A fizikai eredmény legyen megfigyelhető, és legyen az új vezérlőtől független helyreállítási mód. Képernyő-kikapcsolási jelöltnél igazolj helyi ébresztési módot, például érintést vagy fizikai gombot, mielőtt a Home Assistantra vagy a közelségérzékelésre hagyatkozol. A ha-paneld soha nem hagyhatja a panelt elsötétítve és válasz nélkül.

Bemeneti eszköznél ellenőrizd az eseménycsomópontot, a típust, a kódot, a megnyomás és elengedés kezelését, valamint azt, hogy a kizárólagos lefoglalás nem nyom-e el alapvető Android-műveletet. Ne foglalj le bekapcsolási vagy navigációs bemenetet pusztán azért, mert az eseményszáma hihetőnek tűnik.

Reléknél és hálózati feszültségre kapcsolt hardvernél használj helyszínen felügyelt, elektromosan biztonságos próbaterhelést. A kikapcsolást és a bekapcsolást is ellenőrizd. Pusztán látszólagos sysfs-csomópontokból ne következtess fizikai relére.

<a id="stage-5-authority-dependent-behaviour"></a>

### 5. szakasz. Jogosultságfüggő működés

A deklarált, emelt jogosultságú útvonalat csak a szabványos működés igazolása után teszteld. A tényleges hozzáférést a profildeklarációtól függetlenül ellenőrizd.

A rootra vagy segédszolgáltatásra épülő illesztő maradjon a beépített műveletre és az ellenőrzött paraméterekre korlátozva. Normál hibaesetként teszteld a hiányzó segédszolgáltatást, a megtagadott `su` hozzáférést, az elérhetetlen csomópontot és a szabálytalan visszaolvasott értéket.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### 6. szakasz. Újraindítás, frissítés és helyreállítás

Indítsd újra a ha-paneld-t a profilaktiválási folyamatban. A teljes eszköz szokásos újraindítását csak helyszínen felügyelt hardveren teszteld, ahol az egyébként is biztonságos. Ellenőrizd, hogy a kiválasztott verzió újra elindul, az alkalmazás jelzi az elvesztett jogosultságot, és a kezelőfelület működik sikertelen illesztőpróba után is.

Nézd meg egy szándékosan érvénytelen vagy inkompatibilis jelölt előnézetét, és igazold, hogy a normál munkafolyamattal nem aktiválható. Az 1.0-s panel saját ellenőrzési előnézetének sikeresnek kell lennie a <span lang="en">**Save revision**</span> (Verzió mentése) előtt. A Panel Assistant 1.1 szerkesztőjében futtasd az **Ellenőrzés** műveletet a célpanelen mentés vagy hozzárendelés előtt. Fejlesztői tesztkörnyezetben próbáld ki azt is, hogy egy telepített verzió az alaprendszer frissítése után inkompatibilissé válik, és a panel automatikusan visszatér az utolsó ismerten működő verzióra. Ellenőrizd, hogy képességváltozáskor a Home Assistant felderítéséből eltűnnek az elavult entitások, és megjelennek az újak.

<a id="what-to-record"></a>

## Mit kell rögzíteni?

Minden tesztelt képességnél hasznos bizonyíték:

- a panel gyártója, modellje és pontos Android-termékverziószövege,
- a profil azonosítója, verziója, revíziója és tartalmi kivonata,
- a ha-paneld verziója,
- az Android-verzió és az ABI,
- a tényleges hozzáférési mód: szabványos Android, segédszolgáltatás, gyártói `su` vagy a kifejezetten megadott másik út,
- az illesztőválasztást alátámasztó passzív diagnosztikai tények,
- a megfigyelt fizikai eredmény és a helyreállítás eredménye,
- a tesztelt és a fontos, nem tesztelt firmware-verziók,
- minden hiányzó, megtagadott vagy korlátozott képesség.

Ne tegyél közzé panelcímeket, panelazonosítókat, Wi-Fi-adatokat, MQTT-hitelesítő adatokat, Home Assistant URL-eket vagy tokeneket, irányítópult-tartalmat és privát csomag- vagy alkalmazásadatokat.

<a id="troubleshooting"></a>

## Hibaelhárítás

<a id="the-yaml-will-not-import"></a>

### A YAML nem importálható

A hibaüzenet mezőútvonala, sor- és oszlopszáma alapján keresd a hibát. Gyakori ok a duplikált kulcs, a behúzás, az ismeretlen mező, a helytelen típusú érték, a nem támogatott felsorolásérték vagy illesztőazonosító, illetve az újabb sémához készült dokumentum. Ismeretlen mezőt ne tegyél át másik szakaszba kerülőútként. A célpanel sémája és illesztőprogram-katalógusa alapján ellenőrizd.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Az ellenőrzés újabb alaprendszert vagy hiányzó illesztőt jelez

A jelenlegi ha-paneld-build nem tudja biztonságosan értelmezni a kért viselkedést. Frissíts kompatibilis ha-paneld-kiadásra, vagy szűkítsd a profilt a valóban szükséges mechanizmusokra. Segédszolgáltatás telepítésével vagy root jog megadásával nem adható hozzá az alkalmazásba be nem fordított illesztő.

<a id="the-profile-does-not-match"></a>

### A profil nem illeszkedik

Hasonlítsd össze pontosan a vázlat eszközazonosító adatait a szabállyal. Számítanak a gyártói írásjelek és a termékverzió formátuma is. Tág SoC-azonosító hozzáadása helyett javítsd a szűk szabályt. A beépített profilok döntetlenje esetén a panel a Generic profilra vált. A prioritások vaktában növelése helyett javítsd a bizonyítékokat és azt az ágsorrendet, amelyben a pontos szabály a tartalék elé kerül. Helyi vagy közösségi verzióhoz a prioritástól függetlenül kifejezett kiválasztás kell.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### A profil érvényes, de egy képesség nem érhető el

Az ellenőrzés a deklarációt és a paramétereket igazolja, nem a fizikai hardvert. Nézd meg az élő próba eredményét és a hozzáférés állapotát. Lehet, hogy a csomópont nincs jelen ezen a firmware-en, a SELinux megtagadja a hozzáférést, a deklarált emelt útvonal nem elérhető, vagy a bolti modellből hiányzik egy rokon változatban meglévő hardver.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Az aktiválás függőben marad, és az oldal kapcsolata megszakad

A szolgáltatás újraindulása alatt rövid megszakadás várható. A kiadott 1.0-s <span lang="en">**Profile**</span> lap lekérdezi az állapotot és a katalógust. Kapcsolódj vissza ugyanahhoz a panelhez, és ellenőrizd, hogy a jelölt aktív lett, rövid időre függőben maradt vagy automatikusan visszagördült. A Panel Assistant 1.1 szerkesztőjében újracsatlakozás után nézd meg a jelentett futó verziót. Mentett hozzárendelés önmagában nem igazolja az aktiválást.

<a id="the-candidate-auto-rolled-back"></a>

### A jelölt után automatikusan visszaállt az előző verzió

Hagyd aktívan az utolsó ismerten működő verziót. Központilag kezelt panelen ellenőrizd, hogy egy hozzárendelés vagy megosztott alapértelmezés felülbírálhatja vagy megakadályozhatja-e a helyreállítást. Exportáld vagy őrizd meg a sikertelen jelöltet, és nézd át az aktiválás diagnosztikáját, mielőtt új verziót készítesz belőle. Ugyanazokat a bájtokat ne aktiváld újra és újra. Szűkítsd a változtatást egy képességre, ellenőrizd a követelményeket és a jogosultságokat, majd tesztelj újra.

<a id="a-save-preview-or-activation-is-stale"></a>

### Elavult a mentés előnézete vagy az aktiválás

Ha az 1.0-s <span lang="en">**Profile**</span> lapon lejárt az előnézet, ellenőrizd újra a változatlan YAML-t, majd ismételd meg a <span lang="en">**Save revision**</span> műveletet. A panel saját mentése rövid életű, egyszer használható, a pontos YAML-bájtokhoz kötött tokent használ. Ha az aktiválás szerint elavult a katalógusverzió, frissítsd a katalógust, hasonlítsd össze újra az adatokat, majd próbáld újra aktiválni a pontosan megvizsgált verziót. A Panel Assistant 1.1 szerkesztőjében, ha másvalaki már előreléptette a megosztott verziót, töltsd újra és hasonlítsd össze ismét, vagy a **Másolat szerkesztése** művelettel őrizd meg a vázlatot önállóan.

<a id="the-local-profile-catalogue-is-full"></a>

### Megtelt a helyi profilkatalógus

Exportáld a még szükséges verziókat, majd töröld az elavult inaktív helyi verziókat. A katalógus korlátozza az összes verzió, az egy profilazonosítóhoz tartozó verziók és az összes YAML-bájt mennyiségét. Az aktív, függőben lévő és utolsó ismerten működő verzió nem törölhető. Védett helyreállítási cél megszüntetése előtt aktiválj és igazolj egy helyettesítő verziót.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### A Home Assistant még mutatja az eltávolított entitást

Várd meg, amíg az újraindított panelalkalmazás újracsatlakozik, és eljut a takarítás a Home Assistanthoz. Offline panelnél ez még nem történhet meg. Kézi entitástörlés előtt ellenőrizd, hogy a panel csatlakozik.

<a id="the-panel-is-dark-or-unresponsive"></a>

### A panel sötét vagy nem reagál

A profilkísérlet folytatása helyett azonnal használd a bevált helyi helyreállítási módot. Állítsd helyre a fényerőt vagy a háttérvilágítást, és az utolsó ismerten működő profilt. Nem elfogadható olyan jelölt, amely után a sötét panel helyben már nem ébreszthető fel, még akkor sem, ha normál esetben a Home Assistantból távolról felébreszthető.
