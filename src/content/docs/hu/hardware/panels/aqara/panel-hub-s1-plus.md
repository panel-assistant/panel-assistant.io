---
title: Aqara Panel Hub S1 Plus
description: Firmware-elemzésből származó hardveradatok és a gyári rendszer, illetve az ADB korlátai az Aqara Panel Hub S1 Plus készüléken. A gyári firmware zárolt és nem támogatott; a tulajdonos által előkészített Android szükséges.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Kutatás
root: Gyári firmware-en nincs; zárolt rendszerbetöltő és éles user build
webview_ships_with: 'AOSP System WebView a product partíción (4.5.80_0016.0017 firmware)'
webview_can_reach: 'Nem állapították meg; a tulajdonos által előkészített Androidon 32 bites armeabi-v7a WebView szükséges'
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

- **Kereskedelmi nevek és modellazonosítók:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globális EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Alaplap-azonosító:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Vizsgált firmware:** `4.5.80_0016.0017`.

## Hardverreferencia a tulajdonos által előkészített készülékekhez

Az alábbi felületek a `4.5.80_0016.0017` firmware statikus elemzéséből származnak; működő készüléken nem ellenőrizték őket.

- **SoC és ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kizárólag 32 bites `armeabi-v7a` felhasználói környezet** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; az `abilist64` üres). A tulajdonos által előkészített készülékre telepített minden APK-hoz vagy System WebView-hoz (`product/app/webview`) `armeabi-v7a` binárisok szükségesek; a 64 bites (`arm64-v8a`) APK-k nem futtathatók.
- **Fali alap reléi (`switch_ch`):** A levehető alaplap MCU-ja (`lichun`) kezeli őket a `/dev/ttyS5` UART-on (`system:system`). A fizikai relécsatornák és a fogyasztásmérés soros kapcsolaton működnek, nem közvetlen GPIO-n vagy `/sys/class/strelay` sysfs-csomópontokon.
- **Zigbee / Thread rádió:** Silicon Labs EFR32 NCP a `/dev/ttyS3` UART-on (`0777`, `system:system`), a gyári firmware-en `cpcd` és `zigbeed` / `Z3Gateway` szolgáltatásokkal párosítva (PTY `/dev/ttyZigbeeNCP`); a közvetlen soros hozzáférés ütközik ezekkel a démonokkal, amíg futnak.
- **Mikrofonok és hang:** Négycsatornás digitális mikrofontömb (`SUNXI-DMIC`) az Android `AudioRecord` felületén (ALSA keverőkártya `1`, `0..3` vezérlők `tinymix` útján), továbbá hangszóró (`SUNXI-CODEC`).
- **Közelségérzékelés / mmWave radar:** Az Android `SensorManager` (`TYPE_PROXIMITY`) felületén érhető el, a radar tartási küszöbeinek sysfs-csomópontjai a `/sys/class/input/event6/device/{ahold,bhold}` alatt találhatók.
- **Kijelző, érintés és hőmérséklet:** Háttérvilágítás a `Settings.System.screen_brightness` (`0`–`255`) vagy a `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` PWM sysfs útján (a `/sys/class/leds/lcd-backlight/brightness` csak `system:system` számára érhető el); `ro.sf.lcd_density=240`; Goodix kapacitív érintésvezérlő (`/sys/class/ctp/tp_version`); SoC-hőmérséklet a `/sys/class/thermal/thermal_zone0/temp` alatt (ezred Celsius-fok).
- **Nem érhető el:** Felhasználói Fejlesztői beállítások vagy ADB-kapcsoló a gyári rendszeren, 64 bites (`arm64-v8a`) végrehajtás, fizikai kamerahardver (a `/vendor/etc/init` alatti igény szerint indított kamera-HAL-csonkok ellenére), valamint közvetlen GPIO sysfs-relécsomópontok.
