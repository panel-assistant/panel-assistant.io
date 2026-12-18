---
title: A beépített megjelenítő
description: Így jeleníti meg a panelalkalmazás a Home Assistant-irányítópultot, áll helyre hiba után, és szűri a kapott entitásokat.
---

A panelalkalmazás saját WebView-jában jeleníti meg a Home Assistant-irányítópultot. Az alkalmazás újraindítása után így gyorsan visszatérhet az irányítópultra. Újranyithatja azt az irányítópultot, amelyet a Home Assistant legutóbb ellenőrzött ugyanahhoz a kiszolgálóhoz, fiókhoz és kezdő irányítópult-beállításhoz, közben pedig a háttérben lekéri az aktuális listát. Ha a Home Assistant jelzi, hogy törölték az irányítópultot vagy megváltozott a fiók alapértelmezése, a panel az aktuális választásra vált.

Az irányítópult futása közben a panelalkalmazás érzékeli, ha elakad a kapcsolat, felszabadíthatja a WebView-ban felgyűlt memóriát, és korlátozhatja a megjelenítő összeomlásainak hatását. A beépített kapcsolat teszi lehetővé az irányítópult entitásainak szűrését is. A panelen továbbra is egyetlen alkalmazást kell telepíteni és frissíteni.

Az irányítópulthoz a beépített megjelenítő ajánlott, az irányított beállítás is ezt választja. Külön irányítópult-alkalmazás is használható, ha például több Home Assistant-kiszolgálóra vagy a Companion alkalmazás Androidos push-értesítéseire van szükség (lásd a [Korlátok](#limits) részt). Az Assist hangvezérlés mindkét megoldással használható. Mikrofonos panelen a panel saját [hangasszisztense](/hu/manage/voice-assistant/) biztosítja.

<a id="startup-and-recovery"></a>

## Indítás és helyreállítás

A megjelenítő a Home Assistant dokumentált `?external_auth=1` interfészét használja, így a panelalkalmazás tudja, mikor csatlakozott az irányítópult. A megjelenítő:

- Az alkalmazás újraindítása után újranyitja a legutóbb ellenőrzött irányítópultot, miközben a háttérben frissíti a Home Assistant irányítópult-listáját. Előtte rövid kompatibilitási ellenőrzést futtat. A megjegyzett irányítópult a Home Assistant-kiszolgálóhoz, a fiókhoz és a beállított irányítópulthoz tartozik. A panel a külön kiválasztott irányítópultot vagy fület használja, ha az elérhető.
- Kikapcsolt képernyőnél szünetelteti az irányítópultot, és felébresztéskor folytatja. Ha az oldal a képernyő kikapcsolásakor még töltődik, a szüneteltetés előtt rövid ideig tovább fut.
- Újratölti az irányítópultot, ha megnyílt, de nem csatlakozott. Többszöri sikertelenség után hosszabb idő telik el a próbálkozások között, és böngészőhibalap helyett az **Újracsatlakozás a Home Assistanthoz…** képernyő jelenik meg.
- Növekvő időközönként újra lefuttatja azokat az ellenőrzéseket, amelyek később még sikerülhetnek. Ha a bejelentkezést végleg elutasítják, az újrapróbálkozás leáll, és a böngészős bejelentkezés útmutatója jelenik meg. Nem támogatott Home Assistant-verzió vagy inkompatibilis WebView esetén megnevezi a szükséges frissítést, és megvárja a telepítését.
- Kikapcsolt képernyőnél észrevétlen újratöltéssel szabadítja fel a felgyűlt memóriát.
- Korlátozza a megjelenítő összeomlásainak hatását és gyakoriságát. Ha egy oldal újra és újra összeomlik, a panel visszatér az adminisztrációs indítófelületre, és leállítja az ismételt újraindítást.
- Natív értesítést jelenít meg a panelen, amikor a Home Assistant bejelenti a leállását, vagy elérhetetlenné válik. Csak akkor tünteti el az értesítést, amikor meggyőződött arról, hogy a Home Assistant ismét működik.

Az alapértelmezett kézmozdulattal frissítéshez húzza le az ujját a képernyő legfelső szélétől. Teljes újratöltéshez ismételje meg gyorsan a mozdulatot. A megjelenítőn beállítható az üresjárat utáni visszatérés a kezdő irányítópultra és a kameraképek automatikus lejátszása. Támogatja a felhasználó által telepített privát hitelesítésszolgáltatóval használt HTTPS-t is. Az **Android-rendszersávok elrejtése** beállítással az irányítópult kitölti a képernyőt. A sávokat a képernyő széléről indított húzással jelenítheti meg újra. Az alkalmazás szoftveres navigációs sávját használó paneleken az **Irányítópult** újratöltés nélkül előtérbe hozza a megjelenítőt, az **Újratöltés** pedig külön helyreállítási művelet.

A Panel Assistant 1.1-ben az 1.1-es panelalkalmazással az **Összes panel → Beállítások** alatti **Gesztusok** kártyán választható ki, melyik gesztus mit tegyen az összes panelen. Beállítható a húzás lefelé a felső széltől, befelé a bal vagy jobb széltől, két ujjal bármely irányba, valamint a kétujjas dupla koppintás, a hosszú érintés valamelyik sarokban és az integetés. Választható művelet például a visszalépés, az előző vagy következő irányítópultnézetre váltás, irányítópult megnyitása, újratöltés, a képernyő ébresztése vagy kikapcsolása, a fényerő módosítása és az Assist indítása. További műveletek a Home Assistantban futnak. Ezekkel fel- vagy lekapcsolható a panel területének világítása, szkript vagy automatizálás futtatható, illetve **Gesztus** esemény küldhető. A Panel Assistant átadja a panel nevét és területét, így ugyanaz a beállítás minden helyiségben működik. A Home Assistantban futó művelethez rendelt gesztust a panel **Gesztus** eseményentitása is jelzi, így automatizálás reagálhat rá. Alapból csak a felső szélről lefelé húzás végez műveletet. A panel **Beállítás** oldalán, a **Gesztusok ezen a panelen** részben bármelyik gesztushoz helyi művelet rendelhető. A többi az **Összes panel** beállítását követi. Az alsó szélről felfelé húzás, a bal felső sarokban a hét koppintás és az érintéssel történő ébresztés minden panelen változatlanul működik.

A **Nagyítás (%)** adja meg, milyen méretben rajzolja ki a megjelenítő az irányítópultot. Az alapérték 100%. A megjelenítő a Home Assistant oldalsávjához hozzáadja az **App beállításai** menüpontot, amely megnyitja a panel beállítási oldalát. Első futáskor elrejti a rögzített oldalsávot, és tétlenség közben is fenntartja a kapcsolatot. Az oldalsáv később megnyitható, és az alapbeállítások módosíthatók. A külön **Home Assistant-navigáció elrejtése (natív)** beállítás a Home Assistant felületét kéri meg a navigáció elrejtésére, amíg a natív kioszkmód aktív. Ha csak az irányítópult mérete nem megfelelő, lásd a [kijelző méretezését](/hu/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Követelmények és kompatibilitás

A beépített megjelenítőhöz mindkettő szükséges:

- **Home Assistant 2026.4.2 vagy újabb**.
- Olyan Android System WebView, amely támogatja a WebMessage-figyelőt és a dokumentum betöltésének kezdetén futó szkripteket, amelyeket a Home Assistant natív gazdainterfésze használ.

Általában elég a naprakész Android System WebView. A panelalkalmazás ellenőrzi a WebView képességeit és a Home Assistant verzióját, mielőtt betölti az irányítópultot. Ha a Home Assistant átmenetileg elérhetetlen, az alkalmazás használhatja az ugyanazon a Home Assistant-címen korábban ellenőrzött kompatibilis verzióadatot.

Ha a panelen a **Frissíteni kell a Home Assistantot** üzenet jelenik meg, frissítse a Home Assistantot, majd válassza a **Próbálja újra** gombot. Ebben az esetben a kiszolgálón szükséges a frissítés. Az 1.0.7-es alkalmazás angol felületén az üzenet **Home Assistant upgrade required**, a gomb pedig **Retry**.

Ha a **This panel’s web viewer is too old** üzenet jelenik meg, kövesse a [WebView frissítési útmutatóját](/hu/hardware/guides/update-the-webview/). A Home Assistantból indított panelalkalmazás-frissítés is telepíthet ellenőrzött, kompatibilis WebView-t, ha a panel ezt lehetővé teszi. A többi panelhez használja az útmutatóban leírt módszert. Frissítés után válassza a **Próbálja újra** gombot.

A beépített megjelenítő sikertelen kompatibilitási ellenőrzés esetén is ugyanazt az elkülönített hidat használja. Ha a Home Assistant nem frissíthető, segíthet egy másik irányítópult-alkalmazás. Az ugyanazt a rendszer-WebView-t használó alkalmazások továbbra is annak képességeitől függenek.

<a id="setting-it-up"></a>

## Beállítás

Új vagy alaphelyzetbe állított panelen válassza a **Beállítás** lehetőséget magán a panelen, vagy nyissa meg a beállítási oldalt laptopról vagy telefonról, például az alapértelmezett porton a `http://<panel>:8888/setup` címen. Az irányított beállítás kiválasztja a beépített megjelenítőt, végigvezeti a Home Assistant-bejelentkezésen, és lehetőséget ad a fiók alapértelmezésének, egy irányítópultnak vagy egy adott fülnek a kiválasztására. A helyi entitásszűrési vezérlőkkel rendelkező paneleken az első betöltés előtt a szűrésre is rákérdez. A jóváhagyás a rendszergazda böngészőjében történik, így a panelen nem kell megadni a bejelentkezési adatokat.

Már beállított panelnél a Home Assistant eszközoldalán válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg a **Beállítás** oldalt. A **Home Assistant-kapcsolat** résznél adja meg a Home Assistant URL-jét, és válassza a **Bejelentkezés böngészőben** lehetőséget. Az **Irányítópult-alkalmazás** alatt válassza a **Beépített megjelenítő (Panel Assistant)** lehetőséget.

Az 1.0.7-es alkalmazás angol felületén új panelen a **Set up** lehetőséget keresse. A már beállított panelen a megfelelő útvonalak **Configure → Home Assistant connection → Browser sign-in**, majd **Dashboard app → Built-in renderer (Panel Assistant)**.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Az irányítópult megjelenése és az Android zárolása

A **Beállítás** oldal speciális beállításai között három független vezérlőt talál, mindegyiket más feladatra.

| Beállítás                                                            | Mit módosít?                                                                                                                                                                                                                                                                                                                                         | Mit hagy meg?                                                                                                                                                                                                                   |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home Assistant-navigáció elrejtése (natív)** (alapból kikapcsolva) | A csatlakozás után megkéri a Home Assistant felületét a saját navigációjának elrejtésére. Csak a beépített megjelenítőben érhető el.                                                                                                                                                                                                                 | Az Androidot, az Android-rendszersávokat és az irányítópult CSS-ét érintetlenül hagyja. Ha a Home Assistant elutasítja vagy nem támogatja a kérést, az irányítópult változatlan marad.                                          |
| **Android-rendszersávok elrejtése** (alapból bekapcsolva)            | Elrejti az Android állapot- és navigációs sávját, hogy az irányítópult kitöltse a képernyőt. A sávok a képernyő széléről indított húzással újra megjeleníthetők. Csak a beépített megjelenítőben érhető el.                                                                                                                                          | Az alkalmazásból továbbra is ki lehet lépni, a Home Assistant saját menüi és navigációja pedig megmaradnak.                                                                                                                     |
| **Android rögzítése az irányítópulthoz** (alapból kikapcsolva)       | Ha rendelkezésre áll rootjog és hálózati hibakeresés, elrejti az Android rendszersávjait. Másik alkalmazás vagy a legutóbbi alkalmazások nézetének megnyitása után nagyjából három másodpercen belül visszatér a kiválasztott irányítópultra. Ez elriaszthatja az alkalmi próbálkozókat, de egy elszánt felhasználóval szemben nem biztonsági határ. | Az irányítópult megjelenését változatlanul hagyja. Rootjog nélkül nincs hatása. Újraindítás után 60 másodpercig nincs zárolás, hogy szükség esetén helyre lehessen állítani a panelt. Ezután újra életbe lép a mentett zárolás. |

Ha egyszerűbb irányítópultot szeretne, és a panelen már senkinek nincs szüksége a Home Assistant navigációjára, kapcsolja be a **Home Assistant-navigáció elrejtése (natív)** beállítást. Az **Android-rendszersávok elrejtése** alapból be van kapcsolva. Az **Android rögzítése az irányítópulthoz** csak akkor hasznos, ha az alkalmazásból való alkalmi kilépést szeretné megnehezíteni. Bekapcsolás előtt próbálja ki a feloldási módokat: a Beállítás oldalt, a Home Assistant-kapcsolót, az `adb` használatát, a bal felső sarok gyors, hétszeri megérintését és az újraindítás utáni zárolás nélküli időszakot.

Az 1.1-es panelalkalmazással és integrációval a Panel Assistant **Összes panel → Beállítások → Beépített megjelenítő** részében állíthatja be a közös irányítópulttémát, a tétlenség utáni visszatérést, az Android-rendszersávokat és a Home Assistant-navigációt. A panel bármelyik beállításhoz megtarthat saját értéket, és később visszaállíthatja a közös értéket. A Panel Assistant 1.1-ben az **Android-rendszersávok elrejtése** beállítási entitásként is megjelenik a panel Home Assistant-eszközoldalán. Az entitás letiltva jön létre.

<a id="entity-filter"></a>

## Entitásszűrő

:::caution
Az automatikus tanulás nem tudja ellenőrizni az egyéni kártyák vagy dinamikus sablonok összes függőségét. Hiányos entitáskészlet esetén egyes kártyák eltűnhetnek vagy elavult adatokat mutathatnak. Az irányítópult módosítása után ellenőrizze a megtanult készletet, és legyen kéznél a szűrés kikapcsolásának módja.
:::

A szűrő csak a beépített megjelenítőre érvényes. A felület Home Assistant-feliratkozását módosítja, így a Home Assistant még a szerializálás és a panelre küldés előtt szűri az állapotokat. Más irányítópult-alkalmazás működését ez nem érinti. A [Teljesítmény](/hu/manage/performance/) oldalon olvashat arról, miért általában ez hozza a legnagyobb javulást egy lassú panelen.

<a id="automatic-workflow"></a>

### Automatikus eljárás

Az entitásszűrést helyben kezelő paneleken kövesse ezeket a lépéseket. Az 1.0.7-es alkalmazás angol felületén a **Configure → Dashboard → Entity filtering**, majd az **Entities → Scan dashboard now** útvonalat és az **Apply policy set** gombot keresse.

1. A Home Assistantban a panel eszközoldalán válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg a **Beállítás → Irányítópult** részt. Válassza a **Beépített megjelenítő (Panel Assistant)** lehetőséget, és kapcsolja be az **Entitásszűrés** beállítást.
2. Nyissa meg az **Entitások** lapot, és válassza az **Irányítópult beolvasása most** gombot.
3. Látogassa végig az irányítópult füleit, és használja a vezérlőket, a felugró ablakokat és a feltételesen megjelenő tartalmakat. Így a panel működés közben figyelheti meg a függőségeiket.
4. Nézze át az aktuális, javasolt és kizárt entitások listáját. Rögzítse az egyéni kártyák vagy sablonok által közvetetten használt entitásokat, és rendezze a táblázatok fölött jelzett szűrési problémákat.
5. Ha elkészült a javasolt készlet, válassza a **Szabály szerinti készlet alkalmazása** gombot. A panel jóváhagyás előtt megmutatja a régi és az új entitásszámot, majd a szűrt feliratkozással újratölti az irányítópultot.

![A panel webes felületének Entitások lapja az entitásfeliratkozás szűrőjével, az aktuálisan feliratkozott és a javasolt entitásokkal](/screenshots/ui-entities-dark.png)

Az **Entitások** oldalon látható, hogy a panel miért találta meg az egyes entitásokat, és melyeket rögzítette vagy zárta ki kézzel. A felismert, sok entitásra kiterjedő vagy dinamikus szabályok addig maradnak láthatók, amíg javítja őket vagy dönt a folytatásról. A panel nem ismer fel minden viselkedést, ezért a szűrés bekapcsolása után próbálja ki az irányítópult minden fülét. Ha valami hiányzik, kapcsolja ki az **Entitásszűrés** beállítást a **Beállítás** oldalon, és töltse újra az irányítópultot, mielőtt átdolgozza a javasolt készletet.

<a id="when-the-panel-holds-the-dashboard"></a>

### Amikor a panel vár az irányítópult megnyitásával

Ha az automatikus szűrés be van kapcsolva, és a szűrő még nem készült el, a beépített megjelenítő natív várakozóképernyőt mutathat az irányítópult megnyitása előtt. Ha a várakozás nagyjából 90 másodperc után is tart, a megjelenítő szűrés nélkül megnyithatja az irányítópultot, miközben a háttérben továbbra is ellenőrzi a szűrőt. A Home Assistant bejelentkezési és kompatibilitási követelményei továbbra is érvényesek. A helyi szűrést használó paneleken az első, befejezetlen vagy sikertelen beolvasást növekvő időközönként megismétli. Ha a Home Assistant elutasítja a panel hitelesítő adatait, megjelennek a bejelentkezési utasítások. Ha a beolvasás nem behatárolható szabályt talál, például stratégia által generált irányítópultot vagy korlátlan kiválasztót, a panel felajánlhatja az erre alkalmas szabályok figyelmen kívül hagyását és a folytatást, a szűrés kikapcsolását vagy a szabályok áttekintését az **Entitások** oldalon. A panelen és a hálózat bármely eszközén dönthet. A Home Assistantban az eszközoldalon válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg az **Entitások** oldalt. Az alapértelmezett porton a cím például `http://<panel>:8888/entities`. A várakozóképernyő is megmutatja a címet.

Amíg a beolvasás döntésre vár, a panel kerüli a katalógus ismételt átvizsgálását. Öt perc elteltével ellenőrzi először, változott-e az irányítópult, majd legfeljebb egy órára növeli az ellenőrzések közötti időt. Újra beolvashatja az irányítópultot, ha annak konfigurációja, a fiók alapértelmezése vagy a panel Home Assistant-beállításai megváltoznak, illetve ha döntést hoz.

A panelalkalmazás frissítése miatt szükség lehet egy már szűrt irányítópult újbóli beolvasására. Ha a beolvasás figyelmen kívül hagyható szabályokat talál, a panel megjelölheti őket, és újra szűrve jelenítheti meg az irányítópultot, feltéve, hogy a korábban elfogadott készlet minden entitása megmarad, és nincs több blokkoló szabály. A figyelmen kívül hagyott szabályok továbbra is láthatók az **Entitások** oldalon, és ott újra engedélyezhetők. Ez a helyreállítás csak a frissítés által megkövetelt beolvasásra érvényes. A figyelmen kívül nem hagyható szabályok, például egy túl nagy és ezért nem elemezhető irányítópult esetén, továbbra is kiválthatják a fent leírt várakozást.

<a id="templates-and-manual-pins"></a>

### Sablonok és kézi rögzítés

A panelalkalmazás nem futtatja a Home Assistant-kiszolgálón feldolgozott irányítópultsablonokat, így nem tudhatja és nem is próbálja meg kitalálni, mely entitásokat adják vissza. Az alkalmazás kétféleképpen kezeli a sablonok által érintett entitásokat.

Azokkal az entitásokkal, amelyeket egy sablon csak **olvas**, például feltételben ellenőrzi az állapotukat, nincs teendő. A Home Assistant dolgozza fel a sablont, és a szűrőtől független feliratkozáson keresztül küldi el az eredményt a panelnek. Ezeknek az entitásoknak nem kell szerepelniük az **Entitások** oldal listáiban. Hozzáadásuk fölöslegesen növelné a feliratkozás méretét.

A sablon által **visszaadott** entitásokból kártyák lesznek az irányítópulton. A kártyák a szűrt feliratkozáson keresztül olvassák az állapotukat, így ezeknek az entitásoknak szerepelniük kell a készletben. A panel a sablon futtatása nélkül nem találhatja meg őket. Ha az entitásfelderítés ellenőrzése után a folytatást választja, a hiányzó entitások továbbra is kimaradnak, viszont a többi entitás automatikus frissítése folytatódhat.

Entitás hozzáadásához írja be nevének vagy azonosítójának egy részét az **Entitások** oldal tetején lévő keresőbe. A keresés a panelre szinkronizált Home Assistant-katalógust nézi át, beleértve a még fel nem derített entitásokat is, és megmutatja, hány találat szerepel az egyes táblázatokban. A szükséges entitásoknál válassza a **Rögzített** állapotot. A kézi rögzítés az eltávolításáig megmarad, az irányítópult váltása és az újbóli beolvasás után is.

<a id="reset-learned-data"></a>

### A megtanult adatok visszaállítása

Az **Entitások** oldalon válassza a **Tanult adatok visszaállítása** lehetőséget, ha az irányítópultról korábban gyűjtött adatok vagy régi kézi döntések miatt a javasolt készlet már félrevezető. A jóváhagyás törli az irányítópulthoz tanult entitástagságot és bizonyítékait, a kézi rögzítéseket és kizárásokat, valamint a biztonsági ellenőrzések figyelmen kívül hagyásáról hozott döntéseket. Megmarad a bizonyítottan működő aktív szűrő és a javasolt entitások neveihez használt Home Assistant-katalógus. Ha a tanulás be van kapcsolva, új beolvasás indul. A visszaállítás tehát újraépíti a javasolt készletet anélkül, hogy azonnal az összes Home Assistant-állapotra bővítené a feliratkozást.

<a id="theming"></a>

## Téma

A **Beállítás → Beépített megjelenítő** oldalon az **Irányítópult témája** beállítás adja meg, mi döntsön a világos és a sötét mód között.

- A **Home Assistant követése** (alapértelmezett) a Home Assistantra bízza a választást. A panel csak a kiinduló módot adja meg. Android 13-tól azonnal követi a rendszerbeállítás változását. Android 10–12 alatt az irányítópult betöltésekor veszi át a rendszerbeállítást. Android 9-en és korábbi verziókon a **Beállítás → Kijelző** alatt található **Sötét mód** kapcsoló adja meg a kiinduló módot. A Home Assistantban választott téma elsőbbséget élvez.
- A **Környezeti fényhez igazodó** a helyiség fényviszonyainak automatikus fényerőhöz használt modellje alapján választ világos vagy sötét módot. Az automatikus fényerőnek bekapcsolva kell lennie. Használható mérések hiányában a Home Assistant beállítását követi. Váltáshoz egy teljes percnyi folyamatos világosság vagy sötétség szükséges.
- A **Sötét** és a **Világos** lehetőséggel a panel választ módot. Ez akkor hasznos, ha a falra szerelt panelen állandó megjelenést szeretne.

A mód rögzítése a világos vagy sötét módot állítja be, miközben a kiválasztott téma neve és az egyéni színbeállítások megmaradnak. Ha visszavált a **Home Assistant követése** lehetőségre, a korábbi mód tér vissza. Ha korábban nem volt kiválasztott mód, az automatikus beállítás lép életbe. A panelen rögzített mód nem kerül a Home Assistant-fiókba.

Az egyetlen módot meghatározó Home Assistant-téma továbbra is megszabhatja a megjelenést. Ha a Home Assistant felülbírálja a panel által kért módot, ezt a panel webes felületén a **Futásidejű diagnosztika** kártya jelzi. A `/diag` jelentés `[renderer]` sorában ilyenkor `theme_overridden=true` szerepel.

A panel webes felülete ettől független. Mindig annak a böngészőnek a beállítását követi, amelyben megnyitja.

<a id="using-a-separate-dashboard-app-instead"></a>

## Külön irányítópult-alkalmazás használata

Ha a panelen a [Korlátok](#limits) részben felsorolt lehetőségek valamelyikére van szükség, nyissa meg a **Beállítás** oldalt, és az **Irányítópult-alkalmazás** beállításnál válassza ki a másik telepített alkalmazást. A váltáshoz mentse a módosítást. Közvetlenül az alkalmazást válassza ki, mert az **automatikus** beállítás mindig a beépített megjelenítőt használja, ha az készen áll.

<a id="limits"></a>

## Korlátok

- **Irányítópultonként egy Home Assistant-kiszolgáló.** A beépített megjelenítő nem fogadja a Companion alkalmazás Androidos push-értesítéseit. Az 1.1-es panelalkalmazással és integrációval támogatja a [panelen megjelenő értesítési kártyákat](/hu/manage/notifications/), amelyekhez a támogatott paneleken helyi hangjelzés is elérhető. Több kiszolgálóhoz vagy a Companion push-értesítéseihez olyan külön irányítópult-alkalmazást használjon, amely támogatja ezeket. Mikrofonos panelen a panel saját [hangasszisztense](/hu/manage/voice-assistant/) biztosítja az Assist hangvezérlést, az aktív irányítópult-alkalmazástól függetlenül.
- **Fájlválasztó és átküldéses lejátszás nélkül.** Az irányítópulton lévő videók teljes képernyőn is lejátszhatók.
- A Home Assistant felületének megjelenítéséhez továbbra is **kompatibilis rendszer-WebView** szükséges. Elavult WebView esetén a webes felület figyelmeztetést jelenít meg. A frissítéshez kövesse a [paneljéhez tartozó módszert](/hu/hardware/guides/update-the-webview/).
- A böngészős bejelentkezés és a speciális, felügyelet nélküli telepítés rootjog nélkül is működik.
