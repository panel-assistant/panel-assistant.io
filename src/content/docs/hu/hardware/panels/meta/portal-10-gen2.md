---
title: Meta Portal 10" (2. generáció)
description: A 10 hüvelykes, második generációs Meta Portal (WD50JM) műszaki adatai és vásárlási tudnivalói. Az Android 10-et futtató, Qualcomm QCS605 alapú okoskijelzőt valódi készüléken teszteltük, a Panel Assistantot rootjog nélkül futtatva.
vendor: Meta
model: Portal 10" (2. generáció), WD50JM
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
  label: Portal 10" (2. generáció)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

A 10 hüvelykes, második generációs Portal (**WD50JM**) rootjog nélkül is használható Home Assistant-panelként. Jelentkezz be a Facebookkal, majd [kapcsold be az ADB-t](#enabling-adb), hogy a számítógépedről telepíthesd az alkalmazást. Ezután [telepítsd USB-n keresztül](#installing-panel-assistant).

A Portal támogatásához a panelalkalmazás 1.0-s vagy újabb verziója kell.

:::caution
**Hagyd bejelentkezve a Meta-fiókot, és ne tiltsd le a Meta beállítóalkalmazását (`com.facebook.alohaapps.devicesetup`).** Ezek nélkül a vizsgált Portalon az ADB-kapcsoló és a Meta képernyőről indítható gyári visszaállítása is elérhetetlenné vált. A készüléket csak a [gombokkal indított gyári visszaállítás](#recovery-factory-reset) hozta helyre, ami mindent töröl.
:::

<a id="enabling-adb"></a>

## Az ADB engedélyezése

Egy Chrome, Edge vagy más Chromium-alapú böngészőt futtató számítógépre és egy USB-C adatkábelre lesz szükséged.

1. A Meta beállítása során jelentkezz be a Facebookkal. Ha lehet, utasítsd el a firmware letöltését. A Meta nem tett közzé módszert a korábbi verzió visszaállítására.
2. A Portalon nyisd meg a **Beállítások › Hibakeresés** menüt.
3. Koppints egyszer az **ADB engedélyezve** elemre. Ha a rendszer kéri, add meg annak a Meta-fióknak a PIN-kódját, amellyel bejelentkeztél.
4. Csatlakoztasd a Portalt USB-C-n a számítógéphez.
5. Az első alkalommal koppints a Portalon az **Engedélyezés** gombra. Az USB-s telepítő használatakor az üzenet a **Panel keresése** gomb megnyomása után jelenik meg.

**Az ADB engedélyezve elem be- és kikapcsolt állapotban ugyanúgy néz ki, és minden koppintás átváltja az állapotát.** Az ellenőrzéshez indítsd el az [USB-s telepítőt](/hu/install/install-over-usb/), és nyomd meg a **Panel keresése** gombot. Ha a Portal nincs a listán, koppints még egyszer az **ADB engedélyezve** elemre, majd ellenőrizd újra.

Ha a panelalkalmazás már telepítve van, a 2. és 3. lépés helyett koppints az alkalmazás navigációs menüjében az **Alkalmazásindító** elemre, nyisd meg a **Fejlesztői beállításokat**, és kapcsold be az **USB-hibakeresést**.

A hálózati hibakeresés (ADB a hálózatodon keresztül) bekapcsolására számítógép nélkül nincs igazolt módszer.

<a id="installing-panel-assistant"></a>

## A Panel Assistant telepítése

1. Indítsd el az [USB-s telepítőt](/hu/install/install-over-usb/) a Home Assistantból.
2. Amikor a Portalon megjelenik az irányítópult beállítóképernyője, [add hozzá a panelt](/hu/install/installing-ha-paneld/) a Panel Assistantban.

A telepítő a panelalkalmazást állítja be kezdőképernyőként, és engedélyezi neki a mikrofon és a kamera használatát. Kikapcsolja a Meta képernyővédőjét és a felfelé húzható sávot is.

Megpróbálja kikapcsolni az Android csomagellenőrzőjét is. Ha ez sikerül, a Portal többé nem ellenőrzi, hogy a Meta írta-e alá az új alkalmazásokat.

Ha az irányítópult mérete nem megfelelő, módosítsd a **Nagyítás (%)** értékét a [beépített megjelenítő](/hu/manage/built-in-renderer/) beállításaiban.

<a id="before-you-buy"></a>

## Vásárlás előtt

- **Facebook-fiók szükséges.** A panelhez külön létrehozott új fiók is megfelel. Nálunk a WhatsApp-bejelentkezés nem működött.
- **A fiókot bejelentkezve kell hagyni.** Bejelentkezett fiók nélkül nem találtunk módot az ADB újbóli bekapcsolására.
- **Az ADB nem marad bekapcsolva.** A beszámolók szerint minden újraindításkor kikapcsol, és nálunk a hálózati hibakeresés is minden újraindításkor megszűnt. A szokásos [frissítésekhez](#updates) egyik sem kell.
- **A Meta fokozatosan kivezeti a Portalt.** A szolgáltatásai és esetleg egyes bejelentkezési módok is megszűnhetnek.

Ha azt szeretnéd, hogy az USB-hibakeresés minden újraindítás után újra bekapcsoljon, kapcsold be az **USB-s ADB bekapcsolva tartása** lehetőséget. A panel **Beállítás** lapján, a **Rendszer** speciális beállításai között találod.

<a id="what-works"></a>

## Mi működik?

Egy kereskedelmi forgalomban kapható Portalt teszteltünk rootjog nélkül, a `QKQ1.210213.001.3051355900018050` firmware-rel (2020-08-05-i biztonsági javítás). Az eszköz azóta a `3051392000021050` firmware-re frissült, és az alkalmazás azon is működik.

- **Irányítópult:** gördülékenyen fut.
- **Kamera:** alapértelmezés szerint ki van kapcsolva. A Beállítás lap **Kamera** kártyáján kapcsolhatod be.
- **Hangvezérlés:** a mikrofonok, az ébresztőszó és a hangos válaszok is működnek a [hangasszisztenssel](/hu/manage/voice-assistant/).
- **Környezeti fény:** fényerő és szín.
- **Képernyő kikapcsolása:** a háttérvilágítás teljesen elsötétül.
- **Ébresztés:** koppints duplán a képernyőre. A közeli mozgás is felébreszti.

<a id="current-limitations"></a>

## Jelenlegi korlátok

- **Az automatikus alvás alapértelmezés szerint ki van kapcsolva. Hagyd így.** A képernyő akkor is újra meg újra kikapcsolhat, majd felébredhet, ha előtte vagy.
- **Előfordulhat, hogy az első hangos választ nem hallod.** A média hangereje kezdetben nulla is lehet. A Home Assistantban a panel **Médialejátszó** entitásával állíthatod be.
- **A Meta Beállítások alkalmazása elrejti az Androidét.** Az Android beállításainak megnyitásához koppints a panelalkalmazás navigációs menüjében az **Alkalmazásindító**, majd a **Beállítások** elemre.
- **A panelalkalmazás 1.1.0-rc2 előtti verzióiban az alkalmazás képernyőn megjelenő kamerajelzője nem kapcsolható ki.**

<a id="updates"></a>

## Frissítések

Indítsd el a frissítést a Home Assistantból. Ha az Android telepítési felszólítása a Portal képernyőjén marad, koppints a **Telepítés** gombra. Az 1.0-s verziótól a frissítések újraindítás után is működnek, rootjog és hálózati hibakeresés nélkül.

Ha a panelalkalmazásnak nincs engedélye frissítések telepítésére, a Portal újraindítása után a Home Assistant javítási értesítést jelenít meg. Az 1.1.0-rc2 verziótól akkor is megjelenik javítási értesítés, ha az Android csomagellenőrzője elutasít egy frissítést. Mindkét esetben:

1. Kapcsold be az [ADB-t](#enabling-adb), és csatlakoztasd a Portalt USB-n a számítógépedhez.
2. Indítsd el az USB-s telepítőt a Home Assistantból a [nem frissíthető panelhez](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated) leírt módon. A telepítő visszakapcsolja a hálózati hibakeresést, hogy a frissítés lefuthasson.
3. Indítsd el újra a frissítést, majd ellenőrizd, hogy a Portal továbbra is az irányítópultot nyitja-e meg kezdőképernyőként.

<a id="privacy"></a>

## Adatvédelem

A Portalon továbbra is a Meta szoftvere fut. Teljes körű audit nem készült.

- **A Meta a zöld jelzőfény nélkül is elemzi a kamera képét.** A Meta mozgás- és jelenlétérzékelője külön, csökkentett adatmennyiségű videófolyamon keresztül folyamatosan figyeli a helyiséget.
- **A zöld jelzőfény mindig világít, amikor a panelalkalmazás használja a kamerát.** Az alkalmazás nem tudja megnyitni a Meta videófolyamát.
- **A Meta alkalmazásai kapcsolatba lépnek a Meta kiszolgálóival.** A gyári visszaállítás után kb. 25 perc alatt kb. 3 MB-ot töltöttek fel. Videófeltöltést nem észleltünk, de a vizsgálat túl rövid volt ahhoz, hogy kizárjuk.
- **A Meta naplózza a tevékenységeket,** többek között az adatvédelmi csúszka használatát és a kamera jelzőfényének állapotát.
- **Az adatvédelmi csúszka a panelalkalmazásra is hat.** Letakart kameránál az alkalmazás nem kap képet. A mikrofont kikapcsoló állásban a hangasszisztens nem hallott semmit.
- **Az 1.0-s verziótól az alkalmazás ebben az állásban némítottnak jelzi a mikrofont.** Ezt a Home Assistantban még nem ellenőriztük.
- **Amíg a kamera be van kapcsolva, a panelalkalmazás videófolyama elérhető a helyi hálózatodon.** Ha az alkalmazás hozzáférhet a mikrofonhoz, a helyiség hangja is hallható.

<a id="recovery-factory-reset"></a>

## Helyreállítás gyári visszaállítással

A visszaállítás mindent töröl, a panelalkalmazást és a beállításait is. A Meta alkalmazásai, működő képernyő és ADB nélkül is működik. Az újbóli beállításhoz be kell jelentkezned a Metánál, ezért működő Portalon ne végezz gyári visszaállítást.

1. Húzd ki a tápkábelt, és **húzz ki minden számítógéphez csatlakozó USB-kábelt**.
2. Tartsd lenyomva **mindkét hangerőgombot**, és csatlakoztasd újra a tápot. Addig tartsd lenyomva a gombokat, amíg a Portal nem jelzi a törlést.
3. Végezd el újra a Meta beállítását, [engedélyezd az ADB-t](#enabling-adb), és [telepítsd a Panel Assistantot](#installing-panel-assistant).

Ha a számítógépen a Portal Qualcomm USB-eszközként jelenik meg, a visszaállítás nem indult el. Semmi sem változott. Kezdd újra az 1. lépéstől.

<a id="specifications"></a>

## Műszaki adatok

Meta Portal, Facebook Portal, Portal (2nd gen) és Portal 10" néven is forgalomba került. Az Android a modellt `Portal`, az eszközt `omni` néven jelenti.

|             |                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------ |
| SoC         | Qualcomm **QCS605**, 8 mag                                                                                   |
| RAM         | Kb. **3 GB**                                                                                                 |
| Tárhely     | 6,7 GB az alkalmazásokhoz és adatokhoz, beállítás után kb. 3,9 GB szabad. Memóriakártya-foglalat nincs.      |
| Kijelző     | **1280×800** képpont, fekvő, 10,1 hüvelyk                                                                    |
| Android     | 10 (API 29), arm64-v8a                                                                                       |
| Érzékelők   | Gyorsulásmérő és dőlésérzékelés, valamint színt is mérő környezetifény-érzékelő. **Közelségérzékelő nincs.** |
| Kamera      | **13 MP**. Az alkalmazások számára elérhető felbontás 1280×720.                                              |
| Hang        | Két mikrofon, egy hangszóró                                                                                  |
| Adatvédelem | Háromállású csúszka: minden bekapcsolva, kamera letakarva, kamera letakarva és mikrofonok kikapcsolva        |
| Gombok      | Csak hangerőgombok. Bekapcsológomb nincs.                                                                    |
| Rádiók      | Wi-Fi, Bluetooth (Bluetooth Low Energy támogatással)                                                         |
| Rootjog     | Nincs. A rendszerbetöltő feloldására nincs ismert módszer.                                                   |

## Firmware

A [firmware-katalógusban](/hu/hardware/firmware/builds/meta-portal-10-gen2/) megtalálod a firmware-verziókat és a letöltéseket. A rendszerbetöltő zárolva van, így nem írhatsz rendszerképet a készülékre. A firmware-rel kapcsolatos közösségi kutatásról lásd a [CVE-2026-43499](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) szakaszt. A Panel Assistant ezt nem tesztelte.
