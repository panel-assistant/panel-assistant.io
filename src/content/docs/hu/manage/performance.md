---
title: Teljesítmény
description: Miért lehet lassú fali panelen a telefonon jól működő irányítópult, mit érdemes megmérni, és mely változtatások segítenek a legtöbbet.
---

Egy kedvező árú androidos fali panel akkor is reagálhat lassan, görgethet akadozva, mutathat üres képernyőt vagy hagyhatja abba a frissítést, ha ugyanaz az irányítópult telefonon vagy számítógépen jól működik. Mielőtt a panel cseréjére gondolnál, kezdd a Home Assistant által a panelre küldött munkával, majd mérd meg, mekkora terhelés és milyen hardverkorlát marad az irányítópulton.

:::tip
Gyakori ok az irányítópultra érkező Home Assistant-entitásállapotok és -frissítések mennyisége. [A gyorsulási verseny](/hu/manage/drag-race/) (angolul) két, egymás mellett videóra vett, azonos panelt hasonlít össze eltérő megjelenítőkkel, WebView-motorokkal és entitásfeliratkozásokkal. Egy nagy rendszerben egy szerény teljesítményű panel több ezer olyan entitást is feldolgozhat, amelyet sosem jelenít meg. Ha a [beépített megjelenítőt](/hu/manage/built-in-renderer/) használod, először az entitásszűrést próbáld ki.
:::

<a id="measure-before-changing-anything"></a>

## Először mérj, aztán változtass

Az eszköz Home Assistant-oldalán az **Eszköz kezelőfelülete** gomb általában a Panel Assistant oldalsávjában nyitja meg a panelt. Ha közvetlenül eléred a panelt, a webes felületét a beállított címen is megnyithatod (az alapértelmezett porttal például `http://<panel-ip>:8888/`). Nyisd meg a panelalkalmazás **Irányítópult** lapját, és minden módosítás előtt és után megközelítőleg ugyanannyi ideig rögzíts adatot ugyanarról az irányítópult-nézetről. Az 1.0.7-es panelalkalmazás angol felületén a lap neve **Dashboard**.

- **Az irányítópult válaszideje**: az interaktívvá válásig eltelt idő és a megjelenítő váratlan újratöltései. Ahol vannak WebView-mérések, az érintés mért késleltetése, a leglassabb mért interakció bemeneti, kezelési és megjelenítési ideje, valamint a főszál blokkolása is látható.
- **Home Assistant-állapotfolyam**: a másodpercenkénti állapotfrissítések, a tömörítetlen JSON-adatok adatsebessége, a kezdetben betöltött állapotok száma és a főszál késleltetésének mintavételes becslése. Ha az automatikus entitástanulás entitásonként is gyűjtött forgalmi adatokat, a kártya megmutatja annak a legfeljebb három entitásnak a nevét, amelytől nagyjából az elmúlt egy órában a legtöbb állapotadat érkezett, valamint az ugyanerre az időszakra eső frissítésszámukat.
- **Teljesítmény** és **Legerőforrás-igényesebb folyamatok**: a CPU, a RAM, a GPU, az órajel, a hőmérséklet és a legaktívabb folyamatok, a panelen elérhető adatoktól függően.
- **Kamerastream**, a kamerát elérhetővé tevő paneleken: a munkamenetet nyitva tartó feliratkozók, a használt kódoló, a kért és a tényleges képkockasebesség egymás mellett, valamint a tényleges bitráta a kódoló korlátja mellett. Ha a képkockasebesség jóval a kért érték alatt marad, a kártya jelzi az eltérést, de nem állapít meg okot. Gyenge megvilágításnál a rögzítés üteme, a kódolás módja vagy a videohardver más feladatokkal megosztott használata egyaránt okozhatja. A kért érték nem csökken észrevétlenül. Ha a munkamenet nem tudja biztosítani a stream által kért képkockasebességet, a kártya a kérést a kódolónak átadott érték mellett mutatja. A kártyán nincs CPU-adat, mert a hardveres kódolás a kodek hardverét, a képösszeállítást végző kompozitort és az alkalmazást is igénybe veszi, így a kamera terhelése nem rendelhető egyetlen folyamathoz. A panel teljes terhelését a **Teljesítmény** és a **Legerőforrás-igényesebb folyamatok** kártyán nézd meg.
- **Entitások** lap, ahol elérhetők helyi entitásszűrési vezérlők: a beépített megjelenítő aktuális feliratkozásai, az automatikus tanulás eredménye és az irányítópult azon szabályai, amelyekről még dönteni kell.
- Diagnosztikai jelentés (`/diag`): hibajelentésbe másolható, ha az ok továbbra sem világos.

