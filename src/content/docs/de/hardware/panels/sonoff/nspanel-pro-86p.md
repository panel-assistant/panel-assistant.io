---
title: Sonoff NSPanel Pro 86P
description: Hardwaredaten zum Sonoff NSPanel Pro 86P, einem quadratischen Panel mit 480×480 Pixeln, Rockchip PX30 und integriertem Zigbee-Funk.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 Zoll, 480 × 480, nur Hochformat
support: Vollständig
root: userdebug, kein adb-Passwort; su zum Ausschalten der Hintergrundbeleuchtung
webview_ships_with: 'Chromium 107 mit Firmware 1.5.0 und 3.5.1; 131 mit 4.0.12'
webview_can_reach: 'Chromium 138 — manuelle Installation auf offener userdebug-Firmware bestätigt; höchste unterstützte Hauptversion für Android 8/9'
released: '2022-09 (geschätzt)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Debugging aktivieren

Um einen Computer anzuschließen, folge der [Debugging-Anleitung für das NSPanel Pro](/de/hardware/panels/sonoff/#gaining-adb-and-root-access) für deine Firmware. Versuche es zuerst über das Netzwerk, da sich der USB-Anschluss im Gehäuse befindet. Wenn das Panel keine Netzwerkverbindung herstellt, folge der USB-Anleitung.

Die [Seite zum NSPanel Pro](/de/hardware/panels/sonoff/) behandelt auch das WebView-Update, die LED, die Sensoren, Zigbee und Besonderheiten der Firmware.

<a id="specifications"></a>

## Technische Daten

|            |                                                                                                                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **PX30**                                                                                                                                                                               |
| CPU        | 4× **Cortex-A35** mit bis zu **1,512 GHz**                                                                                                                                                      |
| GPU        | **Mali-G31**                                                                                                                                                                                    |
| Bildschirm | **480×480 quadratisch** (1:1), etwa 4 Zoll, 160 dpi (mdpi, etwa 170 physische ppi), 60 Hz, eine **480×480 dp** große Fläche                                                                     |
| RAM        | **2 GB** (etwa 1960 MB nutzbar)                                                                                                                                                                 |
| Speicher   | eMMC; `/data` etwa 3,5 GB                                                                                                                                                                       |
| Android    | 8.1 (API 27)                                                                                                                                                                                    |
| ABI        | arm64-v8a                                                                                                                                                                                       |
| Funk       | **Zigbee 3.0** ([Silicon Labs EFR32-Koordinator](/de/hardware/panels/sonoff/#zigbee-gateway)), WLAN, Bluetooth. Kein NFC, IR, Ethernet oder Mobilfunk.                                          |
| Audio      | Integriertes **Mikrofon** und integrierter **Lautsprecher**. Das Mikrofon funktioniert mit dem [Sprachassistenten](/de/manage/voice-assistant/)                                                 |
| Erschienen | Der Versand war ab dem 20. September 2022 geplant ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Die NSPanel Pro-Reihe bietet unter den vollständig unterstützten Panels die geringste Leistung. Siehe [Leistungsvergleich](/de/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Dein Modell bestimmen

Das **86P** ist das quadratische NSPanel Pro der ersten Generation, benannt nach der EU-86-mm-Unterputzdose. Das [120P](/de/hardware/panels/sonoff/nspanel-pro-120p/) ist die hohe Variante. Das [NSPanel Pro Gen2 86](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) ist ebenfalls quadratisch, hat aber zwei Relais und läuft mit Android 11.

- **86P oder 120P per Software unterscheiden:** Führe `adb shell getprop ro.product.version` aus. Ein 86P zeigt `NSPanel86P_x.y.z` oder bei manchen Firmwareversionen `s6_android_x.y.z` an. Ignoriere `ro.product.model` und `ro.product.device`, da beide Panels `px30_evb` melden.
- **Sonoff-Modellnummern:** **NSPanel86PW** ist weiß und **NSPanel86PB** dunkelgrau ([Sonoff-Modellliste](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Auch erhältlich als:** NSPanel Pro 86 und NSPanel Pro Gen1. Auch das 120P wird als Gen1 verkauft.
- **Weitere Bezeichnungen:** SN-RKPX30-NSP-01 und nspanel-pro. In Angeboten für das 86P steht gelegentlich NSPanel120P. Prüfe daher, ob der Bildschirm quadratisch ist.

Die Tuya-Platinen S6E und T6E haben eine andere Hardware. Ein mutmaßliches S6E [zeigte ebenfalls `s6_android_1.0.2` an](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), nachdem seine Firmware ersetzt worden war.

## Firmware

Vollständige ROMs sind bis einschließlich **3.0.0** sowie für **4.0.12** verzeichnet. Die übrigen Versionen auf der [Firmwareseite](/de/hardware/firmware/nspanel-pro/) sind Diffs oder reine App-Updates.

Seit Firmware **4.0.12** liefert der [Näherungssensor](/de/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) des 86P wieder Entfernungsmesswerte.
