---
title: Meta Portal 10 hüvelyk (2. generáció)
description: A 10 hüvelykes, második generációs Meta Portal (WD50JM) műszaki adatai és vásárlási tudnivalói. Qualcomm QCS605 alapú okoskijelző Android 10-zel, működő készüléken vizsgálva, rootjog nélkül futó Panel Assistanttal.
vendor: Meta
model: Portal 10 hüvelyk (2. generáció), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 hüvelyk, 1280 × 800
support: Előzetes
root: Nincs rootjog. A beállításhoz elegendő a Meta ADB-kapcsolója.
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 a 3051355900018050 firmware-en'
webview_can_reach: 'Chromium 138 — csak a gyártói WebView használható. A Meta 2026 novemberében 16.0.1-re frissítette. Más szolgáltatót a rendszer nem fogad el. Ez a főverzió már nem kap Chromium-biztonsági javításokat.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10 hüvelyk (2. generáció)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Az itt leírt beállítást és a Panel Assistant működését gyári állapotban egyetlen, kereskedelmi forgalomban kapható 10 hüvelykes, második generációs Portalon vizsgáltuk.** A készülék a Meta `QKQ1.210213.001.3051355900018050` firmware-ét futtatta (Android 10, 2020-08-05-i biztonsági javítás), a Panel Assistant pedig rootjog nélkül működött. A Portal támogatásához a panelalkalmazás 1.0-s vagy újabb verziója kell. Az itt leírtakat más Portal modellen nem ellenőriztük. A többi modellről lásd [a Meta Portal család áttekintő oldalát](/hu/hardware/panels/meta/).
:::

