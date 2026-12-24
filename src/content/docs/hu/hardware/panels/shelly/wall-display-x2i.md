---
title: Shelly Wall Display X2i
description: A Shelly Wall Display X2i hardveradatai fizikai készüléken mérve. A Jenna kódnevű, 6,9 hüvelykes RK3326-S panel Android 11-et futtat.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 hüvelyk, 1440 × 720
support: Teljes
root: 'Nem kell rootjog; a beállításhoz USB-hibakeresés szükséges, amelynek feloldása firmware-függő'
webview_ships_with: 'Chromium 131.0.6778.200 a 2.5.4 firmware-en'
webview_can_reach: 'Chromium 131 – a 2.8.5 előtti mérések szerint csak gyártói szolgáltató; újabb Shelly-aláírású szolgáltató nem volt elérhető. A 2.8.5 felhasználó által választható WebView-t ad hozzá; szolgáltatóit ezen az X2i-n nem ellenőrizték. A Chromium 131 már nem kap upstream Chromium-biztonsági javításokat'
released: '2025-12 (becslés)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Ne frissítsd a Shelly Wall Display X2i panelt a 2.8.6-os vagy 2.8.7-es firmware-re, amíg a kompatibilitásukat nem igazolták.** A 2.8.6-os firmware megszünteti az eszköztulajdonosi zárolás modellfüggő kivételét, és az `ACTION_PREFERRED_ACTIVITY_CHANGED` eseményt figyelő mechanizmust vezet be. Valahányszor fut a Stargate fő tevékenysége vagy megváltozik a HOME alkalmazás, a figyelő mechanizmus eszköztulajdonosi jogosultsággal, feltétel nélkül visszaállítja a Shelly Stargate alkalmazásindítóját tartósan előnyben részesített HOME alkalmazásként. A 2.8.7-es firmware megtartja ezt a zárolást. A 2.8.6-os firmware eltávolítja az **Összes frissítés eltávolítása** menüpontot is. A frissítést ezért a beállításokból nem lehet visszavonni. Lásd a [termékcsalád firmware-figyelmeztetését](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ez az egyetlen Shelly Wall Display, amelyet valódi hardveren megvizsgáltunk.** A korábbi mérések egyetlen kereskedelmi készülékről származnak, gyári 2.5.4, majd 2.7.4 firmware-rel. Az 1.0 kiadás fejlesztése során azóta egyes műveleteket 2.8.2, 2.8.3, 2.8.4 és 2.8.5 verzión is ellenőriztünk; korlátaikat a [firmware-rész](#firmware-and-why-the-shipped-version-matters) rögzíti. A specifikációs táblázat e méréseket a Shelly saját termékadataival vegyíti. Az X2i-n megismert Shelly-firmware-viselkedés az [X1i](/hu/hardware/panels/shelly/wall-display-x1i/) és [XL](/hu/hardware/panels/shelly/wall-display-xl/) támogatását is alakítja, amint azt a [termékcsalád oldala](/hu/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) ismerteti; az itt szereplő hardveradatok kizárólag az X2i-re vonatkoznak.
:::

A **Jenna** firmware-kódnevű Wall Display X2i 6,9 hüvelykes, 1440×720 felbontású panel Rockchip RK3326 processzorral (négy Cortex-A35 mag), Android 11-gyel és arm64-v8a ABI-val. A Shelly specifikációja RK3326-S változatot nevez meg; maga a chip csak az RK3326 családot jelenti, ami ezzel összhangban áll. Az X1i, XL, Maverick és Dayna mellett a modern **WallDisplayV2** OTA-ágon van, és hozzáfér a beépített AppStore-hoz.

