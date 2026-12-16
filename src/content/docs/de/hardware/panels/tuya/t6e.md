---
title: Tuya T6E
description: 'Hardwaredaten, Handelsvarianten und Einschränkungen des Panel-Assistant-Profils für das 4-Zoll-Android-Panel T6E.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 mit Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4-Zoll-Panel für die EU'
  - brand: Avatto
    name: T6E
    note: 'Android-Variante mit PX30'
  - brand: MOES
    name: T6E
    note: '4-Zoll-Variante mit Android'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

:::caution[Äußerlich gleiche RK3308-Panels mit Linux ohne Android (TPP01-Z)]
Händler verkaufen in denselben Angeboten äußerlich gleiche 4-Zoll-Tuya-Panels mit einem Rockchip RK3308 (256 MB RAM, 256 MB SPI-NAND, Linux 5.10). Sie heißen häufig `TPP01-Z` oder Smatek `P6EL` Linux. Auf diesen Geräten laufen weder Android-Apps noch Panel Assistant. Kompatibel sind nur die Geräte mit Android 8.1 und Rockchip PX30 (`T6E`, `S6E` und Sznaner `86M`, `FX`, `F7` mit 1–2 GB RAM und 8 GB eMMC).
:::

Das Android-Modell des T6E ist ein 4-Zoll-Unterputzpanel mit 480 × 480 Pixeln. Smatek nennt einen Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB Speicher, WLAN mit 2,4 GHz, BLE und ein Tuya-Zigbee-Gateway. Das [Smatek S6E](/de/hardware/panels/smatek/s6e/) ist ein verwandtes Modell mit zwei fest verdrahteten Relais. [Panelvergleich von Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [Produktseite zum Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Auch erhältlich als

- Zemismart führt ein 4-Zoll-T6E für die EU in einer Tuya- und einer Alexa-Ausführung. [Produkteintrag zum Zemismart T6E](https://www.zemismart.com/products/t6e).
- Das Handbuch für eine Variante des Avatto T6E nennt PX30 und Android 8.1. Avatto verwendet die Bezeichnung T6E auch für eine Linux-Variante mit RK3308B-S namens Smart Control Panel S. Prüfe Betriebssystem und Prozessor im konkreten Angebot. [Handbuch zum Android-T6E (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [Produktseite zum Linux-T6E](https://avattoeg.com/product/smart-control-panel-s/).
- Ein Händler führt ein 4-Zoll-Android-Panel von MOES als T6E. [Händlerangebot zum MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel-Assistant-Profil

In aktuellen Versionen, die das Profil für das Sonoff NSPanel Pro allein anhand gemeinsamer Android-Kennungen auswählen, kann ein T6E oder S6E den Sonoff-Namen und dessen Einstellungen erhalten, wenn der Modell- oder Gerätename `px30` oder `rk3326` enthält oder die Produktversion mit `s6_android_` beginnt. Das Sonoff-Profil setzt das Sonoff-Zigbee-Gateway-Verzeichnis und eine ausgeblendete native Navigationsleiste voraus. Es erkennt das eWeLink-Launcher-Paket und enthält keine Relaiszuordnung für das S6E. In Panel Assistant 1.1 gibt es eigene experimentelle Profile für diese Panels, `smatek-t6e-s6e` (Smatek T6E/S6E) und `sznaner-px30` (Sznaner 86M mit 4 Zoll, FX mit 6,8 Zoll und F7 mit 7 Zoll). Sie unterscheiden die `px30_evb`-Geräte zur Laufzeit und sind noch nicht an realer Hardware verifiziert. [Bericht zu einem geflashten Firmware-Image auf einer mutmaßlichen S6E-Platine](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [Diskussion von T6E-Besitzern](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Die Firmwareanalyse beider Familien weist auf Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) mit `com.android.webview` als einzigem Anbieter (höchstens Chromium 138) und auf `ISRG Root X1` ohne `ISRG Root X2` hin. Aktuelle Home-Assistant-Dashboards auf Panels mit API 27 benötigen ein aktualisiertes `com.android.webview` (bis Chromium 138) oder den integrierten Renderer. Für HTTPS ist eine Zertifikatskette bis X1 nötig. Die S6E-Firmware und Besitzerberichte beschreiben Zigbee an `/dev/ttyS5` (dazu müssen `/oem/ember-host/bin/*` und `ty_launcher` angehalten sein), einen optionalen CHT8305-Klimasensor an `twi.1` und optionale Relaisleitungen an `gpio114` und `gpio115`. Die Images für Sznaner `86M`/`FX`/`F7` stellen `/proc/vendor/relay_{first..forth}` und Zigbee an `/dev/ttyS3` bereit. Die Installation von Panel Assistant sowie die Relais- und Funksteuerung dieser Varianten sind noch nicht an realer Hardware verifiziert. [Bericht zur seriellen Zigbee-Schnittstelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [Bericht zum Gateway-Verzeichnis](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [Bericht zu den S6E-Relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [Vergleich der T6E-Firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
