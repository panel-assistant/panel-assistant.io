---
title: Profilok tesztelése és hibaelhárítása
description: Hogyan tesztelj egy panelprofilt valódi hardveren, mit rögzíts, és hogyan állítsd helyre a működést hiba esetén.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A profilt több szakaszban teszteld olyan panelen, amelyet látsz és meg tudsz érinteni. Az érvényesítés csak azt ellenőrzi, hogy a fájl biztonságosan beolvasható-e, azt nem, hogy helyesen írja-e le a panelt.

<a id="before-activation"></a>

## Aktiválás előtt

A profil tesztelésekor ne indíts újra távoli panelt, ne távolítsd el róla az alkalmazást, és ne írj rá firmware-t. Újraindítás után előfordulhat, hogy a PIN-kóddal védett panelen a ha-paneld csak akkor indul el, ha valaki feloldja a zárolást.

1. Nyisd meg a verziódnak megfelelő profilkezelő felületet:
   - **1.0-s panelalkalmazás:** a panel **Profil** lapja.
   - **Panel Assistant 1.1 az 1.1-es panelalkalmazással:** **Összes panel** → **Profilok**. Válaszd ki a panelt a **Paneleszközök** alatt, majd nyisd meg a **Helyreállítás** részt.
2. Ellenőrizd, hogy a jelenlegi profil működik-e, és melyik profilra térhetsz vissza.
3. Őrizd meg az aktív és az új revízió YAML-fájljának pontos másolatát.
4. Ellenőrizd, hogy meg tudod-e nyitni a [panel helyi oldalát](/hu/home-assistant/connect-a-panel/#open-the-status-page), és be van-e állítva egy szokásos irányítópult.

<a id="staged-test-sequence"></a>

## A tesztelés szakaszai

<a id="stage-1-identity-and-matching-only"></a>

### 1. szakasz. Csak azonosítás és illesztés

1. Kezdd a metaadatokkal, a követelményekkel és a pontos [illesztési szabályokkal](/hu/reference/profiles/format/#match-rules). Az opcionális hardvert hagyd ki.
2. Ellenőrizd a YAML-t aktiválás nélkül.
   - **1.0:** importáld és érvényesítsd.
   - **1.1:** válaszd ki a panelt az **Ellenőrzés ezen a panelen** mezőben, majd válaszd az **Ellenőrzés** műveletet.
3. Ellenőrizd, hogy a profil illeszkedik-e a paneledre, a hasonló panelekre viszont nem, különösen közös Rockchip-referenciamodell esetén. Minden tágabb tartalékszabály-csoportnak adj alacsonyabb ágprioritást, és teszteld, hogy egy másik termék pontos szabálya elsőbbséget élvez-e vele szemben.
4. Mentsd a profilt, majd vedd használatba.
   - **1.0:** ments egy inaktív helyi revíziót, majd aktiváld.
   - **1.1:** ments egy önálló profilt, majd rendeld a tesztpanelhez. Egy megosztott profil módosításainak mentése az azt követő összes panelt frissítheti.
5. Ellenőrizd, hogy a kívánt revízió fut-e, és az alapfunkciók továbbra is működnek-e.
6. Próbáld ki, hogy vissza tudsz-e térni az előző profilra.
   - **1.0:** használd a **Visszaállítás** műveletet.
   - **1.1:** keresd meg a panelt a **Saját panelek** alatt, és válaszd ki a korábbi profilját vagy az **Automatikus** lehetőséget.

Az 1.1-es verzióban a **Visszaállítás az utolsó működő profilra** művelet nem érhető el, amíg a panelhez vagy a paneltípushoz profil van rendelve. Ilyenkor kövesd a 6. lépést.

<a id="stage-2-standard-android-capabilities"></a>

### 2. szakasz. Szabványos Android-képességek

Add meg a kijelző és az érzékelők adatait, valamint a szokásos Android-funkciókat. Ellenőrizd a fényerőt, a hangot, a navigációt, az irányítópultot, a fény- és közelségérzékelőket és a képességjelentést.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### 3. szakasz. Passzív jelöltek és csak olvasással szerzett bizonyítékok

Add hozzá a passzív diagnosztikával alátámasztott lehetséges útvonalakat vagy firmware-változatokat. Hasonlítsd össze a megadott és a tényleges eredményeket. A firmware-ben talált név önmagában nem bizonyíték. A panelnek elérhetővé kell tennie az adott elemet, és engedélyeznie kell a használatát.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### 4. szakasz. Egyszerre egy, a felhasználó számára látható hardvervezérlő

Revíziónként egy LED-et, gombot, relét vagy képernyővezérlőt tesztelj. Legyen olyan helyreállítási módod, amelyhez nincs szükség az új vezérlőre.

- **Képernyő kikapcsolása:** először győződj meg arról, hogy érintéssel vagy fizikai gombbal felébreszthető a panel. A Home Assistantból vagy közelségérzékeléssel történő ébresztés nem elég.
- **Gombok és egyéb bemenetek:** ellenőrizd az eseménycsomópontot, a típust, a kódot, valamint a megnyomás és az elengedés kezelését. Ellenőrizd, hogy a bemenet kizárólagos lefoglalása nem akadályoz-e egy alapvető Android-műveletet. Soha ne foglalj le bekapcsolási vagy navigációs bemenetet pusztán az eseményszáma alapján.
- **Relék és hálózati feszültséggel működő hardverek:** maradj a panel mellett, és használj elektromosan biztonságos próbaterhelést. A kikapcsolást és a bekapcsolást is ellenőrizd. Soha ne feltételezd pusztán a sysfs-csomópontok alapján, hogy van relé a panelben.

<a id="stage-5-authority-dependent-behaviour"></a>

### 5. szakasz. Jogosultságfüggő működés

A rootjogosultsággal vagy segédszolgáltatáson keresztül történő hozzáférést csak akkor teszteld, ha a fentiek már mind működnek. Ellenőrizd, hogy elérhető-e az adott hozzáférési mód. Ezután teszteld a hiányzó segédszolgáltatást, a megtagadott `su`-hozzáférést, az elérhetetlen csomópontot és a hibás formátumú visszaolvasott értéket. A műveletnek minden esetben biztonságosan meg kell hiúsulnia.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### 6. szakasz. Újraindítás, frissítés és helyreállítás

1. A ha-paneld újraindításához válts az előző profilra, majd vissza. A panelt csak akkor indítsd újra, ha mellette vagy, és az újraindítás egyébként is biztonságos.
2. Ellenőrizd, hogy a kiválasztott revízió indul-e el újra, az alkalmazás jelzi-e az elvesztett jogosultságot, és a panel helyi oldala sikertelen illesztőprogram-próba után is működik-e.
3. Ellenőrizd, hogy a képességek változásakor megjelennek-e az új entitások a Home Assistantban, és eltűnnek-e a régiek.

<a id="what-to-record"></a>

## Mit kell rögzíteni?

A `http://<panel-ip>:8888/diag` címen elérhető diagnosztika megmutatja a panel azonosító adatait, verzióit és képességeit.

- a panel gyártója, modellje és az Android-termékverzió pontos szövege,
- a profil azonosítója, verziója, revíziója és tartalmi kivonata,
- a ha-paneld verziója,
- az Android-verzió és az ABI,
- a ténylegesen elérhető hozzáférési mód: szabványos Android, segédszolgáltatás, gyártói `su` vagy a megadott alternatíva,
- az illesztőprogram kiválasztását alátámasztó diagnosztikai adatok,
- a megfigyelt fizikai eredmény és a helyreállítás eredménye,
- a tesztelt és a fontos, nem tesztelt firmware-verziók,
- minden hiányzó, megtagadott vagy korlátozott képesség.

Ne tegyél közzé panelcímeket, panelazonosítókat, Wi-Fi-adatokat vagy MQTT-hitelesítő adatokat. Hagyd ki a Home Assistant URL-jeit, a tokeneket, az irányítópult tartalmát és a privát alkalmazásadatokat.

<a id="troubleshooting"></a>

## Hibaelhárítás

<a id="the-panel-is-dark-or-unresponsive"></a>

### A panel sötét vagy nem reagál

Hagyd abba a tesztelést. Egy másik eszközről térj vissza a legutóbbi biztosan működő profilra az [1. szakasz](#stage-1-identity-and-matching-only) 6. lépésével. Ha ez nem sikerül, vagy a képernyő sötét marad, az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutató alapján állítsd helyre a fényerőt vagy a háttérvilágítást.

Ne tarts meg olyan profilt, amely elsötétítheti a képernyőt úgy, hogy a panel helyben már nem ébreszthető fel.

<a id="the-yaml-will-not-import"></a>

### A YAML nem importálható

Keresd meg a hibaüzenetben jelzett mezőútvonalat, sort és oszlopot. Ellenőrizd, nincs-e ismétlődő kulcs, hibás behúzás, ismeretlen mező, helytelen típusú érték, nem támogatott illesztőprogram vagy beállítás, illetve újabb séma. Ellenőrizd a mezőket a [formátumleírás](/hu/reference/profiles/format/) alapján.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Az érvényesítés szerint a profilhoz újabb alaprendszer vagy egy hiányzó illesztőprogram szükséges

Frissíts kompatibilis ha-paneld-kiadásra, vagy távolítsd el azt, amire a profilnak nincs szüksége. Segédszolgáltatás telepítésével vagy rootjogosultság megadásával nem adható hozzá hiányzó illesztőprogram.

<a id="the-profile-does-not-match"></a>

### A profil nem illeszkedik

Hasonlítsd össze pontosan a [vázlat eszközazonosító adatait](/hu/reference/profiles/#starting-from-generic) a szabállyal. Számítanak a gyártói írásjelek és a termékverzió formátuma is. A pontosabb szabályt javítsd ki, ne adj meg túl általános alternatív nevet a chiphez. Ha két beépített profil azonos eredményt ér el, a panel a Generic profilt használja. Javítsd a sorrendet úgy, hogy a pontos szabály megelőzze a tartalékszabályt.

A panel soha nem választ helyi vagy közösségi profilt az illesztési prioritás alapján. Önálló panelen neked kell aktiválnod a profilt. A kezelt panel a hozzá rendelt profilt vagy a rá vonatkozó megosztott alapértelmezést követi.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### A profil érvényes, de egy képesség nem érhető el

Nézd meg a **Képességek** kártyát az [állapotoldalon](/hu/home-assistant/connect-a-panel/#open-the-status-page). Lehet, hogy a firmware-ből hiányzik a csomópont, az Android biztonsági rendszere (SELinux) megtagadja az alkalmazás hozzáférését, vagy nem érhető el az emelt jogosultságú hozzáférési mód. Az is lehet, hogy a modelledből hiányzik az adott hardver.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Az aktiválás függőben lévő állapotot jelez, és megszakad a kapcsolat az oldallal

Az alkalmazás újraindulása közben normális a kapcsolat rövid megszakadása. Csatlakozz újra, és ellenőrizd, hogy az új profil aktív-e, még függőben van-e, vagy automatikusan visszaállt-e az előző profil. Az 1.1-es verzióban ellenőrizd, hogy a panel jelentése szerint melyik verzió fut. A mentett hozzárendelés önmagában nem igazolja az aktiválást.

<a id="the-candidate-auto-rolled-back"></a>

### Az új profil helyett automatikusan visszaállt az előző profil

1. Hagyd aktívan a legutóbbi biztosan működő revíziót. Az 1.1-es verzióban ellenőrizd, hogy egy hozzárendelés vagy megosztott alapértelmezés felülbírálhatja vagy megakadályozhatja-e a helyreállítást.
2. Exportáld vagy őrizd meg a sikertelen profilt, és nézd át az aktiválás diagnosztikáját. Ne aktiváld újra és újra ugyanazt a fájlt.
3. Szűkítsd a módosítást egyetlen képességre, ellenőrizd a követelményeit és a szükséges jogosultságot, majd teszteld új revízióként.

<a id="a-save-preview-or-activation-is-stale"></a>

### Elavult a mentés előnézete vagy az aktiválás

- **1.0, mentés:** érvényesítsd újra a változatlan YAML-t, majd próbáld újra a **Revízió mentése** műveletet.
- **1.0, aktiválás:** frissítsd a katalógust, ismételd meg az összehasonlítást, majd pontosan azt a revíziót aktiváld, amelyet megvizsgáltál.
- **1.1:** ha valaki más módosította a megosztott profilt, töltsd újra, és ismételd meg az összehasonlítást. Ha meg szeretnéd őrizni a saját vázlatodat, válaszd inkább a **Másolat szerkesztése** műveletet.

<a id="the-local-profile-catalogue-is-full"></a>

### Megtelt a helyi profilkatalógus

Az 1.0-s verzióban exportáld a még szükséges revíziókat, majd töröld a régi, inaktív helyi revíziókat a **Profil** lapon. Az aktív, a függőben lévő és a legutóbbi biztosan működő revízió nem törölhető.

Az 1.1-es panelalkalmazás eltávolítja a profil régebbi importált revízióit, amint elindul a Panel Assistantból származó újabb revízió. A helyreállításhoz szükséges revíziókat megtartja. Az **Ezen verzió törlése…** művelet csak a Home Assistant példányát távolítja el.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### A Home Assistant még mutatja az eltávolított entitást

Az entitások kézi törlése előtt várd meg, amíg a panel újracsatlakozik.
