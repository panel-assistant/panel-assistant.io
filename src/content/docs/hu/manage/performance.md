---
title: Teljesítmény
description: Gyorsítsd fel a lassú fali panelt az entitások szűrésével, majd derítsd ki, mi lassú még.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ha lassú a panel, először kapcsold be az **Entitásszűrés** beállítást. A Home Assistant ezután csak azokat az entitásokat küldi a panelre, amelyekről megtanulta, hogy az irányítópult használja őket. Ha előbb mérni szeretnél, ugorj a [Derítsd ki, mi lassú még](#find-what-is-still-slow) részhez.

<a id="1-filter-the-entities"></a>

## 1. Szűrd az entitásokat

A szűrő csak a [beépített megjelenítővel](/hu/manage/built-in-renderer/) működik. Ha szükséged van a Companion Android push értesítéseire, tartsd meg a másik irányítópult-alkalmazást.

Az automatikus tanulás kihagyhat egy olyan entitást, amelyre egy egyéni kártyának vagy dinamikus sablonnak szüksége van. Ha emiatt a kártya nem frissül tovább vagy elérhetetlenként jelenik meg, [rögzítsd az entitását](#if-a-card-stops-updating). Ha több paneled van, kezdd egy olyannal, amely nélkül is boldogulsz.

A Home Assistantban a panel eszközoldalán válaszd az **Eszköz kezelőfelülete** lehetőséget, és keresd az **Entitások** lapot. Ha nincs ilyen lap, [a Panel Assistant 1.1 kezeli a szűrőt](#if-panel-assistant-manages-the-filter).

Ha van ilyen lap, kövesd az alábbi lépéseket. Ha a lap közben eltűnik, a Panel Assistant 1.1 átvette a szűrő kezelését, így a többi lépést hagyd ki.

1. Ha a panel másik irányítópult-alkalmazást használ, nyisd meg a **Beállítás** oldalt, és jelenítsd meg a speciális beállításokat az **Irányítópult** kártyán. Az **Irányítópult-alkalmazás** beállításnál válaszd a **Beépített megjelenítő (Panel Assistant)** lehetőséget.
2. A **Beállítás** oldal **Beépített megjelenítő** kártyáján kapcsold be az **Entitásszűrés** beállítást, és hagyd bekapcsolva.
3. Nyisd meg az **Entitások** lapot, és válaszd az **Irányítópult beolvasása most** lehetőséget. Ha a gomb felirata **Beolvasás…**, várd meg a beolvasás végét.
4. Nyisd meg az irányítópult összes lapját, és használd a vezérlőket, a felugró ablakokat és a feltételes tartalmakat.
5. Nézd át az aktuális, a javasolt, valamint az elavult vagy túl gyakran frissülő entitások listáját. Állítsd **Rögzített** állapotúra az összes olyan entitást, amelyre [egy egyéni kártyának vagy sablonnak szüksége van](/hu/manage/built-in-renderer/#templates-and-manual-pins), de kimaradt a listákból.
6. Oldd meg az entitásszűrő által a listák felett jelzett problémákat. Szűkítsd le a túl tág vagy dinamikus irányítópult-szabályt, vagy válassz ki egy lehetőséget, és fogadd el a figyelmeztetést.
7. Ha az **Irányítópult beolvasása most** melletti gomb felirata **Szabálykészlet alkalmazása** vagy **Automatikus frissítések engedélyezése**, válaszd ki, és erősítsd meg a választást. Ha a felirat **A feliratkozás naprakész**, a szűrő már működik.

<a id="if-a-card-stops-updating"></a>

### Ha egy kártya nem frissül tovább

Hagyd bekapcsolva a szűrőt. Keresd meg a kártya entitását az **Entitások** lapon, és állítsd **Rögzített** állapotúra. Ha nincs ilyen lap, [rögzítsd a Panel Assistantban](#if-panel-assistant-manages-the-filter).

Ha ismét az összes entitást szeretnéd megkapni, kapcsold ki az **Entitásszűrés** beállítást a **Beállítás** oldalon, ha látható, majd töltsd újra az irányítópultot. Ha a Panel Assistant 1.1 kezeli a szűrőt, inkább rögzítsd a hiányzó entitást.

Ha a listák már nem felelnek meg az irányítópultnak, [állítsd vissza a tanult adatokat](/hu/manage/built-in-renderer/#reset-learned-data). Ez a rögzítéseket is törli.

<a id="if-panel-assistant-manages-the-filter"></a>

### Ha a Panel Assistant kezeli a szűrőt

Ehhez a Panel Assistant 1.1 és az 1.1-es panelalkalmazás szükséges. A Panel Assistant csak az **Entitásszűrés** bekapcsolása után veszi át a szűrő kezelését. Ekkor eltűnik a panel saját **Entitások** lapja és **Entitásszűrés** beállítása.

1. Ha a panel **Beállítás** oldalán még látható az **Entitásszűrés** beállítás, és ki van kapcsolva, kapcsold be.
2. A Home Assistant oldalsávjában nyisd meg a **Panel Assistant** felületét, majd az **Összes panel → Entitásszűrő** menüpontot, és válaszd ki az irányítópultot.
3. Ha egy kártya nem frissül tovább, itt rögzítsd az entitását. A módosítás az adott irányítópultot használó összes panelre eljut, ami néhány percig is eltarthat.

<a id="2-lighten-the-dashboard"></a>

## 2. Egyszerűsítsd az irányítópultot

- A zsúfolt irányítópultot oszd célzott nézetekre, és távolítsd el azokat a kártyákat, amelyekre a panelnek soha nincs szüksége.
- A folyamatosan animációkat lejátszó vagy sok JavaScript-kódot futtató egyéni kártyák helyett használj inkább beépített kártyákat.
- Teszteld külön a kamera- és grafikonos kártyákat. Ezek működő szűrő mellett is lassúak lehetnek.
- Egyszerűsítsd azokat a nézeteket, amelyek sokkal lassabbak a többinél. A panel eszközoldalán az **Irányítópult újratöltése** átmeneti megoldást nyújt.

<a id="3-slow-down-noisy-entities"></a>

## 3. Csökkentsd a gyakran változó entitások frissítési gyakoriságát

A szűrő nem csökkenti az irányítópulton megjelenő entitások frissítési gyakoriságát. A teljesítménymérők, a Bluetooth-távolságérzékelők és a gyorsan változó sablonok nagyon gyakran frissülhetnek.

Csökkentsd a frissítési gyakoriságot, ahol az integráció ezt lehetővé teszi. Használd az ESPHome throttle és delta szűrőit, a Zigbee jelentési időközeit, a `scan_interval` beállítást vagy a ritkább sablonfrissítést. Mielőtt további változtatásokat végeznél, ellenőrizd, hogy az automatizálások és az előzménynézetek továbbra is működnek-e.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Igazítsd az irányítópultot a hardverhez

A PX30 és RK3566 panelek jól kezelhetnek egy célzott irányítópultot, de általában csak 2 GB RAM-juk van. Kerüld a nagy kamerastreameket, a bonyolult animációkat és a nagyon nagy előzménygrafikonokat. A [hardveroldalak](/hu/hardware/) összehasonlítják a támogatott paneleket.

<a id="find-what-is-still-slow"></a>

## Derítsd ki, mi lassú még

Válaszd az **Eszköz kezelőfelülete** lehetőséget, majd nyisd meg a panelalkalmazás **Irányítópult** lapját. Minden módosítás előtt és után nagyjából ugyanannyi ideig használd az irányítópult ugyanazon nézetét. Ezután hasonlítsd össze a mért értékeket.

Amint a Panel Assistant 1.1 kezeli a panelt, mindig az **Eszköz kezelőfelülete** lehetőséget használd. A panel saját címén az alábbi lista első három tétele csak akkor mutat élő adatokat, ha a **REST API** be van kapcsolva.

- **Az irányítópult válaszideje**: betöltési idő, váratlan újratöltések és érintési késleltetés, ahol elérhetők a WebView-mérések.
- **Home Assistant-állapotfolyam**: a másodpercenkénti frissítések és az entitások száma. A legnagyobb forgalmú entitások közül legfeljebb hármat is megjeleníthet.
- **Teljesítmény** és **A legtöbb erőforrást használó folyamatok**: a CPU, a RAM, a hőmérséklet és a legaktívabb folyamatok, ahol ezek az adatok elérhetők.
- **Kamerastream**, a kamerát elérhetővé tevő paneleken: a nézők száma, a bitráta és a képkockasebesség.

Külön irányítópult-alkalmazás esetén a panelalkalmazás nem tudja mérni az érintési késleltetést. A megjelenítő processzorhasználatát és az Android megjelenítési adatait csak root hozzáféréssel vagy a segédprogram segítségével mutatja meg.

A beépített megjelenítő használatakor **Az irányítópult válaszideje** kártyán a **Valószínű ok** sor megnevezi az okot és jelzi a becslés bizonyosságát, ha valamelyik ok egyértelműen kiemelkedik.

| Tünet                                                                                                                           | Valószínű ok                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Későn érzékelt érintések vagy akadozó görgetés ha másodpercenként sok frissítés érkezik                                         | Nagy entitásforgalom, esetenként erőforrás-igényes kártyákkal együtt             |
| Későn érzékelt érintések vagy akadozó görgetés kevés frissítés mellett                                                          | Erőforrás-igényes kártyák                                                        |
| Az egyik nézet sokkal rosszabbul működik a többinél                                                                             | Erőforrás-igényes kártyák, kamerák vagy előzménygrafikonok                       |
| A nézet kiürül, vagy a megjelenítő ismételten újratöltődik                                                                      | Memóriaterhelés a WebView-ban vagy a megjelenítő hibája                          |
| Leállnak az entitásfrissítések, majd hirtelen egyszerre megérkeznek                                                             | Megszakadt kapcsolat, vagy a megjelenítő nem tud lépést tartani a frissítésekkel |
| Egy gyári NSPanel Pro a rendszerindítás után nagyjából tíz órával lelassul, és a `guard_process.sh` egy processzormagot használ | [A Zigbee-felügyelő hibája](#nspanel-pro-check-the-zigbee-watchdog)              |

Ha az irányítópult túlterhelése miatt a mért értékek nem változnak tovább, [mérj számítógépről](/hu/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Ha az ok továbbra sem világos, másold a **Képességek** kártyán található **Diagnosztikai jelentés** (`/diag`) tartalmát egy hibajelentésbe.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: ellenőrizd a Zigbee-felügyelőt

A régebbi gyári Sonoff NSPanel Pro firmware-ekben hibás lehet a gyártó `guard_process.sh` szkriptje. Az egyébként tétlen panelen a következő jelekre figyelj:

- A `guard_process.sh` az egyik processzormagot tartósan közel 100%-ban használja, és a folyamat memóriahasználata jóval a szokásos körülbelül 9 MB fölé nő.
- A `zgateway` hiányzik vagy már nem áll helyre, így a Zigbee elérhetetlenné válik.
- Az újraindítás segít, de nagyjából tíz óra elteltével visszatér a terhelés.

A hibás szkript öt másodpercenként futtatja az `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` parancsot.

Egy [közösségi vizsgálat](https://github.com/panel-assistant/android/issues/34) a gyári 3.8.0 firmware-t futtató NSPanel Pro 120 készüléken megerősítette a hibát.

Az 1.x és 3.x közötti más firmware-verziók is érintettek lehetnek, de ezt még nem erősítették meg. A 4.0.12 és 4.6.0 firmware közösségi vizsgálata során nem találták meg a hibát.

A panel [Zigbee-állapotérzékelője](/hu/hardware/panels/sonoff/#zigbee-gateway) pontosan erre a sorra figyelmeztet.

:::caution
A hivatkozott hibajegyben a bejelentő olyan kerülő megoldást adott meg, amely root hozzáféréssel és ADB-vel módosítja a gyártó szkriptjét. A projekt fejlesztői ezt még nem ellenőrizték függetlenül. Csak akkor alkalmazd, ha a fenti sor változatlan formában pontosan egyszer szerepel a szkriptben.
:::

Ha úgy döntesz, hogy kijavítod a szkriptet:

1. Először ellenőrizd a biztonsági másolatot, és győződj meg róla, hogy nem üres. Ha az egyezés eltér a várttól, állj meg, mielőtt bármit módosítanál.
2. Őrizd meg a fájl tulajdonosát, csoportját, jogosultságait és SELinux-metaadatait.
3. Ha az újraindítás vagy az ellenőrzés sikertelen, állítsd vissza az eredeti állapotot.
4. Csatold ismét csak olvashatóként a `/vendor` partíciót.
5. Ellenőrizd a `zgateway` folyamatot és annak elérhetőségét a Home Assistantban.

A `/vendor` partíciót felülíró firmware-frissítés eltávolítja a javítást. A hiba csak akkor tér vissza, ha az új firmware továbbra is tartalmazza ezt a sort.

<a id="remote-webview-debugging"></a>

## Távoli WebView-hibakeresés

A **Távoli WebView-hibakeresés** kártyát csak az oldal forrásának vizsgálatára használd. A hálózati közvetítőnek root hozzáférésre van szüksége. Bármelyik típusú irányítópultot használod, ha végeztél, nyomd meg a **Leállítás** gombot a kártyán.

Külön irányítópult-alkalmazás esetén előbb abban az alkalmazásban kapcsold be a WebView távoli hibakeresését, majd indítsd újra az irányítópultot.

A beépített megjelenítő esetén a közvetítőhöz be kell kapcsolni a **Hálózati ADB** beállítást. Amíg be van kapcsolva, a hálózatodon bárki átveheti a panel irányítását.

1. A panel **Beállítás** oldalán kapcsold be a **Hálózati ADB** beállítást a **Rendszer** speciális beállításai között.
2. Indítsd újra a panelt.
3. Ha végeztél, kapcsold ki újra a **Hálózati ADB** beállítást.
