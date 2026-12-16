---
title: Aqara Panel Hub S1 Plus
description: Hardwaredaten aus Firmwareanalyse und Grenzen von Betriebssystem und ADB ab Werk beim Aqara Panel Hub S1 Plus. Die Firmware ab Werk ist gesperrt und wird nicht unterstützt; vom Besitzer vorbereitetes Android ist erforderlich.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Forschung
root: Kein Root auf Firmware ab Werk; gesperrter Bootloader und Produktionsbuild vom Typ user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, Firmware 4.5.80_0016.0017)'
webview_can_reach: 'Auf vom Besitzer vorbereitetem Android ist eine Aktualisierung auf eine moderne 32-Bit-WebView für armeabi-v7a erforderlich'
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

- **Verkaufsnamen und Modell-IDs:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR, `lumi.switch.acn034` CN, Hersteller-Produktcodes `JYMKP01LM` mit WLAN und `JYMKP02LM` mit USB-Ethernet `eth0`).
- **Board- und Herstellerkennung:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`) mit den Eigenschaften `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` und `ro.sys.manufacturer=Aqara` in `/vendor/etc/build.prop`.
- **Untersuchte Firmware:** `4.5.80_0016.0017`.

## Hardwarereferenz für vom Besitzer vorbereitete Geräte

Die folgenden Schnittstellen stammen aus der statischen Firmwareanalyse von `4.5.80_0016.0017` und wurden nicht an einem realen Gerät überprüft.

- **SoC, ABI, WebView und TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **ausschließlich 32-Bit-Userspace mit `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` ist leer). Jede auf einem vom Besitzer vorbereiteten Gerät installierte APK oder System-WebView (`product/app/webview`) benötigt `armeabi-v7a`-Binärdateien. 64-Bit-APKs (`arm64-v8a`) laufen nicht. Die mitgelieferte WebView mit Chromium `74.0.3729.186` (`armeabi-v7a`) ist für aktuelle Home-Assistant-Dashboards zu alt. Dafür brauchst du eine aktuelle `armeabi-v7a`-WebView oder den integrierten Renderer. Unter `/system/etc/security/cacerts/` (138 Stammzertifikate) ist Let's Encrypt `ISRG Root X1` (`6187b673.0`) vorhanden, `ISRG Root X2` (`8794b4e3.0`) fehlt. HTTPS-Zertifikatsketten von Let's Encrypt müssen daher direkt oder per Quersignatur bis `ISRG Root X1` reichen.
- **Relais und Leistungsmessung in der Wandbasis:** Der Mikrocontroller (Huada HC32 / `UniverBase`) der abnehmbaren Wandbasis steuert beides über UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`). Es gibt keine Steuerung über GPIO oder den sysfs-Knoten `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` spricht die Relaiskanäle `4.1.85`–`4.3.85` (CH1–CH3), Wirkleistung `0.12.85` (W), kumulierte Energie `0.13.85`, Schutzstatus `8.0.2014` (`0` normal, `1` Überhitzung bei `85 °C`, `2` Überlast bei `2200 W`) und die Firmwareversion der Basis-MCU `8.0.2022` an. Halte die Herstellerdienste `ha_*` (`sys.svc.gateway=100`) vor direktem Zugriff auf `/dev/ttyS3` an, damit es keinen gleichzeitigen seriellen Zugriff mit `ha_master` gibt.
- **Zigbee-/Thread-Funk:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP an SPI `/dev/spidev2.0` (`4 MHz` im Betrieb, `2 MHz` für OTA, IRQ `PH19` / `gpio243`, Wake `PB8` / `gpio40`, Reset `PB7` / `gpio39`). Die Originalfirmware nutzt ihn mit `cpcd` und `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Halte die Herstellerdienste `zigbee_*` (`sys.zigbee.ota=21`) an, bevor du die SPI-Schnittstelle direkt übernimmst.
- **Näherungs- und Umgebungslichtsensoren:** Der Time-of-Flight-Näherungssensor (ToF) VisionICs `VI5300` (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) ist über Android `SensorManager` (`TYPE_PROXIMITY`) mit **umgekehrter binärer Polarität** verfügbar (`1.0` = nah, `0.0` = fern). Rohabstand und Auslöseschwelle in Millimetern sind über `/dev/vi5300` verfügbar (`ioctl` `0x8010700c` liest die 16-Byte-Abstandsstruktur, `0x4004700f` setzt die Auslöseschwelle in mm). Für das Umgebungslicht dient der `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Der `VI5300` bleibt nach einem Neustart inaktiv, bis `/system/bin/vi5300 -s` ausgeführt wird (`setprop sys.gateway.config 3`).
- **Herstellersoftware und Initialisierung beim Start:** Auf vom Besitzer vorbereiteten Geräten, auf denen die Aqara-Oberfläche ersetzt wird, löst `com.lumi.systemmanager` (`SystemManager.apk`) beim Start `setprop sys.gateway.config 3` aus, um die Abstandsmessung des `VI5300` zu starten. Deaktiviere `com.lumi.systemmanager` nur, wenn dieser Startauslöser erhalten bleibt, sonst bleibt `TYPE_PROXIMITY` dauerhaft inaktiv. Lass `com.lumi.settings` (`LumiSettings.apk`) aktiviert, da AOSP `Settings.apk` fehlt. Laut statischer Firmwareanalyse kommen beim Ersetzen der Aqara-Oberfläche folgende Herstellerpakete für die Deaktivierung infrage (noch nicht an einem Gerät verifiziert, einschließlich der Hersteller-OTA-App `com.lumi.ota`): `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` und `com.android.gallery3d`.
- **Mikrofone und Audio:** Digitales 4-Kanal-Mikrofonarray (`SUNXI-DMIC`) über Android `AudioRecord` (ALSA-Mixerkarte `1`, Regler `0..3` über `tinymix`) und Lautsprecher (`SUNXI-CODEC`, Verstärkerfreigabe `PF2`).
- **Display, Berührung, Echtzeituhr und Temperatur:** MIPI-DSI mit vier Datenleitungen (`gc9702_lcd`, `720x1440` im Hochformat / `1440x720` im Querformat, `ro.sf.lcd_density=240`). Hintergrundbeleuchtung über `Settings.System.screen_brightness` (`0`–`255`) oder `/sys/class/leds/lcd-backlight/brightness` (nur für `system:system`, Hardware-`pwm3` bei `50 kHz`). Kapazitiver Goodix-Touchcontroller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), Hardware-Echtzeituhr `sd2059` (`twi1` `0x32`), SoC-Temperatur unter `/sys/class/thermal/thermal_zone0/temp` (Milligrad Celsius).
- **Nicht verfügbar:** Zugängliche Entwickleroptionen oder ADB-Schalter ab Werk, Ausführung von 64-Bit-Code (`arm64-v8a`), Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) im CA-Speicher des Originalsystems (`ISRG Root X1` ist vorhanden), physische Kamera (trotz inaktiver Kamera-HAL-Stubs in `/vendor/etc/init`), Beschleunigungs-, Dreh-, Magnetfeld-, Temperatur- und Feuchtigkeitssensoren, direkte GPIO-sysfs-Relaisknoten sowie `/dev/ttyS2`, `/dev/ttyS4` und `/dev/ttyS5` (im DTS deaktiviert).
