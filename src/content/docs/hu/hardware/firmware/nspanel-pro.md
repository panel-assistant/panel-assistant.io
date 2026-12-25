---
title: A Sonoff NSPanel Pro firmware-ének kiválasztása és telepítése
description: Melyik firmware-t válaszd a Home Assistant-panelként használt Sonoff NSPanel Pro készülékhez, és hogyan telepítsd?
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Csak a saját modelledhez készült [firmware-fájlokat](/hu/hardware/firmware/builds/) használd. A **86P** kijelzője négyzet alakú, 480×480 képpontos, a **120P** kijelzője pedig álló, 750×1334 képpontos.

A négyzet alakú, kétrelés [Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) másik modell, erre ez az útmutató nem vonatkozik. Letöltés előtt [nézd meg, hogyan különböztetheted meg a modelleket](/hu/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Firmware-verzió kiválasztása Home Assistant-panelhez

- **A későbbi 3.x verziók** jók a kizárólag irányítópultként használt panelekhez, és megmarad a Web Shortcut funkció. Egy modern irányítópulthoz szükség lehet a [WebView frissítésére](/hu/hardware/panels/sonoff/#webview-update-this-first).
- **A 4.0.12** az óvatosabb választás közvetlenül telepített alkalmazásokhoz. Ha ennél a verziónál szeretnél maradni, a panelen válaszd a **Beállítások → Névjegy → Firmware-frissítések letiltása** lehetőséget.
- **Az újabb verziók** további gyártói funkciókat kínálnak. Nézd át a [jelentett problémákat](#what-changes-by-version), majd először egyetlen, helyreállítható panelen próbáld ki a kiválasztott verziót. Itt még nem telepítettünk 4.4.0 utáni firmware-t.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Firmware telepítése a panelre (hardveren ellenőrizve a 4.4.0-ig)

A telepítés hálózaton keresztül működik, és megőrzi az alkalmazásokat, a beállításokat, az ADB-t és a frissített WebView-t. Ezzel a módszerrel egy 120P-t 3.7.1-ről 4.0.12-re, majd 4.4.0-ra frissítettünk.

Szükséged lesz egy számítógépre, amelyen elérhető az `adb`, valamint egy [rootolt panelre](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access). A parancsok futtatása előtt állítsd be a `DEV=<panel-ip>:5555` változót a paneled címével.

<a id="pick-your-files"></a>

### A fájlok kiválasztása

A teljes ROM a teljes firmware-t tartalmazza. A különbözeti csomag egy adott verzióról egy másik, pontosan meghatározott verzióra frissít.

- **3.x vagy korai 4.0.x verzióról:** először telepítsd a 4.0.12 teljes ROM-ját. Ha újabb verziót szeretnél, ezután telepítsd a 4.0.12-ről arra a verzióra frissítő különbözeti csomagot.
- **Másik 3.x verzióra:** használj különbözeti csomagokat. A 3.0.0 utáni 3.x verziókhoz nem találtunk teljes ROM-ot.
- **4.0.12-ről vagy újabb verzióról:** keresd meg a [verziók jegyzékében](/hu/hardware/firmware/builds/) a telepített verzióról a kívánt verzióra frissítő különbözeti csomagot.
- **A csak alkalmazásokat frissítő kiadásokhoz** nincs különbözeti ROM-csomag. Ilyen a 86P-n a 4.5.3, illetve mindkét modellen a 4.6.2.

<a id="flash"></a>

### Telepítés

:::danger
Soha ne használj a másik modellhez készült firmware-t. A 3.5.0-s vagy újabb verzióról soha ne térj vissza 3.0.0-nál régebbi verzióra ([seaky közösségi karbantartó figyelmeztetése](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Telepítés előtt készíts biztonsági mentést.
:::

1. **Ellenőrizd a panelt.** Az `adb -s $DEV shell` paranccsal megnyitott parancsértelmezőben futtasd a következőket:

   - A `getprop ro.product.version` kimenete a 120P-n `NSPanel120P` előtaggal kezdődik. A 86P-n az előtag `NSPanel86P` vagy `s6_android`. Az utána következő szám nem a firmware verziószáma.
   - A `getprop ro.build.display.id` a firmware verzióját mutatja.
   - A `getprop ro.crypto.state` parancsnak `unsupported` értéket kell visszaadnia.
   - Az `su` parancsnak működnie kell.

2. **A `userdata` kivételével minden partícióról készíts biztonsági mentést.** Az `STSN`, a `keypart` és a `smatek` is legyen benne, mert ezek tárolják a panel azonosító adatait.

   - A panelen rootként futtasd a `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` parancsot. A `<p>` helyére írd a partíció nevét. Ezután másold át a fájlt az `adb pull` paranccsal.
   - Ellenőrizd, hogy a fájl mérete megegyezik-e a `blockdev --getsize64` által megadott értékkel.
   - Ne továbbítsd a partíció tartalmát közvetlenül az `adb exec-out` vagy az `adb shell ... dd` paranccsal. Ettől hibaüzenet nélkül megsérül a biztonsági mentés.

3. **Másold a firmware ZIP-fájlját a panelre.** Ha az ellenőrzőösszeg eltér a számítógépen lévő példányétól, állj meg.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Telepítsd a frissítést:** mielőtt továbblépsz, vesd össze a `head` kimenetét a parancs melletti megjegyzéssel.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   A panel újraindul, és a képernyőn megjelenik a telepítés állapota. A teljes ROM telepítése körülbelül 5 percig, a különbözeti csomagé körülbelül 13 percig tart. Ezután a panel magától újraindul.

5. **Csatlakozz újra, és ellenőrizd a verziót** a `getprop ro.build.display.id` paranccsal.

6. **Ha szükséges, telepítsd a különbözeti csomagot** a 3–5. lépés megismétlésével. A 4.4.0 utáni különbözeti csomagok kísérleti jellegűek.

<a id="what-changes-by-version"></a>

## Változások verziónként

A „Jelentették” azt jelenti, hogy tulajdonosok számoltak be a jelenségről. Sok esetet itt nem reprodukáltunk. A gondolatjel azt jelzi, hogy a modellt nem adták meg. Az eWeLinkben látható verziószámot használd.

A gyártói funkciókat a [Sonoff változásnaplója](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) ismerteti.

| Firmware                                                                                                                    | Modell    | Mit tapasztalhatsz                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 és későbbi 1.x verziók                                                                                                | 86P       | Jelentették: a gyári parancsértelmezőben [kevesebb parancs érhető el](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Mielőtt szkriptekre vagy mentési útmutatókra hagyatkoznál, ellenőrizd, mi érhető el a saját paneleden. ([Megjegyzések a BusyBoxról](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))        |
| 1.10.0 és újabb verziók                                                                                                     | 86P       | Jelentették: [egyetlen érintés felébreszti a kijelzőt](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Amíg a kijelző ki van kapcsolva, az alkalmazások [nem kapják meg az érintési gesztusokat](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                   |
| Körülbelül 3.0.0-tól 3.4-ig (a beszámolók eltérnek)                                                                         | 86P       | Jelentették: a közelségérzékelő az 1.11.0-nál megfigyelt többfokozatú értékek helyett [csak közeli vagy távoli állapotot jelez](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                           |
| 3.5-től 3.7-ig                                                                                                              | –         | Jelentették: egy [sikertelen frissítés](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) után a helyreállítási menü jelent meg, amely a hangerőgombok és a bekapcsológomb használatát kérte.                                                                                                                                                                                                      |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Közvetlenül telepíthetők alkalmazások, támogatja az F-Droidot, és tartalmazza a Termuxot. A Web Shortcut funkciót fokozatosan kivezetik, így az irányítópulthoz telepített alkalmazás szükséges.                                                                                                                                                                                                              |
| Korai 4.x verziók                                                                                                           | –         | Jelentették: másik kezdőképernyő-alkalmazás használatakor a [Zigbee-átjáró offline maradt](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958), amíg el nem indult a gyári alkalmazás, vagy rootként le nem futott a [gyártó indítószkriptje](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164). A Panel Assistant ezt a szkriptet használja. |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Jelentették: véletlenszerű újraindulások, bekapcsolási problémák, a Home Assistant Companion alkalmazás futása közben nem működő képernyővédő, el nem rejthető [lebegő gomb](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) és a tesztek után eltűnő [érintésteszt-réteg](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16).                                   |
| 4.0.12                                                                                                                      | 86P, 120P | A 86P-n visszatér a [többfokozatú közelségérzékelés](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Jelentették: a 120P továbbra is [csak közeli vagy távoli állapotot jelez](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                        |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Megjelenik a Matter Bridge, és a Zigbee-eszközök MQTT-n keresztül megoszthatók a Home Assistant rendszerrel. Jelentették: az MQTT-közvetítő újraindítása után az entitások értéke a következő változásig üres marad.                                                                                                                                                                                          |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Megjelenik az alkalmazásváltó, választható a kezdőképernyő-alkalmazás, és beállítható az automatikus indítás. Jelentették: lefagyások, újraindulások és a Zigbee-hálózat lassabb újraépülése.                                                                                                                                                                                                                 |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | MQTT-n keresztül elérhetővé válnak a kijelző, a hangszóró és a fényerősség entitásai. Jelentették: nehézkes az érintéses kezelés, és a beállítások módosításakor alaphelyzetbe állnak a fűtési ütemezések.                                                                                                                                                                                                    |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | A panel közeledésre felébredhet, MQTT-n keresztül pedig hangot lehet rögzíteni a mikrofonnal és lejátszani a hangszórón. A 120P továbbra is csak közeli vagy távoli állapotot jelez. Jelentették: a fűtés a beállított hőmérséklet elérésekor nem kapcsol ki, és a közelségérzékelés kattogást okoz. Az érintési hangok vagy a közelségérzékelés kikapcsolásával megszűnhet a kattogás.                       |
| 4.5.1 és 4.5.2                                                                                                              | 86P, 120P | Jelentették: a panel körülbelül 10–60 percenként újraindulási ciklusba kerül.                                                                                                                                                                                                                                                                                                                                 |
| 4.6.0                                                                                                                       | –         | Megjelenik a helyi webportál.                                                                                                                                                                                                                                                                                                                                                                                 |
| 4.7.0                                                                                                                       | –         | Jelentették: frissítés után [megszakad az aleszközök kapcsolata](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Az újraindítás egyes eszközöknél megoldotta a problémát, de nem mindegyiknél.                                                                                                                                                                                                 |
| 4.8.0                                                                                                                       | –         | Nem találtunk visszajelzést, a stabilitása ismeretlen.                                                                                                                                                                                                                                                                                                                                                        |

Ha frissítés után megváltozik a közelségérzékelés, futtasd a Panel Assistant közelségérzékelési beállítóvarázslóját.

USB-s Ethernet-kapcsolathoz [egy tulajdonos](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) két adaptert is működésre bírt egy 120P-n. A firmware verzióját nem adta meg. A 86P-jén egy Ugreen adapter sem a 2.2-es, sem a 3.5-ös verzióval nem működött.

<a id="cdn-url-scheme"></a>

## A CDN URL-címeinek felépítése

Erre csak akkor van szükséged, ha magad szeretnél ellenőrizni egy letöltési címet.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modell   | SoC      | `<channel>`          | A különbözeti csomag fájlneve   |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

Az `<INDEX>` az egyes kiadásokhoz tartozó sorszám, amely a verziószámból nem határozható meg. Az azonos célverzióra frissítő összes különbözeti csomag indexe megegyezik.

Cím ellenőrzése:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

**403**-as válasz esetén a kiadás másik címen még elérhető lehet.
