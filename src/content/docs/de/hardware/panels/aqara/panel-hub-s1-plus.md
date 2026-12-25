---
title: Aqara Panel Hub S1 Plus
description: Das Aqara Panel Hub S1 Plus ist mit der Firmware ab Werk gesperrt und wird nicht unterstützt. Hardwaredaten für Besitzer, die darauf bereits ihr eigenes Android betreiben.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Forschung
root: Kein Root-Zugriff mit der Firmware ab Werk; gesperrter Bootloader und Produktionsbuild vom Typ user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, Firmware 4.5.80_0016.0017)'
webview_can_reach: 'Auf dem vom Besitzer eingerichteten Android muss WebView auf eine moderne 32-Bit-Version für armeabi-v7a aktualisiert werden'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant unterstützt dieses Panel mit der Aqara-Firmware ab Werk nicht. Wenn du noch auf der Suche bist, [wähle ein unterstütztes Panel](/de/install/supported-panels/).

Diese Angaben richten sich an Besitzer, die auf dem Panel bereits ihr eigenes Android betreiben. Sie stammen aus der Firmware `4.5.80_0016.0017`. Wir haben kein reales Panel getestet. Da kein Profil mitgeliefert wird, würde die Panel-App Generic verwenden, ohne die Relais oder das Zigbee-Funkmodul steuern zu können.

<a id="stock-firmware"></a>

## Firmware ab Werk

Das Panel hat einen gesperrten Bootloader und einen gesperrten Produktionsbuild von Android 10. Die Einstellungs-App `LumiSettings` bietet weder zugängliche Entwickleroptionen noch einen ADB-Schalter. Eine Installation über ADB ohne Root ist nicht möglich. Wir stellen keine Anleitungen zum Entsperren, Flashen oder Erlangen erhöhter Zugriffsrechte bereit.

<a id="models"></a>

## Modelle

| Detail                             | Wert                                                  |
| ---------------------------------- | ----------------------------------------------------- |
| Modell-ID, global (EU, US, AU, KR) | `lumi.switch.agl003`                                  |
| Modell-ID, China                   | `lumi.switch.acn034`                                  |
| Produktcode, WLAN                  | `JYMKP01LM`                                           |
| Produktcode, USB-Ethernet (`eth0`) | `JYMKP02LM`                                           |
| Board                              | `Allwinner/peony_evb2/peony-perf1`, Plattform `peony` |

<a id="apps-webview-and-https"></a>

## Apps, WebView und HTTPS

- **Apps:** Nur 32-Bit-Builds für `armeabi-v7a` laufen, keine Builds für `arm64-v8a`.
- **WebView:** Das mitgelieferte Chromium `74.0.3729.186` ist für aktuelle Dashboards von Home Assistant zu alt. Ersetze es durch den aktuellen `armeabi-v7a`-Build aus [der Tabellenzeile für dieses Panel](/de/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Wir haben ihn auf diesem Panel noch nicht überprüft. Auch der integrierte Renderer von Panel Assistant benötigt ihn.
- **HTTPS:** Der Zertifikatsspeicher ab Werk enthält `ISRG Root X1`, aber nicht `ISRG Root X2`. Wenn du Let's Encrypt verwendest, muss deine Zertifikatskette direkt oder per Quersignatur bis `ISRG Root X1` reichen. [Zertifikatsfehler beheben](/de/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Aqara-Apps ersetzen

Bei jedem Systemstart führt `com.lumi.systemmanager` den Befehl `setprop sys.gateway.config 3` aus, um den Näherungssensor zu starten. Deaktiviere die App nur, wenn eine andere Komponente diesen Befehl beim Systemstart ausführt. Sonst startet der Sensor nie.

Lass `com.lumi.settings` aktiviert, da die standardmäßige Android-Einstellungs-App fehlt.

Laut statischer Firmwareanalyse kommen die folgenden Apps für eine Deaktivierung infrage. Wir haben das bei keiner davon an einem realen Panel getestet. `com.lumi.ota` ist die Update-App.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Sonstige:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relais und Leistungsmessung

Halte zuerst die Herstellerdienste `ha_*` an (`sys.svc.gateway=100`), da sie ebenfalls auf die serielle Schnittstelle zugreifen. Die abnehmbare Wandbasis steuert die Relais über `/dev/ttyS3` mit `115200 8N1`. Es gibt keine direkten GPIO- oder sysfs-Knoten.

Befehl: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Ressourcen-ID                | Funktion                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relais 1 bis 3                                                               |
| `0.12.85`                    | Lastleistung (W)                                                             |
| `0.13.85`                    | Gesamtenergie                                                                |
| `8.0.2014`                   | Schutzstatus: `0` normal, `1` Überhitzung (`85 °C`), `2` Überlast (`2200 W`) |
| `8.0.2022`                   | Firmwareversion der Wandbasis                                                |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- und Thread-Funk

Halte die Herstellerdienste `zigbee_*` an (`sys.zigbee.ota=21`), bevor du direkt auf das Funkmodul zugreifst. Es handelt sich um einen Multi-PAN-Funkkoprozessor (RCP) vom Typ Silicon Labs EFR32MG.

| Anschluss    | Wert                                                      |
| ------------ | --------------------------------------------------------- |
| SPI          | `/dev/spidev2.0`, `4 MHz` im Betrieb, `2 MHz` für Updates |
| Interrupt    | `PH19` / `gpio243`                                        |
| Aufwecken    | `PB8` / `gpio40`                                          |
| Zurücksetzen | `PB7` / `gpio39`                                          |

<a id="sensors-sound-and-screen"></a>

## Sensoren, Audio und Display

- **Näherung:** `VI5300`, Android `TYPE_PROXIMITY`, **invertierte Binärwerte** (`1.0` = nah, `0.0` = fern). Nach einem Neustart bleibt der Sensor inaktiv, bis `/system/bin/vi5300 -s` ausgeführt wird (`setprop sys.gateway.config 3`).
- **Abstand in Millimetern:** `/dev/vi5300`. `ioctl` `0x8010700c` liest die 16-Byte-Abstandsstruktur, `0x4004700f` setzt die Auslöseschwelle.
- **Umgebungslicht:** `MK6212`, `TYPE_LIGHT`.
- **Audio:** Lautsprecher und digitales 4-Kanal-Mikrofonarray (`AudioRecord`, Mikrofonregler `0` bis `3` auf ALSA-Karte `1`).
- **Display:** `720x1440` im Hochformat oder `1440x720` im Querformat, Pixeldichte `240`.
- **Hintergrundbeleuchtung:** `Settings.System.screen_brightness`, `0` bis `255`. Nur `system` hat Zugriff auf `/sys/class/leds/lcd-backlight/brightness`.
- **Prozessortemperatur:** `/sys/class/thermal/thermal_zone0/temp`, in Tausendstel Grad Celsius.
- **Nicht verbaut:** Kamera, Beschleunigungssensor, Gyroskop, Magnetometer, Temperatur- oder Feuchtigkeitssensoren.