A Panel Assistant szokásos Android-alkalmazásként fut rajta. **A megmért beállítás és a mindennapi vezérlések rootjog nélkül működnek**: telepítés, saját engedélyek megadása, érzékelők, fényerő, kezdőképernyő átvétele, valamint a képernyő teljes kikapcsolása és felébresztése. A [2.8.2 fejlesztői ellenőrzések](#firmware-and-why-the-shipped-version-matters) csak az ott felsorolt műveletekre terjednek ki. A rootjog néhány privilegizált extrát adna, amelyeket az [Amit ez a firmware nem biztosít](#what-this-firmware-does-not-have) rész sorol fel. Emiatt az X2i az itt dokumentált legkevésbé korlátozó Shelly Wall Display, és az egyetlen, amelyhez igazolt telepítési mód van.

<span id="also-sold-as"></span>

## Más néven is kapható

Shelly Wall Display X2i, Jenna firmware-kódnév.

|            |                                                                                                                                                                                                                                                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | A Shelly specifikációja szerint RK3326-S; a chip az RK3326 családot jelenti, négy Cortex-A35 maggal                                                                                                                                                                                                                                    |
| Kijelző    | **1440×720**, 6,9 hüvelyk, 240 dpi                                                                                                                                                                                                                                                                                                     |
| Android    | 11 (API 30), arm64-v8a, `user` build                                                                                                                                                                                                                                                                                                   |
| WebView    | Gyárilag Chromium **131.0.6778.200**, a Panel Assistant minimuma fölött; 2.8.5 előtt csak gyártói szolgáltató, újabb Shelly-aláírású szolgáltató nélkül; a Shelly által 2.8.5-ben bevezetett választható WebView-megvalósításokat ezen az X2i-n nem ellenőrizték. A Chromium 131 már nem kap upstream Chromium-biztonsági javításokat. |
| Érzékelők  | Közelség és környezeti fény, mindkettő szokásos, engedélyt nem igénylő Android-érzékelő; **nincs hőmérséklet- vagy páratartalom-érzékelő**                                                                                                                                                                                             |
| Mikrofon   | Beépített; az ébresztőszó és hangparancsok a panel közelében működnek, a szoba túloldaláról gyenge a vétel                                                                                                                                                                                                                             |
| Relé       | Cserélhető alap: alapból 1 kimenet, választható 2 kimenetes alap. Rootjog nélküli kapcsolás igazolt; a közvetlen Panel Assistant-vezérlés a panelalkalmazás 1.0.1 verziójától érhető el; lásd [Relék](#relays).                                                                                                                        |
| Root       | Nem szükséges. A beállítás USB-hibakeresést használ; lásd a firmware-függő [fejlesztőimód-feloldást](#unlocking-developer-mode).                                                                                                                                                                                                       |
| Megjelenés | Körülbelül 2025. december (becslés); a Shelly 2025. december 22. körül csendben vezette be Európában az X2i-t ([megjelenési beszámoló, Notebookcheck, 2025. december](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)).                                                       |

<span id="unlocking-developer-mode"></span>

## A fejlesztői mód feloldása

Az alábbi rejtett feloldást korábbi firmware-t, köztük 2.5.4-et futtató X2i-n igazolták. Elérhetősége firmware-függő: egy [2.8.4-ről szóló tulajdonosi beszámoló](https://github.com/RapierXbox/ShellyElevate/issues/125) szerint az Eszköz névjegye lépéssor már nem nyitja meg a fejlesztői módot. Ez a beszámoló nem igazolja a végleges eltávolítást vagy minden modell viselkedését. Ha nem érhető el, telepítés előtt kérd el a Shellytől a pontos modelledhez és firmware-edhez támogatott fejlesztőimód-eljárást.

Az igazolt firmware-en nyisd meg a **<span lang="en">Settings → General → About Device</span>** oldalt, és érintsd meg a két sor jobb oldalán látható **értékeket** ebben a sorrendben:

> **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">Hardware Revision:</span>**

![Az X2i About Device képernyője. A Hardware Information kártyán a sorozatszám, eszközazonosító, numerikus eszközazonosító és hardverrevízió látható; az első három érték ezen a képen kitakarva szerepel. Az alatta lévő Software Information kártya FW Version, FW Date, WebView és WebView Version sorokat tartalmaz. A felső kártya Hardware Revision és az alsó kártya FW Version sorában a jobb oldali értéket folytonos, a bal oldali feliratot szaggatott vonal keretezi. A kártyák alatt hibajelentési kapcsoló és frissítéskereső gomb van.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Érintsd meg a folytonos vonallal keretezett két értéket. Ha semmi sem nyílik meg, ismételd meg ugyanezt a sorozatot a szaggatott vonallal keretezett két feliraton.** Két X2i panelen oldottuk fel a fejlesztői módot. Az egyik csak az értékek, a másik csak a feliratok megérintésére reagált. Mindkettőn a 2.5.4-es firmware futott, és nem tudjuk, mi okozza az eltérést.

A <span lang="en">„Hardware Information”</span> és <span lang="en">„Software Information”</span> kártyacímek megérintésekor nem történik semmi. A helyes érintési célpontok nem garantálják, hogy a feloldás a te firmware-eden is elérhető.

A képernyő néhány másodperc tétlenség után visszatér a kezdőnézethez, ezért egyenletes ütemben érints, és ne állj meg ellenőrizni az egyes érintések között.

A megmért korábbi firmware-en ezután megjelentek a Fejlesztői beállítások és az USB-hibakeresés a Beállításokban. USB-A–USB-C kábellel a panel csatlakozott az adb-hez, és **a képernyőn nem kellett jóváhagyási párbeszédet elfogadni**. Ezek a megfigyelések nem igazolják ugyanezt a beállítási viselkedést későbbi firmware-en.

Nem ismert olyan módszer, amellyel az X2i-n számítógép nélkül bekapcsolható a hálózati ADB. Ezért ha az USB-hibakeresés elérhető, telepíts USB-n a [böngészős telepítővel](/hu/install/install-over-usb/).

:::caution
Az USB-C–USB-C kábel **nem** táplálja a panelt, és nem is teszi felismerhetővé. Az USB-port hagyományos gazdagépi tápellátásra van bekötve, így az USB-C-forrás nem kapcsolja be a tápját. Használj USB-A–USB-C kábelt, ahogy a Shelly dokumentációja is előírja.

**Nem csak a kábel típusa számít, és ezen könnyen elmegy egy délután.** Egy kábel tökéletesen táplálhatja a panelt úgy, hogy adatot mégsem visz; a képernyő mindkét esetben világít. Itt öt kábelt kellett kipróbálni. Lásd a termékcsalád [Panel csatlakoztatása számítógéphez](/hu/hardware/panels/shelly/#connecting-a-panel-to-a-computer) részét.

Azt is vedd figyelembe, hogy **USB-táplálás közben a relék kapcsai nem működnek**. A relék viselkedése csak a tápegységalapon keresztül hálózati feszültségről működő panelen ellenőrizhető.
:::

<span id="installing-panel-assistant"></span>

## A Panel Assistant telepítése

A [böngészős telepítő](/hu/install/install-over-usb/) gyári készüléken, USB-n, rootjog nélkül sikeresen lefutott: telepítette az alkalmazást és megadta minden szükséges engedélyét, köztük az akadálymentesítési, rendszerbeállítás-módosítási és fedvényhozzáférést. Innentől a Panel Assistant 1.0 befejezi az X2i beállítását:

- **Megadja a teljes képernyő-kikapcsoláshoz szükséges egyetlen további engedélyt.** A Shelly firmware-e tápellátás mellett ébren tartja a képernyőt; az alkalmazásnak engedély kell ahhoz, hogy ezt kikapcsolt képernyőnél feloldja, majd utána visszaállítsa. A Panel Assistant beállításkor és minden frissítés után újra megadja.
- **Beállítja a kijelző- és szövegméretet** ehhez a képernyőhöz, így az irányítópult és a panel saját oldalai már az első indítástól megfelelő léptékűek.
- **Kikapcsolja a Shelly sarokfedvényét**, azt a kis Shelly-vezérlőt, amelyet a firmware egyébként minden alkalmazás fölé rajzol, így az irányítópult tiszta marad. Látható navigációs sáv és **Automatikus** indítóbeállítás mellett nyisd meg az **Alkalmazásindítót**, és válaszd a Shelly alkalmazását, ha megjelenik az alkalmazáslistában, ahogy a megmért X2i-n történt.
- **Végigvezet a közelségérzékelő beállításán.** A panel előtt végzett néhány kézmozdulattal megtanulja a közeli és szabad állapotot, így egy legyintés felébresztheti a képernyőt.

Kezdés előtt két beállítási részletet érdemes ismerni:

- **A Wi-Fi-csatlakozás a telepítés közben, a panelen történik.** A dobozból kivett panelnek még nincs hálózata. Amint az alkalmazás felkerült, az USB-telepítő a kábelen keresztül megnyitja a Wi-Fi-beállításokat az X2i-n, megvárja, amíg ott csatlakoztatod, majd ugyanazon a böngészőlapon közvetlenül folytatja a beállítást. Ha ezt a lépést kihagyod, később a panel képernyőjén lévő **Hálózati beállítások** gombbal csatlakozhatsz Wi-Fihez.
- **A beállítás megpróbálja a Panel Assistantot kezdőalkalmazássá tenni, és ellenőrzi az eredményt.** Szükség esetén kövesd a még látható alkalmazásválasztási utasítást. A kezdőalkalmazássá állítás rootjog nélkül működik, és utána megbízhatóan megtartja a kezdőképernyőt. A Shelly kezdőképernyőre visszaterelő felügyelete nem veszi vissza.

<span id="screen-off-and-waking"></span>

## Képernyő-kikapcsolás és ébresztés

A Panel Assistant **1.0** verziójától a panelalkalmazás a Shelly helyi Stargate API-ján keresztül rootjog nélkül teljesen kikapcsolja az X2i háttérvilágítását, miközben az Android ébren marad. Az első ébresztő mozdulatot elnyeli, hogy az ne működtesse egyúttal az irányítópultot is. A korábbi kiadások csak a fényerőt tudták csökkenteni.

**Ha a Shelly jelszóvédelme engedélyezett**, a képernyő-API Digest-hitelesítést igényel. Ha a helyi API nem tudja kikapcsolni a képernyőt, a panelalkalmazás megpróbálja az Android képernyő-időtúllépését, majd az eszközadminisztrátori képernyőzárat, ha elérhető. Ha egyik sem működik, helyettük csökkentheti a fényerőt. A Home Assistant Android-alvás után is kérheti a képernyő bekapcsolását. A [firmware-ellenőrzésben](#firmware-and-why-the-shipped-version-matters) a képernyő a Shelly jelszóvédelmének eltávolítása után visszatért.

Az ébresztési módok:

- **Érintés.** Egyetlen érintés felébreszti a panelt; dupla érintés nem kell.
- **Legyintés vagy közeledés.** A Panel Assistant figyeli a közelségérzékelőt, és felébreszti a panelt, ha valaki közel jön. Ehhez a beállításon keresztül végzett közelségkalibráció szükséges.
- **Home Assistant.** Kapcsold be a panel képernyőjét kézzel vagy automatizálásból.

A közelségkalibráció azt is lehetővé teszi, hogy a panel ébren maradjon, amíg valaki a közelben van. Ezeket a képességeket a korábbi mérések igazolták; a [2.8.2 fejlesztői ellenőrzések](#firmware-and-why-the-shipped-version-matters) befecskendezett ébresztésre és Home Assistant-helyreállításra terjednek ki, a fizikai érintéses és közelségi ellenőrzések még hátravannak. Az X2i-n nincs fizikai gomb vagy ébredés után átugrandó zárolási képernyő.

<span id="sensors"></span>

## Érzékelők

A közelség és a környezeti fény a szabványos Android érzékelő-API-n keresztül érhető el, és nem igényel engedélyt. A Panel Assistant a közelséget saját diagnosztikájában `driver_raw16` néven jelölt nyers Sensortek-eljárással olvasta az Android-érzékelő helyett, és tartományos jelként, nem közeli/távoli jelzőként jelentette. Mindkét esetben szokásos alkalmazásként olvassa, külön jogosultság nélkül. A közelségérzékelő ébresztő érzékelőként van regisztrálva, és a képernyő teljes kikapcsolásakor is tovább jelent; ez teszi lehetővé a legyintéses ébresztést. Mindkét alkatrész ugyanazon az I²C-címen lévő Sensortek STK3A5x eszköz.

Az X2i-n **nincsenek fizikai gombok**. Az XL F1–F4 előlapi gombkiosztása nem érvényes erre a modellre.

Az X2i-n **nincs hőmérséklet- vagy páratartalom-érzékelő**, ezért maga a panel nem biztosít szobaklíma-adatokat.

<span id="relays"></span>

## Relék

Az X2i tápegységalapja a `/sys/class/strelay/relay1` és `relay2` fájlokat mindenki számára olvasható és írható jogosultságokkal teszi elérhetővé. A megmért készüléken a jogosultság nélküli írások hallhatóan kapcsolták az érintkezőket. **A közvetlen Panel Assistant-relévezérlés a panelalkalmazás 1.0.1 verziójától érhető el**: szokásos alkalmazásként használja ezeket a fájlokat, ha a kiválasztott profil deklarálja az eljárást, és a futó alkalmazás olvasni és írni tudja őket. Ez nem igazolja a relévezérlést minden Shelly modellen.

A megmért eljárásnak két feltétele van:

- USB-táplálás mellett a relék nem működnek. A tápegységalapon keresztüli hálózati tápellátás kell.
- A megmért firmware megengedő. Egy olyan firmware-frissítés, amely hozzáférést tiltó szabályzatot kényszerít ki, akkor is blokkolhatja az alkalmazást, ha a fájljogosultságok változatlannak látszanak.

A relévezérlők akkor jelennek meg a Home Assistantban, ha a panel profilja és futó firmware-e támogatja őket.

<span id="what-this-firmware-does-not-have"></span>

## Amit ez a firmware nem biztosít

- **Egyáltalán nincs Legutóbbi alkalmazások.** A firmware figyelmen kívül hagyja a Legutóbbi alkalmazások billentyűt, és az Android akadálymentesítési művelete sem tesz semmit; mindkettőt szokásos alkalmazás és Beállítások előtérben tartásával tesztelték. Az ok mindkettő alatt van: a rendszer naplója szerint a legutóbbi feladatok könyvtára nem létezik, ezért egyik eljárás sem hozhat létre feladatváltót. A Panel Assistant Vissza és Kezdőlap vezérlőt kínál ezen a panelen, Legutóbbi alkalmazásokat nem.
- **Nincs kamera.** A firmware olyan kameraképességeket deklarál, amelyekhez nincs hardver, és az Android nem sorol fel kamerát. A profil sem deklarál kamerát, ezért a Panel Assistant helyesen nem kínál ilyet.
- **Nincs rootjog.** A gyári parancsértelmezőben nincs `su` vagy támogatott rootjogszerzési mód. A panel beállítása és mindennapi használata nem igényel rootjogot, és a Panel Assistant enélkül telepíti és frissíti az alkalmazást. A panelalkalmazásból végzett újraindítás továbbra is rootjogot igényel. A navigációs sáv a megmért firmware-en megnyithatja a Shelly felületét, az [A Panel Assistant telepítése](#installing-panel-assistant) rész szerint. Az Android 11 vagy újabb verzió az engedélyezett akadálymentesítési szolgáltatáson keresztül rootjog nélkül is biztosíthat képernyőképeket és érintéseket. A távoli érintésekre továbbra is vonatkoznak a biztonsági beállítások. Az alaplapi relékről fentebb olvashatsz.

<span id="firmware-and-why-the-shipped-version-matters"></span>

## Firmware: miért számít a gyári verzió?

Az itt vizsgált készülék újonnan **2.5.4** verzióval érkezett, majd **2.7.4**, **2.8.2** és **2.8.3** verzióra frissült; az alábbi ellenőrzések ezekről származnak. Később 2.8.4 és 2.8.5 verzión is ellenőrizték, amint azt a [termékcsalád oldala](/hu/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps) rögzíti. A megfigyelt 2.7.4 frissítés eszköztulajdonost váltott anélkül, hogy megszakította volna a Panel Assistant működését:

- A 2.5.4-ben **egyáltalán nincs eszköztulajdonos vagy eszközadminisztrátor**.
- **A 2.7.4 a Shelly indítóját telepíti eszköztulajdonosként.** A vizsgált készüléken ez semmit nem vett el a Panel Assistanttól: kezdőképernyő maradt, tovább futott és online maradt a Home Assistantban; az eszköztulajdonos nem korlátoz más alkalmazásokat. A 2.7.4-től a Shelly indítója védett csomag, és nem tiltható le; a gyári 2.5.4 másképp viselkedett, ezért erre ne támaszkodj.
- **A 2.8.3 megtartja ugyanazt az eszköztulajdonost, továbbra is korlátozás nélkül.** Tulajdonosi fájljai nem változtak a 2.7.4 óta, és a Shelly indítója nem tiltja más alkalmazások telepítését, az adb használatát vagy akadálymentesítési szolgáltatás futtatását. **2026-10-15** napján a Panel Assistant 1.0 előzetes buildjének tiszta telepítése sikeresen befejeződött a Home Assistant hálózati útján 2.8.3-on, majd a panel megjelenítette Home Assistant-irányítópultját.
- **A 2.8.5 biztonsági csomag**, a szokásos 2.8.5 frissítéstől különálló letöltés, bekapcsolta az adb-kulcsjóváhagyást a tesztelt X2i-n: ezután az adb a kulcs képernyős elfogadását kérte. Ez nem a szokásos csomagot, régebbi firmware-t vagy más modelleket írja le.

A **2026-10-12** napi ellenőrzés szerint mindkét firmware-ágon a **stabil 2.8.3**, `20261012-141904/2.8.3-48174502c` build volt elérhető, béta nélkül. **2026-10-13** napján egy **2.8.3**, `20261012-141904/2.8.3-48174502c` buildet futtató X2i-t a Panel Assistant **1.0** fejlesztése során aláírt builddel ellenőriztek. A gyártói firmware-frissítés megőrizte az alkalmazásbeállításokat, a kezdőképernyő-választást és a Home Assistant-kapcsolatot. Az alábbi megmért műveleteket 2.8.2-n, `20261008-101206/2.8.2-7bb488885` builden is ellenőrizték:

- **Beállítások visszaállítása:** 84 támogatott beállítás visszaállt; az indítóhang elnyomását és a hálózati ADB-t kifejezetten elérhetetlenként kihagyták. Sem visszaállítási, sem visszalépési hibát nem jelentettek. Valódi visszaállítást a gyártói frissítés után 2.8.3-on is ellenőriztek.
- **Frissítés a Panel Assistanton keresztül, csak 2.8.2-n:** a szokásos helyben történő frissítés Home Assistantból befejeződött, az Android Telepítés jóváhagyásának elfogadásával. Az alkalmazás megtartotta a beállításait, kezdőképernyő maradt, és a Home Assistant utána egészségesnek jelezte. Nem kellett újraindítás, visszaállítás vagy eltávolítás. Ezt az utat 2.8.3-on nem minősítették.
- **Fényerő indításkor és újraindításkor:** a kért fényerő megmaradt indítás és újraindítás után. API-s képernyő-kikapcsolás és befecskendezett ébresztés után a fényerő 5 és 30 másodpercnél is megmaradt; átfedő fényerőparancsoknál a legújabb parancs nyert. Az első befecskendezett mozdulatot elnyelte, nem nyitotta meg az alatta lévő irányítópultmenüt.
- **Képernyővezérlés:** az API-s kikapcsolás letiltott Shelly-hitelesítéssel működött. Engedélyezett jelszóvédelem mellett az Android-alvás szolgált tartalékként, és a jelszóvédelem eltávolítása után a Home Assistant képernyő-bekapcsolása helyreállította a panelt. Ebben a tesztben egy befecskendezett érintés nem ébresztette fel az alvó panelt; a fizikai érintéses ébresztés jelszóvédelemmel még nem minősített.

Ezek a tesztek kizárólag e műveletekre terjednek ki; a képernyővezérlési javítások az 1.0-ban jelentek meg. Nem igazolják a teljes kompatibilitást egyik firmware-rel sem. A valódi ujjal történő érintést, a párosított közeli/távoli közelségi és környezetifény-méréseket még minősíteni kell. A közelségillesztő egészséges volt, de továbbra is kalibrációt igényelt. Frissítés utáni hibajelentéskor add meg a firmware-verziódat.

A **2.8.0-s** verziótól a **2.8.5-ösig** az újabb modelleken az **Összes frissítés eltávolítása** lehetőséggel vissza lehetett térni a gyártói alkalmazás kiszállításkori verziójára. **A 2.8.6-os firmware eltávolítja ezt a lehetőséget**, és minden WallDisplayV2 modellen (`X2i`, `X1i`, `U1`, `D1` és `XL`) feltétel nélkül zárolja a HOME alkalmazást eszköztulajdonosi jogosultsággal. A zárolás a 2.8.7-ben is megmarad. Az első generációs `WallDisplay` firmware-ében üres a `DeviceAdminBridge`-implementáció. Az X2i-n maradj a **2.8.5-ös vagy korábbi firmware-nél**, amíg a 2.8.6-os és újabb verziók kompatibilitását nem igazolták. E készülék gyári 2.5.4 verziója régebbi a 2.6.2-nél, ezért a Shelly szerint ez a művelet a gyári alapértékeket is visszaállítja. Előtte külön mentsd a Panel Assistant és a Shelly beállításait; egyik mentés sem teljes Android-visszaállítási rendszerkép. A Panel Assistant megmaradását e művelet során nem ellenőrizték. A pontos korlátokat a [termékcsalád helyreállítási megjegyzései](/hu/hardware/panels/shelly/#returning-to-the-shipped-version) ismertetik.

A `WallDisplayV2` ág OTA-végpontjait és a firmware-verziók előzményeit a [Wall Display termékcsalád oldala](/hu/hardware/panels/shelly/) mutatja be.

<span id="lower-level-access"></span>

## Alacsonyabb szintű hozzáférés

A teljesség kedvéért, nem azért, mert a Panel Assistantnak ezek bármelyikére szüksége volna:

- Az `adb reboot loader` Rockchip Loader módba kapcsolja a panelt, ahol a partíciós tábla rendesen kiolvasható. **32 MiB-os visszaolvasási hiba:** az abszolút `65536` LBA-tól (`32.0 MiB`) kezdve az olvasás `0xCC` kitöltést ad vissza, mégis 0 kilépési kóddal zárul. Emiatt a `boot` mentése 7 MiB után csonkolódik, a `recovery`, `super`, `stback` és `userdata` mentése megsérül. Ezzel az eljárással nem készíthetők megbízható teljes partícióképek. Ellenőrizd a formátumazonosító bájtokat. A `security` és `trust` partíciókat soha ne írd át másik készülékről.
- A Maskrom mód elutasítja az aláíratlan betöltőt: a boot ROM aláírást kényszerít ki.
- A rendszerbetöltő biztonságosnak és zároltnak jelenti magát. A közösségi rooteljárás módosítja a futó rendszerindítási partíciót, és a vizsgált készüléken nincs ellenőrzött helyreállítási kép ennek visszaállításához. A Panel Assistant nem alkalmaz ilyen módosítást.

<span id="source"></span>

## Forrás

[Shelly Wall Display X2i tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
