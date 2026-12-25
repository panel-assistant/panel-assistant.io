---
title: Sonoff NSPanel Pro
description: Az eredeti Sonoff NSPanel Pro 86P és 120P hardveradatai. Rockchip PX30 platformra épülő panelek beépített Zigbee-rádióval.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A telefonodon az eWeLink alkalmazásban [kapcsold be az adb-t](#gaining-adb-and-root-access), majd [telepítsd a panelalkalmazást](/hu/install/installing-ha-paneld/).

Ez az oldal a **[86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/)** és a **[120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/)** modellt ismerteti, a kétrelés **[NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/)** modellt nem.

<a id="gaining-adb-and-root-access"></a>

## Az adb és a rootjog elérése

:::caution
**Egy 120P készüléken az USB-porton keresztüli tápellátás gyári frissítést indított el, amely törölte a panel alkalmazásait és beállításait.** A 120P-n először az eWeLink alkalmazással próbálkozz. Csak akkor használj USB-t, ha készen állsz a panel újbóli beállítására.
:::

Az adb segítségével számítógépről vagy a Home Assistantból telepíthetsz alkalmazásokat a panelre. **Nincs adb-jelszó**. Az `adb` parancsot tartalmazó lépések előtt [telepítsd az adb-t a számítógépedre](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Kapcsold be az adb-t

**1.3.2-es vagy újabb firmware esetén, illetve ha nem tudod a verziószámot:**

1. Kapcsold össze a panelt az eWeLink-fiókoddal.
2. A telefonodon az **eWeLink alkalmazásban** nyisd meg a panel _Eszközbeállítások_ menüjét, ne magán a panelen.
3. Koppints nyolcszor az **Eszközazonosító** elemre, vagy addig, amíg meg nem jelenik a _Fejlesztői mód_.
4. Ott kapcsold be az adb-t.

Egyes firmware-verziókban ezzel a hálózati adb-t is bekapcsolod, így a burkolat zárva maradhat.

Az ellenőrzéshez futtasd a számítógépeden az `adb connect <panel-ip>:5555` parancsot. A panel címét az útválasztódhoz csatlakoztatott eszközök listájában találod.

Ha sikerül csatlakozni, hagyd ki a 2. lépés parancsait. Ha nem, kövesd a régebbi firmware-hez tartozó USB-s lépéseket. A 120P-n ezek törölhetik a panel alkalmazásait és beállításait.

**Régebbi firmware:** használd a burkolaton belüli USB-portot.

1. A kismegszakítóval kapcsold le a hálózati áramot. Hagyd lekapcsolva, amíg a panel számítógéphez csatlakozik.
2. A 86P-n távolítsd el a hátoldali csavarokat, és húzd ki az érintőpanel csatlakozóját. A port a hátlap és a nyomtatott áramköri lap mögött található.
3. Csatlakoztasd a számítógépet USB-n keresztül. A 120P-n ez törölheti a panel alkalmazásait és beállításait.

A 120P portja is a burkolaton belül van, de a 2. lépés csak a 86P-re vonatkozik.

**Csak akkor, ha az eWeLink alkalmazásban nem érhető el a fejlesztői mód** (az 1.4-es verziótól egyes firmware-eknél jelezték ezt): kényszerítsd ki a panel helyreállítási módban történő indítását. **Ez törli a panel alkalmazásait és beállításait.** A helyreállítási partíción lévő firmware-t is visszaállítja, ami gyakran a panel eredeti, régebbi verziója.

1. Töltsd le az [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) alkalmazást a számítógépedre.
2. A kismegszakítóval kapcsold le a hálózati áramot, majd nyisd fel a burkolatot, és csatlakoztass egy számítógépet USB-n keresztül. Hagyd lekapcsolva a hálózati áramot, amíg a számítógép csatlakozik.
3. A Sonoff indítóanimációja közben kapcsold ki és vissza a panel tápellátását **ötször**. Nyitott burkolatnál ehhez soha ne használd a hálózati kismegszakítót.
4. Miközben a panel helyreállítási módban indul futtasd az `adb install ultra-small-launcher.apk` parancsot.
5. Újraindítás után állítsd be ezt az alkalmazásindítót (kezdőképernyő-alkalmazást) alapértelmezettként.
6. A _Beállítások, Rendszer, A táblagépről, Buildszám_ útvonalon koppints hétszer a buildszámra, majd kapcsold be az USB-hibakeresést.

<a id="2-switch-to-network-adb"></a>

### 2. Válts hálózati adb-re

Amíg az adb USB-n keresztül működik, futtasd ezeket a parancsokat a számítógépen:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Saját alkalmazás telepítéséhez futtasd az `adb -s <panel-ip>:5555 install your-app.apk` parancsot.

<a id="3-root"></a>

### 3. Rootjog

A rootjog nem kötelező, a panelalkalmazás [nélküle is telepíthető és futtatható](/hu/hardware/guides/root-access/#what-root-is-for). Ezen a panelen rootjoggal az alkalmazás teljesen le tudja kapcsolni a háttérvilágítást.

A rootjog a gyári beállítások visszaállítása után is megmarad. Az eWeLinkben regisztrált, rootolt panelek [egyes felhőfunkciókat is végleg elveszítenek](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

A rootjoghoz a panelalkalmazásnak tartósan telepített `su` programra van szüksége. Ez ad rootjogot az alkalmazásoknak. A tesztelt változat a **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Ne tiltsd le az eWeLink alkalmazásokat (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`), amíg az adb és a `su` egyaránt megbízhatóan nem működik. Arra is szükséged van, hogy más módon is elérd a kezdőképernyőt és vissza tudj lépni, például a panelalkalmazás navigációs műveleteivel. A 4.x firmware-en a `com.eWeLinkControlPanel` letiltása után a Zigbee-átjáró kikapcsolva maradhat, ha nincs bekapcsolva a [Zigbee-útválasztó kapcsolója](#zigbee-gateway).

Források: blakadder útmutatói a [kézi telepítésről](https://blakadder.com/nspanel-pro-sideload/) és az [egyéb tudnivalókról](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Először frissítsd a WebView-t

Az irányítópultot a rendszer WebView-ja jeleníti meg. A Home Assistantból indított telepítés vagy panelalkalmazás-frissítés telepítheti az ellenőrzött, kompatibilis WebView-t.

Ha a frissítés félbemarad, a Javítások menüben a panel frissítéséhez tartozó bejegyzésben válaszd a **Próbáld újra** lehetőséget. A [kézi megoldás](/hu/hardware/guides/update-the-webview/#manual-fallback) az adb-s frissítés.

Egy 3.5.1-es firmware-t futtató 86P gyárilag Chromium 107-tel (`107.0.5304.105`) érkezett. Ez túl régi egy mai Home Assistant-irányítópult megjelenítéséhez. A készülék adb-s frissítés után Chromium 138-at futtat. Először ellenőrizd a telepített verziót.

<a id="variants-86p-and-120p"></a>

## Változatok: 86P és 120P

|                       | 86P                                                                         | 120P                                                                                               |
| --------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Kijelző               | **480×480** képpontos, négyzetes, kb. 4 hüvelyk, 160 dpi, csak álló tájolás | **750×1334** képpontos, álló tájolás, 240 dpi (felülírt érték: 250 dpi), fekvő tájolás is elérhető |
| Lapka                 | Rockchip **PX30**                                                           | Rockchip **RK3326-S**, ugyanabból a családból                                                      |
| `ro.product.version`  | `NSPanel86P_x.y.z` vagy `s6_android_x.y.z`                                  | `NSPanel120P_x.y.z`                                                                                |
| Teljes firmware-képek | A **3.0.0** verzióig, valamint a **4.0.12**                                 | Csak a **4.0.12**                                                                                  |

Mindkét modellben van:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM és kb. 3,5 GB tárhely a `/data` partíción
- Zigbee 3.0, Wi-Fi és Bluetooth, de nincs NFC, infravörös kapcsolat, Ethernet vagy mobilhálózat
- a [hangasszisztenssel](/hu/manage/voice-assistant/) működő mikrofon és hangszóró

Mindkettő `px30_evb` modellazonosítót ad meg. A kijelző mérete alapján különböztetheted meg őket, vagy futtasd az `adb shell getprop ro.product.version` parancsot.

<a id="firmware-quirks-by-version"></a>

### Firmware-verziónkénti sajátosságok

Mindkét modellnél a **4.0.12** verziónál érdemes maradni, ha óvatos akarsz lenni. Az újabb kiadásokat először egyetlen panelen próbáld ki. A firmware felírását tényleges készüléken csak a **4.4.0** verzióig teszteltük.

A táblázat az eWeLink alkalmazásban látható verziószámokat használja, nem a `ro.product.version` értékét.

| Firmware           | Mi változik                                                                                                                                                                                                                                      | Teendő                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 és újabb**   | Beszámolók szerint eltávolították a fejlesztői módot, de a tulajdonosok szerint az 1.7.0 és a 3.4.0 verzión működik. A vizsgált 4.x firmware-ekben is megtalálható                                                                               | [Először az eWeLink alkalmazással próbálkozz](#gaining-adb-and-root-access). Az alternatív módszer **törli a panel alkalmazásait és beállításait**. |
| **4.0.0**          | Tartalmazza az F-Droid alkalmazásboltot                                                                                                                                                                                                          | Ellenőrizd, hogy az **APP** és az **OS** verziója is legalább 4.0.0.                                                                                |
| **4.5.1 és 4.5.2** | Sok tulajdonos számolt be mindkét modellen kb. 10–60 percenként ismétlődő újraindulásokról. Ezt nálunk nem sikerült reprodukálni                                                                                                                 | Használd a 4.0.12 verziót, vagy tesztelj egy újabb kiadást egyetlen panelen.                                                                        |
| **4.5.3**          | Automatikus Matter-felderítés. A 120P-n a rendszer firmware-ét, a 86P-n csak az alkalmazásokat frissíti                                                                                                                                          | Nincs bizonyíték kifejezetten ezt a verziót érintő ismétlődő újraindulásra.                                                                         |
| **4.6.0**          | Helyi webportál a `nspanelpro.local` címen. Innen érhető el a Home Assistantba történő exportálás MQTT Discovery útján és a Matter Bridge. Mindkettő [a 4.1.0 verzióban jelent meg](/hu/hardware/firmware/nspanel-pro/)                          | A 4.6.2 csak alkalmazásfrissítés.                                                                                                                   |
| **4.7.0**          | A BASIC-1GS kapcsoló vezérlése a képernyőről. [Tulajdonosok beszámolói szerint](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) az aleszközöknél kapcsolódási hibák jelentkeznek. Ezt még nem ellenőriztük                         | Egyeseknél az újraindítás segített, másoknál nem.                                                                                                   |
| **4.8.0**          | Képernyőforgatás, több Zigbee-eszköz és a Smart Security vezérlése a Home Assistantból. Az eWeLink munkatársai [ismertettek egy automatikus frissítési lehetőséget](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | A stabilitás ismeretlen. Ellenőrizd az automatikus frissítés beállítását, különben a panel magától is frissülhet.                                   |
| **4.9.x**          | A `com.eWeLinkControlPanel` BTHome Bluetooth-átjáróval bővült                                                                                                                                                                                    | Ha a panelen Bluetooth-proxy fut, tiltsd le ezt az alkalmazást. Előbb olvasd el, [mikor biztonságos ez](#3-root).                                   |

A kiadási megjegyzéseket a [Sonoff változásnaplójában](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq), a letöltéseket és a firmware felírásának útmutatóját az [NSPanel Pro firmware-oldalán](/hu/hardware/firmware/nspanel-pro/) találod. Firmware-csere előtt olvasd el [A firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes) útmutatót. Ezen a panelen ne használd az `rkdeveloptool` eszközt.

A pontos modellhez készült firmware-t használd. A Tuya S6E és T6E hardvere eltér, a kompatibilitást velük még nem ellenőriztük. Seaky arra figyelmeztet, hogy egy Sonoff-frissítés [indíthatatlanná tehet egy másik T6E-változatot](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Tulajdonosi beszámolók: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) és [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Zigbee-átjáró

A panelalkalmazás telepítése után a panel Zigbee-**útválasztóként** bővítheti a meglévő ZHA- vagy Zigbee2MQTT-hálózatodat. Ehhez **2.2.0-s vagy újabb** firmware kell, amely tartalmazza a Sonoff saját Zigbee-átjárószoftverét. Enélkül az alábbi kapcsoló nem jelenik meg.

1. Engedélyezd a csatlakozást a ZHA-ban vagy a Zigbee2MQTT-ben.
2. Kapcsold be a `switch.<panel>_zigbee_router` kapcsolót.
3. A 4.x firmware-en a panelalkalmazás Beállítás lapján válaszd a **Csatlakozás kérése** műveletet is. Ezeken a verziókon a kapcsoló önmagában nem indít hálózatkeresést.

A panel ezután útválasztóként jelenik meg a ZHA-ban vagy a Zigbee2MQTT-ben. Ha 15 perc elteltével sem csatlakozott, próbáld újra, vagy kapcsold ki a kapcsolót. Az ismételt csatlakozási kísérletek jelentős processzorterhelést okozhatnak.

A 3.x és korábbi firmware-verziókon a panelalkalmazás kikapcsolhatja a kapcsolót, ha az átjáró hibásan működik. A `sensor.<panel>_zigbee_gateway_health` érzékelő az átjáró állapotát mutatja. Ha a 4.x átjáró felépítését nem ismeri fel, az érték `unknown`.

A panelalkalmazás támogatja a 4.0.12 verzióban található átjáró felépítését. Egy újabb 4.x kiadáshoz szükség lehet az alkalmazás frissítésére. Közösségi források: seaky eszközeinek [241.](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244.](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) és [255.](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) hibajegye.

Ehhez a panelhez nincs dokumentált Thread Border Router.

**Magas processzorterhelés a gyári 3.8.0-s firmware-en:** egy tulajdonos egy 120P készüléken [igazolta a gyártó Zigbee-felügyeleti folyamatának hibáját](https://github.com/panel-assistant/android/issues/34). A folyamat egy teljes processzormagot lefoglalhat, és megakadályozhatja a Zigbee működésének helyreállását. Az újraindítás csak átmenetileg segít.

A közösségi vizsgálatok a 4.0.12 és a 4.6.0 verzióban nem találták meg a hibát. A panelalkalmazás figyelmeztethet, ha észleli. Mielőtt megpróbálnád kijavítani, olvasd el a [teljesítményhangolási útmutatót](/hu/manage/performance/).

**Átállás az NSPanelToolsról:** távolítsd el az NSPanelToolst a Panel Assistant kijelző- és érzékelővezérlésének engedélyezése előtt. Az NSPanelTools által a `/vendor` könyvtárba telepített átjárószoftver megmarad, és a Panel Assistant használni tudja.

Ha inkább teljes értékű Zigbee2MQTT- vagy ZHA-koordinátort szeretnél futtatni a panelen, lásd a [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee) projektet. Ez lecseréli a gyártó átjáróját.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Az alkalmazásból közvetlenül elérhető fény- és közelségérzékelők

A panelalkalmazás rootjog nélkül olvassa a fény- és közelségadatokat. Gyorsulásmérő is van a panelben, hőmérséklet- és páratartalom-érzékelő viszont nincs.

Futtasd a közelségérzékelés irányított beállítását, mert a mért értékek készülékenként, modellenként és firmware-verziónként eltérnek. A magas nyugalmi érték normális.

- **Régebbi firmware:** többértékű mérés.
- **Nagyjából a 3.0.0 és 3.4 közötti valamelyik verziótól (a beszámolók eltérnek) a 4.0.12-ig:** többnyire csak közeli vagy távoli állapot. Egy 86P tulajdonosánál a 3.7.0 verzión még működött a többértékű mérés.
- **4.0.12:** a 86P-n ismét többértékű a mérés, a 120P továbbra is csak közeli vagy távoli állapotot jelez.

Források: seaky eszközeinek [142.](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144.](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171.](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) és [262.](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) hibajegye.

## LED

Nem találtunk vezérelhető RGB LED-et.

<a id="performance-expectations"></a>

## Várható teljesítmény

A teljes mértékben támogatott panelek között ez a modell [a belépőszintet képviseli](/hu/hardware/#performance-comparison). A sok kártyát, nagy képeket vagy hosszú időszakot átfogó előzménygrafikonokat tartalmazó nagy irányítópultok akadozhatnak és újratöltődhetnek. Kezdd a [teljesítményhangolási útmutatóban](/hu/manage/performance/) ismertetett automatikus irányítópult-entitásszűrővel.

<a id="also-sold-as"></a>

## Más elnevezések

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
