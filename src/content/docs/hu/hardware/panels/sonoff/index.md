---
title: Sonoff NSPanel Pro
description: Az eredeti Sonoff NSPanel Pro 86P és 120P hardveradatai. Rockchip PX30 platformra épülő panelek beépített Zigbee-rádióval.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

Az eredeti NSPanel Pro sorozat két eltérő felépítésű panelből áll, a **[86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/)** és a **[120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/)** modellből. Nevüket a 86 mm-es és 120 mm-es európai fali szerelődobozokról kapták. Mindkettőben van beépített **Zigbee 3.0-koordinátor**, NFC és infravörös kapcsolat viszont nincs. A teljes mértékben támogatott panelek közül ezekben van a legkisebb teljesítményű processzor. Az oldalon leírtak szinte mindegyike közös (rootjog megszerzése, WebView, LED, érzékelők, Zigbee-átjáró). A két változat külön oldalán a saját műszaki adatai és a néhány eltérő részlet szerepel. A vizsgálatot elsősorban egy működő **86P** készüléken végeztük (Android 8.1, rootjog, a toolbox `su` parancsa). Ahol külön jelezzük, az adatokat működő 120P készüléken is ellenőriztük.

Az **[NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/)** az azonos platformra és firmware-vonalra épülő kétrelés modell (RK3326-**S**, két relé, EFR32**MG24**). Android 8.1 helyett Android 11-et futtat. A panelalkalmazás 1.0.5-ös verziójától saját NSPanel Pro Gen2 profilt kap, amely mindkét relét kapcsolja. A hardverről fxsml küldött adatokat két saját készülék alapján. Köszönjük, fxsml.

<a id="also-sold-as"></a>

## Más elnevezések

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) külön oldalon szerepel. A Tuya S6E és T6E külön hardver.