A beépített megjelenítő közvetlenül gyűjti ezeket a böngészőméréseket, root hozzáférés és WebView-hibakeresés nélkül. Külön irányítópult-alkalmazás esetén a panelalkalmazás root hozzáféréssel vagy a segédprogram segítségével meg tudja mutatni a megjelenítő processzorhasználatát és az androidos renderelési adatokat. A másik alkalmazás tényleges interakciós késleltetését nem tudja mérni.

Az állapotesemények főszálmutatója azt becsüli, mennyi idő telik el a releváns Home Assistant-üzenetet fogadó figyelő és egy későbbi feladatra ütemezett visszahívás között. Ebbe beleszámíthat a panelalkalmazás megfigyelője, más eseménykezelők, a mikrofeladatok és a visszahívásig tartó várakozás is. Az adatsebesség a megfigyelt WebSocket-üzenetek tömörítetlen JSON-adatait méri.

Az egy időtengelyre igazított grafikonon keresd az együttjárásokat. Ha a kiugró interakciós késések sűrű állapotforgalommal és az állapotesemények miatti főszálterheléssel esnek egybe, az állapotfolyam mérete lehet az ok. Ha visszafogott forgalomnál lassú az eseménykezelés, az irányítópult JavaScript-kódját vizsgáld. Hosszú megjelenítési késés és lassan kirajzolt képkockák esetén az elrendezés, az animáció, a kamera vagy a médialejátszás okozhat terhelést. A megjelenítő ismétlődő újratöltése memóriagondra vagy a megjelenítő instabilitására utal. Olvasd együtt a méréseket: egyetlen pillanatnyi CPU-érték önmagában kevés az ok megállapításához.

A **Valószínű ok** sor óvatosan alkalmazza ezeket a szabályokat és jelzi a becslés bizonyosságát. Azt is jelzi, ha az adatok alapján nincs egyértelműen meghatározó ok.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Szűrt és szűretlen működés összehasonlítása a panelen kívülről

