---
title: 'Amazon Fire HD 10 (11. generáció)'
description: 'Hardveradatok és falipanel-beállítási útmutató az Amazon Fire HD 10 (11. generáció, 2021, KFTRWI / trona) táblagéphez Fire OS 7.3.3.1 rendszeren, kitérve a Smart Suspend, a Doze, a zárolási képernyő korlátozásaira, a Show Mode-ra, a Hall-érzékelő elhelyezésére, az akkumulátor kímélésére és a gyári csomagok biztonságos korlátozására.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 hüvelyk, 1200 × 1920'
support: Nem tesztelt
root: 'Nincs gyári Fire OS alatt (zárt bootloader, enforcing SELinux); a beállításhoz elegendő az USB ADB'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 Fire OS 7.3.3.1 alatt'
webview_can_reach: 'A com.amazon.webview.chromium csomaghoz kötve; frissítések csak Amazon OTA-n vagy Amazon Appstore-on keresztül érkeznek (a Home Assistant 2026.12 modern, Chromium 132 küszöbe alatt)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Nem tesztelt.** Az ezen az oldalon szereplő minden információ a gyári Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) statikus elemzéséből és a közzétett hardverspecifikációkból származik; fizikai készüléken még nem futtattuk a tesztpadunkon. A Panel Assistant 1.1 verziójában a beépített `amazon-fire-hd-10-trona` profil automatikusan illeszkedik a `trona` alaplapú `KFTRWI` modellre. Nem illeszkedik a 11. generációs Fire HD 10 Plus (`KFTRPWI`) modellre és más Fire generációkra.
:::

Az Amazon Fire HD 10 (11. generáció, 2021, `KFTRWI` modell, `trona` kódnév) egy 10,1 hüvelykes, 1200×1920 felbontású konzumer táblagép MediaTek MT8183 lapkával, 3 GB RAM-mal, 32 GB belső eMMC tárhellyel, környezetifény-érzékelővel, gyorsulásmérővel, 6300 mAh-s akkumulátorral, kettős mikrofonnal, valamint előlapi és hátlapi kamerával. A Fire OS-t futtató Echo Show készülékekkel ellentétben a Fire HD 10 gyári Fire OS rendszere biztosítja a fejlesztői beállításokat (Developer Options) és az USB-hibakeresést, így a Panel Assistant közvetlenül USB-n keresztül telepíthető a táblagép feloldása vagy újraflashelése nélkül.

Egy Fire táblagép 24/7-es Home Assistant falipanelként történő üzemeltetéséhez több gyári Fire OS energiagazdálkodási, zárolási képernyő- és indítóbeállítást is meg kell kerülni. A táblagép falra szerelése előtt menjen végig az alábbi [falipanel-beállítási](#wall-panel-setup-on-fire-os-7331) ellenőrzőlistán.

## Hardveres összefoglaló

|              |                                                                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell       | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, `com.amazon.trona.android.os` csomag)                                                                                                        |
| SoC          | MediaTek **MT8183**, 8 mag (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                          |
| RAM          | **3 GB** (kb. 2,86 GB felhasználható, nincs swap)                                                                                                                                                           |
| Tárhely      | **32 GB** eMMC (`24 GiB` `/data`, ext4 `noatime` kapcsolóval, `dirsync` és `discard` nélkül); az enforcing SELinux tiltja az eMMC sysfs elhasználódási csomópontjait, ezért a telemetria `StatFs`-t használ |
| Kijelző      | **1200×1920** natív álló IPS LCD, 10,1 hüvelyk, 240 dpi alapsűrűség, 60 Hz, automatikus elforgatás támogatott; fényerő `Settings.System` útján (`3`–`255`, alapértelmezett `77`)                            |
| Android      | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), éles `user` build, SELinux enforcing, `arm64-v8a` + `armeabi-v7a`                                                                                    |
| WebView      | **Csak `com.amazon.webview.chromium`** (Chromium **120** `PS7331.4494N` alatt); a Google Play és az AOSP `com.android.webview` nem választható                                                              |
| TLS-gyökerek | 134 rendszerszintű CA, köztük az **ISRG Root X1** (`6187b673.0`); az **ISRG Root X2** (`8794b4e3.0`) hiányzik                                                                                               |
| Érzékelők    | **Környezeti fény** (`TYPE_LIGHT`, MTK), **gyorsulásmérő** (`TYPE_ACCELEROMETER`, MTK), **mágneses tok Hall-kapcsoló**. **Nincs közelségérzékelő, giroszkóp vagy iránytű**                                  |
| Kamerák      | **2 MP előlapi** (`Camera2 FULL`, 1600×1200, opcionális kamerakép vagy mozgásra ébredés) és **5 MP hátlapi** (`Camera2 FULL`, 2592×1944, süllyesztett szerelésnél takarásban)                               |
| Hang         | Kettős beépített mikrofon, hangszórók, 3,5 mm-es jack, USB-C és Bluetooth hang; **25 médiahangerő-fokozat** (`ro.config.media_vol_steps=25`) aktív biztonságos hangerővel                                   |
| Akkumulátor  | **6300 mAh** Li-ion, `BatteryManager`-en keresztül elérhető (töltöttség, állapot, hőmérséklet, egészségi állapot és külső tápellátás entitások a Home Assistantban)                                         |
| Rádiók       | Kétsávos Wi-Fi (`wlan0`), Bluetooth / BLE; vezetékes Ethernet lehetséges USB-C OTG Ethernet/PD elosztóval                                                                                                   |
| Csatlakozók  | **USB-C** (ADB, töltés, OTG, folyadékérzékelés), microSD-foglalat, 3,5 mm-es audiocsatlakozó                                                                                                                |
| Gombok       | Bekapcsoló, Hangerő fel, Hangerő le; nincs haptikus vibramotor                                                                                                                                              |
| Root         | Nincs gyári Fire OS alatt (zárt bootloader, `ro.adb.secure=1`, enforcing SELinux)                                                                                                                           |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Falipanel-beállítás Fire OS 7.3.3.1 rendszeren