:::tip
A panel **adb-jelszó nélküli `userdebug` builddel** érkezik, így az `adb root` közvetlenül működik. A **LED vezérlése nem ismert**, vezérelhető RGB-eszközcsomópontot nem találtunk. A fény- és közelségérzékelőhöz **közvetlenül hozzáfér az alkalmazás**. A beépített **EFR32 Zigbee-rádió** helyi brókeren keresztül vezérelhető, a firmware újraírása nélkül. A Home Assistantból indított telepítés és panelalkalmazás-frissítés telepítheti az ellenőrzött WebView-t. Lásd az [Először frissítsd a WebView-t](#webview-update-this-first) szakaszt.
:::

|         |                                                                                                                                                                             |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **PX30 / rk3326**                                                                                                                                                  |
| CPU     | 4× **Cortex-A35**, legfeljebb **1,512 GHz** (üresjáratban 408 MHz)                                                                                                          |
| GPU     | **Mali-G31** (eszközön ellenőrizve)                                                                                                                                         |
| Kijelző | **480×480 képpontos, négyzetes** (1:1), kb. 4 hüvelyk, 160 dpi (mdpi, jól illeszkedik a kb. 170 ppi fizikai képpontsűrűséghez), 60 Hz, **480×480 dp** megjelenítési terület |
| RAM     | **2 GB** (kb. 1960 MB használható)                                                                                                                                          |
| Tárhely | eMMC, a `/data` kb. 3,5 GB                                                                                                                                                  |
| Android | 8.1 (API 27)                                                                                                                                                                |
| ABI     | arm64-v8a                                                                                                                                                                   |
| Rádiók  | **Zigbee 3.0** (Silicon Labs EFR32-koordinátor a `ttyS5` UART-on, lásd lejjebb), Wi-Fi, Bluetooth. NFC, infravörös kapcsolat, Ethernet és mobilhálózat nincs.               |

:::note
Az energiahatékonyságra tervezett Cortex-A35 mag azonos órajelen számottevően kisebb teljesítményű, mint az A55 (TPA10) vagy az A72 (WF1589T). A 2 GB RAM-mal az NSPanel Pro **a belépőszintet képviseli** a teljes mértékben támogatott panelek között. Lásd a [teljesítmény-összehasonlítást](/hu/hardware/#performance-comparison).
:::

:::tip
Ha fizikai gomb nélküli panelen cserélnél firmware-t, először olvasd el [A firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót. Az NSPanel Pro esetében [seaky modellspecifikus eszközeit](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes) használd az `rkdeveloptool` helyett.
:::

<a id="variants-86p-and-120p"></a>

## 86P és 120P változat

A fenti műszaki adatokat és az oldal legtöbb részletét **86P** modellen rögzítettük. A **120P** másik alaplapot használ. A pontos műszaki adatok és a fényképek a [86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/) és a [120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) saját oldalán találhatók.

|                                  | NSPanel Pro **86P**                                                                                                                                                                                        | NSPanel Pro **120P**                                                                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC                              | Rockchip **PX30**                                                                                                                                                                                          | Rockchip **RK3326-S** (ugyanaz a PX30/RK3326-család, `ro.board.platform=rk3326`, az eszközfában `rockchip,px30`)                                 |
| Kijelző                          | **480×480** képpontos, négyzetes, kb. 160 dpi, csak álló tájolás                                                                                                                                           | **750×1334** képpontos, álló tájolás, **240 dpi** (felülbírálva 250), fekvő tájolás is elérhető. Kb. 1 cm-rel keskenyebb és hosszabb a 86P-nél   |
| Buildazonosítók                  | Mindkettőnél `ro.product.model/device/name = px30_evb`. Ez közös Rockchip-alaplapnév, amely alapján nem lehet megbízhatóan megkülönböztetni a változatokat                                                 | Mint a 86P-nél                                                                                                                                   |
| `ro.product.version`             | `NSPanel86P_x.y.z` vagy `s6_android_x.y.z` formátum                                                                                                                                                        | `NSPanel120P_x.y.z` (OTA-csatorna: `nspanel-pro-ver120`, teljes ROM: `SN_3326S_750X1334_…`)                                                      |
| OTA formátuma                    | Teljes ROM a **4.0.12** verzióig. Az indexelt újabb kiadások különbségcsomagként vagy csak az alkalmazást érintő frissítésként jelennek meg (lásd a [firmware-oldalt](/hu/hardware/firmware/nspanel-pro/)) | Mint a 86P-nél                                                                                                                                   |
| Közelségérzékelés a firmware-ben | A **4.0.12 visszaállította a többértékű** mérést                                                                                                                                                           | A 4.x ágon **bináris maradt** (a modellek kernelei eltérnek, lásd az [érzékelőkről szóló szakaszt](#sensors-light-and-proximity-are-app-direct)) |

Mindkettő az EFR32 Zigbee-rádiót, Android 8.1-et (AOSP) és arm64-v8a ABI-t használ. A rootjog megszerzése és a helyreállítás menete is közös, lásd alább. Működő 120P készüléken ellenőrizve (`NSPanel120P_3.7.1` firmware): `wm size` 750×1334, sűrűség 240, `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> a mérvadó forrás a generált [firmware-index](/hu/hardware/firmware/). A firmware telepítésének menetét a **4.4.0** verzióig hardveren ellenőriztük. Az indexben szereplő újabb kiadásokat csak a CDN-en ellenőriztük, fizikai panelre ezeket még nem telepítettük. 2026. augusztus 14-én [a Sonoff nyilvános változásnaplója](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) a **4.6.0** verzióig dokumentálta a kiadásokat. A 4.6.2 és 4.8.0 kiadást csak a CDN vizsgálatával találtuk meg, a 4.7.0 pedig csak [az eWeLink felhasználói visszajelzéseinek egyik témájában](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) szerepel, hivatalos kiadási bejelentésben nem. A **4.5.3** a 120P-hez ROM-különbségcsomag, a 86P-hez csak alkalmazásfrissítés. A **4.6.2** mindkét csatornán csak alkalmazásfrissítés, ROM-különbségcsomag nélkül, így a frissítéshez több lépés is kellhet. Ha egy build hiányzik az indexből, a vizsgálat nem találta meg. A CDN tartalma nem listázható, így a hiány nem bizonyítja, hogy a build nem létezik.

**A közösségi beszámolók szerint a 4.5.1 és a 4.5.2 ismétlődő újraindulásokat okozott**, mindkét modellen mintegy 10–60 percenként. A 4.7.0 visszajelzési témájában frissítés utáni kapcsolódási hibákról írnak a csatlakoztatott eszközöknél. Egyeseknél az újraindítás segített, másoknál a hiba megmaradt. Ezeket nem sikerült reprodukálni vagy számszerűsíteni, ezért kezeld őket ellenőrizetlen felhasználói beszámolóként. Mielőtt több panelre telepítenél újabb kiadást, ellenőrizd egyetlen panelen. Ha teljes ROM-os verziót rögzítenél, a **4.0.12** továbbra is az óvatos választás.
:::

<a id="firmware-quirks-by-version"></a>

### Firmware-verziónkénti sajátosságok

Az eWeLink firmware verziói között változó viselkedés, a legrégebbitől kezdve. A `ro.product.version` a **belső** azonosító (86P: `NSPanel86P_x.y.z` vagy `s6_android_x.y.z`, 120P: `NSPanel120P_x.y.z`). Ez eltér az eWeLink alkalmazásban látható kereskedelmi vagy OTA-verziószámtól (4.0.12, 4.5.x). Az észlelésnek és minden verziófüggő logikának a `ro.product.version` mezőt kell olvasnia.

| Firmware                                        | Sajátosság vagy működés                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Teendő                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Régebbi (1.3.2 előtti)**                      | Nincs adb-kapcsoló az alkalmazásban, a fejlesztői beállítások nem érhetők el a felületről                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Engedélyezd az adb-t a belső **OTG-porton** keresztül, a burkolat felnyitásával. Lásd [Az adb és a rootjog elérése](#gaining-adb-and-root-access) szakaszt.                                                                                                                                                                              |
| **1.3.2** <span lang="en">and later</span>      | Az adb engedélyezése átkerült az eWeLink alkalmazásba                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Az eWeLink _Device Settings_ menüjében koppints nyolcszor a **Device ID** elemre, majd a fejlesztői módban engedélyezd az adb-t.                                                                                                                                                                                                         |
| **1.4 és újabb**                                | A fejlesztői módot **eltávolították** a felületről                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | A Sonoff indítóanimációja közben **ötször kapcsold ki és vissza** a panelt az adb engedélyezéséhez. Lásd [Az adb és a rootjog elérése](#gaining-adb-and-root-access) szakaszt.                                                                                                                                                           |
| **3.5.1 (86P, ellenőrizve)**                    | A gyári rendszer-WebView **Chromium 107.0.5304.105**, amely túl régi a modern Home Assistant-irányítópulthoz. Más firmware-ben eltérhet                                                                                                                                                                                                                                                                                                                                                                                                             | Használd a felügyelt WebView-frissítést vagy a kézi adb-s módszert. Lásd az [Először frissítsd a WebView-t](#webview-update-this-first) szakaszt. A panelalkalmazás állapotjelzése a Chromium 110-nél régebbi WebView-verziókra is figyelmeztet.                                                                                         |
| **3.7.1 (120P, működő eszközön)**               | Viszonyítási alapként használt build                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `wm size` 750×1334, sűrűség 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                                                             |
| **4.0.0** (2025. szeptember 19-től vezették be) | A gyári firmware tartalmazza az F-Droid alkalmazásboltot, a felület érezhetően gyorsabb                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ellenőrizd, hogy az **APP** és az **OS** verziója is legalább 4.0.0.                                                                                                                                                                                                                                                                     |
| **4.0.12**                                      | A **86P** ismét többértékű közelségmérést ad. A **120P bináris maradt** (a két modell kernele eltér)                                                                                                                                                                                                                                                                                                                                                                                                                                                | Óvatos választás stabil verzió rögzítéséhez. A nyers jel formája modelltől és firmware-től függ. A közelségérzékelés irányított beállítása mindkét jelformát kalibrálja és normalizálja. Lásd az [érzékelőkről szóló szakaszt](#sensors-light-and-proximity-are-app-direct).                                                             |
| **4.5.1 és 4.5.2**                              | **Sok közösségi beszámoló ismétlődő újraindulásról** (kb. 10–60 percenként, mindkét modellen). A 4.5.2 a 4.5.1-re települő alkalmazásfrissítés                                                                                                                                                                                                                                                                                                                                                                                                      | Újabb kiadások váltották fel. Rögzítsd a **4.0.12** verziót <span lang="en">for maximum stability</span>, vagy előbb tesztelj egy újabb kiadást egyetlen panelen.                                                                                                                                                                        |
| **4.5.3**                                       | Automatikus Matter-felderítés és a kijelzőkezelés optimalizálása. A 120P-hez ROM-különbségcsomag, a 86P-hez csak alkalmazásfrissítés                                                                                                                                                                                                                                                                                                                                                                                                                | Nincs bizonyíték kifejezetten a 4.5.3-at érintő ismétlődő újraindulásra. Újabb kiadások váltották fel.                                                                                                                                                                                                                                   |
| **4.6.0** (2026. június)                        | **Local Web Portal** (`nspanelpro.local`: helyi hálózati beállítás, exportálás a Home Assistantba MQTT Discovery útján, Matter Bridge). A CDN-en a 4.0.12, 4.4.0 és 4.5.1 verzióhoz találtunk különbségcsomagokat                                                                                                                                                                                                                                                                                                                                   | A Sonoff nyilvános változásnaplója dokumentálja. A **4.6.2** mindkét csatornán csak alkalmazásfrissítésként szerepel az indexben, ROM-különbségcsomag nélkül. A 4.6.1-et nem találtuk meg.                                                                                                                                               |
| **4.7.0** (2026. július)                        | Szerepel az eWeLink felhasználói visszajelzéseinek egyik témájában, **a Sonoff nyilvános változásnaplójában nem**. A Gen1 és Gen2 paneleket egyaránt érinti. Felhasználók szerint támogatja a Basic 5. generációs relét (BASIC-1GS). A CDN-en mindkét modellhez találtunk különbségcsomagokat a 4.0.12, 4.4.0, 4.5.1 és 4.6.0 verzióról, a 120P-hez ezen felül a 4.5.3-ról is                                                                                                                                                                       | Közösségi beszámolók kapcsolódási hibákról a csatlakoztatott eszközöknél. Egyes esetekben segített az újraindítás, másokban a hiba megmaradt. Ezt még nem ellenőriztük. Ellenőrizd egyetlen panelen, mielőtt több panelre telepíted.                                                                                                     |
| **4.8.0** (2026. augusztus)                     | **Nem találtunk kiadási bejelentést vagy változásnaplót.** A CDN vizsgálatakor bukkantunk rá. Az eWeLink egyik munkatársa 2026. július 16-án az [ütemterv témájában](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) augusztusra ütemezte a kiadást, és egy funkciót erősített meg: lehetőség lesz a panel automatikus frissítésére az eWeLink alkalmazáson keresztül. A CDN-en mindkét modellhez találtunk különbségcsomagokat a 4.0.12, 4.4.0, 4.5.1, 4.6.0 és 4.7.0 verzióról, a 120P-hez ezen felül a 4.5.3-ról is | A többi változás ismeretlen. Visszajelzési témát sem találtunk, így a stabilitásról nincs beszámoló. A kiadást még nem értékeltük. **Ha az automatikus frissítés alapértelmezés szerint be lesz kapcsolva, a panel felügyelet nélkül is telepítheti a firmware-t.** Ellenőrizd a beállítást, mielőtt egy rögzített verzióra hagyatkozol. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)         | A `com.eWeLinkControlPanel` natív **BTHome BLE-átjáróval** bővült (`BTHomeService` / `BTHomeBleHandler`, az Android `BluetoothLeScanner` felületén, továbbítás a `127.0.0.1:1884` címen). Mellette fut a Matter-vezérlő (`ChipDeviceController`) és a frissített Termux Zigbee2MQTT (`ember` adapter, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                                                                                                              | **BLE egyidejű használata:** ha Bluetooth Proxyt vagy más BLE-keresőt futtatsz a panelen, tiltsd le a `com.eWeLinkControlPanel` csomagot, hogy a BTHome BLE-keresője, a Matter-vezérlője és a Termux Zigbee 60 másodperces felügyelője ne versengjen a BLE-keresési helyekért.                                                           |

:::note
Ezek az eredeti 86P és 120P sajátosságai. Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, két relé, EFR32**MG24**) külön oldalon szerepel. A Sonoff ugyanazon a firmware-verzióvonalon adja ki a Gen1 és Gen2 frissítéseit (a 4.7.0 mindkettőt lefedi). Ebből sem külön firmware-vonalra, sem arra nem lehet következtetni, hogy az eredeti modell összes sajátossága a Gen2-re is érvényes.
:::

Egy tulajdonos, aki **S6E** alaplapra gyanakodott, egy firmware-kép telepítése után `px30_evb` shellpromptot és `s6_android_1.0.2` termékverziót jelentett. Ezek az értékek a telepített lemezképre vonatkoznak. Seaky a 3.3.5-ös firmware-t futtató **T6E** és a 3.7.0-s NSPanel Pro 86P összehasonlításakor egyenértékű SystemUI-kódot, szolgáltatáskódot és SELinux-beállításokat talált. ([S6E-beszámoló](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [termékverzió](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-összehasonlítás](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

Egy tulajdonos **S6** modellként azonosította a paneljét. Beszámolója szerint az NSPanel Pro 3.0 OTA-csomag telepítése után ugyanaz a firmware maradt a Zigbee-rádión. Az S6E és a T6E kompatibilitását továbbra sem ellenőriztük. Seaky arra figyelmeztet, hogy egy másik T6E-változaton a Sonoff-frissítés telepítése meghiúsulhat, vagy a készülék indíthatatlanná válhat. A pontos modellhez készült firmware-t használd. ([Beszámoló az S6 frissítéséről](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [T6E firmware-téma](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

A [**Smatek S9E**](/hu/hardware/panels/smatek/s9e/) és a [**Tuya TPA10**](/hu/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) külön hardverplatformok.

:::danger
A `ro.product.model` alapján nem lehet azonosítani a változatot, mert mindkettő `px30_evb` értéket jelent. A 86P és a 120P megkülönböztetéséhez használd a `ro.product.version` értékét vagy a kijelző műszaki adatait <span lang="en">or `ro.board.platform`</span>. A közelségérzékelés működése is modelltől és firmware-től függ. Az irányított beállítás az éppen elérhető értékeket kalibrálja és menti el, így nincs szükség firmware-specifikus osztályozó kiválasztására.
:::

<a id="gaining-adb-and-root-access"></a>

## Az adb és a rootjog elérése

A TPA10-től eltérően az NSPanel Pro **adb-kapcsolata nem kér jelszót**. Tesztkulcsokkal aláírt `userdebug` builddel érkezik (`ro.debuggable=1`), ezért az `adb root` működik, a `/system` pedig újracsatolható. A nehézséget a fejlesztői beállítások _elérése_ jelenti, mert az eWeLink firmware verziónként másképp rejti el őket. Blakadder útmutatóinak kivonata ([kézi telepítés](https://blakadder.com/nspanel-pro-sideload/), [egyéb tudnivalók](https://blakadder.com/nspanel-pro-secrets/)).

**Kezdeti hozzáférés (86P és 120P).** A firmware-től függ, hogy számítógép nélkül engedélyezhető-e a hálózati ADB az 5555-ös TCP-porton. Nincs igazolt, minden panelen működő kapcsoló. Az alábbi eWeLink fejlesztői mód használata az ott megjelölt firmware-en dokumentált. Ettől még nem biztos, hogy a TCP5555 minden újabb builden elérhető. Ha a hálózati ADB nem érhető el, használd a firmware-edhez dokumentált USB-s módszert. A rootparancsokhoz előbb létre kell hozni a kapcsolatot.

**1. Engedélyezd az adb-t.** A módszer a firmware-től függ.

- **Régebbi firmware:** nyisd fel a burkolatot (távolítsd el a hátoldali csavarokat és húzd ki az érintőpanel csatlakozóját), hogy hozzáférj az OTG USB-porthoz. Csatlakoztass hozzá egy számítógépet. Az adb közvetlenül működik USB-n keresztül.
- **1.3.2 firmware** <span lang="en">and later</span>: az **eWeLink alkalmazásban** nyisd meg a panel _Device Settings_ menüjét, és koppints nyolcszor a **Device ID** elemre. Ezzel bekapcsolod a fejlesztői módot, amelyben ismét elérhető az adb.
- **1.4-es és újabb firmware** (a fejlesztői módot eltávolították): a Sonoff indítóanimációja közben **ötször kapcsold ki és vissza** a panelt, hogy helyreállítási módban induljon. Ekkor futtasd az `adb install ultra-small-launcher.apk` parancsot. Újraindítás után állítsd be ezt alapértelmezett alkalmazásindítónak, majd a _Settings, System, About tablet, Build number_ útvonalon koppints hétszer a buildszámra a fejlesztői beállítások újbóli engedélyezéséhez. Ezután kapcsold be az USB-hibakeresést.

**2. Válts hálózati adb-re**, hogy a panel burkolatát zárva tarthasd.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Szerezz rootjogot.** A `userdebug` builden az `adb root` azonnal rootjogú adbd shellt ad. A panelalkalmazás a saját elkülönített környezetéből hívja meg a `su` parancsot, ezért tartós `su` példányt kell telepíteni a `/system` partícióra. A tesztelt változat a **SuperSU `su` 2.76** a `/system/xbin/su` útvonalon.

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
Csak **azután** tiltsd le az eWeLink alkalmazásokat (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`), hogy az adb és a `su` megbízhatóan működik, és más módon is el tudod érni a kezdőképernyőt, illetve vissza tudsz lépni. A panelalkalmazás navigációs műveletei ezt biztosítják. Az eWeLink **Zigbee-átjárója** ezektől az alkalmazásoktól függetlenül tovább fut. Eltávolítás helyett a [Zigbee-útválasztó kapcsolójával](#zigbee-gateway) kezeld.
:::

<a id="webview-update-this-first"></a>

## Először frissítsd a WebView-t

A frissen `3.5.1` firmware-re (buildszám: `164637`) telepített 86P gyári `com.android.webview` verziója **107.0.5304.105** (Chromium 107) volt. Ez túl régi egy mai Home Assistant-irányítópult megjelenítéséhez. Más firmware-eken és modelleken eltérhet, ezért frissítés előtt ellenőrizd a telepített szolgáltatót. Az archivált OTA-különbségcsomagokban nincs WebView APK, így a verziót a működő készüléken a `dumpsys webviewupdate` paranccsal olvastuk ki. A készülék adb-s frissítés után Chromium **138**-at futtat. A Home Assistantból indított telepítés vagy panelalkalmazás-frissítés telepítheti az ellenőrzött kompatibilis WebView-t. Ha ez a művelet félbemarad, a Home Assistant **Javítások** menüjében, a panel frissítéséhez tartozó bejegyzésben a **Próbáld újra** gombbal folytathatod. A kézi megoldás az adb-s frissítés. Lásd [A rendszer-WebView frissítése](/hu/hardware/guides/update-the-webview/#manual-fallback) útmutatót.

## LED

A vizsgált készüléken sem RGB-eszközcsomópontot a `/sys/class/leds` alatt, sem `/dev/ledjni` eszközt nem találtunk. Az NSPanel Prón tehát **nem ismert alkalmazásból vagy sysfs-en keresztül vezérelhető RGB LED** (vö. a TPA10 `avsux` csomópontjával és a WF1589T `/dev/ledjni` eszközével). A kijelző fényerejéhez és háttérvilágításához a szokásos Android-megoldások használhatók.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Az alkalmazásból közvetlenül elérhető fény- és közelségérzékelők

A TPA10 hőmérséklet- és páratartalom-érzékelői csak rootjoggal olvashatók. Az NSPanel Pro kombinált Sensortek érzékelője a szabványos `SensorManager` felületen keresztül érhető el. Az `android.sensor.light`, az `android.sensor.proximity` és az `android.sensor.accelerometer` értékeit egy közönséges alkalmazás is olvashatja rootjog nélkül. A panelalkalmazás itt közvetlenül olvassa a fény- és közelségadatokat. Hőmérséklet- és páratartalom-érzékelő nincs a panelben.

:::note
**A közelségérzékelő értékei a firmware-től és a modelltől is függenek.** A Sensortek STK3A5x érzékelő az előlap üvege mögött, a felső nyomtatott áramköri lap kivágásában helyezkedik el. A nyugalmi alapérték készülékenként nagyban eltér (az egyiken kb. 1000, a másikon kb. 4000). A _relatív_ változás számít, így a magas alapérték normális. Nagyjából a **3.3** firmware-ig többértékű mérést ad, körülbelül 50 ms-onként. Nagyjából a **3.3 és 3.4** közötti firmware-ekben a kernelillesztő bináris, 0 vagy 1 értékre váltott. **A 4.0.12 csak a 86P-n állította vissza a többértékű mérést**, a **120P bináris maradt**. Az irányított beállítás mindkét jelformát kalibrálja és elmenti az eredményt. A panel ezután normalizálja a használható tartományt a paneleiden. A profiloknak így nem kell firmware-enkénti küszöbértékeket, illetve a többértékű és a bináris jelhez külön osztályozót tartalmazniuk. (Források: seaky eszközeinek hibajegyei: [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) és [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).)
:::

<a id="bound-ic-devices"></a>

### Illesztőhöz rendelt I²C-eszközök

| I²C-cím             | Illesztőprogram vagy név     | Eszköz                                                                 |
| ------------------- | ---------------------------- | ---------------------------------------------------------------------- |
| `0-0020`            | `rk809`                      | PMIC                                                                   |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Hynitron kapacitív érintésvezérlő                                      |
| `2-003c`            | `tp`                         | Érintőpanel                                                            |
| `2-0046`            | `ls_stk3a5x` és `ps_stk3a5x` | Sensortek **STK3A5x** kombinált környezetifény- és közelségérzékelő    |
| `2-0047`            | `ls_stk3x3x` és `ps_stk3x3x` | Sensortek **STK3x3x** fény- és közelségérzékelő (alternatív alkatrész) |

Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) eltér. Egy tulajdonos két készülékről származó adatai szerint a fény- és közelségérzékelő `ls_stk3acx` és `ps_stk3acx` a `2-0048` címen, az érintésvezérlő pedig `chsc_cap_touch` az `1-002e` címen.

<a id="zigbee-gateway"></a>

## Zigbee-átjáró

Az NSPanel Pro beépített **Silicon Labs EFR32 Zigbee 3.0-rádiója** a `/dev/ttyS5` UART-on érhető el. A gyártó panelen futó átjárószoftvere (`/vendor/bin/siliconlabs_host/zgateway`) helyi MQTT-brókeren keresztül vezérli. Az eWeLink alkalmazások ugyanezt a szoftvert használják, ezért a panel gyárilag eWeLink Zigbee-központként működik.

A panelalkalmazás közvetlenül kezeli az átjárót. A `switch.<panel>_zigbee_router` bekapcsolásakor a panel a meglévő mesh hálózatot bővítő Zigbee-**útválasztóvá** válik. A kapcsoló elindítja az átjárót és beállítja a Repeater szerepet. Kikapcsoláskor leállítja az átjárót és felszabadítja a rádiót. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> A panel így közönséges útválasztóként jelenik meg a ZHA- vagy Zigbee2MQTT-koordinátorodban.

:::note
A szerepváltáshoz **nem kell újraírni a firmware-t**. Nincs `.gbl` fájllal vagy bootloaderrel kapcsolatos lépés. <span lang="en">it only sets the EZSP node type.</span> A partíciószintű firmware-műveletekről lásd [A firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót.
:::

:::note
**Nincs dokumentált vagy bevizsgált Thread Border Router.** A telepített gyártói szoftver Zigbee NCP-ként használja az EFR32-t. Az EFR32MG21 lapka több protokollt támogat, de ebből nem következik, hogy a panelen Thread firmware vagy határútválasztó fut. A Sonoff Matter Bridge-et dokumentál.

**A 4.x firmware átdolgozta a Zigbee-szoftvert.** Közösségi vizsgálat talált egy módosított Zigbee2MQTT-változatot, megváltozott helyi MQTT-jelszót és más indítási sorrendet. [A Sonoff dokumentálja a koordinátor és az útválasztó közötti váltást](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) a jelenlegi firmware-ben. A panelalkalmazás helyi brókert használó vezérlését a 3.x és korábbi verziókhoz fejlesztettük, ezért **4.x alatt módosításra szorulhat**. (Közösségi források: seaky eszközeinek hibajegyei: [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) és [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255), továbbá [a roottool 3. hibajegye](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**Egy bejelentő a gyári 3.8.0 firmware-t futtató NSPanel Pro 120 modellen igazolta a régebbi gyártói Zigbee-felügyeleti folyamat hibáját.** A [bejelentésben](https://github.com/panel-assistant/android/issues/34) leírt rekurzív `LD_LIBRARY_PATH` értékadást tartalmazó firmware-en idővel a felügyeleti folyamat minden külső parancsa `E2BIG` hibával meghiúsulhat. A folyamat egy teljes processzormagot lefoglalhat, és már nem indítja újra a leállt `zgateway` folyamatot. Az újraindítás csak átmenetileg szünteti meg a problémát. A bizonyítékokról és a biztonságos javítás feltételeiről lásd a [teljesítményhangolási útmutatót](/hu/manage/performance/). A bejelentő kerülőmegoldását függetlenül még nem ellenőriztük. A 4.0.12 és a 4.6.0 közösségi vizsgálatakor nem találták a hibás értékadást.
:::

<a id="requirements-firmware-220-or-later"></a>

### Követelmény: 2.2.0 vagy újabb firmware

A panelen a **gyártó saját** eWeLink és Sonoff átjárószoftvere fut. A verziója a panel firmware-éhez igazodik (például `sonoff-v3.5.4`). A Zigbee **útválasztó mód** az **NSPanel Pro 2.2.0-s firmware-ével** jelent meg (2023-ban, az eWeLink alkalmazás _Device Settings, Pilot Features, Zigbee Mode_ menüpontjában). A helyi átjárószoftver az 1.1.9-es csomagtól támogatja a jelismétlő szerepet.

- **Van átjáró** (legalább 2.2.0-s firmware vagy külön telepített átjáró). A panelalkalmazás észleli, és közzéteszi a `switch.<panel>_zigbee_router` entitást. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Nincs átjáró** (nagyon régi firmware, az átjárót nem telepítették). A kapcsoló **nem jelenik meg**, mert szükség van az átjáró indítószkriptjére. Frissíts a 2.2.0-s vagy újabb firmware-re.

A panelalkalmazás **vezérli** az átjárót. Az eWeLink binárisát nem tartalmazza és nem telepíti. A 4.x firmware alternatívát is kínál az útválasztó szerep mellett: Matter-hidat, illetve a Zigbee-eszközök exportálását a Home Assistantba MQTT Discovery útján.

<a id="gateway-health-and-automatic-containment"></a>

### Az átjáró állapota és a hibás működés automatikus korlátozása

Zigbee-képes panelen a `sensor.<panel>_zigbee_gateway_health` az útválasztó kapcsolójától függetlenül jelenti a gyártói átjáró állapotát. A be nem állított gyári átjáró így anélkül is látható, hogy a panelalkalmazás jogot kapna a leállítására.

Ha kifejezetten bekapcsoltad az útválasztó kapcsolóját, a panelalkalmazás 15 perc türelmi időt ad az indulásra és a párosításra. Utána percenként ellenőrzi a hibás működés két jelét. Az egyik, hogy a hálózat egyértelműen érvénytelen vagy a panel még nem csatlakozott, és az átjáró egy processzormag több mint 50%-át használja öt egymást követő méréskor. A másik, hogy az átjáró folyamatazonosítója tíz percen belül legalább háromszor megváltozik. Már csatlakozott útválasztó tartósan magas processzorterhelésénél az alkalmazás csak figyelmeztet, az útválasztó tovább működik. Ha a 4.x szoftver felépítése ismeretlen, vagy hiányzik a csatlakozás firmware-specifikus igazolása, a biztonságos alapértelmezett állapot `unknown`.

A Zigbee-útválasztó kapcsolójának bekapcsolása akkor is kifejezetten a Repeater módot kéri, ha a gyártói átjáró már fut. <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

A Beállítás lapon a Zigbee-útválasztó kapcsolója alatt találod a **Csatlakozás kérése** műveletet. Be- és kikapcsolni továbbra is csak a kapcsolóval lehet az útválasztót. Engedélyezd a csatlakozást a ZHA-ban vagy a Zigbee2MQTT-ben, majd kérd a csatlakozást és erősítsd meg, hogy a csatlakozás engedélyezve van. A művelet ismét beállítja a Repeater módot, új 15 perces türelmi időt indít, és rendszeresen lekérdezi az állapotot. A művelet nem indítja újra a panelt. A Panel Assistant 1.1-es verziója 4.x firmware-nél arra is utasítja az átjárót, hogy keresse meg a hálózatodat. A puszta kapcsoló ezt nem teszi meg, így 4.x panel csatlakoztatásához használd a **Csatlakozás kérése** műveletet. A gomb akkor nem érhető el, ha az útválasztó ki van kapcsolva, már csatlakozott, vagy az előző kérés után még tart a várakozási idő.

A türelmi idő végén a bekapcsolt, de még nem csatlakozott átjáróról tartós figyelmeztetés jelenik meg az Irányítópult és a Telepítés lapon. A figyelmeztetés a Beállítás lap fenti műveletére mutat. Ne hagyd ebben az állapotban, mert az ismételt csatlakozási kísérletek jelentős processzorterhelést okozhatnak. Csatlakoztasd útválasztóként, vagy kapcsold ki a Zigbee-útválasztót.

Ha egy beállított, régi átjáró teljesíti a hibás működés valamelyik feltételét, a panelalkalmazás tartósan kikapcsolja az útválasztó kapcsolóját, és egyszer tesz kísérletet a hibás működés korlátozására. A gyártói folyamatoknál kizárólag a Sonoff felügyeleti folyamatát, a `zgateway` folyamatot és a hozzá tartozó helyi brókert érintheti. Ha valamelyik folyamat nem állítható le, az alkalmazás lehetőség szerint eltávolítja az újraindításáért felelős mechanizmust, a tovább futó átjárófolyamatokat pedig 19-es nice értékre és az Android háttérfolyamatainak cpuset csoportjába sorolja. A kapcsoló későbbi bekapcsolása újabb türelmi időt és egy új kísérletet indít.

Az állapot attribútumai között megtalálható a firmware és a termék verziója, az átjáró felépítése és csomagverziója, a csatlakozási állapot és a szerep, az átjáró és felügyeleti folyamata kerekített processzorterhelése, a közelmúltbeli újraindítások száma és az intézkedés eredménye. Az attribútumok soha nem tartalmazzák a Zigbee-hálózati kulcsot, a helyi bróker nyers hitelesítő adatait, a rádió MAC-címét vagy az átjáró nyers `netinfo` adatait.

<a id="migrating-from-nspaneltools"></a>

### Átállás az NSPanelToolsról

Ha egy régebbi panelre az NSPanelTools telepítette a Sonoff-átjárót, a `/vendor` alatt lévő átjárószoftver az NSPanelTools eltávolítása után is megmarad. A kettős műveletek elkerüléséhez távolítsd el az NSPanelToolst a Panel Assistant kijelző- és érzékelővezérlésének engedélyezése előtt. A Panel Assistant a meglévő átjárót is tudja vezérelni. Ha bekapcsolva hagyod a Zigbee-útválasztó kapcsolóját, a rendszerindításkor akkor is elindítja az átjárót, ha a korábbi indítási mechanizmust már eltávolították.

<a id="ezsp-host-stack-internals"></a>

### Az EZSP gazdagépszoftver működése

A korábbi, eredeti gyártói szoftverben (3.x és régebbi) a rádió **EZSP NCP firmware-t** futtat (EFR32MG21, EZSP v8). A `zgateway` az EZSP _gazdagépoldali_ binárisa a `/vendor/bin/siliconlabs_host/` könyvtárban. A saját `guard_process.sh` felügyeleti folyamata tartja életben, amely rendszerindításkor indul és 5 másodpercenként ismétlődik. Vezérlése a **helyi mosquitto brókeren** keresztül történik a `127.0.0.1:1883` címen. A bróker névtelen hozzáférést engedélyez, a `mosquitto.conf` fájlban a `password_file` sor ki van kommentezve. A 4.x szoftver a fent leírtak szerint eltér.

- A szerep lekérdezése: a `zigbee/system/network-role/information` válasza `{"role":"Repeater"|"Coordinator"}`
- Szerepváltás: a `{"role":"Repeater"}` üzenet közzététele a `zigbee/system/network-role/switch` témában

A „Repeater” a meglévő mesh hálózatot bővítő útválasztó mód. A szerep megmarad az NCP nem felejtő memóriájában. Az eWeLink _alkalmazások_ törlése nem távolítja el a gyártói `zgateway` binárist, mert a `/vendor` partícióban található, APK-tól függetlenül.

Ha teljes értékű, önálló Zigbee2MQTT- vagy ZHA-koordinátort szeretnél _a panelen_, lásd a [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee) projektet, amely lecseréli a gazdagépszoftvert. Ez erőforrás-igényesebb megoldás, a panelalkalmazás más módszert használ.

<a id="access-model-summary"></a>

## A hozzáférési módok összefoglalása

- **Fény- és közelségérzékelő, gyorsulásmérő:** közvetlenül elérhető az alkalmazásból (`SensorManager`).
- **Kijelzőfényerő, alvó mód, navigáció, szövegfelolvasás:** szabványos Android-felületek (a háttérvilágítás tényleges lekapcsolásához `su` kell).
- **LED:** nincs bevizsgált vezérlés.
- **Zigbee:** az EFR32-rádiót a panelen futó átjáró helyi brókerén keresztül lehet vezérelni (`switch.<panel>_zigbee_router`).
- **Rádiók:** Zigbee 3.0, Wi-Fi és Bluetooth.

<a id="performance-expectations"></a>

## Várható teljesítmény

Összetett irányítópultoknál az NSPanel Pro **processzora és memóriája korlátozza a teljesítményt**.

- Üresjáratban 408 MHz-en fut, és kb. 500 MB RAM-ot használ. Egy erőforrás-igényes irányítópult mindkettőt erősen terheli.
- **A 2 GB RAM a fő korlát.** Az irányítópult WebView-ja, az Android és a háttérben futó alkalmazások ugyanazon a memórián osztoznak. A sok kártyát, nagy képeket, hosszú előzménygrafikonokat vagy erőforrás-igényes egyéni kártyákat tartalmazó irányítópultokon a WebView újratöltődhet, a megjelenítés pedig akadozhat.
- Az A35 magokon az oldalváltások és animációk láthatóan lassabbak, mint az A55-ös vagy A72-es paneleken.

A beépített megjelenítőnél kezdd a [teljesítményhangolási útmutatóban](/hu/manage/performance/) ismertetett automatikus irányítópult-entitásszűrővel. Így a panel kihagyhatja az irányítópulton soha meg nem jelenő állapotok feldolgozását. Az irányítópult egyszerűsítése előtt az Irányítópult lapon lévő teljesítménykártyák segítségével keresd meg a továbbra is erőforrás-igényes nézeteket, valamint a memória- vagy hőmérséklet miatti korlátozásokat.
