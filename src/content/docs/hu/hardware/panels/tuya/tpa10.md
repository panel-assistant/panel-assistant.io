---
title: Tuya TPA10
description: Kapcsold be az ADB-t, cseréld le a régi WebView-t a 10,1 hüvelykes, Rockchip rk3566 processzoros Tuya TPA10 fali panelen, és nézd meg, mi működik az egyes firmware-verziókkal.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 hüvelyk, 1920 × 1200
support: Teljes
root: 'Firmware-függő. A teljes hardvervezérlést a 2.6.8-beta.33 verzión ellenőriztük a root segédprogrammal. A tulajdonosok szerint a 3.6.023 verzión nincs rootjog, de az alkalmazás enélkül is fut.'
webview_ships_with: 'Chromium 83 a tesztelt 2.6.8-beta.33 verzión, 141.0.7390.111 a 3.6.023 verzión (tulajdonosi beszámoló)'
webview_can_reach: 'A 2.6.8-beta.33 verzión a Chromium 156.0.8078.47 igazoltan működik a rootjoggal végzett csere és az ugyanattól az aláírótól származó frissítés után. A legmagasabb elérhető verzió még nem ismert.'
released: '2023-08 (becsült)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Ezen a néven szerepel a Tuya katalógusában'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Kereskedelmi neve és az FCC nyilvántartásában szereplő neve'
  - brand: Tuya
    name: 'T2E'
    note: 'A kereskedőknél és az online piactereken szereplő modellnév'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'A MOES kínálatában CCP-TY10 cikkszámmal szerepel. Egy tulajdonos szerint a dobozban TPA10-M2E van.'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Mielőtt elkezded, ellenőrizd a panel firmware-verzióját. A lépéseket egy [rootolt](/hu/hardware/guides/root-access/), Android 11-et futtató készüléken teszteltük, amelyen a `2.6.8-beta.33` firmware volt.

