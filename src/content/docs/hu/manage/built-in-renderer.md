---
title: A beépített megjelenítő
description: A panelalkalmazás saját irányítópult-megjelenítőjének beállítása, az entitások szűrése és helyreállítás hiba esetén.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

A panelalkalmazás maga jeleníti meg a Home Assistant-irányítópultot, így nincs szükség külön irányítópult-alkalmazásra. Az irányított beállítás automatikusan ezt a beépített megjelenítőt választja.

<a id="setting-it-up"></a>

## Beállítás

Új vagy alaphelyzetbe állított panelen:

1. Válassza a **Beállítás** lehetőséget a panelen, vagy nyissa meg a beállítási oldalt laptopról vagy telefonról. Az alapértelmezett porton a cím `http://<panel>:8888/setup`.
2. Jelentkezzen be a Home Assistantba a panel képernyőjén, illetve laptopja vagy telefonja böngészőjében.
3. Válassza a fiók alapértelmezett beállítását, egy irányítópultot vagy annak egy adott fülét.
4. Ha a beállítás során a rendszer rákérdez az entitásszűrésre, válassza ki, hogy szeretné-e használni az [entitásszűrőt](#entity-filter).

Már beállított panelen:

1. A Home Assistantban a panel eszközoldalán válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg a **Beállítás** oldalt.
2. A **Home Assistant-kapcsolat** résznél adja meg a Home Assistant URL-jét, és válassza a **Bejelentkezés böngészőben** lehetőséget. Ez rootjog nélkül is működik.
3. Az **Irányítópult** kártyán jelenítse meg a speciális beállításokat.
4. Az **Irányítópult-alkalmazás** alatt válassza a **Beépített megjelenítő (Panel Assistant)** lehetőséget.

Ha az irányítópult mérete nem megfelelő, módosítsa a **Nagyítás (%)** speciális beállítást, amelynek alapértéke 100%, vagy tekintse meg a [kijelző méretezéséről szóló útmutatót](/hu/manage/display-sizing/).

Ha szeretné, hogy a panel visszatérjen a kezdő irányítópultra, amikor senki sem ér hozzá, a **Beépített megjelenítő** kártyán állítsa be a **Visszatérés a kezdőlapra tétlenség után (perc)** értékét. A `0` kikapcsolja ezt a funkciót. Az **Irányítópult** kártyán a **Kezdő irányítópult** beállítás adja meg, hová térjen vissza a panel.

<a id="show-a-page-you-built-yourself"></a>

## Saját készítésű oldal megjelenítése

A panel egy szokásos Home Assistant-irányítópulton belül is megjelenítheti a saját weboldaladat. Ehhez elég a Home Assistant beépített **Weboldal** kártyája, semmi mást nem kell telepítened.

1. Helyezd az oldalt a Home Assistant konfigurációs könyvtárának `www` mappájába, például `www/hallway.html` néven. Ha most hoztad létre a mappát, indítsd újra a Home Assistantot.
2. A Home Assistantban adj hozzá egy nézetet az egyik irányítópulthoz, és az **Elrendezés** beállításnál válaszd a **Panel (egy kártya)** lehetőséget.
3. Adj hozzá egy **Weboldal** kártyát, és címként add meg a `/local/hallway.html` útvonalat.
4. A panel konfigurációs oldalán a **Kezdő irányítópult** beállításnál válaszd ki ezt az irányítópultot. Szükség esetén az egyéni útvonal beállításával add meg a nézetét.

Az oldal kitölti az irányítópultot a Home Assistant felső sávja alatt, és a [panel értesítései](/hu/manage/notifications/) továbbra is megjelennek fölötte.

Bárki, aki eléri a Home Assistantodat, bejelentkezés nélkül megnyithatja a `www` mappában lévő fájlokat, ezért ne tegyél jelszavakat vagy hozzáférési tokeneket az oldalba. Ha az oldal az irányítópulton keresztül olvassa a Home Assistant entitásait, és az [entitásszűrő](#entity-filter) be van kapcsolva, rögzítsd ezeket az entitásokat.

<a id="entity-filter"></a>

## Entitásszűrő

A szűrővel a Home Assistant csak az irányítópulton használt entitásokat küldi el a panelnek. Általában ez hozza a [legnagyobb javulást egy lassú panelen](/hu/manage/performance/). Csak a beépített megjelenítővel működik.

A szűrő kihagyhat olyan entitásokat, amelyekre egyéni kártyáknak vagy sablonoknak szükségük van. Emiatt egyes kártyák eltűnhetnek vagy elavult adatokat mutathatnak. Ha ismét minden entitást szeretne megkapni, kapcsolja ki az **Entitásszűrés** beállítást a Beállítás oldalon, ha látható, majd töltse újra az irányítópultot. Ha a szűrőt a Panel Assistant 1.1 kezeli, inkább rögzítse a hiányzó entitást.

<a id="automatic-workflow"></a>

### Automatikus eljárás

1. A panel eszközoldalán válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg a **Beállítás** oldalt. A **Beépített megjelenítő** kártyán kapcsolja be az **Entitásszűrés** beállítást. Ha nem találja, kövesse alább a Panel Assistant 1.1-hez tartozó lépéseket.
2. Nyissa meg az **Entitások** lapot, és válassza az **Irányítópult beolvasása most** gombot. Ha nincs ilyen lap, kövesse ugyanezeket az 1.1-es verzióhoz tartozó lépéseket.
3. Nyissa meg sorra az irányítópult összes fülét, és használja a vezérlőket, a felugró ablakokat és a feltételesen megjelenő tartalmakat.
4. Nézze át az aktuális, a javasolt, valamint az elavult vagy túl sok frissítést küldő entitások listáját. Oldja meg az entitásszűrő ellenőrzései által a táblázatok fölött jelzett problémákat.
5. Keressen rá minden olyan entitásra, amelyet egyéni kártyák vagy sablonok közvetetten használnak, és válassza hozzá a **Rögzített** állapotot.
6. Ha az **Irányítópult beolvasása most** melletti gomb felirata **Automatikus frissítések engedélyezése** vagy **Szabálykészlet alkalmazása**, válassza ki, majd erősítse meg a műveletet. **A feliratkozás naprakész** felirat azt jelzi, hogy a szűrő már működik.
7. Próbálja ki az irányítópult minden fülét, és ha valami hiányzik, rögzítse a hozzá tartozó entitást. Az irányítópult minden módosítása után nézze át újra a listákat.

![A panel webes felületének Entitások lapja az entitásfeliratkozások szűrőjével, a jelenlegi feliratkozásokhoz tartozó entitásokkal és a javasolt entitásokkal](/screenshots/ui-entities-dark.png)

A Panel Assistant 1.1 az 1.1-es panelalkalmazással az **Entitásszűrés** bekapcsolása után átveheti a szűrő kezelését. Ekkor az **Entitások** lap és az **Entitásszűrés** beállítás eltűnik.

Az oldalsávon nyissa meg a **Panel Assistant** menüpontot, majd az **Összes panel → Entitásszűrő** részt, és válassza ki az irányítópultot. Ha egy kártya eltűnik vagy már nem frissül, [rögzítse ott az entitását](/hu/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Sablonok és kézi rögzítés

Rögzítsen minden entitást, amelyet egy sablon kártyaként ad vissza. A panel ezeket magától nem találja meg, és akkor sem adja hozzá őket, ha az entitásszűrő ellenőrzése után a folytatást választja. Azokat az entitásokat, amelyeket a sablon csak olvas, nem kell rögzíteni.

<a id="when-the-panel-holds-the-dashboard"></a>

### Amikor a panel vár az irányítópult megnyitásával

Amíg a szűrő nem áll készen, a panel várakozóképernyőt jeleníthet meg. Nagyjából 90 másodperc után szűrés nélkül megnyithatja az irányítópultot, miközben a háttérben továbbra is ellenőrzi a szűrőt.

A panel döntést kérhet Öntől. Figyelmen kívül hagyhatja az erre alkalmas szabályokat, és folytathatja a műveletet, kikapcsolhatja a szűrést, vagy áttekintheti a szabályokat. Az áttekintéshez válassza az **Entitásbeállítások megnyitása** lehetőséget, vagy nyissa meg egy másik eszközről a `http://<panel>:8888/entities` címet.

A figyelmen kívül hagyott szabályokat az Entitások oldalon újra engedélyezheti. A panelalkalmazás frissítése után a panel magától is figyelmen kívül hagyhat egyes szabályokat.

<a id="reset-learned-data"></a>

### A megtanult adatok visszaállítása

Ha a javaslatok félrevezetők, az Entitások oldalon válassza a **Tanult adatok visszaállítása** lehetőséget. Ezzel törli a kézi rögzítéseket és kizárásokat, a biztonsági ellenőrzések figyelmen kívül hagyásáról hozott döntéseket és mindent, amit a panel az irányítópultról megtanult. Az aktív szűrő megmarad.

<a id="startup-and-recovery"></a>

## Indítás és helyreállítás

Az irányítópult újratöltéséhez húzza le az ujját a képernyő legfelső szélétől. Az 1.0-s panelalkalmazásban a teljes újratöltéshez végezze el gyorsan kétszer a mozdulatot.

| Mit lát?                                                                                                       | Mi a teendő?                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Újracsatlakozás a Home Assistanthoz…**, vagy értesítés arról, hogy a Home Assistant leáll vagy nem érhető el | Várjon. A panel folyamatosan újrapróbálkozik.                                                                                                                                                        |
| Bejelentkezési utasítások                                                                                      | A Home Assistant elutasította a bejelentkezést. Kövesse az utasításokat.                                                                                                                             |
| **Frissíteni kell a Home Assistantot**                                                                         | Frissítse a Home Assistantot a 2026.4.2-es vagy újabb verzióra, majd válassza a **Próbálja újra** gombot.                                                                                            |
| **A panel webes megjelenítője túl régi**                                                                       | [Frissítse a WebView-t](/hu/hardware/guides/update-the-webview/). Ha az üzenet továbbra is látható, indítsa újra a panelt. A **Próbálja újra** gomb önmagában nem elég az új WebView felismeréséhez. |
| Az irányítópult helyett az adminisztrációs indítófelület                                                       | Az irányítópult oldala ismételten összeomlott. Lásd a [hibaelhárítást](/hu/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                      |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Az irányítópult megjelenése és az Android zárolása

Ezeket a vezérlőket a Beállítás oldal speciális beállításai között találja:

| Beállítás                                                            | Mit tesz?                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home Assistant-navigáció elrejtése (natív)** (alapból kikapcsolva) | Megkéri a Home Assistantot a saját navigációjának elrejtésére. Csak a beépített megjelenítőben érhető el. Nem zárolja az Androidot.                                                                                                                                                                                                                                                                        |
| **Android-rendszersávok elrejtése** (alapból bekapcsolva)            | Elrejti az Android állapot- és navigációs sávját. A sávokat a képernyő széléről indított húzással jelenítheti meg. Csak a beépített megjelenítőben érhető el. Nem akadályozza meg az alkalmazásból való kilépést.                                                                                                                                                                                          |
| **Android rögzítése az irányítópulthoz** (alapból kikapcsolva)       | Elrejti az Android rendszersávjait. Másik alkalmazás vagy a legutóbbi alkalmazások nézetének megnyitása után nagyjából három másodpercen belül visszatér az irányítópultra. [Rootjog és hálózati hibakeresés](/hu/hardware/guides/root-access/) szükséges hozzá. Rootjog nélkül nincs hatása. Elriaszthatja az alkalmi próbálkozókat, de egy elszánt felhasználóval szemben nem nyújt biztonsági védelmet. |

Csak akkor kapcsolja be a **Home Assistant-navigáció elrejtése (natív)** beállítást, ha a panelen már senkinek nincs szüksége erre a navigációra.

Az **Android rögzítése az irányítópulthoz** bekapcsolása előtt próbálja ki a feloldási módokat:

- a Beállítás oldalt;
- a Home Assistantban a panel eszközoldalán található **Android-irányítópult zárolása** kapcsolót, amely letiltva jön létre, ezért előbb engedélyezze;
- az `adb` használatát;
- a bal felső sarokban hét gyors koppintást, ami kikapcsolja a zárolást;
- az újraindítás utáni 60 másodperces zárolásmentes időszakot, mielőtt a zárolás újra életbe lép.

Az 1.1-es panelalkalmazással és integrációval az **Összes panel → Beállítások → Beépített megjelenítő** részben állíthatja be a közös értékeket. Ezek az irányítópult témájára, a tétlenség utáni visszatérésre, az Android-rendszersávokra és a Home Assistant-navigációra vonatkoznak. A panel megtarthatja a saját értékét.

<a id="gestures"></a>

## Gesztusok

A Panel Assistant 1.1-ben az 1.1-es panelalkalmazással az **Összes panel → Beállítások** alatti **Gesztusok** kártyán választhatja ki, melyik gesztus mit tegyen az összes panelen. Ha csak egy panel beállítását szeretné módosítani, a panel Beállítás oldalán, a **Gesztusok** kártyán válassza a **Beállítás ehhez a panelhez** lehetőséget.

Alapértelmezés szerint csak a felső szélről lefelé húzás vált ki műveletet. A következő gesztusokat állíthatja be:

- húzás lefelé a felső széltől vagy befelé a bal vagy jobb széltől;
- kétujjas húzás bármely irányba vagy kétujjas dupla koppintás;
- hosszú érintés bármelyik sarokban;
- integetés.

Gesztussal válthat az irányítópult nézetei között, megnyithat vagy újratölthet egy irányítópultot, vezérelheti a képernyőt vagy a fényerőt, illetve elindíthatja az Assistot. Fel- vagy lekapcsolhatja a panel területének világítását, Home Assistant-szkriptet vagy -automatizálást futtathat, illetve Gesztus eseményt küldhet.

Az alsó szélről felfelé húzás, a bal felső sarokban a hét koppintás és az érintéssel történő ébresztés nem módosítható.

<a id="theming"></a>

## Téma

A Beállítás oldalon, a **Beépített megjelenítő** alatt válassza ki az **Irányítópult témája** beállítás értékét:

- A **Home Assistant követése** (alapértelmezett) a Home Assistantra bízza a világos és a sötét mód közötti választást.
- A **Környezeti fényhez igazodó** mód a helyiség fényviszonyait követi. Ehhez be kell kapcsolni az automatikus fényerő-szabályozást. A váltáshoz egy teljes percnyi folyamatos világosság vagy sötétség szükséges.
- A **Sötét** és a **Világos** lehetőséggel rögzítheti a megjelenést.

A **Home Assistant követése** esetén a kiinduló mód az Android verziójától függ:

- **Android 13 és újabb:** azonnal követi a rendszerbeállítás változását.
- **Android 10–12:** az irányítópult betöltésekor veszi át a rendszerbeállítást.
- **Android 9 és régebbi:** a Beállítás oldalon, a **Kijelző** alatt található **Sötét mód** kapcsoló állását követi.

A Home Assistant továbbra is felülbírálhatja a panel választását, például egy olyan témával, amelynek csak egy módja van.

<a id="limits"></a>

## Korlátok

- **Home Assistant 2026.4.2 vagy újabb** szükséges hozzá.
- Olyan [naprakész Android System WebView](/hu/hardware/guides/update-the-webview/) szükséges hozzá, amely támogatja a WebMessage-figyelőt és a dokumentum betöltésének kezdetén futó szkripteket.
- Irányítópultonként egy Home Assistant-kiszolgálót jelenít meg.
- Nem fogadja a Companion alkalmazás androidos push-értesítéseit. Az 1.1-es panelalkalmazással és integrációval támogatja a [panelen megjelenő értesítési kártyákat](/hu/manage/notifications/).
- Nincs fájlválasztó, és az átküldéses lejátszás sem támogatott. Az irányítópulton lévő videók teljes képernyőn is lejátszhatók.
- A privát hitelesítésszolgáltatóval használt HTTPS akkor működik, ha telepíti a panelre a hitelesítésszolgáltató tanúsítványát.

Az [Assist hangvezérlés](/hu/manage/voice-assistant/) mikrofonos panelen bármelyik irányítópult-alkalmazással működik.

<a id="using-a-separate-dashboard-app-instead"></a>

## Külön irányítópult-alkalmazás használata

Használjon külön alkalmazást, ha több Home Assistant-kiszolgálóra vagy a Companion push-értesítéseire van szüksége.

1. Nyissa meg a Beállítás oldalt, és az **Irányítópult** kártyán jelenítse meg a speciális beállításokat.
2. Az **Irányítópult-alkalmazás** alatt válassza ki a másik telepített alkalmazást. A váltás azonnal megtörténik. Ne válassza az **Automatikus** lehetőséget, mert az mindig a beépített megjelenítőt használja, ha az készen áll.
