---
title: Futásidejű panelprofilok
description: Hogyan írják le a panelprofilok az Androidos falipanelek egy-egy modelljét, és hogyan írhatod meg, tesztelheted és aktiválhatod őket.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

A panelprofil az Androidos falipanel adott modelljének sajátosságait írja le. Megadja, hogyan ismeri fel a ha-paneld a modellt, mely beépített hardverillesztőket használhatja, mit lehet tudni a kijelzőről és az érzékelőkről, valamint milyen eltérések függnek a firmware-től. A profilok ember által olvasható YAML-fájlok. A futó ha-paneld telepítésből az Android-alkalmazás újrafordítása nélkül tekintheted meg, exportálhatod, szerkesztheted, importálhatod és aktiválhatod őket.

Ez az útmutató a profilkészítés gyakorlati lépéseit ismerteti. A dokumentum felépítését a [formátum és kompatibilitás leírásában](/hu/reference/profiles/format/) (angolul) találod. Hardvervezérlés aktiválása előtt olvasd el a [tesztelés és hibaelhárítás](/hu/reference/profiles/testing/) (angolul), közzététel előtt pedig a [profilok megosztása és beküldése](/hu/reference/profiles/sharing/) (angolul) útmutatót. A [közösségi profiloknak](/hu/reference/profiles/community/) (angolul) külön katalógusa van. Ezeket kézzel kell importálni, az alkalmazás nem biztosít hozzájuk beépített támogatást.

Az alkalmazással szállított profilok a ha-paneld tárolójában, az [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) könyvtárban találhatók.

