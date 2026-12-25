---
title: Futásidejű panelprofilok
description: Profil írása, tesztelése és aktiválása egy androidos fali panel modelljéhez.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A profil egy YAML-formátumú szövegfájl. Megadja a ha-paneld panelalkalmazásnak, hogyan ismerje fel a panel modelljét, és mely beépített illesztőprogramokat engedélyezze.

- **Panel Assistant 1.1 az 1.1-es panelalkalmazással:** [használd a Home Assistant Profilok szerkesztőjét](#panel-assistant-11).
- **1.0-s panelalkalmazás:** [használd a panel Profil lapját](#panel-app-10).

A panelalkalmazás verzióját a `http://<panel-ip>:8888/diag` címen, a `ha-paneld` sorban találod.

Először olvasd el a [tesztelési ellenőrzőlistát](/hu/reference/profiles/testing/). Minden hardver- vagy csomagtesztnél legyen valaki a panelnél.

## Panel Assistant 1.1

1. A Home Assistantban nyisd meg az **Összes panel** → **Profilok** menüpontot.
2. Kezdd el a profil szerkesztését. Ne illeszd be a szöveget a lap megnyitásakor látható profil helyére, mert az használatban lehet.
   - **Új profil:** válaszd az **Új profil** lehetőséget, majd cseréld le a kezdőszöveget a saját YAML-odra vagy egy [példára](#examples).
   - **Meglévő profil módosítása:** nyisd meg a profilt, válaszd a **Másolat szerkesztése** lehetőséget, majd módosítsd a másolatot. A módosítandó beállítást a [formátumleírásban](/hu/reference/profiles/format/#fields) találod.
3. Az **Ellenőrzés ezen a panelen** mezőben válaszd ki a panelt, majd kattints az **Ellenőrzés** gombra. Nézd át az ellenőrzés és az összehasonlítás eredményét. Ekkor még semmi sem változik.
4. Egy megosztott profil módosításának mentése az összes hozzá rendelt panelt frissítheti, az éppen elérhetetleneket is, amikor újra csatlakoznak.

   A **Profil mentése** gombbal mentsd a profilt a Home Assistantba. Az új vagy másolt profilt csak hozzárendelés után használja a panel.

5. Miközben valaki a panelnél van, teszteld az új vagy másolt profilt a panel nevét feltüntető **Kipróbálás ezen a panelen** gombbal.
6. Az alkalmazás újraindulása után ellenőrizd az éppen használt profilváltozatot és a képességeket.

A visszaállításhoz keresd meg a panelt a **Saját panelek** alatt, majd válaszd az **Automatikus** lehetőséget vagy a korábban használt profilt. A **Helyreállítás** részben a **Visszagörgetés az utolsó működő profilra** lehetőség kikapcsolva marad, amíg a panelhez az általad kiválasztott profil van hozzárendelve.

<a id="panel-app-10"></a>

## 1.0-s panelalkalmazás

1. A Home Assistantban nyisd meg a panel eszközoldalát, válaszd a **Megnyitás** lehetőséget, majd nyisd meg a **Profil** lapot. Vagy használd a panel által jelentett HTTP-portot. Az alapértelmezett cím `http://<panel-ip>:8888/profiles`.
2. Ha a ha-paneld felismeri a panelt, az **Exportálás** művelettel őrizd meg az aktív profilt, majd a **Másolat készítése** művelettel hozz létre egy szerkeszthető másolatot. Ha a panel a **Generic** profilt használja, kövesd a [Kiindulás a Generic profilból](#starting-from-generic) rész lépéseit.
3. A [formátumleírás](/hu/reference/profiles/format/) alapján adj meg egy állandó, kisbetűs azonosítót, egy verziót, valamint az eredet és a kompatibilitás adatait. Kezdd pontos [illesztési](#matching) szabályokkal.
4. Az **Importálás** és a **YAML ellenőrzése** művelettel nézd meg az előnézetet. Tekintsd át az ellenőrzés során feltárt problémákat, a kockázati címkéket és az aktív profiltól való eltéréseket, beleértve az illesztési szabályokat, az illesztőprogramokat és a hardver elérési útjait.
5. Válaszd a **Profilváltozat mentése** lehetőséget. A mentett profilváltozat inaktív marad, és nem szerkeszthető.
6. Miközben valaki a panelnél van, válaszd az **Aktiválás** lehetőséget, és erősítsd meg, hogy pontosan melyik profilváltozatot aktiválod. A panelalkalmazás újraindul.
7. Ellenőrizd az aktív profilváltozatot, a képességeket és a Home Assistant-entitásokat, majd próbáld ki a **Visszagörgetés** műveletet. Sikertelen aktiválás esetén a panel visszatérhet az utolsó igazoltan működő profilváltozatra.

<a id="starting-from-generic"></a>

## Kiindulás a Generic profilból

Ha a ha-paneld nem ismeri fel a panelt, a `Generic` tartalékprofilt használja. Ez szabványos Android-ellenőrzéseket és biztonságos vizsgálatokat végez. Nem feltételezi gyártóspecifikus hardverek, például relék, gombok vagy rádiók jelenlétét.

1. Az 1.0-s alkalmazás **Profil** lapján válaszd az **Eszközvázlat létrehozása** lehetőséget. Ez rögzíti a panel ujjlenyomatát, és megjelöli az ismeretlen értékeket.
2. A vázlat csak olvasható módban nyílik meg. Válaszd a **Vázlat másolása szerkesztéshez** lehetőséget.
3. Adj meg egy szerzői vagy szervezeti előtaggal ellátott azonosítót, például `org.example.wallpanel-x1`. Add meg a verziót, a szerzőt, a forrást, a licencet, az érettségi szintjét, a tesztelt firmware-verziók tartományát és az ismert korlátokat.
4. Az [illesztéshez](/hu/reference/profiles/format/#match-rules) a pontos gyártói modellnevet vagy termékverziót használd. Kerüld az olyan chipneveket, mint a `px30`, `rk3326`, `rk3566` vagy `rk3576`, mert ezek egymástól független panelekben is előfordulhatnak.
5. Az ismeretlen hardvert hagyd ki, vagy jelöld ismeretlennek. Egy fájlnév, webáruházi termékoldal vagy kernelillesztő önmagában nem bizonyítja a hardver jelenlétét.
6. Egyszerre egy képességet adj hozzá, és támaszd alá a [tesztelési szakaszokban](/hu/reference/profiles/testing/#staged-test-sequence) szerzett bizonyítékokkal. Mielőtt hozzáadod a következőt, végezd el az adott képességgel az [1.0-s panelalkalmazás](#panel-app-10) rész 4–7. lépését.

Vázlat vagy jelentés megosztása előtt távolítsd el a panelneveket, a címeket, a Home Assistant adatait, a hitelesítő adatokat és az irányítópult tartalmát. Lásd az [adatvédelemről és az érzékeny adatok eltávolításáról](/hu/reference/profiles/sharing/#privacy-and-redaction) szóló részt.

<a id="examples"></a>

## Példák

- A [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) egy kitalált panelhez készült kiindulópont. Ellenőrzés előtt írd át az azonosítót, az eredet adatait, a panel ujjlenyomatát, a tesztelt firmware-t és a korlátozásokat.
- A [beépített profilok](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) teljes példák. Hardveres bizonyíték nélkül ne másold át az emelt jogosultságot igénylő illesztőprogramjaikat vagy a frissítési fájljaikat.
- A [közösségi profilok](/hu/reference/profiles/community/) olyan fájlok, amelyeket magad importálsz. Az oldalon megtalálod, mit ellenőrizz használat előtt.

<a id="what-a-profile-can-do"></a>

## Mire képes egy profil?

A profil megadhat illesztési szabályokat, hardverjellemzőket, firmware-változatokat, kijelzőbeállítási javaslatokat és paramétereket a ha-paneldben már meglévő illesztőprogramokhoz.

A profil nem adhat hozzá futtatható kódot, parancsértelmezőnek szánt utasításokat, új műveleteket a segédszolgáltatáshoz, kernel-ioctl hívásokat, natív könyvtárakat vagy új hardverprotokollt.

A profil nem ad root hozzáférést, és nem telepíti a root segédszolgáltatást. Egy emelt jogosultságot igénylő illesztőprogram csak akkor érhető el, ha a panelen működés közben biztosított a szükséges hozzáférés.

Ne rootold a panelt pusztán a profil követelményei miatt. Az irányítópultok, a párosítás és a szabványos Android-vezérlők [root hozzáférés](/hu/hardware/guides/root-access/) nélkül is működnek.

<a id="matching"></a>

## Illesztés

Téves találat esetén a panel nem megfelelő illesztőprogramot választhat. Használd a lehető legpontosabb szabályt:

1. a termék egyedi gyártói modellneve vagy kódneve,
2. pontos termékverzió-formátum vagy szigorúan rögzített előtag,
3. egymástól független buildmezők kombinációja,
4. tágabb körre érvényes chipnév vagy referenciaplatform-név, kizárólag szándékosan választott tartalékként.

Minden pontos csoportnak adj magasabb prioritást a hozzá tartozó tágabb tartalékcsoporténál. A ha-paneld először a csoport prioritását hasonlítja össze, majd a profilét. Ha a beépített profilok között holtverseny alakul ki, a panel a Generic profilt választja.

A panel soha nem választ automatikusan importált vagy közösségi profilt. Önálló panelen neked kell aktiválnod. A központilag kezelt panel a hozzá rendelt profilt vagy a rá vonatkozó megosztott alapértelmezést követi.

<a id="profile-states-on-the-panel"></a>

## A profil állapotai a panelen

| Állapot                           | Jelentés                                                                                                        |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Beépített**                     | A ha-paneld részeként érkezik, és csak olvasható. Exportálhatod, vagy készíthetsz róla szerkeszthető másolatot. |
| **Helyi inaktív profilváltozat**  | A panelen mentett, de jelenleg nem használt profilváltozat.                                                     |
| **Függőben**                      | A rendszer elfogadta aktiválásra, a szolgáltatás éppen újraindul.                                               |
| **Aktív**                         | A panel ezt a profilváltozatot használja.                                                                       |
| **Utolsó igazoltan működő**       | Az előző, bevált profilváltozat, amelyet a rendszer helyreállításhoz és kézi visszagörgetéshez őriz meg.        |
| **Automatikusan visszagörgetett** | Az aktiválása sikertelen volt, ezért a rendszer visszaállt az utolsó igazoltan működő profilváltozatra.         |

Az **Automatikus kiválasztás** művelet után a következő vezérelt újraindításkor a rögzített profil helyett ismét illesztéssel választ a panel a beépített profilok közül.

Aktív vagy utolsó igazoltan működő profilváltozatot addig ne távolíts el, amíg nincs másik érvényes helyreállítási lehetőség.

<a id="updating-an-installed-profile"></a>

## Telepített profil frissítése

1. Növeld a profil verziószámát, ha változnak a hardverről szerzett ismeretek vagy a működés.
2. Mentés előtt hasonlítsd össze a frissítést az aktív profilváltozattal, és olvasd el a kompatibilitási jelentést. A Panel Assistant 1.1-ben egy megosztott profil mentése automatikusan frissítheti a hozzá rendelt paneleket.
3. Ismételd meg az érintett [tesztelési szakaszokat](/hu/reference/profiles/testing/#staged-test-sequence), ha az alábbiak bármelyike akár csak kis mértékben is változik:
   - illesztés, emelt jogosultságot igénylő illesztőprogramok vagy elérési utak,
   - firmware-változatok, csomagok, receptek vagy frissítési fájlok.

Az alkalmazás frissítése után a ha-paneld újra ellenőrzi a telepített profilokat. A profil nem aktiválható, ha újabb alkalmazásverziót, nem elérhető illesztőprogramot vagy nem támogatott sémát igényel.
