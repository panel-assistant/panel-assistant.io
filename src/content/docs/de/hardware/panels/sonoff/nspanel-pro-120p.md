---
title: Sonoff NSPanel Pro 120P
description: Hardwaredaten zum Sonoff NSPanel Pro 120P, einem Panel im Hochformat mit 750×1334 Pixeln, Rockchip RK3326-S und integriertem Zigbee-Funk.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 Zoll, 750 × 1334, Hochformat, Querformat verfügbar
support: Vollständig
root: userdebug, kein adb-Passwort; su zum Ausschalten der Hintergrundbeleuchtung
webview_ships_with: 'Chromium 129.0.6668.70 unter Firmware 4.0.12; für andere Firmwareversionen nicht bestätigt'
webview_can_reach: 'Chromium 138 — manuelle Installation auf offener userdebug-Firmware verifiziert; höchste unterstützte Hauptversion für Android 8/9'
released: '2024-08 (geschätzt)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Das **120P** ist die hohe Variante der [Sonoff NSPanel Pro](/de/hardware/panels/sonoff/)-Reihe, benannt nach der EU-120-mm-Unterputzdose. Es wird vollständig unterstützt.

Die [NSPanel Pro-Seite](/de/hardware/panels/sonoff/) behandelt den Root-Zugriff, das WebView-Update und Zigbee. Als Entscheidungshilfe für die Größe kannst du [das 120P mit dem quadratischen 86P vergleichen](/de/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Debugging aktivieren

Um Apps von deinem Computer aus zu installieren, folge der [adb-Anleitung für das NSPanel Pro](/de/hardware/panels/sonoff/#gaining-adb-and-root-access). Versuche es zuerst über das Netzwerk. Ob adb über das Netzwerk (TCP-Port 5555) verfügbar ist, hängt von der installierten Firmware ab.

:::caution
Bei einem 120P löste die Stromversorgung über den USB-Anschluss ein Werksupdate aus, das alle Apps und Einstellungen löschte. Verwende USB nur, wenn kein Netzwerkzugriff möglich ist und du bereit bist, das Panel neu einzurichten. Der Anschluss ist im Gehäuse verborgen.
:::

<a id="specification"></a>

## Technische Daten

|            |                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, Gerätebaum `rockchip,px30`)                                                                                                  |
| CPU        | 4× **Cortex-A35** mit bis zu **1,512 GHz** (im Leerlauf 408 MHz)                                                                                                                |
| GPU        | **Mali-G31**                                                                                                                                                                    |
| Bildschirm | **750×1334** im Hochformat, **240 dpi** (auf 250 überschrieben); Querformat verfügbar; etwa 1 cm schmaler und länger als das [86P](/de/hardware/panels/sonoff/nspanel-pro-86p/) |
| RAM        | **2 GB** (etwa 1960 MB nutzbar)                                                                                                                                                 |
| Speicher   | eMMC; `/data` etwa 3,5 GB                                                                                                                                                       |
| Android    | 8.1 (API 27)                                                                                                                                                                    |
| ABI        | arm64-v8a                                                                                                                                                                       |
| Funk       | **Zigbee 3.0** (Silicon Labs EFR32-Koordinator, siehe [Zigbee-Gateway](/de/hardware/panels/sonoff/#zigbee-gateway)), WLAN, Bluetooth. Kein NFC, IR, Ethernet oder Mobilfunk.    |
| Audio      | Integriertes **Mikrofon** und integrierter **Lautsprecher**; das Mikrofon funktioniert mit dem [Sprachassistenten](/de/manage/voice-assistant/)                                 |
| Erschienen | Um den 14. August 2024 (geschätzt, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                              |

Unter den vollständig unterstützten Panels liegt die NSPanel Pro-Reihe bei der Leistung **auf Einstiegsniveau**. Sieh dir an, [was du von deinem Dashboard erwarten kannst](/de/hardware/panels/sonoff/#performance-expectations), und lies den [Leistungsvergleich](/de/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Modell bestimmen

Führe `adb shell getprop ro.product.version` aus. Beim 120P beginnt die Ausgabe mit `NSPanel120P_`. Ignoriere `ro.product.model` und `ro.product.device`, denn das 86P meldet ebenfalls `px30_evb`.

<a id="firmware-differences"></a>

## Unterschiede bei der Firmware

- **Näherungssensor:** Meldet unter Firmware 4.x nur „nah“ oder „fern“. Siehe [Sensoren](/de/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Vollständiges ROM:** Auf der [Firmwareseite](/de/hardware/firmware/nspanel-pro/) ist nur **4.0.12** als vollständiges ROM aufgeführt. Die anderen Versionen dort sind Teilupdates (Diffs) oder reine App-Updates.

<a id="also-sold-as"></a>

## Auch erhältlich als

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Auch das 86P wird als Gen1 verkauft. Das [NSPanel Pro Gen2](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) und die Tuya-S6E- und -T6E-Platinen verwenden jeweils andere Hardware.
