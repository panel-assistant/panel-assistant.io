---
title: Elakadt panel helyreállítása
description: Közérthető helyreállítási útmutató gomb nélküli androidos falipanelekhez. A gyártói eljárások előtt az elektromos biztonságot és az adatvesztés nélküli javításokat ismerteti.
sidebar:
  label: Elakadt panel helyreállítása
  order: 4
---

A legtöbb androidos helyreállítási útmutató azzal kezdődik, hogy tartsd nyomva a hangerőcsökkentő és a bekapcsológombot. A falipaneleken ritkán vannak ilyen gombok, így ha elsötétül a kijelző, lefagy a kezdőképernyő vagy elakad egy frissítés, könnyű azt hinni, hogy a készülék tönkrement.

A készülék ilyenkor többnyire még működik. Kezdd az alábbi biztonsági ellenőrzésekkel, majd próbáld ki az adatvesztés nélküli javításokat. Alkalmazást az adataival együtt csak akkor törölj, vagy gyártói helyreállítást csak akkor használj, ha másképp már nem éred el a panelt.

:::caution
Ez az útmutató a tulajdonos által elvégezhető helyreállítást ismerteti az Android szabványos eszközeivel, USB-billentyűzettel és a készülék gyártójának helyreállítási módjaival. Nem tér ki a rendszerbetöltő feloldására, rootjog megszerzésére vagy a gyártói védelem megkerülésére.
:::

## Először az áramellátást és a kábeleket ellenőrizd

A helyreállítási eszközök használata előtt gondoskodj az áramtalanításról, és ellenőrizd az USB-kábelt.

:::danger
**Kapcsold le az áramkör kismegszakítóját**, és vedd le a panelt a fali szerelődobozról, mielőtt felnyitod a hátsó burkolatot vagy USB-kábellel csatlakoztatod a számítógéphez. Ha az USB-port a hálózati bekötésű szerelőlap mögött van, a panelt soha ne csatlakoztasd egyszerre a villamos hálózathoz és a számítógép USB-portjához.
:::

- **Adatátvitelre alkalmas USB-kábelt használj.** Ha a számítógép nem ismeri fel a panelt, annak leggyakoribb oka a csak töltésre alkalmas kábel. Ha bizonytalan vagy, próbáld ki előbb egy telefonnal, és ellenőrizd, hogy működik-e az adatátvitel.
- **Az OTG-portot használd.** Sok falipanelen külön USB-port van a perifériák számára (csak gazda módban), és külön **OTG**-port a számítógépes kapcsolathoz. Ez utóbbi gyakran USB-C vagy süllyesztett micro-USB. A számítógépet az OTG-porthoz csatlakoztasd.

## 1. szakasz. Helyreállítás adattörlés nélkül

A falipanelek elakadását többnyire szoftveres hiba okozza. Lefagyhat egy külső indítóalkalmazás, hibás lehet egy WebView-frissítés, le lehet tiltva a kezdőképernyő alkalmazása, vagy rosszul lehet beállítva a kijelző mérete. Az Android gyakran tovább fut a háttérben, így először ezeket a visszavonható javításokat próbáld ki az alkalmazásadatok törlése vagy a firmware újraírása nélkül.

### A lehetőség. Csatlakoztass USB-billentyűzetet (számítógép nem kell)

Ha lefagyott az érintőképernyő vagy ki van kapcsolva az ADB, csatlakoztass egy szabványos USB-billentyűzetet a panel USB- vagy OTG-portjához. Ha kell, használj USB-A–USB-C adaptert.

- A **`Win + I`** közvetlenül megnyitja az Android beállításait (Android 10 vagy újabb rendszeren).
- A **`Win + N`** lenyitja az értesítési sávot. A fogaskerék ikonra kattintva megnyithatod a beállításokat.
- Az **`Alt + Tab`** másik alkalmazásra vált, ha az előtérben lévő alkalmazás lefagyott.
- Az **`Esc`** visszalép, a **`Win + Enter`** a kezdőképernyőre visz.
- **Az Android helyreállítási módjában** a **fel és le nyílbillentyűkkel**, valamint az **Enterrel** lépkedhetsz a menükben, ha a panelen nincs hangerő- vagy bekapcsológomb.

### B lehetőség. Helyreállítás számítógépről, ADB-vel

Telepítsd a számítógépre a Google ingyenes Android SDK Platform Tools csomagját (`adb`).