Ha a szűretlen irányítópult túlterheli a saját WebView-ját, az oldalon megjelenő értékek leállhatnak. Ha közreműködőként a panelen kívülről mérve szeretnéd egymás mellett rögzíteni a két állapotot, használd a [fejlesztői környezet](/hu/reference/development-environment/#measuring-dashboard-performance-from-a-computer) (angolul) oldalán ismertetett adatgyűjtő szkriptet.

<a id="optional-remote-webview-debugging"></a>

### Opcionális távoli WebView-hibakeresés

A beépített teljesítménykártyákhoz nem kell DevTools. A **Távoli WebView-hibakeresés** kártyát csak akkor használd, ha részletesen meg kell vizsgálnod az oldal forrását.

Külön irányítópult-alkalmazás esetén előbb abban az alkalmazásban kapcsold be a WebView távoli hibakeresését, majd indítsd újra az irányítópultot. Enélkül a közvetítő nem találja meg az alkalmazás WebView-ját. A hálózati közvetítőnek root hozzáférésre van szüksége.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### A gyári NSPanel Pro Zigbee-felügyelő hibájának kizárása

A régebbi gyári Sonoff NSPanel Pro firmware-ben a rekurzív `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` értékadás miatt maga a gyártói `guard_process.sh` válhat a teljesítménygond okává. Egy [közösségi vizsgálat](https://github.com/panel-assistant/android/issues/34) a gyári 3.8.0 firmware-t futtató NSPanel Pro 120 készüléken megerősítette a hibát. A bejelentő mind a 16 paneljén tapasztalta. A szkript öt másodpercenként a változó elejére fűzi a saját könyvtárát. Nagyjából tíz óra után a környezeti karakterlánc túllépi a Linux egyetlen karakterláncra vonatkozó programindítási korlátját. A külső parancsok ekkor `E2BIG` hibával leállnak, a `sleep` már nem lassítja a ciklust, a felügyelő pedig teljesen lefoglalhat egy processzormagot. Ekkor az is előfordulhat, hogy egy leállt `zgateway` folyamatot nem tud újraindítani, így a Zigbee elérhetetlenné válik. Az 1.x és 3.x közötti firmware-verziók is érintettek lehetnek, ha ugyanaz a sor szerepel bennük. Ezt független vizsgálat még nem erősítette meg.

Erre figyelj, ha az egyébként tétlen, gyári NSPanel Pro panel ismétlődő rendszerterhelést jelez:

- A `guard_process.sh` az egyik processzormagot tartósan közel 100%-ban használja, és a folyamat mérete jóval a normális, körülbelül 9 MB fölé nő.
- A `zgateway` hiányzik vagy nem áll helyre.
- Az újraindítás segít, de nagyjából tíz óra elteltével visszatér a terhelés.

Az újraindítás egy időre visszaállítja a növekvő környezeti változót. A hivatkozott hibajegyben a bejelentő root hozzáférést és ADB-t használó kerülőutat adott meg, amelyet a projekt függetlenül még nem ellenőrzött. Csak akkor alkalmazd, ha pontosan ez a rekurzív értékadás pontosan egyszer szerepel a gyártó szkriptjében. Bármilyen javítás előtt ellenőrizd, hogy van tartalommal rendelkező biztonsági másolat, és őrizd meg a tulajdonost, a jogosultságokat és a SELinux-metaadatokat. Váratlan egyezés esetén állj meg, még mielőtt bármit módosítanál. A változtatás után állítsd vissza az eredeti állapotot, ha az újraindítás vagy az ellenőrzés sikertelen, csatold ismét csak olvashatóként a `/vendor` partíciót, és ellenőrizd a `zgateway` folyamatot és annak Home Assistant-beli elérhetőségét. A `/vendor` partíciót felülíró firmware-frissítés eltávolítja a helyi javítást. A hiba csak akkor tér vissza, ha az új firmware továbbra is tartalmazza az értékadást. A 4.0.12 és 4.6.0 firmware közösségi vizsgálata során nem találták meg.

Ettől eltérő eset, amikor a stabilan futó `zgateway` folyamatosan próbálkozik a nem válaszoló rádióval és közben lefoglalja a processzort. A panel Zigbee-állapotérzékelője külön mutatja a felügyelő és az átjáró CPU-használatát, a hálózathoz csatlakozásra utaló adatokat és az újraindítási előzményeket. Az érzékelő jelzi a pontos rekurzív értékadást anélkül, hogy átírná a gyártó szkriptjeit. A 15 perces türelmi idő után az alkalmazás megpróbálhat beavatkozni, ha az átjáró futtatására van beállítva, felismeri annak elrendezését, és ismeri a csatlakozási állapotát. Ha az átjáró nem csatlakozott a hálózathoz, öt egymást követő, egy processzormag 50%-a fölötti felügyelő- vagy átjáróhasználati minta indítja el a kísérletet. A minták általában percenként készülnek. Csatlakozott Zigbee-router esetén a tartósan magas CPU-használat önmagában csak figyelmeztetést vált ki. Az átjáró ismételt újraindulása csatlakozott átjáró esetén is kiválthat beavatkozást. Az érzékelő közli, hogy sikerült-e korlátozni a hibát.

<a id="fixes-in-order-of-impact"></a>

## Javítások a várható hatás sorrendjében

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Szűrd a beépített megjelenítő entitásfeliratkozását

A Home Assistant felülete általában feliratkozik az összes olyan entitás állapotára, amelyet a bejelentkezett felhasználó láthat. A panelnek akkor is fogadnia és feldolgoznia kell ezeket, ha az irányítópult csak néhányat használ. A beépített megjelenítő hozzáadhatja a feliratkozáshoz az irányítópulthoz megtanult entitáskészletet, így a Home Assistant még az adatok szerializálása és küldése előtt megszűri a folyamot. A panel a szokásos hitelesített Home Assistant-kapcsolatot használja, proxy vagy további kiszolgáló nélkül.

Az entitásszűrő csak a beépített megjelenítőre vonatkozik. A helyi entitásszűrési vezérlőket kínáló paneleken az irányított beállítás az irányítópult első betöltése előtt rákérdez a bekapcsolására. Már beállított, ezeket a vezérlőket továbbra is kínáló panelen:

Az 1.0.7-es alkalmazás angol felületén a **Configure → Dashboard → Entity filtering**, majd az **Entities → Scan dashboard now** útvonalat keresd. A visszaállítási lehetőség neve **Reset learned data**.

1. Nyisd meg a panel **Beállítás** oldalát, és keresd meg az **Irányítópult** szakaszt. Az **Irányítópult-alkalmazás** beállításnál válaszd a **Beépített megjelenítő (Panel Assistant)** lehetőséget, és kapcsold be az **Entitásszűrés** beállítást.
2. Nyisd meg az **Entitások** lapot, és válaszd az **Irányítópult beolvasása most** lehetőséget.
3. Nyisd meg az irányítópult összes lapját, és használd a vezérlőket, a felugró ablakokat és a feltételes tartalmakat, hogy a futás közben felmerülő függőségek is megfigyelhetők legyenek.
4. Nézd át az aktuális, a javasolt és a kizárt entitásokat. Rögzíts mindent, amire egy egyéni kártyának vagy sablonnak közvetve szüksége van.
5. Rendezd az entitásszűrő ellenőrzéseinek megállapításait. Amikor lehet, szűkítsd le a túl tág vagy dinamikus irányítópult-szabályt. Egyébként hozz tudatos döntést, és fogadd el a panel figyelmeztetését.
6. Alkalmazd a készletet, várd meg az irányítópult újratöltését, majd hasonlítsd össze ugyanazokat a nézeteket az **Irányítópult** lap teljesítménykártyáin.

Az automatikus tanulással nem lehet igazolni egy egyéni kártya vagy dinamikus sablon összes függőségét. A hiányzó entitás miatt egy kártya elavult állapotot mutathat vagy elérhetetlenné válhat. Először olyan panelen ellenőrizd az eredményt, amelyre nem kell támaszkodnod, és addig hagyd kikapcsolva a szűrést, amíg a javasolt készlet elfogadhatónak nem látszik. A szűretlen feliratkozáshoz bármikor visszatérhetsz. Kapcsold ki az **Entitásszűrés** beállítást, majd töltsd újra az irányítópultot.

Ha a korábban megtanult adatok vagy kézi döntések már nem írják le az irányítópultot, válaszd a **Tanult adatok visszaállítása** lehetőséget az **Entitások** oldalon. A megerősítés után törli a megtanult tagságot, a rögzítéseket, a kizárásokat és a biztonsági figyelmeztetések figyelmen kívül hagyására vonatkozó döntéseket, megőrzi a működő aktív szűrőt, és új beolvasást indít. A javasolt készlet újraépítése alatt az aktív szűrő marad a tartalék.

A Panel Assistant 1.1 integráció azon fejlesztői buildjeiben, amelyekben elérhető az **Összes panel → Entitásszűrő**, ott nézheted át az irányítópultra vonatkozó megállapításokat és mentheted a döntéseket a szerverre. Az ott mentett döntés nem módosítja a panel aktív szűrőjét.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Egyszerűsítsd az irányítópultot

- A zsúfolt irányítópultot oszd célzott nézetekre, és ne tölts be olyan kártyákat, amelyekre a panelnek nincs szüksége.
- Használj inkább beépített kártyát, ha az egyéni kártya állandóan animál, nagy dokumentumfát épít, vagy gyakran futtat JavaScript-kódot.
- Figyeld az interakciók feldolgozását, a hosszú animációs képkockákat és a megjelenítő újratöltéseit. Ha egy nézet messze a legterhelőbb, egyszerűsítsd, vagy átmeneti megoldásként használd a panel újratöltő gombját, amíg meg nem találod az erőforrás-igényes kártyát. Ha a beépített újratöltési entitás elérhető a Home Assistantban, az azonosítója például `button.<panel>_reload` lehet.
- Teszteld külön a kamera- és grafikonos kártyákat. A dekódolásuk, előzmény-lekérdezéseik és megjelenítésük működő entitásszűrés mellett is jelenthetik a terhelés nagy részét.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Csökkentsd a fölösleges frissítéseket a forrásnál

Az entitásszűrés megóvja a panelt a meg nem jelenített entitások terhelésétől. Egy szükséges entitás feldolgozási költsége ettől nem csökken. Ha az irányítópult tényleg megjelenít teljesítménymérőt, Bluetooth-távolságérzékelőt, gyorsan változó sablont vagy túl sűrűn frissülő diagnosztikai entitást, csökkentsd a frissítési gyakoriságot a forrásnál, ha az integráció megengedi. Ez az egész Home Assistant-rendszerben csökkentheti a Recorder és az adatbázis terhelését.

Használhatók például az ESPHome gyakoriságkorlátozó és delta szűrői, a Zigbee jelentési időközei, az integráció `scan_interval` beállításai és a ritkább sablonfrissítések. Mielőtt mindenhol érvényesítenéd a változtatást, ellenőrizd, hogy az automatizálások és az előzménynézetek továbbra is megfelelően használhatók-e.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Igazítsd az irányítópultot a hardverhez

A PX30 és RK3566 panelek jól kezelhetnek egy célzott irányítópultot, de az egyszálas teljesítményük korlátozott, és általában csak 2 GB RAM-juk van. Az entitásszűrés megszünteti az állapotokkal kapcsolatos fölösleges munkát, de egy túl nagy kamerastream, bonyolult animáció vagy nagyon nagy előzménygrafikon továbbra is erőforrást igényel. A panel logikai kijelzőméretéhez tervezz, és a kezdőlap mellett teszteld a legterhelőbb nézetet is. A [hardveroldalak](/hu/hardware/) (angolul) összehasonlítják a támogatott paneleket.

<a id="checklist"></a>

## Ellenőrzőlista

- [ ] A megjelenítő kielégíti az irányítópult igényeit, beleértve szükség esetén az androidos Companion push értesítéseit
- [ ] A helyi szűrést kínáló paneleken be van kapcsolva az automatikus entitásszűrés, megtörtént a beolvasás és ellenőrzés, és a készletet kifejezetten alkalmaztad
- [ ] A tanulás során minden irányítópult-lapot, felugró ablakot és feltételes útvonalat használtál
- [ ] Az egyéni kártyák és sablonok függőségeit rögzítetted vagy más módon figyelembe vetted
- [ ] Az entitásszűrő ellenőrzéseinek megállapításairól tudatosan döntöttél
- [ ] Szűrés előtt és után ugyanazokat a nézeteket hasonlítottad össze az **Irányítópult** lap teljesítménykártyáin
- [ ] Ha az oldal szűrés nélkül megakad, mindkét futás adatait begyűjtötted és ellenőrizted a mérőszkripttel
- [ ] Az erőforrás-igényes kártyákat, kamerastreameket és grafikonokat külön tesztelted
- [ ] A szükséges, sűrűn frissülő entitásokat a forrásnál hangoltad, ahol ez indokolt
- [ ] A gyári NSPanel Pro Zigbee-rendszerben ellenőrizted a `guard_process.sh` folyamatot
- [ ] Kipróbáltad az újratöltést, valamint a szűrő kikapcsolását, ahol vannak helyi vezérlők

<a id="reference"></a>

## Háttérinformáció

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Miért lassíthatja a panelt egy nagy Home Assistant-rendszer?

A Home Assistant felülete WebSocket-feliratkozást tart fenn a felhasználó számára elérhető entitások aktuális állapotára és minden későbbi frissítésére. Szűkített entitáskészlet nélkül a megjelenítő sokkal több adatot kap, mint amennyit egy célzott fali irányítópult felhasznál. A JavaScript főszálának fel kell dolgoznia az üzeneteket, frissítenie a felület állapotmodelljét, és meg kell állapítania, változott-e bármi a látható részen.

A kedvező árú panelek erre különösen érzékenyek, mert a JavaScript, az elrendezés és a kirajzolás nagyrészt a megjelenítő egyetlen szálától függ. A további processzormagok más feladatoknak segítenek, ez a késés azonban megmarad. A WebView memóriahasználatának növekedésével a kevés RAM miatt egyre zavaróbbá válik a nem használt memória felszabadítása.

<a id="common-symptoms"></a>

### Gyakori tünetek

| Tünet                                                                                                                                | Valószínű ok                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Későn érzékelt érintések, lassú navigáció vagy akadozó görgetés                                                                      | Nagy entitásforgalom vagy erőforrás-igényes kártyák miatti terhelés a megjelenítő főszálán, esetleg mindkettő |
| Az egyik irányítópult-nézet sokkal rosszabbul működik a többinél                                                                     | Erőforrás-igényes kártyák, kameradekódolás, előzményadatok vagy nagy dokumentumfa az adott nézeten            |
| Az egész nézet kiürül, miközben a környező kezelőfelület látható marad                                                               | Memóriaterhelés a WebView-ban vagy a megjelenítő hibája                                                       |
| Az irányítópult működése napok alatt fokozatosan romlik                                                                              | Növekvő memóriahasználat, töredezettség vagy egy kártyán felhalmozódó feladatok                               |
| Leállnak az entitásfrissítések, majd hirtelen egyszerre megérkeznek                                                                  | WebSocket-kimaradás, újracsatlakozás vagy a terheléssel lépést tartani képtelen megjelenítő                   |
| Hasonló panelek eltérően működnek                                                                                                    | Eltérő irányítópult-tartalom, entitásfeliratkozás, WebView-verzió, üzemidő vagy hőmérséklet                   |
| Egy gyári NSPanel Pro a rendszerindítás után nagyjából tíz órával akadozni kezd, és a `guard_process.sh` egy processzormagot használ | A gyártói Zigbee-felügyelő rekurzív értékadása, amely `E2BIG` hibához vezet                                   |

A szemétgyűjtés időnként szünetelteti a JavaScript futását, hogy felszabadítsa a már nem használt memóriát. A memóriakorlát közelében a szünetek hosszabbá és gyakoribbá válnak, ezért a megjelenítés akkor is akadozhat, ha az Android-folyamat nem omlott össze.