![A panel 1.0-s Profil lapja egy beépített verzió YAML-ját mutatja a szerkesztőben. Jelölések hívják fel a figyelmet a csomagletiltási javaslatokra, a root hozzáférési módokra és a WebView-csomag metaadataira. Alul az eszközön megfigyelt adatok láthatók.](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Mire képes egy profil?

A profil a ha-paneldben már meglévő illesztőprogramok és átalakítások közül választhat, és a meghatározott típusú paramétereket adhatja át nekik. Leírhat hardverjellemzőket, illesztési szabályokat, firmware-változatokat, kijelzőbeállítási javaslatokat, lehetséges képességeket és a panelen esetleg hasznos Android-jogosultsági szintet.

A profil nem adhat hozzá futtatható kódot, parancsértelmezőnek szánt utasításokat, új műveletet a root segédszolgáltatáshoz, kernel-ioctl hívásokat, natív könyvtárat vagy új hardverprotokollt. Ha egy panelhez olyan mechanizmus kell, amelyet a profilszerkesztő és a formátumleírás sem sorol fel, előbb magában a ha-paneldben kell megvalósítani és felülvizsgálni. Ennek a korlátnak köszönhetően a megosztott YAML áttekinthető marad, és nem válhat tetszőleges root szkriptté.

A profil jogosultságot sem ad. Egy emelt jogosultságot igénylő illesztő csak akkor érhető el, ha működik az általa igényelt hozzáférési mód. Lásd [a szabványos Android-hozzáférés és az emelt jogosultságú hozzáférés leírását](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Első lépések fejlesztői környezet nélkül

A ha-paneld profilokat támogató telepítésére és webböngészőre van szükséged. Android Studio, Gradle, Android SDK és a forráskód helyi másolata nem kell hozzá.

**A kiadott 1.0-s panelalkalmazásban** használd a panel önálló <span lang="en">**Profile**</span> (Profil) lapját.

1. A Home Assistantban nyisd meg a panel eszközoldalát, válaszd az **Eszköz kezelőfelülete** (<span lang="en">**Visit**</span>) műveletet, majd nyisd meg a <span lang="en">**Profile**</span> lapot. Közvetlen kapcsolódásnál a panel által jelentett HTTP-portot használd. Az alapértelmezett porttal a cím `http://<panel-ip>:8888/profiles`.
2. Ha a ha-paneld már felismeri a panelt, az <span lang="en">**Export**</span> (Exportálás) művelettel őrizd meg az aktív profil pontos verzióját. A beépített profilok nem módosíthatók. A <span lang="en">**Fork**</span> (Másolat készítése) önálló, helyi példányt hoz létre a szerkesztéshez.
3. Ha a panel a **Generic** profilt használja, válaszd a <span lang="en">**Generate device draft**</span> (Eszközvázlat létrehozása) műveletet. A vázlat tartalmazza a panel azonosító adatait, és külön jelöli az ismeretlen vagy kitöltendő értékeket. Nem találgat az emelt jogosultságot igénylő hardverről, és nem futtat aktív vizsgálatot.
4. Adj a profilnak állandó, kisbetűs azonosítót és verziót. Töltsd ki az eredet és a kompatibilitás adatait, és indulj pontos illesztési szabályokkal. Használd [az alábbi példát](#examples) és a [formátumleírást](/hu/reference/profiles/format/) (angolul).
5. Az <span lang="en">**Import**</span> (Importálás) és a <span lang="en">**Validate YAML**</span> (YAML ellenőrzése) művelettel nézd meg a jelölt előnézetét. Tekintsd át az azonosító adatokat, az illesztőprogramokat, a hardver elérési útjait, a Home Assistant-entitások változásait és a szükséges jogosultságokat.
6. A <span lang="en">**Save revision**</span> (Verzió mentése) művelettel ments egy változtathatatlan, inaktív helyi verziót.
7. Kövesd a [tesztelési ellenőrzőlistát](/hu/reference/profiles/testing/) (angolul). A képernyő, a bemenetek, a LED-ek, a relék vagy a csomagok működésének, illetve más emelt jogosultságú funkciónak a módosításakor legyen valaki fizikailag a panelnél. Az <span lang="en">**Activate**</span> (Aktiválás) művelethez jóvá kell hagynod a pontos verziót. A művelet újraindítja a panelalkalmazást.
8. Az újraindulás után ellenőrizd az aktív verziót, a képességeket és a Home Assistant-entitásokat, majd próbáld ki a <span lang="en">**Rollback**</span> (Visszagörgetés) műveletet. Sikertelen aktiválás esetén a panel visszatérhet az utolsó ismerten működő verzióra.

**A Panel Assistant 1.1-es fejlesztői verziójában, kompatibilis panelalkalmazással** nyisd meg a Home Assistantban az **Összes panel** → **Profilok** menüpontot. Régebbi integrációval a kompatibilis 1.1-es panelalkalmazás a beágyazott oldalon útmutatást jelenít meg.

1. Illeszd be a YAML-t a szerkesztőbe. Az **Ellenőrzés ezen a panelen** mezőben válaszd ki a célpanelt, majd kattints az **Ellenőrzés** gombra. Mentés előtt nézd át a panel ellenőrzési eredményét és az összehasonlítást. Az ellenőrzés sem a könyvtárat, sem a futó panelt nem módosítja.
2. A **Profil mentése** gombbal mentsd a verziót a Home Assistantba. Új önálló profilt csak hozzárendelés után használ a panel. Egy megosztott profil frissítésének mentése automatikusan frissítheti a hozzá rendelt paneleket, az éppen elérhetetleneket is, amikor újra csatlakoznak.
3. Miközben valaki fizikailag a panelnél van, az önálló profil teszteléséhez használd a kiválasztott panel nevét feltüntető **Kipróbálás ezen a panelen** gombot. Az alkalmazás újraindulása után ellenőrizd a futó verziót és a képességeket. Válaszd ki a panelt a **Paneleszközök** alatt, majd nyisd meg a **Helyreállítás** részt az elérhető műveletek áttekintéséhez. Központi hozzárendelés vagy alapértelmezési szabály felülbírálhatja vagy megakadályozhatja a helyreállítási műveletet.

Az exportált YAML-t tartsd meg megosztható forrásként az eredet adataival és a hardverteszt egyes szakaszainak eredményeivel együtt.

<a id="examples"></a>

## Példák

A [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) példa a nyilvános profilsémát használja. Oktatási példa egy kitalált eszközhöz. Biztonságos kiindulópontként csak szabványos Android-funkciókra támaszkodik. Nem engedélyez gyártói protokollt, root vagy segédszolgáltatás útján történő hozzáférést, relét, evdev-bemenetet, frissítőcsomagot, előírt csomagállapotot vagy kiépítési eljárást.

Mielőtt valódi panelen ellenőrzöd, írd át az azonosítót, az eredet adatait, a pontos eszközazonosító adatokat, a tesztelt firmware-t és a korlátozásokat. Teszteléshez mentsd inaktív verzióként az 1.0-s <span lang="en">**Profile**</span> lapon, vagy önálló profilként az 1.1-es fejlesztői **Profilok** szerkesztőben. Egy közösségi profilt a találat önmagában nem rendel hozzá a panelhez.

A ténylegesen használt profilok teljes példáihoz exportálj egy változtathatatlan beépített verziót egy futó panelről, vagy olvasd el [az alkalmazással szállított YAML-fájlokat](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Ezek ugyanazt a sémát használják, de emelt jogosultságú, beépített illesztőket és a ha-paneld által kezelt csomagokat is kiválaszthatnak. Ezeket ne másold át hardveres bizonyíték nélkül.

<a id="the-profile-lifecycle"></a>

## A profil életciklusa

A ha-paneld a profilt változtathatatlan verziók sorozataként kezeli, nem pedig futás közben szerkeszthető beállításként. Az alábbi életciklus a panel saját katalógusát és indulási állapotait írja le, az 1.0-s kiadás önálló munkafolyamatát is beleértve.

- **Beépített.** A ha-paneld részeként érkezik, és nem módosítható. Exportálható, illetve készíthető róla szerkeszthető másolat.
- **Helyi inaktív verzió.** Ezen a panelen importált vagy létrehozott, ellenőrzött és mentett verzió, amelyet a futó vezérlők még nem használnak.
- **Függőben.** A rendszer elfogadta a pontos verziót aktiválásra, és a szolgáltatás újraindul.
- **Aktív.** Ebből a verzióból készülnek a jelenlegi érzékelők, a hardvervezérlők, a felületen megjelenő képességek és a Home Assistant felé közzétett felderítési adatok.
- **Utolsó ismerten működő.** Az előző, már igazolt kiválasztás, amely az új verzió sikeres indulása után megmarad helyreállítási és kézi visszagörgetési célként.
- **Automatikusan visszagörgetett.** Olyan jelölt, amelynek aktiválása sikertelen volt, ezért a rendszer automatikusan az utolsó ismerten működő verzióra váltott.

Mentéskor a változtathatatlan verzióhoz az ellenőrzési előnézet pontos YAML-tartalma kötődik. Az aktiválás és a törlés a katalógus generációját is ellenőrzi. Ha egy másik böngésző vagy rendszergazda közben megváltoztatta a katalógust, a rendszer elutasítja az elavult műveletet. Frissítsd az oldalt, és hasonlítsd össze újra az adatokat, mielőtt az új állapoton műveletet végzel.

Inaktív helyi verzió törlése nem változtat a futó panelen. Aktív vagy utolsó ismerten működő verziót addig ne távolíts el, amíg nincs másik érvényes helyreállítási lehetőség.

A <span lang="en">**Use automatic**</span> (Automatikus kiválasztás) művelet után a következő vezérelt újraindításkor a rögzített profil helyett ismét a beépített profilok eszközazonosító adatai alapján választ a panel. Az importált és közösségi verziók nem vesznek részt ebben az automatikus kiválasztásban. Csak kifejezett, rögzített aktiválással használhatók.

<a id="starting-from-generic"></a>

## Kiindulás a Generic profilból

A `Generic` az ismeretlen panelekhez használt óvatos alapértelmezés. Szabványos Android-képességellenőrzéseket és biztonságos futásidejű vizsgálatokat végez, de nem feltételez gyártói hardvert, evdev-gombokat, reléket, rádiókat, klímaérzékelőket, frissítőcsomagokat vagy csomagműveleteket.

Ezért közösségi profil készítését érdemes a Generic profilból kezdeni.

1. A kiadott 1.0-s <span lang="en">**Profile**</span> lapon a <span lang="en">**Generate device draft**</span> művelettel rögzítsd a ha-paneld számára elérhető pontos buildmodell-, buildeszköz- és termékverzió-adatokat, valamint a kiválasztott passzív megfigyeléseket. Az adatok megosztása előtt nézd át a különálló, korlátozott terjedelmű, érzékeny adatoktól megtisztított passzív jelentést.
2. Megosztás előtt ellenőrizd a jelentést és takard ki az érzékeny adatokat. Bár a jelentés támogatási célra készül, a profil készítője felel a panelnevek, címek, Home Assistant-adatok, hitelesítő adatok és az irányítópult tartalmának eltávolításáért.
3. Először az azonosítást és az eredetet add meg. Használj állandó, kisbetűs, szerzői vagy szervezeti előtaggal ellátott azonosítót, például `org.example.wallpanel-x1`. Add meg a kezdeti profilverziót, a szerzőt, a forrást, a licencet, az érettségi szintet, a tesztelt firmware-tartományt és az ismert korlátokat.
4. Adj hozzá szűk és pontos illesztési szabályokat. Egy gyártói modellnév vagy a termékverzió előtagja általában biztonságosabb, mint egy olyan tág SoC-azonosító, mint a `px30`, `rk3326`, `rk3566` vagy `rk3576`, amely egymástól független panelekben is előfordulhat.
5. Az ismeretlen képességek részeit hagyd ki, vagy jelöld őket kifejezetten ismeretlennek. Egy fájlnév, termékoldal vagy a firmware-be fordított kernelillesztő önmagában nem bizonyítja, hogy a hardver létezik és működik, vagy az Android-alkalmazás eléri.
6. Egyszerre egy, bizonyítékokkal alátámasztott képességet adj hozzá. Mielőtt továbblépsz, ellenőrizd, hasonlítsd össze és teszteld.

A vázlat szándékosan csak olvasó, passzív eljárással készül. Felderítéshez használt parancsok és egyszeri root kísérletek ne kerüljenek profilmezőkbe. Ha valóban új aktív vizsgálat vagy illesztő kell, a ha-paneld egy jól körülhatárolt bővítéseként javasold, saját ellenőrzéssel és tesztekkel.

<a id="matching-a-panel-safely"></a>

## A panel biztonságos azonosítása

Az illesztés biztonsági döntés. Téves találat nem megfelelő illesztőprogramot választhat, vagy egy másik, azonos referencia-alaplapot használó termék képességeit tulajdoníthatja a panelnek.

Ebben a sorrendben részesítsd előnyben a pontos termékazonosítókat:

1. a termék egyedi gyártói modellneve vagy eszközkódneve,
2. pontos termékverzió-formátum vagy szigorúan rögzített előtag,
3. egymástól független buildmezők kombinációja,
4. tág SoC- vagy referenciaplatform-azonosító, kizárólag szándékos kompatibilitási tartalékként.

A pontos csoportok ágprioritása legyen magasabb a tágabb tartalékénál. A ha-paneld először az illeszkedő csoport prioritását hasonlítja össze, majd a profilét. Ha a találat két beépített profilnál pontosan egyenrangú, a panel biztonsági okból a Generic profilt választja. A prioritások megadják az ágak kívánt sorrendjét, de a szűk eszközazonosító szabályokat nem helyettesítik.

A közösségi és importált verziók pontos egyezés esetén sem szerepelnek a panel saját automatikus illesztésében. A találat segíti a rendszergazdát a fájl értékelésében. Az önálló munkafolyamatban kifejezett aktiválással rögzíthető a pontos helyi verzió és a kivonata. A központilag kezelt panel ehelyett a hozzá rendelt könyvtári profilt vagy a rá vonatkozó megosztott alapértelmezést követi.

Egy hardvercsaládon belüli támogatott eltérésre használd a ha-paneld által biztosított, névvel ellátott stratégiai mezőt, például a termékcímkéhez vagy a képpontsűrűség szabályához. A formátumban nincs általános kifejezésnyelv vagy tetszőleges változatmódosítás. A közelségérzékelés skálája, polaritása és bináris vagy tartományos működése szándékosan nem profilstratégia. A profilban a `sensors.proximity_calibration` mező mérésen alapuló kalibrációt tárolhat, amelyre a futtatókörnyezet élő forrásellenőrzései vonatkoznak. Használj külön profilokat, ha a támogatott stratégiák nem tudják kifejezni az adatgyűjtés, az illesztőprogram, a jogosultsági határ vagy a helyreállítás valódi eltérését.

<a id="authority-standard-android-and-privileged-routes"></a>

## Jogosultságok a szabványos Android és az emelt hozzáférési módok esetén

A profilok lehetséges mechanizmusokat írnak le. A futó panel vizsgálatai döntik el, hogy azok ténylegesen használhatók-e.

<a id="standard-android"></a>

### Szabványos Android

Ezzel kezdd. Az irányítópult megjelenítése, a Panel Assistant párosítása, a szabványos Android-érzékelők, a fényerő, a hang, a navigáció és a helyi webes felület nem igényel root hozzáférést. Új profilhoz először igazold az eszköz azonosságát és a szabványos Android-funkciók működését. Emelt jogosultságú illesztőt ezután adj hozzá.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Gyártói root vagy a ha-paneld root segédszolgáltatása

A beépített illesztőprogram működő gyártói `su` hozzáférést vagy a ha-paneld külön telepített root segédszolgáltatását igényelheti. A követelmény megadása nem hozza létre a hozzáférést, nem telepíti a segédszolgáltatást, és nem bővíti az engedélyezett műveleteinek listáját. A segédszolgáltatás csak a belefordított, korlátozott műveleteket fogadja el, és hitelesíti a kapcsolat másik végpontját. A profil ezekhez ellenőrzött paramétereket adhat, parancsszöveget nem.

Pusztán a profil követelményei miatt ne javasold olyan eszköz rootolását, amelyet root hozzáférés nélkül szállítottak. Pontosan írd le, mely funkciók maradnak elérhetők. A hardveres részletekről lásd a [root hozzáférés](/hu/hardware/guides/root-access/) (angolul) útmutatót.

<a id="updating-an-installed-profile"></a>

## Telepített profil frissítése

A profil tartalmának és a dokumentum sémájának verziója külön célt szolgál. A profil verzióját akkor növeld, ha a hardverről szerzett ismeret vagy a működés megváltozik. A sémaverzió csak akkor változik, ha a ha-paneld módosítja a dokumentum nyelvét.

Frissítés mentése előtt hasonlítsd össze a jelöltet az aktív verzióval, és olvasd el a kompatibilitási jelentést. Az 1.1-es fejlesztői szerkesztőben megosztott profilnál még mentés előtt ellenőrizd a módosítást, mert a hozzárendelt panelek automatikusan átvehetik az új verziót. A ha-paneld frissítése használat előtt újraellenőrzi a telepített profilokat. A fájl nem aktiválható, ha újabb ha-paneld-alaprendszert, nem elérhető illesztőt vagy nem támogatott jövőbeli sémát igényel.

Az illesztés, az emelt jogosultságú illesztő, egy elérési út, firmware-változat, előírt csomagállapot, kiépítési eljárás vagy a ha-paneld által kezelt frissítőcsomag változását akkor is tekintsd működésbeli változásnak, ha kevés sor módosult a YAML-ban. Ismételd meg az érintett tesztelési szakaszokat, és növeld a profil verzióját.

<a id="next-steps"></a>

## További lépések

- [Profilformátum és kompatibilitás](/hu/reference/profiles/format/) (angolul)
- [Tesztelés és hibaelhárítás](/hu/reference/profiles/testing/) (angolul)
- [Profilok megosztása és beküldése](/hu/reference/profiles/sharing/) (angolul)
- [Az eszközprofilok felépítése](/hu/reference/profiles/architecture/) (angolul)
- [Biztonsági modell](/hu/reference/security/)
- [Panelhardver](/hu/hardware/)