- **Windows.** Töltsd le a hivatalos [Android SDK Platform Tools ZIP-fájlt](https://developer.android.com/tools/releases/platform-tools), csomagold ki egy könnyen elérhető mappába, például a `C:\platform-tools` mappába, és nyisd meg benne a **PowerShellt**.
- **macOS.** Futtasd a Terminálban a `brew install --cask android-platform-tools` parancsot.
- **Linux (Debian/Ubuntu).** Futtasd a `sudo apt install adb fastboot` parancsot.

Csatlakozz a panelhez, és mentsd a célkészülék pontos azonosítóját a `TARGET` változóba (PowerShellben `$TARGET`). Így minden parancs csak az adott panelhez jut el akkor is, ha másik androidos eszköz is csatlakozik. A számítógépeden a **hálózati** vagy az **USB-OTG-s** parancsblokkot használd az alkalmazott csatlakozás szerint.

**macOS és Linux (Terminál), hálózaton.** A hálózati ADB már induláskor be van kapcsolva a Smatek S9E-n, az Android 14 V0.02-t futtató Sunworld YC-SM55P-n, a ZHICAI SMT1019 V2.0-n, valamint a Sonoff NSPanel Prón, ha engedélyezve van a fejlesztői mód.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS és Linux (Terminál), USB-OTG-n.** Először futtasd az `adb devices` parancsot a panel USB-sorozatszámának megkereséséhez, majd állítsd be a `TARGET` változót.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell a `C:\platform-tools` mappában), hálózaton**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell a `C:\platform-tools` mappában), USB-OTG-n.** Először futtasd a `.\adb.exe devices` parancsot a panel USB-sorozatszámának megkereséséhez, majd állítsd be a `$TARGET` változót.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Ellenőrizd, hogy a célkészülék `device` állapotban szerepel a listán, ne `unauthorized` állapotban. Ha `unauthorized` állapotot látsz, a panel kijelzőjén koppints az **Engedélyezés** (**Allow**) gombra. Ha a lista üres, ellenőrizd újra a kábelt és az OTG-portot.

Ha a panel válaszol, csak a tapasztalt hibához tartozó, visszavonható parancsot futtasd. Windows PowerShellben az `adb -s "$TARGET"` és a `VAR=value` helyett a `.\adb.exe -s $TARGET` és a `$VAR = "value"` alakot használd. Ezek a parancsok nem törlik az alkalmazások adatait.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Hibás alkalmazás vagy külön telepített WebView-frissítés eltávolítása (az alkalmazás adatai törlődnek)