1. Ezen a verzión [kapcsold be az ADB-t USB-n keresztül](#gaining-adb-and-root-access).
2. [Cseréld le a WebView-t](#webview-update-this-first), az irányítópultot megjelenítő böngészőmotort. A gyári verzió túl régi a Home Assistant jelenlegi irányítópultjához.
3. [Telepítsd a panelalkalmazást](/hu/install/installing-ha-paneld/).

A `3.6.023` firmware-en a WebView elég új, és nincs szükség rootjogra, de a panel elutasítja az alkalmazások ADB-n keresztüli telepítését. Az 1.1.0-rc2 verziótól a Panel Assistant [a panel Fájlok alkalmazásán keresztül telepít](#install-on-firmware-36023), és jelzi, mire koppints.

Más verziók esetén először olvasd el a [Firmware és rootjog](#firmware-and-root-access) részt. Előfordulhat, hogy nincs rootjog, pedig a WebView frissítéséhez szükség van rá.

Nem tervezed a rootolást? Vásárlás vagy telepítés előtt nézd meg, [mi működik rootjog nélkül](#using-panel-assistant-without-root).

A TPA10 a következő neveken is kapható: TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX és SmartOS Xinch. FCC-azonosítója [2A789-TPA10](https://fccid.io/2A789-TPA10), a nyilvántartásban „Control Panel MAX” néven szerepel. A gyártó alkalmazásainak csomagneve `com.smartos.xinch` előtaggal kezdődik.

<a id="gaining-adb-and-root-access"></a>

## adb- és roothozzáférés megszerzése

Ezeket a lépéseket a `2.6.8-beta.33` verzión ellenőriztük. Szükséged lesz egy számítógépre, amelyen telepítve van az [`adb`](/hu/hardware/tools/), valamint egy USB-kábelre. A fali hátlapról levett panel az USB-C-porton keresztül is kaphat tápellátást.

**1. Kapcsold be a Fejlesztői beállításokat.** Nyisd meg a Beállításokban a _Névjegy_ menüpontot, és koppints hétszer a buildszámra vagy a verziószámra.

**2. Nyisd meg a Tuya diagnosztikai alkalmazását** a Fejlesztői beállításokból (a szövege csak kínaiul érhető el). Amíg nyitva van, az ADB USB-n keresztül a panel ADB-jelszava nélkül is működik.

**3. Csatlakoztasd az USB-kábelt, és ellenőrizd a rootjogot.** Ne nyomd meg az USB-C-port melletti kis nyílásba süllyesztett gombot.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Ha a második parancs kimenetében nem szerepel a `uid=0`, itt állj meg.

**4. Állítsd be, hogy az ADB újraindítás után is bekapcsolva maradjon.** Mentsd az alábbi szkriptet `persist-adb.sh` néven.

A `PASTE` sor helyére másold be minden használni kívánt számítógépről a `~/.android/adbkey.pub` fájl tartalmát, soronként egy kulcsot.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Hagyd nyitva a diagnosztikai alkalmazást, és futtasd a szkriptet:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Csatlakozz Wi-Fi-n keresztül.** Miután a panel csatlakozott a Wi-Fi-hálózathoz, futtasd az `adb connect <panel-ip>:5555` parancsot az egyik fenti számítógépen.

A gyári beállítások visszaállítása törli ezeket a beállításokat, ezért utána futtasd újra a szkriptet.

A közösség által megosztott módszer az „ADB engedélyezése” funkció jelszavának előállítására [nem működött](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) a tesztelt készüléken.

:::danger
Ha túl korán tiltod le a gyártó `com.smartos.xinch.*` csomagjait, kizárhatod magad a panelből. Ezt hagyd a végére, amikor az ADB már megbízhatóan működik, és van mivel helyettesítened a fizikai gombokat. A panelalkalmazásban elérhető a **Vissza** és az **Irányítópult** művelet, valamint a gombok háttérvilágításához és a LED-hez tartozó entitások.
:::

Ha az ADB még működik, a `pm enable` paranccsal [újra engedélyezheted a letiltott csomagot](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="webview-update-this-first"></a>

## WebView: ezt frissítsd először

A `2.6.8-beta.33` gyári WebView-ja a **Chrome 83**. Az alábbi lépésekkel a **LineageOS System WebView 150** váltja fel. Ehhez rootjog kell. Rootjog nélküli cserét még nem sikerült igazolni, és ezt az első cserét a Panel Assistant nem tudja elvégezni helyetted. A `3.6.023` firmware-en ezekre a lépésekre nincs szükség, mert a tulajdonosok szerint gyárilag a WebView 141 jár hozzá.

A sima `adb install -r` parancs első alkalommal `INSTALL_FAILED_UPDATE_INCOMPATIBLE` hibát ad. A `com.google.android.webview` változat települ, de a rendszer soha nem választja ki.

Mielőtt elkezded, [készíts biztonsági mentést a firmware-ről](/hu/hardware/guides/firmware-backup-and-restore/).

**1. Töltsd le a WebView-t** a számítógépedre:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Csatlakozz, és ellenőrizd a rootjogot.** A teljes folyamat alatt hagyd nyitva ezt a terminált.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Kapcsold ki a verity-ellenőrzést** egy alkalommal, ha a panel rendszerét még soha nem módosították.

Először csatlakoztasd az USB-kábelt. Az `adb root` USB-n megbízhatóbban működik, mint hálózaton keresztül. Az alábbi parancs újraindítja a panelt, ezért utána ismételd meg a 2. lépést.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Másold át az új WebView-t, és készíts biztonsági mentést a régi fájlokról.** Csak akkor folytasd, ha mindkét mentés sikerült.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Cseréld le a WebView fájlját.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Távolítsd el a régi WebView bejegyzését a `packages.xml` fájlból.** Ne szerkeszd kézzel a fájlt, és állj meg, ha a szkript hibát jelez.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Másold vissza a fájlt, és indítsd újra a panelt.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Ellenőrizd a böngészőmotort.** Nyiss meg a panelen egy olyan oldalt, amely megjeleníti a böngésző azonosítóját (user agent), és keresd a `Chrome/150.0.7871.63` szöveget.

Az Android saját WebView-beállításaiban sikeres csere után is megjelenhet a `83.0.4103.120` verzió.

**Ha bármi gond adódik**, másold vissza a 4. lépésben készült mentéseket az eredeti helyükre, majd indítsd újra a panelt:

- `/data/local/tmp/webview.bak` → `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` → `/data/system/packages.xml`

Használd ugyanazokat a `mount`, `chown`, `chmod` és `restorecon` parancsokat, mint az 5. és a 7. lépésben. Ha a panel nem válaszol, lásd a [Lefagyott panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

Az újabb LineageOS-verziók az `adb install -r` paranccsal telepíthetők. A tesztelt firmware-en sikerült frissíteni a **156.0.8078.47** verzióra. Tartalék megoldásként a [Cromite 147](/hu/hardware/tools/) is használható, de ekkor a kameraképek elindításához koppintani kell.

Ha több kártyán is élő, 720p felbontású kamerakép látható, képkockák maradhatnak ki. Használj kisebb felbontású adatfolyamokat vagy kevesebb automatikusan induló kártyát.

<a id="firmware-and-root-access"></a>

## Firmware és roothozzáférés

Ehhez a panelhez nem találtunk a gyártótól firmware-kiadási megjegyzéseket. A `2.6.8-beta.33` kivételével a táblázat tulajdonosi beszámolókon alapul.

| Firmware        | Roothozzáférés és WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Teszteltük. `userdebug` változat, a parancsértelmezőben elérhető az `su`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2.8.0beta9`    | [Egy tulajdonos](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) rootolt panelen használja. [Egy másik](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) olyan TPA10 `userdebug` firmware-ről számol be, amely tartalmazza az `su` parancsot, de nem engedi, hogy az alkalmazások használják.                                                                                                                                                              |
| `2.9.604`       | [A gyártó frissítése](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) eltávolította az `su` parancsot, letiltotta az `adb root` használatát, és visszaállította a régebbi gyári WebView-t. A Magisk használatával vegyesek a tapasztalatok: [sikerült visszaállítani a rootjogot](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [a második rendszerindításkor elveszett a rootjog](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [Egy TPA10-M3 tulajdonosa](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) szerint nincs `su`, a rendszer elutasítja az `adb disable-verity` parancsot, és a WebView aláírása nem egyezik.                                                                                                                                                                                                                                                                                                                   |
| Egyéb `3.x`     | [Egy TPA10-M2A tulajdonosa](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) szerint az ADB-jelszó működött, de nem adott rootjogot.                                                                                                                                                                                                                                                                                                                                                                          |
| `3.6.023`       | [Két TPA10-M2E-tulajdonos](https://github.com/panel-assistant/android/issues/249) szerint nincs rootjog, a WebView verziója 141.0.7390.111, és az ADB-s telepítés `SHELL Not Allowed` hibával meghiúsul. Az alkalmazás [a Fájlok alkalmazásból telepíthető](#install-on-firmware-36023).                                                                                                                                                                                                                                                        |

Ha szükséged van a rootjogra vagy a gyári helyett telepített WebView-ra, [hagyd ki a gyártó frissítését](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), hacsak nem tudod megerősíteni, hogy a frissítés után is megmaradnak.

Firmware-csere előtt olvasd el a [TPA10 biztonsági mentésére és helyreállítására vonatkozó megjegyzéseket](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Soha ne töröld a `vendor_storage` tartalmát, és soha ne keverd a különböző hardverváltozatokhoz, például az M2E és az M3 változathoz tartozó `boot`, `dtbo` és `vbmeta` fájlokat.

Egy beszállító szerint a TPA10-M2E és a TPA10-M2U [kompatibilis az épületek kaputelefon-rendszereivel](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Egy tulajdonos arról számolt be, hogy a panelhez mellékelt videós kaputelefon [firmware-csere vagy visszaállítás után nem működik tovább](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Telepítés a 3.6.023 firmware-en

Ez a firmware minden ADB-n keresztüli alkalmazástelepítést elutasít a `SHELL Not Allowed` hibával. A panel saját Fájlok alkalmazásával viszont rootjog nélkül is telepíthetsz alkalmazásokat. A módszert spsneo fedezte fel, Jonnyboyraver pedig így telepítette a Panel Assistant 1.0.11 verzióját. Mindketten a saját TPA10-M2E készüléküket használták ([android #249](https://github.com/panel-assistant/android/issues/249)). Mi magunk még nem teszteltük.

[spsneo útmutatója](https://diy.spsneo.com/tpa10-home-assistant/) bemutatja, hogyan kapcsolhatod be az ADB-t ezen a firmware-en, és a jelszót is megadja. Az 1.1.0-rc2 verziótól az ADB bekapcsolása után [telepíts a szokásos módon](/hu/install/installing-ha-paneld/), és kövesd a Fájlok alkalmazásról szóló üzenet utasításait.

Ha korábbi verziót használsz, vagy a Panel Assistant nem tudja megnyitni a Fájlok alkalmazást, telepíts kézzel. Egy számítógépre lesz szükséged, amelyen elérhető az [`adb`](/hu/hardware/tools/), valamint egy USB-kábelre.

1. Töltsd le a panelalkalmazás `.apk` fájlját a [legújabb kiadásból](https://github.com/panel-assistant/android/releases/latest), és nevezd át `panel-assistant.apk` névre.
2. Ébreszd fel a panelt, majd másold rá a fájlt, engedélyezd a Fájlok alkalmazásnak az alkalmazások telepítését, és nyisd meg a Fájlok alkalmazást:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. A panelen koppints sorban a **☰** ikonra, a **TPA10** elemre, a **Download** mappára, a fájlra, majd a **Telepítés** és a **Megnyitás** gombra. Ne használd a **Downloads** parancsikont, mert ott hiába koppintasz a fájlra. Ha nem látod a **TPA10** elemet, koppints a **⋮** ikonra, majd a **Belső tárhely megjelenítése** menüpontra.
4. Add meg az alkalmazásnak a szükséges engedélyeket, köztük a saját frissítéseinek telepítésére vonatkozót is:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. A panel Android-beállításaiban engedélyezd az alkalmazásnak a **Megjelenítés más alkalmazások felett** lehetőséget, hogy a képernyő teljesen elsötétülhessen. Az oldalsó gombok használatához kapcsold be az alkalmazás kisegítő szolgáltatását.
6. Végül töröld a másolatot, és vond vissza a Fájlok alkalmazás telepítési engedélyét. Ezt a lépést mi javasoljuk, a tulajdonosok beszámolóiban nem szerepel:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Add hozzá a panelt](/hu/install/installing-ha-paneld/#over-the-network) a Home Assistantban.

Ezután a frissítésekhez várhatóan elég lesz egy koppintás a panelen. Ezen a firmware-en még senki sem számolt be frissítésről, ezért kérjük, [írd meg, nálad hogyan sikerült](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver szerint működik a képernyő be- és kikapcsolása, a fényerő szabályozása, a négy oldalsó gomb, a közelségérzékelés, a fényerősség mérése és a kamerás pillanatképek készítése. Az alkalmazás ezen a verzión nem tudja vezérelni a LED-et és a gombok háttérvilágítását. A Tuya firmware-e továbbra is módosítja a fényerőt és a hangerőt az oldalsó gombok megnyomásakor. Teljes áramtalanítás után az irányítópult magától újra megjelent.

<a id="using-panel-assistant-without-root"></a>

### A Panel Assistant használata rootjog nélkül

A firmware-nek engedélyeznie kell az alkalmazások telepítését, vagy lehetővé kell tennie, hogy a Fájlok alkalmazás telepítse őket, ahogy a [`3.6.023`](#install-on-firmware-36023) verzión is.

**Az irányítópult:** a `2.6.8-beta.33` gyári WebView-ja [túl régi a mai irányítópultokhoz](/hu/hardware/guides/home-assistant-frontend-floor/), és rootjog nélküli cserét még nem sikerült igazolni. A tulajdonosok szerint a `3.6.023` WebView-ja elég új. A táblázat minden másra kitér. Az újabb verziókon előfordulhat, hogy az alábbi érzékelők vagy engedélyek közül nem mindegyik érhető el.

| Funkció                                                               | Rootjog nélkül                                                                                                                                     |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Közelség és környezeti fény                                           | Működik                                                                                                                                            |
| Szobahőmérséklet és páratartalom                                      | A panelalkalmazás 1.1-es verziójától működik                                                                                                       |
| Képernyő fényereje                                                    | A **Rendszerbeállítások módosítása** engedély szükséges                                                                                            |
| Négy oldalsó gomb és a Vissza gomb                                    | Be kell kapcsolni az akadálymentesítést                                                                                                            |
| Kamera és mikrofonok                                                  | Android-engedélyek szükségesek                                                                                                                     |
| A képernyő teljes kikapcsolása                                        | A **Megjelenítés más alkalmazások felett** engedély szükséges hozzá (tulajdonosi beszámoló a `3.6.023` verzióról), különben csak a fényerő csökken |
| RGB LED és a gombok háttérvilágítása                                  | A root segédszolgáltatás szükséges                                                                                                                 |
| A narancssárga kapcsoló eseménye (`KEYCODE_MUTE`) a Home Assistantban | A root segédszolgáltatás szükséges                                                                                                                 |

A root segédszolgáltatás a [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), egy kis méretű, rootjoggal futó szolgáltatás.

<a id="hardware"></a>

## Hardver

| Alkatrész                   | Részletek                                                                                                                                                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processzor                  | Rockchip **rk3566**, 32 bites alkalmazások (`armeabi-v7a`)                                                                                                                                                                                                             |
| Kijelző                     | 10,1 hüvelyk, **1920×1200**, fekvő tájolás, 56 Hz. Az Android képpontsűrűsége **240 dpi**, az ajánlott érték 212                                                                                                                                                       |
| Hang                        | **Mikrofonok** és **hangszóró**. Közelről működik a [hangasszisztenssel](/hu/manage/voice-assistant/). A távolról érkező beszéd és a zene közben elhangzó beszéd érzékelését nem ellenőriztük                                                                          |
| Vezeték nélküli kapcsolatok | Wi-Fi, Bluetooth és BLE. **Nincs NFC, infravörös vagy mobilhálózati kapcsolat.** Egy tulajdonos szerint [a MOES TPA10-M2E támogatja a Zigbee-t](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695), de a Panel Assistant nem használja |
| Vezetékes hálózat           | Ethernet PoE-támogatással, a gyártó `com.smartos.xinch.platform.ethernet` csomagján keresztül                                                                                                                                                                          |
| Közelség                    | Evisionics **VI5300**, a fény repülési ideje alapján mér                                                                                                                                                                                                               |
| Hőmérséklet és páratartalom | **CHT8305**                                                                                                                                                                                                                                                            |
| Környezeti fény             | **CG5256**                                                                                                                                                                                                                                                             |
| Kamera                      | GalaxyCore **GC05A2 / GC5035**, 2592×1944, vaku és autofókusz nélkül. Van hardveres H.264-kódoló, de nincs hardveres HEVC-kódoló                                                                                                                                       |
| Megjelenés                  | Becsült időpontja 2023 augusztusa, az [FCC 2A789-TPA10 azonosítójú engedélye](https://fccid.io/2A789-TPA10) alapján                                                                                                                                                    |

## LED

Az előlapi RGB LED elérési útja `/sys/class/leds/avs-pwm-led/`. Az `avsux_animation` segítségével írhatsz rá. Ha a `custom_animation` értéket írod az `avsux_select` fájlba, **a panel újraindulhat**.

<a id="sensors"></a>

## Érzékelők

A panel saját hőtermelésének ellensúlyozásához a Beállítások haladó nézetében, az Érzékelők résznél állítsd be a **Szobahőmérséklet korrekciója** értéket.

A közelségérzékelőhöz futtasd a panelen a beállítási varázslót.

<a id="buttons"></a>

## Gombok

- **Négy oldalsó gomb:** az `F1`-től az `F4`-ig terjedő billentyűkódokat küldik.
- **Narancssárga gomb:** a mikrofonokat fizikailag elnémító kapcsoló.
- **Süllyesztett gomb:** ne nyomd meg. A funkcióját nem sikerült megerősíteni, ezért ne hagyatkozz rá a panel helyreállításakor.

<a id="camera"></a>

## Kamera

A kamera **alapértelmezés szerint ki van kapcsolva**. A Beállításokban, a Kamera kártyán kapcsold be a **Kamera** funkciót. Kezdetben 720p felbontással, 15 fps képkockasebességgel és 2000 kbps bitrátával működik.

A H.264-es adatfolyam a `rtsp://<panel>:8554/live` címen érhető el. A szoba hangját is továbbítja, ha a mikrofon elérhető, és a használata engedélyezett.

A kamera bekapcsolásakor piros fény villog a képernyő tetején. A villogás percenként körülbelül egy felvillanásra lassul, így ha nem látsz fényt, az még nem jelenti azt, hogy a kamera ki van kapcsolva.

Kikapcsolt képernyőnél helyette az RGB LED világít pirosan. Ha a LED nem tud világítani, a kamera leáll.

Ne jelenítsd meg a panel kameraképét a saját irányítópultján.
