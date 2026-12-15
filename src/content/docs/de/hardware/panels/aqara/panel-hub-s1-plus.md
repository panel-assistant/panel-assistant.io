---
title: Aqara Panel Hub S1 Plus
description: Hardwaredaten aus Firmwareanalyse und Grenzen von Betriebssystem und ADB ab Werk beim Aqara Panel Hub S1 Plus. Die Firmware ab Werk ist gesperrt und wird nicht unterstützt; vom Besitzer vorbereitetes Android ist erforderlich.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Forschung
root: Kein Root auf Firmware ab Werk; gesperrter Bootloader und Produktionsbuild vom Typ user
webview_ships_with: 'AOSP System WebView auf der product-Partition (Firmware 4.5.80_0016.0017)'
webview_can_reach: 'Nicht festgestellt; benötigt 32-Bit armeabi-v7a WebView auf vom Besitzer vorbereitetem Android'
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
**Nur Firmwareanalyse: Das Projekt hat kein reales Gerät getestet, und für dieses Panel wird kein Profil mitgeliefert.** Die Aqara-Firmware ab Werk wird nicht unterstützt. Die Hardwaredaten dieser Seite dienen ausschließlich als Referenz, auch für Besitzer, die bereits eine eigene vorbereitete Android-Umgebung außerhalb des Installationsumfangs von Panel Assistant betreiben.
:::

## Grenzen der Firmware ab Werk

Die Firmwareanalyse des Builds `4.5.80_0016.0017` ab Werk bestätigt, dass das Aqara Panel Hub S1 Plus mit gesperrtem Bootloader und gesperrtem Android-10-Produktionsbuild vom Typ `user` ausgeliefert wird (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), ohne zugängliche Entwickleroptionen oder ADB-Schalter in `LumiSettings`. Da die Firmware ab Werk keinen ADB-Installationsweg ohne Root bietet, wird das Panel mit dieser Firmware nicht unterstützt. Panel Assistant entwickelt keine Unterstützung für das Betriebssystem ab Werk und stellt keine Anleitungen zum Entsperren des Bootloaders, Flashen oder Erlangen erhöhter Zugriffsrechte bereit.

## Modelle und Board-Identität

- **Verkaufsnamen und Modell-IDs:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Board-Identität:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Untersuchte Firmware:** `4.5.80_0016.0017`.

## Hardwarereferenz für vom Besitzer vorbereitete Geräte

Die folgenden Schnittstellen stammen aus der statischen Firmwareanalyse von `4.5.80_0016.0017` und wurden nicht an einem realen Gerät überprüft.

- **SoC und ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **ausschließlich 32-Bit-Userspace mit `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` ist leer). Jede auf einem vom Besitzer vorbereiteten Gerät installierte APK oder System WebView (`product/app/webview`) benötigt `armeabi-v7a`-Binärdateien; 64-Bit-APKs (`arm64-v8a`) können nicht ausgeführt werden.
- **Relais der Wandbasis (`switch_ch`):** Gesteuert vom MCU der abnehmbaren Basisplatte (`lichun`) über UART `/dev/ttyS5` (`system:system`); physische Relaiskanäle und Leistungsmessung laufen seriell statt über direkte GPIO- oder `/sys/class/strelay`-sysfs-Knoten.
- **Zigbee-/Thread-Funk:** Silicon Labs EFR32 NCP an UART `/dev/ttyS3` (`0777`, `system:system`), auf der Firmware ab Werk zusammen mit `cpcd` und `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); direkter serieller Zugriff konkurriert mit diesen laufenden Diensten.
- **Mikrofone und Audio:** Digitales 4-Kanal-Mikrofonarray (`SUNXI-DMIC`) über Android `AudioRecord` (ALSA-Mixerkarte `1`, Regler `0..3` über `tinymix`) und Lautsprecher (`SUNXI-CODEC`).
- **Näherung/mmWave-Radar:** Über Android `SensorManager` (`TYPE_PROXIMITY`) verfügbar, mit sysfs-Knoten für Radar-Halteschwellen unter `/sys/class/input/event6/device/{ahold,bhold}`.
- **Display, Berührung und Temperatur:** Hintergrundbeleuchtung über `Settings.System.screen_brightness` (`0`–`255`) oder PWM-sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` ist nur für `system:system` zugänglich); `ro.sf.lcd_density=240`; kapazitiver Goodix-Touchcontroller (`/sys/class/ctp/tp_version`); SoC-Temperatur unter `/sys/class/thermal/thermal_zone0/temp` (Milligrad Celsius).
- **Nicht verfügbar:** Zugängliche Entwickleroptionen oder ADB-Schalter ab Werk, Ausführung von 64-Bit-Code (`arm64-v8a`), physische Kamerahardware (trotz verzögert gestarteter Kamera-HAL-Stubs in `/vendor/etc/init`) und direkte GPIO-sysfs-Relaisknoten.