:::caution
Az `adb uninstall` **végleg törli az adott alkalmazás helyi beállításait és adatait**. Először próbáld ki a fenti `pm disable-user` parancsot. Csak olyan hibás, harmadik féltől származó alkalmazást vagy külön telepített WebView-frissítést távolíts el így, amelynek az adatait nem kell megtartanod. Magát a Panel Assistantot a Home Assistant **Eltávolítás erről a panelről** (**Remove from this panel**) lehetőségével távolítsd el. Lásd [A ha-paneld eltávolítása előtt](/hu/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## 2. szakasz. Gyártói helyreállítási eljárások

Ezeket az eljárásokat csak akkor használd, ha az 1. szakasz lépéseivel nem éred el a panelt. A gyári visszaállítás vagy a teljes rendszerkép felírása törli a felhasználói adatokat a panelről.

### A Rockchip eszközök beállítása (csak Rockchip panelekhez)

Az alábbi falipanelek többségében Rockchip processzor van. Ezekre az eszközökre csak akkor van szükséged, ha az ADB nem éri el a panelt, és egy hivatalos gyári firmware-képet állítasz vissza USB-OTG-n keresztül.

- **Windows.** Telepítsd a Rockchip `DriverAssitant_v5.1.1` illesztőprogramját (`DriverInstall.exe`), majd **indítsd újra a Windowst**. Az újraindításig a Windows nem rendeli hozzá megbízhatóan az illesztőprogramot a Rockchip USB-eszközhöz. Újraindítás után futtasd az `RKDevTool` programot (`v3.30`), és keresd az alsó állapotsávban a `Found One LOADER Device` vagy a `Found One MASKROM Device` üzenetet.
- **macOS és Linux.** Telepítsd az `rkdeveloptool` eszközt (`brew install rkdeveloptool` vagy `sudo apt install rkdeveloptool`). Ellenőrizd a felismerést az `rkdeveloptool ld` paranccsal. Csatlakoztatott eszköznél a kimenet `Loader` vagy `Maskrom`.

A firmware visszaállítása után várj **3–5 percet** az Android első indulására a tápellátás megszakítása nélkül. Ha az első indulás alatt megszakítod a tápellátást, a Sonoff és Smatek alaplapokon újra elindulhat a helyreállítási ciklus. Húzd ki a számítógép USB-kábelét, mielőtt a panelt visszaszereled a fali szerelődobozra.

### Helyreállítás panelenként

| Panelcsalád                                                                                                                                               | Gombok vagy kapcsolók                                                                        | Belépés helyreállítási módba a szokásos gombkombináció nélkül                                                                                                                                                                                                                             | Rendszerbetöltő vagy gyári visszaállítás                                                                                                                                                                                                                                                                                                                   | Fontos figyelmeztetések                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Sonoff NSPanel Pro 86P, 120P és Gen2 86](/hu/hardware/panels/sonoff/)**                                                                                | Az előlap keretén nincs gomb                                                                 | **5 megszakított indítás.** Amíg az indítólogó látható, kapcsold ki a tápellátást, mielőtt az Android teljesen betöltődik, várj 5 másodpercet, majd kapcsold vissza. Összesen 5 alkalommal végezd el, hogy a készülék helyreállítási módba lépjen.                                        | Ha az ADB válaszol, használd az `adb -s "$TARGET" reboot recovery` vagy az `adb -s "$TARGET" reboot loader` parancsot. Egyébként válaszd le a készüléket a villamos hálózatról, csatlakoztasd USB-OTG-n, és használd a Rockchip eszközeit vagy a [panelenkénti firmware-megjegyzéseket](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Soha ne töröld az `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` vagy `misc` partíciót. Ezek tárolják a sorozatszámokat, kulcsokat, MAC-címeket és a Gen2 relék állapotának megőrzéséhez szükséges adatokat. Soha ne írj Gen 1 MG21 `.gbl` rádiófájlokat Gen2 MG24 panelre.                                                                                                                    |
| **[Smatek S9E](/hu/hardware/panels/smatek/s9e/)**                                                                                                         | Elöl négy funkciógomb, helyreállításra szolgáló hangerő- és bekapcsológomb-kombináció nélkül | A hálózati ADB (`:5555`) **minden induláskor be van kapcsolva** az `1.0.2` és az `1.1.0` verzión is. Először az `adb connect "$TARGET"` parancsot próbáld ki. Az `1.0.2` öt megszakított indítás után is belép helyreállítási módba. **Az `1.1.0`-ból ez a lehetőség kikerült.**          | Ha az ADB válaszol, használd az `adb -s "$TARGET" reboot recovery` vagy az `adb -s "$TARGET" reboot loader` parancsot. Egyébként válaszd le a panelt a villamos hálózatról, és USB-OTG-n keresztül állítsd vissza a gyári `.img` képfájlt az `RKDevTool` vagy az `rkdeveloptool` segítségével.                                                             | Ellenőrizd, hogy hálózati tápellátású (`100–240 V`) vagy PoE/DC-változatod (`S9PE-NZ`) van-e, és az USB-OTG csatlakoztatása előtt válaszd le a hálózati tápellátást. Az `1.1.0` verzión hagyj legalább 100 MB szabad helyet a `/data` partíción, nehogy a `storage_detection.sh` automatikusan törölje a `/data` tartalmát. Soha ne töröld a `vendor_storage`, `security`, `trust` vagy `baseparameter` partíciót. |
| **[ZHICAI SMT1019, Electron WF2489T és SMT156](/hu/hardware/panels/electron/wf2489t/)**                                                                   | Apró nyílásban lévő **süllyesztett frissítőgomb**                                            | Tartsd nyomva a gombot SIM-tűvel vagy gemkapoccsal, miközben az USB-OTG-t a számítógéphez csatlakoztatod. Akkor engedd fel, amikor az `RKDevTool` kiírja a `Found One LOADER Device` üzenetet, vagy az `rkdeveloptool ld` kimenete `Loader`.                                              | Loader módban írd fel a teljes gyári `.img` képfájlt az `RKDevTool` (`Upgrade Firmware`) vagy az `rkdeveloptool` segítségével. Ha az ADB még válaszol, kattints az `RKDevTool` **Switch** gombjára, vagy futtasd az `adb -s "$TARGET" reboot loader` parancsot.                                                                                            | **Soha ne töröld és ne formázd az `updatekey` partíciót.** Ez tárolja a közelségérzékelő gyári kalibrációját és a mikrofon DSP-jének licencfájljait. Windows alatt indítsd újra a számítógépet a `DriverAssitant_v5.1.1` telepítése után.                                                                                                                                                                          |
| **[Sunworld / Portworld YC-SM55P](/hu/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Belső nyomtatott áramköri kapcsolók (`RECOVERY`, `MASKROM`, `RESET`)                         | Android 14 `V0.02` alatt **az USB-s és a hálózati ADB (`:5555`) is be van kapcsolva induláskor**, ezért kezdd az 1. szakasszal.                                                                                                                                                           | Kösd le a tápellátást, és nyisd fel a hátsó burkolatot. Tartsd lenyomva az áramköri lap `RECOVERY` kapcsolóját, miközben USB-OTG-n keresztül tápot adsz a panelnek a Loader vagy a Recovery módhoz. Alacsony szintű Rockchip-helyreállításhoz a `MASKROM` kapcsolót használd.                                                                              | Az Android 14 `V0.02` tisztán 64 bites (csak `arm64-v8a`). Ha egy 32 bites APK telepítése sikertelen, az várható, és nem jelenti a készülék meghibásodását.                                                                                                                                                                                                                                                        |
| **[Tuya TPA10](/hu/hardware/panels/tuya/tpa10/)**                                                                                                         | Oldalt hangerőnövelő gomb (`vol-up`) és bekapcsológomb                                       | Tartsd nyomva a **jobb alsó fizikai gombot**, miközben a **fali szerelőlapról** bekapcsolod a panelt az Android helyreállítási módjához. A Rockchip Loader módhoz vedd le a panelt a fali szerelőlapról, és a gomb nyomva tartása közben adj tápot **kizárólag USB-C-n keresztül**.       | Ha az ADB válaszol, használd az `adb -s "$TARGET" reboot recovery` vagy az `adb -s "$TARGET" reboot loader` parancsot. Az `RKDevTool` vagy az `rkdeveloptool` USB-C OTG-n keresztül használható.                                                                                                                                                           | Soha ne töröld a `vendor_storage` partíciót, és ne keverd a különböző hardverváltozatokhoz tartozó, egymással nem kompatibilis `boot`, `dtbo` és `vbmeta` képfájlokat. A `2.9.604` és a `3.x` gyártói frissítések lecserélik a `2.6.8` buildet. A gyártói frissítés elfogadása előtt nézd meg a [TPA10 oldalát](/hu/hardware/panels/tuya/tpa10/).                                                                  |
| **[Shelly Wall Display termékcsalád](/hu/hardware/panels/shelly/)**                                                                                       | Nincs, az XL négy oldalsó gombját kivéve                                                     | Ha a panel elérhető a hálózaton, használd a Shelly készüléken elérhető visszaállítási eljárását vagy a helyi HTTP-kérést (`POST /rpc/Shelly.FactoryReset`). Ha az ADB válaszol, tiltsd le vagy távolítsd el a hibás alkalmazást, és engedélyezd újra a `com.shelly.walldisplay` csomagot. | A Shelly nem tesz közzé hivatalos teljes gyári helyreállítási képet Rockchip vagy MediaTek eszközökhöz. A V2 és az X2i firmware-e **nem** lép helyreállítási módba öt megszakított indítás után.                                                                                                                                                           | **Figyelmeztetés a `2.8.6` és `2.8.7` firmware-hez.** A `Shelly.UninstallAllUpdates` kikerült, és a gyári visszaállítás **nem** állítja vissza a `/system/priv-app` tartalmát a `2.8.5` verzióra. Soha ne másold át a `security` vagy a `trust` partíciót egyik készülékről a másikra.                                                                                                                             |
| **[Meta Portal termékcsalád](/hu/hardware/panels/meta/)**                                                                                                 | Fizikai hangerőnövelő, hangerőcsökkentő és bekapcsoló/némító gomb                            | Szoftveres elakadáskor használd az USB-C-n elérhető ADB-t (`Settings → Debug → ADB enabled`), vagy indítsd újra a készüléket a fizikai gombbal.                                                                                                                                           | A rendszerbetöltő zárolt. A tulajdonos számára nincs lehetőség rendszerkép felírására.                                                                                                                                                                                                                                                                     | **Működő Meta Portalon ne állítsd vissza a gyári beállításokat**, amíg nem ellenőrizted, hogy a Meta online bejelentkezési kiszolgálói még aktiválják a fiókodat. A gyári visszaállítás törli az üzembe helyezési adatokat, és a panel megakad a Meta online bejelentkezésénél.                                                                                                                                    |
| **[Lenovo ThinkSmart View](/hu/hardware/panels/lenovo/thinksmart-view/) és [Amazon Echo Show](/hu/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fizikai hangerőnövelő és hangerőcsökkentő gomb                                               | Bekapcsoláskor tartsd lenyomva a **hangerőnövelő** (vagy modelltől függően a **hangerőcsökkentő**) gombot a LineageOS Recovery megnyitásához.                                                                                                                                             | Válaszd az **Apply update → Apply from ADB** lehetőséget, majd futtasd az `adb -s "$TARGET" sideload lineage.zip` parancsot a rendszer adattörlés nélküli javításához.                                                                                                                                                                                     | Csak azokra a készülékekre vonatkozik, amelyeken már a tulajdonos által előkészített LineageOS fut. A zárolt gyári firmware-re nem alkalmazható.                                                                                                                                                                                                                                                                   |

## Partíciók mentése és visszaállítása

Ha egy támogatott, elinduló Rockchip panel egyes partícióit szeretnéd menteni vagy visszaállítani, először olvasd el a [Firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót. Ha teljes gyári rendszerkép helyett egyes partíciókat állítasz vissza, soha ne töröld a `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` vagy `updatekey` partíciót, és ne írj rájuk másik készülékről származó partícióképet.