A 10 hüvelykes, második generációs Portal (**WD50JM**) egy 10,1 hüvelykes, fekvő okoskijelző Qualcomm QCS605 rendszerchippel, kb. 3 GB RAM-mal, saját jelzőfénnyel ellátott 13 MP-es kamerával, két mikrofonnal, egy hangszóróval és fizikai adatvédelmi csúszkával. A Panel Assistant számára elegendő a Meta [ADB-kapcsolója](#enabling-adb). A panelalkalmazás USB-n települ, felismeri a Portalt és betölti a saját hardverprofilját. Az irányítópult, a kamera, a mikrofon, az ébresztőszó, a hangos válasz, a fényérzékelő és a képernyő teljes kikapcsolása is működik rootjog nélkül.

A készülék jól használható panelként, de néhány szokatlan feltételhez kötött, amelyek többsége a Metától ered. A vásárlás előtt fontos feltételeket a [Vásárlás előtt](#before-you-buy) szakasz ismerteti.

:::tip
**Hagyd bejelentkezve a Meta-fiókot**, mert az ADB-kapcsolóhoz a fiók PIN-kódja kell. **Az ADB-kapcsoló mindkét állásban ugyanúgy néz ki.** A tényleges állapotot a számítógépen ellenőrizd. **Újraindítás után számíts rá, hogy újra be kell kapcsolnod az ADB-t.** A Panel Assistant frissítéseihez használt hálózati hibakeresés egyetlen újraindítást sem él túl. A gyári visszaállításhoz **mindkét hangerőgombot nyomva tartva csatlakoztasd a tápot, miközben a számítógép nincs USB-n csatlakoztatva**.
:::

<a id="also-sold-as"></a>

## Más elnevezések

Meta Portal, Facebook Portal, Portal (2nd gen), Portal 10", WD50JM modell. Az Android a modellt `Portal`, az eszközt és az alaplapot `omni`, a terméket `omni_prod`, a gyártót és a márkát `Facebook`, a hardverplatformot pedig `atlas` néven jelenti.

|             |                                                                                                                                                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Qualcomm **QCS605**, 8 mag                                                                                                                                                                                                              |
| RAM         | Kb. **3 GB** (az Android 2,85 GB-ot jelez)                                                                                                                                                                                              |
| Tárhely     | 6,7 GB az alkalmazásokhoz és adatokhoz, beállítás után kb. 3,9 GB szabad. Memóriakártya-foglalat nincs.                                                                                                                                 |
| Kijelző     | **1280×800 képpontos**, fekvő, 10,1 hüvelyk, **kb. 149 ppi**. Az Android alapsűrűsége 160 dpi. A FocalTech érintésvezérlő dupla koppintással ébreszt.                                                                                   |
| Android     | 10 (API 29), éles `user` build, a SELinux enforcing módban fut, arm64-v8a                                                                                                                                                               |
| WebView     | A Meta saját WebView-ja, gyárilag Chromium **131**, a Meta 2026. novemberi frissítése után **138**. Csak a gyártói szolgáltató használható, másikat a rendszer nem fogad el. Ez a főverzió már nem kap Chromium-biztonsági javításokat. |
| Érzékelők   | **Gyorsulásmérő** és dőlésérzékelés, valamint **színt is mérő környezetifény-érzékelő**. **Közelségérzékelő nincs.**                                                                                                                    |
| Kamera      | **13 MP-es** érzékelő a keret bal felső sarkában, mellette **zöld kamerajelző fény**. Az alkalmazások, köztük a panelalkalmazás, 1280×720-as felbontást kapnak.                                                                         |
| Hang        | **Két mikrofon**, egy hangszóró                                                                                                                                                                                                         |
| Adatvédelem | **Háromállású csúszka**. Az első állásban a kamera és a mikrofonok be vannak kapcsolva, a másodikban a kamera le van takarva, a harmadikban a kamera le van takarva és a mikrofonok ki vannak kapcsolva.                                |
| Gombok      | Hangerő növelése és csökkentése. Bekapcsológomb nincs.                                                                                                                                                                                  |
| Rádiók      | Wi-Fi, Bluetooth **Bluetooth Low Energy** támogatással                                                                                                                                                                                  |
| Csatlakozók | **USB-C**, ezen keresztül működik az ADB                                                                                                                                                                                                |
| Rootjog     | Nincs. `su` nincs, a rendszerbetöltő feloldására nincs ismert módszer. Az ADB a Meta saját Debug beállításából érhető el.                                                                                                               |
| Megjelenés  | 2019 (szeptemberben jelentették be, októberben került forgalomba)                                                                                                                                                                       |

<a id="before-you-buy"></a>

## Vásárlás előtt

Ezek a feltételek nem zárják ki a Portal megvásárlását, de érdemes előre ismerni őket.

- **Facebook-fiók szükséges.** A Meta beállítója bejelentkezés nélkül nem jut el a Beállításokig. Facebookot vagy WhatsAppot ajánl fel. A vizsgálatban a WhatsApp QR-kódja nem jelent meg, a Facebook-bejelentkezés működött. A panelhez külön létrehozott új fiók is megfelel.
- **A fiókot bejelentkezve kell hagyni.** Az ADB bekapcsolásához a beállítás során létrehozott Meta-fiók PIN-kódja kell. Bejelentkezett fiók nélkül nem találtunk módot az ADB újbóli bekapcsolására, és a Meta képernyőről indítható gyári visszaállítása is leállt. Csak a [gombokkal indított gyári visszaállítás](#recovery-factory-reset) hozta helyre a Portalt. Ne távolítsd el a fiókot, és ne tiltsd le a Meta beállítóalkalmazását.
- **Az ADB nem marad bekapcsolva.** A beszámolók szerint a Meta ADB-beállítása minden újraindításkor kikapcsol, így számíts arra, hogy újra be kell kapcsolnod. A Panel Assistant által a frissítésekhez használt hálózati hibakeresési kapcsolat minden kipróbált újraindításkor megszakadt. Ez a [frissítéseket](#updates) is érinti.
- **Ha lehet, utasítsd el a firmware letöltését a beállítás során.** A Meta beállítója felajánlja egy frissítés letöltését. Mi elutasítottuk, így az oldal minden megállapítását az elején megnevezett firmware-builden ellenőriztük. Nem ismert, hogy egy későbbi Meta-firmware változtat-e az ADB-hozzáférésen. A Meta nem kínál közzétett visszaállítási módot korábbi verzióra.
- **A Meta fokozatosan kivezeti a Portalt.** A Meta 2022-ben leállította a Portal értékesítését, és azóta több funkciót megszüntetett. A Meta további saját szolgáltatásai és esetleg egyes bejelentkezési módok is megszűnhetnek. A panelalkalmazás ezektől nem függ.
- **Chromium-alapú böngészőt futtató számítógép és USB-C adatkábel** szükséges a telepítéshez, ahogy minden [USB-n telepített](/hu/install/install-over-usb/) panelnél.

<a id="enabling-adb"></a>

## Az ADB engedélyezése

A Meta minden Portal modellhez dokumentálja az eljárást. [Meta, a Portal beállítása androidos alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)

1. A Portalon nyisd meg a **Settings › Debug** menüt.
2. Koppints az **ADB Enabled** elemre, és kérésre add meg a Meta-fiók PIN-kódját.
3. Csatlakoztasd a Portalt USB-C-n a számítógéphez.
4. Az első alkalommal koppints a Portalon az **Allow** gombra, hogy megbízhatóként engedélyezd a számítógépet.

:::caution
**Az ADB Enabled elem ugyanúgy néz ki bekapcsolt és kikapcsolt ADB-nél, minden koppintás átváltja az állapotát.** A Portal képernyője nem jelzi az állapotot. A kapcsoló bekapcsolt állapotát a számítógépen ellenőrizheted: a Portal megjelenik a böngésző USB-eszközlistáján vagy az `adb devices` kimenetében. Ha nincs ott, koppints még egyszer az elemre, majd ellenőrizd újra. Minden koppintás után ellenőrizz.
:::

Nincs igazolt mód a hálózati ADB engedélyezésére az 5555-ös TCP-porton számítógép nélkül. Először a fenti USB-s eljárást használd. A Meta ADB-kapcsolójának bekapcsolása önmagában nem igazolt hálózati telepítési mód. Az USB-s telepítő beállítja a hálózati hibakeresést a későbbi frissítésekhez. Rootjog nem szükséges.

<a id="installing-panel-assistant"></a>

## A Panel Assistant telepítése

A Home Assistantból indított [USB-s telepítővel](/hu/install/install-over-usb/) telepítsd a panelalkalmazást. A Portal USB-C-n csatlakozzon a számítógépedhez, és az ADB legyen a fentiek szerint bekapcsolva. A Panel Assistant szükséges az alkalmazás telepítéséhez, csatlakoztatásához és frissítéséhez. A vizsgált Portalon a telepítő rendben lefutott, az alkalmazás az irányítópult beállítóképernyőjén nyílt meg, és első indításkor magától kiválasztotta a 10 hüvelykes, második generációs Portal profilját.

Portal telepítésekor a Panel Assistant előkészíti a panelt is. A panelalkalmazást állítja be kezdőképernyőként, megadja neki a mikrofonengedélyt, valamint kikapcsolja a Meta képernyővédőjét és a felfelé húzható sávot. Ezeket a Meta saját Beállítások alkalmazásában nem lehet átállítani. A kamera első bekapcsolásakor a Portal képernyőjén jelenik meg az engedélykérés.

Az **irányítópult nagyítását** te választhatod meg. A Portal gyári képpontsűrűségével az irányítópult nagyobban jelenik meg, mint más fekvő paneleken. A panel profilja a **Nagyítás (%)** értéket alapértelmezés szerint **85**-re állítja. Így az Android saját képernyői élesek maradnak. Ha más méretet szeretnél, állítsd át a [beépített megjelenítő](/hu/manage/built-in-renderer/) beállításainál.

Ezután a szokásos módon [add hozzá a panelt](/hu/install/installing-ha-paneld/) a Panel Assistantban.

<a id="what-works"></a>

## Mi működik?

- **Az irányítópult** gördülékenyen fut a Meta saját WebView-jában (Chromium 131, a Meta 2026. novemberi frissítése óta Chromium 138).
- **Kamera.** Mint minden panelen, alapértelmezés szerint ki van kapcsolva. A Beállítás lap **Kamera** kártyáján kapcsolható be. Ezután 1280×720-as videófolyamot és állóképeket ad a Home Assistantnak, és használat közben világít a Portal zöld kamerajelző fénye.
- **Mikrofonok, ébresztőszó és hangos válaszok.** A panel felismerte az ébresztőszót, a Home Assistant hangfeldolgozási folyamata pedig a Portal hangszóróján válaszolt. Lásd a [hangasszisztenst](/hu/manage/voice-assistant/).
- **Környezeti fény**, színinformációval együtt, szokásos androidos érzékelőként az adaptív fényerőhöz és a Home Assistanthoz.
- **A képernyő teljes kikapcsolása rootjog nélkül.** A panelalkalmazás az Android saját alvási időkorlátjával kapcsolja ki a képernyőt, így a háttérvilágítás teljesen elsötétül. A Portal képe nulla fényerőn is látható marad. Ha az időkorlát nem lép életbe, az alkalmazás először az Android eszközadminisztrátori képernyőzárát próbálja használni. Ha egyik módszer sem működik, csökkenti a fényerőt.
- **Ébresztés.** A képernyőre duplán koppintva, valamint a Meta saját mozgásérzékelésével is ébreszthető, ha valaki a közelben mozog.
- **A Kezdőképernyő gomb** a panelalkalmazás navigációjából az alkalmazás saját indítóját nyitja meg. A profil átugorja a Meta indítóját, amely alkalmazáslista helyett órát mutat.

<a id="current-limitations"></a>

## Jelenlegi korlátok

- **Az automatikus alvás alapértelmezés szerint ki van kapcsolva. Érdemes így hagyni.** A Portalnak nincs közelségérzékelője, ezért a panelalkalmazás nem tudja megállapítani, van-e valaki előtte. Ha a képernyő érintés hiányában elaludt, a panelnél ülő ember előtt is kikapcsolt, majd a Meta mozgásérzékelése újra és újra felébresztette. Bármilyen mozgás ébresztheti, akár az is, ha valaki csak elmegy mellette. Időnként üres szobában is felébredt. Más alkalmazások nem férnek hozzá ehhez a mozgásjelhez, ezért a panelalkalmazás nem használhatja jelenlét érzékelésére. A képernyő a Home Assistantból továbbra is ki- és bekapcsolható.
- **Két kamerajelző.** A panelalkalmazás saját kamerajelzőt jelenít meg a képernyő tetején, középen. A Portal lencséje és zöld kamerajelző fénye bal felül van. A képernyőn megjelenő második jelző itt felesleges, és nem kapcsolható ki.
- **A Meta hangerőcsúszkája nem állítja a média hangerejét**, amely a hangos válaszok és közlemények hangerejét szabályozza. A média hangereje kezdetben nulla is lehet, így az első válasz néma maradhat. Ehhez a panel **Panel hangereje** beállítását vagy a Home Assistant hangerő-entitását használd. A Meta csúszkája erre nincs hatással.
- **Az Android beállításainak többsége nem érhető el.** A Meta az Android Beállítások alkalmazását saját, szűkebb felületére cserélte. A Panel Assistant telepítéskor beállítja, amire a panelalkalmazásnak szüksége van. A többi Android-rendszerbeállítás nem módosítható magán a panelen.

:::danger
**Ne tiltsd le a Meta beállítóalkalmazását (`com.facebook.alohaapps.devicesetup`), és ne távolítsd el a Meta-fiókot.** A fiók eltávolítása és az alkalmazás letiltása után a vizsgált Portalon az ADB-kapcsoló és a Meta képernyőről indítható gyári visszaállítása is elérhetetlenné vált. A készüléket csak a [gombokkal indított gyári visszaállítás](#recovery-factory-reset) hozta helyre. Hagyd érintetlenül a Meta-fiókot, valamint a Meta beállítási és üzembe helyezési alkalmazásait.
:::

<a id="updates"></a>

## Frissítések

A Portal önállóan nem tud alkalmazásfrissítéseket telepíteni, mert ehhez rootjog kell. A Panel Assistant ezért hálózati hibakeresésen keresztül frissíti, amelyet a Portal minden újraindításkor kikapcsol, áramszünet után is. Ilyenkor a panel a meglévő verzióval tovább működik, a Home Assistant pedig javítási értesítést jelenít meg. Lásd a [Frissítések és helyreállítás](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated) útmutatót.

Ha azt szeretnéd, hogy a Panel Assistant ismét frissíthesse a Portalt, kapcsold be az [ADB-t](#enabling-adb), csatlakoztasd USB-n a számítógéphez, és indítsd el az USB-s telepítőt a Home Assistantból a [nem frissíthető panelhez](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated) leírt módon. Ha az alkalmazás már fent van a Portalon, a telepítő semmit sem telepít. Csak visszakapcsolja a hálózati hibakeresést, hogy a Panel Assistant frissíthessen. A frissítés után ellenőrizd, hogy a Portal továbbra is az irányítópultot nyitja meg [kezdőképernyőként](#installing-panel-assistant).

<a id="privacy"></a>

## Adatvédelem

A Portal továbbra is a Meta készüléke, a Meta szoftverével. A panelalkalmazás ezen nem változtat. Az alábbiak a vizsgált készüléken végzett mérésekből származnak. Teljes körű audit nem készült.

**A Meta szoftvere.** A gyári visszaállítás után kb. 25 perc alatt a Meta alkalmazásai összesen kb. 3 MB-ot töltöttek fel. A Meta kameraelemző és jelenlétérzékelő szolgáltatása külön-külön kevesebb mint 0,05 MB-ot küldött. A folyamatos videófeltöltés jóval több adatot igényelne, így ebben az időszakban nem láttunk videófeltöltést. A rövid vizsgálat az alkalmi feltöltést nem zárja ki. A Meta több szolgáltatása nyitva tart kapcsolatot a Meta kiszolgálóival, a rendszerszoftver pedig elemzési eseményeket naplóz, többek között az adatvédelmi csúszka minden használatát és a kamera jelzőfényének állapotát.

**A Meta kameraelemzése nem kapcsolja be a zöld jelzőfényt.** A Meta saját mozgás- és jelenlétérzékelése külön, csökkentett kamerafolyamon figyeli a helyiséget. Ez folyamatosan fut, a kamera jelzőfénye nélkül. A zöld fény csak a más alkalmazások által használt kamerafolyamot jelzi. A panelalkalmazás nem tudja megnyitni a Meta elemzéshez használt adatfolyamát, így amikor a panelalkalmazás használja a kamerát, a zöld fény világít.

**Az adatvédelmi csúszka a panelalkalmazásra is hat.** A kamerát takaró állásban az Android elérhetetlennek jelzi a kamerát, és a panelalkalmazás kamerája nem ad több képet. A mikrofont kikapcsoló állásban a panelalkalmazás hangasszisztense nem hallott semmit. Az 1.0-s panelalkalmazás az Android némítási állapota mellett a Meta adatvédelmi eseményét is figyeli, így jelezni tudja a mikrofon némítását. Ennél a jelzési módnál a fizikai csúszka állásváltásait és a bekapcsolt mikrofonnal történő indulást még nem igazoltuk.

**A panelalkalmazás.** A kamera bekapcsolásig ki van kapcsolva. Bekapcsolt állapotban a videófolyam a helyi hálózat kliensei számára elérhető, a helyiség hangjával együtt, ha a mikrofonhoz van hozzáférési engedély. Az Assist és a Home Assistant-entitások a saját Home Assistant-kapcsolatodat használják.

<a id="recovery-factory-reset"></a>

## Helyreállítás gyári visszaállítással

A Portal gombokkal indított gyári visszaállítása a Meta alkalmazásai, működő képernyő és ADB nélkül is működik.

1. Húzd ki a tápkábelt, és **húzd ki a számítógéphez csatlakozó USB-kábelt is**, ha van ilyen.
2. Tartsd lenyomva **mindkét hangerőgombot**, és csatlakoztasd újra a tápot. Addig tartsd lenyomva a gombokat, amíg a Portal nem jelzi a törlést.

A visszaállítás minden adatot töröl, a panelalkalmazást és a beállításait is. Utána végezd el újra a Meta üzembe helyezését, [engedélyezd az ADB-t](#enabling-adb), és [telepítsd a Panel Assistantot](#installing-panel-assistant).

:::caution
**Ha a számítógép USB-kábellel csatlakozik, ugyanez a gombkombináció nem állítja vissza a Portalt.** Ilyenkor a Qualcomm vészhelyzeti letöltési módja indul el, amelyet a számítógép Qualcomm USB-eszközként jelez. Ez a mód önmagában nem változtat semmin. A kilépéshez húzd ki a tápkábelt, válaszd le az USB-kábelt, majd próbáld újra.
:::

<a id="firmware"></a>

## Firmware-verziók

A közösségi vizsgálat a 10 hüvelykes, második generációs Portal `omni` eszközkódnevű, `3051355900018050` firmware-t és `4.9.227-perf+` kernelt futtató változatát a CVE-2026-43499 tesztelt célpontjaként említi. A lehetséges előnyökről, a korlátokról és a forrásról lásd [a család biztonsági és üzembe helyezési tudnivalóit](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). A Panel Assistant saját vizsgálatban nem ellenőrizte a sérülékenység kihasználását.

A [10 hüvelykes, második generációs Portal firmware-katalógusában](/hu/hardware/firmware/builds/meta-portal-10-gen2/) megtalálod az indexelt buildeket, az eredeti Meta-letöltési címeket és az Internet Archive másolatait.

<a id="source"></a>

## Forrás

[Meta for Developers, a Portal beállítása androidos alkalmazásokhoz](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) az ADB-eljárásról és a támogatott modellekről.
