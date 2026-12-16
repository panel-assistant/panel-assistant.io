---
title: Aqara Panel Hub S1 Plus
description: Firmware-elemzésből származó hardveradatok és a gyári rendszer, illetve az ADB korlátai az Aqara Panel Hub S1 Plus készüléken. A gyári firmware zárolt és nem támogatott; a tulajdonos által előkészített Android szükséges.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Kutatás
root: Gyári firmware-en nincs; zárolt rendszerbetöltő és éles user build
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, 4.5.80_0016.0017 firmware)'
webview_can_reach: 'A tulajdonos által előkészített Androidon korszerű, 32 bites armeabi-v7a WebView-ra kell frissíteni'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Kizárólag firmware-elemzés: a projekt működő készüléken még nem végzett tesztet, és ehhez a panelhez nem mellékel profilt.** Az Aqara gyári firmware-e nem támogatott. Az oldalon szereplő hardveradatok csak tájékoztató jellegűek, többek között azoknak a tulajdonosoknak, akik már saját, előkészített Android-környezetet tartanak fenn a Panel Assistant telepítési hatókörén kívül.
:::

## A gyári firmware korlátai

A gyári `4.5.80_0016.0017` build firmware-elemzése megerősíti, hogy az Aqara Panel Hub S1 Plus zárolt rendszerbetöltővel és zárolt, éles Android 10 `user` builddel érkezik (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`). A `LumiSettings` nem kínál felhasználói Fejlesztői beállításokat vagy ADB-kapcsolót. Mivel a gyári firmware nem tesz elérhetővé rootjog nélküli ADB-telepítési eljárást, a panel gyári firmware-rel nem támogatott. A Panel Assistant nem fejleszt támogatást a gyári rendszerhez, és nem ad útmutatást a rendszerbetöltő feloldásához, a firmware cseréjéhez vagy emelt jogosultságú hozzáféréshez.

## Modellek és alaplap-azonosítók

- **Kereskedelmi nevek és modellazonosítók:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globális EU/US/AU/KR; `lumi.switch.acn034` CN; gyártói termékkódok: `JYMKP01LM` Wi-Fi és `JYMKP02LM` USB Ethernettel, `eth0`).
- **Alaplap- és gyártói azonosítók:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), valamint a `/vendor/etc/build.prop` fájlban `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` és `ro.sys.manufacturer=Aqara`.
- **Vizsgált firmware:** `4.5.80_0016.0017`.

## Hardverreferencia a tulajdonos által előkészített készülékekhez

Az alábbi felületek a `4.5.80_0016.0017` firmware statikus elemzéséből származnak; működő készüléken nem ellenőrizték őket.

- **SoC, ABI, WebView és TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kizárólag 32 bites `armeabi-v7a` felhasználói környezet** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; az `abilist64` üres). A tulajdonos által előkészített készülékre telepített minden APK-hoz és System WebView-hoz (`product/app/webview`) `armeabi-v7a` binárisok kellenek. A 64 bites (`arm64-v8a`) APK-k nem futnak. A gyári Chromium `74.0.3729.186` WebView (`armeabi-v7a`) túl régi a mai Home Assistant-irányítópultokhoz. Frissíts korszerű `armeabi-v7a` WebView-ra, vagy használd a beépített megjelenítőt. A `/system/etc/security/cacerts/` 138 gyökértanúsítványa között szerepel a Let's Encrypt `ISRG Root X1` (`6187b673.0`), az `ISRG Root X2` (`8794b4e3.0`) viszont hiányzik. A Let's Encrypt HTTPS-tanúsítványláncoknak ezért közvetlenül vagy X1-es keresztaláírással az `ISRG Root X1`-hez kell visszavezetniük.
- **A fali alap reléi és fogyasztásmérése:** A levehető fali alap mikrovezérlője (Huada HC32 / `UniverBase`) kezeli ezeket a `/dev/ttyS3` UART-on (`115200 8N1`, `0777`, `system:system`). Ehhez nincs közvetlen GPIO vagy `/sys/class/strelay` sysfs-csomópont. A `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` paranccsal címezhető a három relécsatorna `4.1.85`–`4.3.85` (CH1–CH3), az aktív terhelési teljesítmény `0.12.85` (W), az összesített energia `0.13.85`, a védelmi állapot `8.0.2014` (`0` normál, `1` túlmelegedés `85 °C`, `2` túlterhelés `2200 W`) és az alap MCU-jának firmware-verziója `8.0.2022`. Közvetlen `/dev/ttyS3` hozzáférés előtt állítsd le a gyártói `ha_*` démonokat (`sys.svc.gateway=100`), hogy a `ha_master` ne használja egyszerre a soros portot.
- **Zigbee / Thread rádió:** Silicon Labs EFR32MG több-PAN-os Zigbee/Thread RCP a `/dev/spidev2.0` SPI-eszközön (`4 MHz` futáskor, `2 MHz` OTA-frissítéskor; IRQ `PH19` / `gpio243`, ébresztés `PB8` / `gpio40`, visszaállítás `PB7` / `gpio39`), gyári firmware-en a `cpcd` és a `zigbeed` / `Z3Gateway` / `ha_matter` szolgáltatással (PTY `/dev/ttyZigbeeNCP`). Közvetlen SPI-hozzáférés előtt állítsd le a gyártói `zigbee_*` démonokat (`sys.zigbee.ota=21`).
- **Közelség- és környezetifény-érzékelő:** A VisionICs `VI5300` repülési időt mérő (ToF) közelségérzékelő (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) az Android `SensorManager` (`TYPE_PROXIMITY`) felületén **fordított bináris** polaritással érhető el (`1.0` = közel, `0.0` = távol). A nyers milliméteres távolság és az érzékelési küszöb a `/dev/vi5300` alatt érhető el (`ioctl` `0x8010700c` olvassa a 16 bájtos távolságadat-struktúrát, a `0x4004700f` pedig mm-ben állítja be a küszöböt). A környezeti fényt az `MK6212` méri (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Újraindítás után a `VI5300` inaktív marad, amíg le nem fut a `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Gyártói szoftverek és indítás:** A tulajdonos által előkészített, az Aqara felületét lecserélő készülékeken a `com.lumi.systemmanager` (`SystemManager.apk`) indításkor a `setprop sys.gateway.config 3` paranccsal indítja el a `VI5300` távolságmérését. Ne tiltsd le a `com.lumi.systemmanager` alkalmazást, ha nem gondoskodtál erről az indítási műveletről, különben a `TYPE_PROXIMITY` tartósan inaktív marad. Hagyd engedélyezve a `com.lumi.settings` csomagot (`LumiSettings.apk`), mert az AOSP `Settings.apk` hiányzik. Az Aqara felületének lecserélésekor a statikus firmware-elemzés szerint a következő gyári csomagok letiltása jöhet szóba. Ezeket működő készüléken még nem ellenőrizték, a gyártói OTA-alkalmazást (`com.lumi.ota`) sem: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` és `com.android.gallery3d`.
- **Mikrofonok és hang:** Négycsatornás digitális mikrofontömb (`SUNXI-DMIC`) az Android `AudioRecord` felületén (ALSA keverőkártya `1`, `0..3` vezérlők a `tinymix` eszközzel), valamint hangszóró (`SUNXI-CODEC`, erősítő engedélyezése: `PF2`).
- **Kijelző, érintés, RTC és hőmérséklet:** Négy adatcsatornás MIPI DSI `gc9702_lcd` (`720x1440` álló / `1440x720` fekvő, `ro.sf.lcd_density=240`). A háttérvilágítás a `Settings.System.screen_brightness` (`0`–`255`) vagy a `/sys/class/leds/lcd-backlight/brightness` útján vezérelhető (csak `system:system`, hardveres `pwm3` `50 kHz`-en). Kapacitív Goodix érintésvezérlő (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), `sd2059` hardveres RTC (`twi1` `0x32`), SoC-hőmérséklet a `/sys/class/thermal/thermal_zone0/temp` alatt (ezred Celsius-fok).
- **Nem érhető el:** Felhasználói Fejlesztői beállítások vagy ADB-kapcsoló a gyári rendszeren, 64 bites (`arm64-v8a`) végrehajtás, a Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) a gyári rendszer CA-tárolójában (az `ISRG Root X1` megtalálható), kamera (a `/vendor/etc/init` inaktív kamera-HAL-csonkjai ellenére), gyorsulásmérő, giroszkóp, magnetométer, hőmérséklet- és páratartalom-érzékelő, közvetlen GPIO sysfs-relécsomópontok, illetve `/dev/ttyS2`, `/dev/ttyS4` és `/dev/ttyS5` (a DTS-ben letiltva).
