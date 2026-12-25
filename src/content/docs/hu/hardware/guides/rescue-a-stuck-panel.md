---
title: Elakadt panel helyreállítása
description: Elakadt Android-alapú fali panel helyreállítása. Első lépésként ügyelj az elektromos biztonságra, és próbáld ki az adataidat megőrző javításokat.
sidebar:
  label: Elakadt panel helyreállítása
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Elsötétült a kijelző, lefagyott a kezdőképernyő vagy elakadt egy frissítés? Először olvasd el az alábbi biztonsági tudnivalókat.

Csatlakoztass egy USB-billentyűzetet, és próbáld ki az [A lehetőséget](#option-a-plug-in-a-usb-keyboard). Ha ez nem segít, próbáld ki a [B lehetőséget](#option-b-recover-over-adb) számítógéppel.

<a id="safety-and-cables-first"></a>

## Első a biztonság és a megfelelő kábelezés

:::danger
**Kapcsold le az áramkör kismegszakítóját**, és vedd le a panelt a fali szerelődobozról, mielőtt felnyitod a hátsó burkolatot vagy USB-kábellel csatlakoztatod a számítógéphez. Ha az USB-port a hálózati bekötésű szerelőlap mögött van, a panelt soha ne csatlakoztasd egyszerre a villamos hálózathoz és a számítógép USB-portjához.
:::

- **Adatátvitelre alkalmas USB-kábelt használj.** Csak töltésre alkalmas kábelen keresztül a számítógép nem érzékeli a panelt.
- **A számítógépet az OTG-porthoz csatlakoztasd.** Ez gyakran USB-C vagy süllyesztett micro-USB.

<a id="stage-1-rescue-without-wiping"></a>

## 1. szakasz – Helyreállítás adattörlés nélkül

<a id="option-a-plug-in-a-usb-keyboard"></a>

### A lehetőség – USB-billentyűzet csatlakoztatása

Csatlakoztass egy tetszőleges szabványos USB-billentyűzetet a panel USB- vagy OTG-portjához. Ha kell, használj adaptert.

- **`Win + I`**: megnyitja az Android beállításait (Android 14 vagy újabb rendszeren).
- **`Win + N`**: régebbi paneleken lenyitja az értesítési sávot. A beállítások megnyitásához kattints a fogaskerék ikonra.
- **`Alt + Tab`**: másik alkalmazásra vált, ha az előtérben lévő alkalmazás lefagyott.
- **`Win + Backspace`** és **`Win + Enter`**: visszalépés, illetve ugrás a kezdőképernyőre.
- **Fel és le nyíl**, valamint **Enter**: az Android Recovery menüiben navigálhatsz velük.

<a id="option-b-recover-over-adb"></a>

### B lehetőség – Helyreállítás ADB-vel

Az ADB parancsokat küld a számítógépről a panelre. Telepítsd a számítógépre az Android Platform Tools csomagot (`adb`):

- **Windows**: töltsd le a [Platform Tools ZIP-fájlt](https://developer.android.com/tools/releases/platform-tools). Csomagold ki a `C:\platform-tools` mappába, majd nyisd meg benne a **PowerShellt**.
- **macOS**: futtasd a Terminálban a `brew install --cask android-platform-tools` parancsot.
- **Linux (Debian/Ubuntu)**: futtasd a `sudo apt install adb fastboot` parancsot.

Ha a panel saját beállításaiban be van kapcsolva az **ADB kikapcsolva tartása** lehetőség, kapcsold ki. Amíg a panel csatlakozik a Home Assistanthoz, ez a beállítás hálózaton és USB-n keresztül is blokkolja az ADB-t.

Az alábbi parancsblokkok közül **egyet** futtass, a számítógépednek és a csatlakozás módjának megfelelőt. Ez beállítja a későbbi parancsokban használt `TARGET` változót. A panel IP-címét az útválasztó eszközlistájában találod.

Az alábbi paneleken a hálózati ADB már induláskor be van kapcsolva:

- Smatek S9E az `1.0.2` és az `1.1.0` verzióval
- Sunworld YC-SM55P Android 14 `V0.02` rendszerrel (az USB-s ADB is be van kapcsolva)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro bekapcsolt fejlesztői móddal

Minden más panelen nyisd meg a beállításokat az [A lehetőséggel](#option-a-plug-in-a-usb-keyboard), majd [kapcsold be a hibakeresést](/hu/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS és Linux, hálózaton:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS és Linux, USB-OTG-n:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, hálózaton:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, USB-OTG-n:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

A panelnek `device` állapotban kell szerepelnie a listán. Ha `unauthorized` állapotot látsz, a panel kijelzőjén koppints az **Engedélyezés** gombra. Ha a lista üres, ellenőrizd újra a kábelt és az OTG-portot.

Csak a tapasztalt hibához tartozó parancscsoportot futtasd. Egyik sem törli az alkalmazások adatait.

Windows alatt az `adb -s "$TARGET"` helyett a `.\adb.exe -s $TARGET`, a `VAR=value` helyett pedig a `$VAR = "value"` alakot használd.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Hibás alkalmazás vagy külön telepített WebView-frissítés eltávolítása

Az eltávolítás **végleg törli az adott alkalmazás helyi beállításait és adatait**. Először próbáld ki a fenti `pm disable-user` parancsot. Csak olyan hibás, harmadik féltől származó alkalmazást vagy külön telepített WebView-frissítést távolíts el, amelynek az adataira nincs szükséged.

Magát a Panel Assistantot inkább a Home Assistant **Eltávolítás erről a panelről** lehetőségével távolítsd el. Először olvasd el, [mit kell ellenőrizned az eltávolítás előtt](/hu/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## 2. szakasz – Gyártói helyreállítási eljárások

Ezeket az eljárásokat csak akkor használd, ha az 1. szakasz lépéseivel nem éred el a panelt. **A gyári visszaállítás vagy a teljes rendszerkép felírása törli a felhasználói adatokat a panelről.**

Sonoff, Smatek S9E vagy Tuya TPA10 panelen előfordulhat, hogy az ADB még válaszol. Ebben az esetben futtasd az `adb -s "$TARGET" reboot recovery` vagy az `adb -s "$TARGET" reboot loader` parancsot. Egyébként keresd meg alább a paneledet.

A firmware visszaállítása után várj **3–5 percet** az Android első indulására a tápellátás megszakítása nélkül. Ha az első indulás alatt megszakítod a tápellátást, a Sonoff és Smatek alaplapokon újra elindulhat a helyreállítási ciklus. Húzd ki a számítógép USB-kábelét, mielőtt a panelt visszaszereled a fali szerelődobozra.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P és Gen2 86

- **Ha az ADB nem válaszol:** a gyári visszaállításhoz **5 alkalommal szakítsd meg a tápellátást indítás közben**. **Ez mindent töröl a panelről, beleértve a Panel Assistantot és a beállításait is.** A panel a helyreállítási partíción tárolt firmware-re áll vissza. Ez gyakran az a régebbi verzió, amellyel a készüléket szállították.
  1. Hagyd zárva a készülékházat, és ne csatlakoztass USB-kábelt. Amíg az indítólogó látható, kapcsold ki a tápellátást, mielőtt az Android teljesen betöltődik.
  2. Várj 5 másodpercet, majd kapcsold vissza a tápellátást.
  3. Ismételd meg 5 alkalommal.
- **USB-s helyreállítás (csak 86P vagy 120P):** válaszd le a panelt a villamos hálózatról, csatlakoztasd az USB-OTG-kábelt, és kövesd a [panelenkénti firmware-megjegyzéseket](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Ezen panelek egyikén se használd az `rkdeveloptool` eszközt.
- **Soha ne töröld** az `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` vagy `misc` partíciót.
- **Soha ne írj** Gen 1 MG21 `.gbl` rádiófájlokat Gen2 MG24 panelre.

További információk a [Sonoff panelekről](/hu/hardware/panels/sonoff/).

### Smatek S9E

- **Csak az `1.0.2` verzión:** ha indítás közben 5 alkalommal megszakítod a tápellátást, elindul a helyreállítás. **Az `1.1.0`-ból ez a lehetőség kikerült.**
- **Ellenőrizd a tápellátás típusát** az USB-OTG csatlakoztatása előtt. A panel hálózati (`100–240 V`) vagy PoE/DC (`S9PE-NZ`) tápellátású lehet.
- **Ha az ADB nem válaszol:** válaszd le a panelt a villamos hálózatról, és USB-OTG-n keresztül állítsd vissza a teljes gyári `.img` képfájlt [Windows alatt az `RKDevTool` segítségével](#setting-up-rockchip-tools-rockchip-panels-only). A pontos modelledhez tartozó képfájlt a Smatek ügyfélszolgálatától kérd.
- **Az `1.1.0` verzión hagyj legalább 100 MB szabad helyet a `/data` partíción.** Ha ennél kevesebb a szabad hely, és az indítás nem fejeződik be 180 másodpercen belül, a `storage_detection.sh` törölheti a `/data` tartalmát.
- **Soha ne töröld** a `vendor_storage`, `security`, `trust` vagy `baseparameter` partíciót.

További információk a [Smatek S9E-ről](/hu/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T és SMT156

**Soha ne töröld és ne formázd az `updatekey` partíciót.**

1. Állítsd be a [Rockchip eszközöket](#setting-up-rockchip-tools-rockchip-panels-only).
2. Ha az ADB még válaszol, kattints az `RKDevTool` **Váltás** gombjára, vagy futtasd az `adb -s "$TARGET" reboot loader` parancsot.
3. Ha nem válaszol, tartsd nyomva az apró nyílásban lévő **süllyesztett frissítőgombot** gemkapoccsal vagy SIM-tűvel, miközben az USB-OTG-kábelt a számítógéphez csatlakoztatod. Akkor engedd fel, amikor az `RKDevTool` kiírja a `Found One LOADER Device` üzenetet, vagy az `rkdeveloptool ld` kimenete `Loader`.
4. Windows alatt az `RKDevTool` (`Upgrade Firmware`) segítségével írd fel a forgalmazótól kapott, pontosan ehhez a modellhez tartozó teljes gyári `.img` képfájlt.

További információk az [Electron WF2489T-ről](/hu/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Ha az ADB válaszol, [visszaállíthatod a saját biztonsági mentésedet](/hu/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Ha nem válaszol, nincs ismert helyreállítási eljárás.

### Sunworld / Portworld YC-SM55P

- **Ha az ADB nem válaszol:** kösd le a tápellátást, és nyisd fel a hátsó burkolatot. A Loader vagy a Recovery módhoz tartsd nyomva a belső `RECOVERY` kapcsolót, miközben USB-OTG-n keresztül tápot adsz a panelnek. A `MASKROM` kapcsoló az alacsony szintű Rockchip-helyreállításra szolgál.
- **A 32 bites APK-k nem telepíthetők.** Ez normális, mert az Android 14 `V0.02` csak az `arm64-v8a` architektúrát támogatja.

További információk a [Sunworld YC-SM55P-ről](/hu/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Ne nyomd meg az apró nyílásban lévő süllyesztett gombot.**
- **Az Android helyreállítási módjához:** tartsd nyomva a **jobb alsó fizikai gombot**, miközben a **fali szerelőlapról** bekapcsolod a panelt.
- **A Rockchip Loader módhoz:** vedd le a panelt a fali szerelőlapról. Tartsd nyomva ugyanezt a gombot, miközben **kizárólag USB-C-n keresztül adsz tápot** a panelnek. Ezután használd az `RKDevTool` programot USB-C OTG-n keresztül, vagy [állítsd vissza a saját biztonsági mentésedet](/hu/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Soha ne töröld a `vendor_storage` partíciót.** Soha ne keverd a különböző hardverváltozatokhoz tartozó `boot`, `dtbo` és `vbmeta` képfájlokat.
- **A gyártói frissítés elfogadása előtt** nézd meg a [TPA10 oldalát](/hu/hardware/panels/tuya/tpa10/). A `2.9.604` és a `3.x` gyártói frissítések lecserélik a `2.6.8` buildet.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display termékcsalád

- **Ha a panel elérhető a hálózaton:** használd a Shelly készülék visszaállítási funkcióját, vagy küldd el helyben a `POST /rpc/Shelly.FactoryReset` HTTP-kérést.
- **Ha az ADB válaszol:** tiltsd le vagy távolítsd el a hibás alkalmazást, és engedélyezd újra a `cloud.shelly.stargate` csomagot.
- **A `2.8.6` és a `2.8.7` firmware-verzió esetén:** a gyári visszaállítás **nem** állítja vissza a `/system/priv-app` tartalmát a `2.8.5` verzióra. A `Shelly.UninstallAllUpdates` kikerült.
- A Shelly nem tesz közzé hivatalos teljes gyári helyreállítási képfájlokat Rockchip vagy MediaTek eszközökhöz.
- **V2 / X2i:** a tápellátás ötszöri megszakítása indítás közben **nem** indítja el a helyreállítást.
- **Soha ne másold át** a `security` vagy a `trust` partíciót egyik készülékről a másikra.

További információk a [Shelly Wall Display panelekről](/hu/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal termékcsalád

**Működő Meta Portalon ne állítsd vissza a gyári beállításokat**, amíg nem ellenőrizted, hogy a Meta bejelentkezési kiszolgálói még aktiválják a fiókodat. A gyári visszaállítás törli az üzembe helyezési adatokat, és a panel megakad a Meta online bejelentkezésénél.

Indítsd újra a panelt, vagy állítsd helyre USB-C-n keresztül ADB-vel (`Settings → Debug → ADB enabled`). A rendszerbetöltő zárolt, így nem tudsz rendszerképet felírni.

További információk a [Meta Portalról](/hu/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View és Amazon Echo Show (LineageOS)

Csak azokra a készülékekre vonatkozik, amelyeken már LineageOS fut.

1. Bekapcsoláskor tartsd lenyomva a **hangerőnövelő** (vagy modelltől függően a **hangerőcsökkentő**) gombot a LineageOS Recovery megnyitásához.
2. Válaszd a **Frissítés alkalmazása → Alkalmazás ADB-ről** lehetőséget.
3. Futtasd az `adb -s "$TARGET" sideload lineage.zip` parancsot. Ez az adataid törlése nélkül javítja a rendszert.

További információk a [Lenovo ThinkSmart View-ról](/hu/hardware/panels/lenovo/thinksmart-view/) és az [Amazon Echo Show-ról](/hu/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### A Rockchip eszközök beállítása (csak Rockchip panelekhez)

- **Windows**: telepítsd a Rockchip `DriverAssitant_v5.1.1` illesztőprogramját (`DriverInstall.exe`), majd **indítsd újra a Windowst**. Nyisd meg az [`RKDevTool`](/hu/hardware/tools/#rockchip-flashing-and-recovery) programot (`v3.30`), és keresd a `Found One LOADER Device` vagy a `Found One MASKROM Device` üzenetet.
- **Debian vagy Ubuntu**: futtasd a `sudo apt install rkdeveloptool` parancsot.
- **macOS**: fordítsd le az eszközt [Az rkdeveloptool beállítása](/hu/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) című részben leírtak szerint.

macOS és Linux alatt csatlakoztatott panel esetén az `rkdeveloptool ld` kimenete `Loader` vagy `Maskrom`. Az eszközzel nem telepíthető teljes gyári rendszerkép. Ehhez Windows alatt használd az `RKDevTool` programot.

Mielőtt akár egyetlen partíciót is felírnál, olvasd el a [Firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót. Soha ne töröld a `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` vagy `updatekey` partíciót, és ne írj rájuk másik panelről származó partícióképet.

Ha egyik eljárás sem működik, lásd a [Meghibásodott panel cseréje](/hu/manage/replace-a-panel/) útmutatót.