### 1. USB-hibakeresés engedélyezése és a Panel Assistant telepítése

1. Nyissa meg a **Settings › Device Options › About Fire Tablet** menüt, és koppintson hétszer a **Serial Number** elemre a Developer Options feloldásához.
2. Nyissa meg a **Settings › Device Options › Developer Options** menüt, és kapcsolja be az **Enable ADB** (USB-hibakeresés) opciót.
3. Csatlakoztassa a táblagépet számítógéphez egy USB-C adatkábellel, fogadja el a képernyőn megjelenő hibakeresési jóváhagyást, majd telepítse a Panel Assistant alkalmazást az [USB-telepítővel](/hu/install/install-over-usb/).

Mivel a gyári Fire OS nem rootolt, és újraindításkor törli a hálózati ADB beállítást, számítson rá, hogy USB-n újra kell csatlakoznia, ha egy újraindítás megszünteti a hálózati hibakeresést alkalmazásfrissítés előtt (lásd: [nem frissíthető panel](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. A Fire OS Smart Suspend kikapcsolása (megakadályozza az éjszakai Wi-Fi-lekapcsolást)

A Fire OS alapértelmezés szerint engedélyezi a **Smart Suspend** funkciót (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, előre beállított éjszakai ütemezéssel). Ha bekapcsolva marad, a táblagép tétlenség idején és éjszaka lekapcsolja a Wi-Fi-t, így a panel offline állapotba kerül a Home Assistantban.

Kapcsolja ki a Smart Suspend funkciót a **Settings › Battery › Smart Suspend** menüben. Ahol ADB-n keresztül engedélyezett, ellenőrizheti a `smartsuspend_enabled=0` és `smartsuspend_auto_wifi_enabled=0` értékeket is, vagy hálózati tápellátáson ébren tarthatja a táblagépet.

### 3. A Panel Assistant mentesítése a Doze alól (Fire OS Smart Idle)

A Fire OS a `config_AmazonSmartIdle_bypass_motion=true` beállítást alkalmazza, amellyel egy falra szerelt, mozdulatlan táblagép gyorsan Deep Doze állapotba léphet akkor is, ha a mozgásérzékelők nyugalomban vannak. Mentesítse a Panel Assistant alkalmazást az akkumulátor-optimalizálás alól a Fire OS beállításaiban, vagy vegye fel a Doze kivétellistájára USB ADB-n keresztül:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Zárolási képernyő feletti megjelenítés korlátozása és Special Offers hirdetések

A Fire OS beállítja a `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true` értéket, amely megakadályozza, hogy külső alkalmazások a zárolási képernyő fölött jelenjenek meg (`FLAG_SHOW_WHEN_LOCKED`). A hirdetésekkel támogatott Fire táblagépeken a Special Offers (`com.amazon.kindle.kso`) is fut, amely reklámokat jelenít meg a zárolási képernyőn, és Fire OS 7.3.2.2+ rendszeren nem tiltható le a `pm disable-user` paranccsal.

A megbízható, közvetlenül vezérlőpultra történő ébredéshez használjon hirdetésmentes zárolási képernyőt (távolítsa el a Special Offers szolgáltatást az Amazon-fiókjában vagy az eszköz beállításaiban), és állítsa a **Screen Lock** opciót **None** értékre. Ha a zárolási képernyő hirdetései nem távolíthatók el, tartsa ébren a képernyőt hálózati tápellátáson, és vegye le a fényerejét a Panel Assistant minimumára (`3` a `3`–`255` `Settings.System` skálán), ahelyett hogy hagyná az Androidot a zárolási képernyőre aludni.

### 5. A Show Mode, az Alexa Hands-Free és a képernyővédő (Dreams) kikapcsolása

A Fire OS alapértelmezés szerint aktiválja a képernyővédőt / Dreams funkciót dokkoláskor vagy tápellátás-váltáskor (`config_dreamsActivatedOnDockByDefault=true`), a Show Mode (`com.amazon.alexa.multimodal.gemini`) pedig a tápellátás megszakításakor és helyreállításakor elveheti az előtér-fókuszt a Home Assistanttól. Kapcsolja ki az **Alexa Hands-Free**, a **Show Mode** és a **Screen Saver / Dreams** beállításokat a Fire OS menüjében, és opcionálisan tiltsa le a `com.amazon.alexa.multimodal.gemini` csomagot az alábbi [gyári alkalmazások biztonságos korlátozása](#safe-rootless-vendor-app-taming-fire-os-7322) lista alapján.

### 6. Kerülje a mágneses tartókat a Hall-érzékelő közelében és a párás helyiségekben az USB-C portot

A Fire HD 10 rendelkezik egy mágneses tokhoz való **Hall-érzékelővel** (`config_lidControlsSleep=true`). A Hall-érzékelő közelébe helyezett mágneses falitartó azonnali képernyő-alvást vált ki, és szembemegy az ébrentartási beállításokkal. A végleges felszerelés előtt bekapcsolt képernyővel próbálja ki a mágnesek helyzetét, vagy használjon nem mágneses fali keretet.

A Fire OS az **USB-C folyadékérzékelést** (`com.amazon.feature.liquiddetection`) is engedélyezi, amely felfüggesztheti az USB-C töltést, ha nedvességet érzékel a csatlakozóban. Legyen óvatos párás fürdőszobákban vagy konyhákban történő felszereléskor, és tartsa szárazon, jól szellőző helyen az USB-C csatlakozót.

### 7. A 6300 mAh-s akkumulátor védelme okoskonnektorral (20–80%)

A gyári Fire OS nem kínál root szintű sysfs töltéskorlátozó vezérlést, így a 6300 mAh-s Li-ion táblagép folyamatos, 100%-os töltésen tartása felgyorsítja az akkumulátor felpuffadását. A Panel Assistant 1.1 verziójában az `amazon-fire-hd-10-trona` profil deklarálja a valódi akkumulátort, és megjeleníti a Home Assistantban a **Battery level**, **Battery status**, **Battery temperature**, **Battery health** és **External power** entitásokat.

Táplálja a táblagép töltőjét egy Home Assistant okoskonnektoron keresztül, és automatizálja úgy, hogy **80%**-nál kapcsolja ki, **20%**-nál pedig vissza a töltést. Zárt fali keretekben figyelje az akkumulátor hőmérsékleti entitását.

## Kijelző, hang, érzékelők, WebView és HTTPS

- **Fényerő (`3`–`255`, `Settings.System`):** A táblagép nem tesz elérhetővé `/sys/class/backlight` csomópontot. A fényerő az Android `Settings.System.SCREEN_BRIGHTNESS` beállításán keresztül működik `3`-as hardveres minimum mellett (alapértelmezett `77`), ezért a profil a `min_brightness: 3` és `backlight.route: setting` értékeket állítja be.
- **Médiahangerő (25 fokozat):** A Fire OS az AOSP 15 fokozata helyett `ro.config.media_vol_steps=25` értéket konfigurál, aktív biztonságos médiahangerővel. A Panel Assistant dinamikusan lekérdezi az `AudioManager.getStreamMaxVolume()` értéket, így a Home Assistant hangerő-százalékai pontosan illeszkednek mind a 25 fokozatra.
- **Érzékelők és opcionális előlapi kamera:** A környezetifény-érzékelő (`TYPE_LIGHT`) támogatja az adaptív fényerőt és a Home Assistant lux-jelentést, a gyorsulásmérő pedig az álló vagy fekvő felszerelést. **Nincs hardveres közelségérzékelő**, giroszkóp, magnetométer vagy vibramotor; használjon érintést, külső Home Assistant jelenlét-triggereket vagy az opcionális 2 MP-es előlapi kamerát (`Camera2 FULL`, alapértelmezés szerint kikapcsolva a Configure menüben), ha kamerás megtekintést vagy mozgásalapú triggereket szeretne.
- **Tárhely-telemetria:** A `/data` (`24 GiB`, ext4 `dirsync` és `discard` nélkül) alacsonyabb flash-elhasználódási kockázatot jelent, mint a 8 GB-os, `dirsync`-et használó falipanelek. Mivel az enforcing SELinux megakadályozza, hogy a normál alkalmazások olvassák a `/sys/block/mmcblk0/device/{life_time,pre_eol_info}` fájlokat, a Panel Assistant ismétlődő hibanaplók nélkül, tisztán visszaesik a `StatFs("/data")` szabad és teljes tárhelyadataira. Megjegyzés: a `/cache` (`519 MiB`) az előkészített Fire OS OTA képfájlok miatt közel 98%-os telítettségen állhat; ez gyári firmware-en normális.
- **WebView (csak `com.amazon.webview.chromium`) és Let's Encrypt TLS:** A `config_webview_packages.xml` **kizárólag a `com.amazon.webview.chromium`** csomagot engedélyezi. Soha ne próbálja kézzel telepíteni a `com.android.webview` vagy a `com.google.android.webview` csomagokat — az Android figyelmen kívül hagyja őket, a Panel Assistant pedig elutasítja őket ennél a profilnál. A Fire OS `7.3.3.1` a Chromium **120** verzióját tartalmazza, amely ma még kirajzolja a Home Assistant vezérlőpultokat, de a Home Assistant [modern frontend küszöbe](/hu/hardware/guides/home-assistant-frontend-floor/) alatt van (Chromium 132 a 2026.12 kiadásban), ezért a Home Assistant a régebbi buildet szolgálja ki, hacsak az Amazon nem ad ki újabb WebView-t OTA-n vagy az Amazon Appstore-on keresztül. HTTPS fordított proxykhoz szabványos, **ISRG Root X1**-hez láncolt tanúsítványt használjon (`6187b673.0` jelen van); az **ISRG Root X2** (`8794b4e3.0`) hiányzik a Fire OS 7.3.3.1 CA-tárából.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Gyári alkalmazások biztonságos, root nélküli korlátozása (Fire OS 7.3.2.2+)

A Fire OS 7.3.2.2 és újabb verziók (beleértve a 7.3.3.1-et is) a `system_server` folyamatban kikényszerítik a `LauncherHijackPreventer` és a `ControlProtectedPackagesCallback` védelmeket. Az Amazon védett csomagjain a `pm disable-user --user 0` futtatása szándékosan sikertelen. A Panel Assistant Fire HD 10 profilja minden védett csomagot kizár a korlátozási előbeállításaiból, így a kezdeti beállítás soha nem ütközik téves hibákba.

- **Védett csomagok Fire OS 7.3.2.2+ alatt (ne próbálja letiltani):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. A Fire Launcher letiltása helyett használjon ébrentartó kioszk módot, Screen Pinning funkciót, kisegítő lehetőségeken (Accessibility) alapuló előtér-visszaállítást vagy Device Owner kiépítést (friss gyári visszaállítás után, még az Amazon-fiókba történő bejelentkezés előtt).
- **Hagyja engedélyezve (szükséges az operációs rendszer, a WebView és a felület stabilitásához):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Legutóbbi alkalmazások/Áttekintés), `com.amazon.platform`, valamint `com.amazon.venezia` (ha a `com.amazon.webview.chromium` frissítéseihez az Amazon Appstore-ra támaszkodik).
- **Dedikált fali vezérlőpultos használathoz USB ADB-n keresztül biztonságosan letiltható (visszaállítható a `pm enable <pkg>` paranccsal):**
  - _Ajánlott (Show Mode, Alexa, bolti demó és telemetria):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opcionális (fogyasztói média-, böngésző-, gyerek- és irodai alkalmazások):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
