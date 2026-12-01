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
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

Das Android-Modell des T6E ist ein 4-Zoll-Unterputzpanel mit 480 × 480 Pixeln. Smatek nennt einen Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB Speicher, WLAN mit 2,4 GHz, BLE und ein Tuya-Zigbee-Gateway. Das [Smatek S6E](/de/hardware/panels/smatek/s6e/) ist ein verwandtes Modell mit zwei fest verdrahteten Relais. [Panelvergleich von Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [Produktseite zum Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Auch erhältlich als

- Zemismart führt ein 4-Zoll-T6E für die EU in einer Tuya- und einer Alexa-Ausführung. [Produkteintrag zum Zemismart T6E](https://www.zemismart.com/products/t6e).
- Das Handbuch für eine Variante des Avatto T6E nennt PX30 und Android 8.1. Avatto verwendet die Bezeichnung T6E auch für eine Linux-Variante mit RK3308B-S namens Smart Control Panel S. Prüfe Betriebssystem und Prozessor im konkreten Angebot. [Handbuch zum Android-T6E (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [Produktseite zum Linux-T6E](https://avattoeg.com/product/smart-control-panel-s/).
- Ein Händler führt ein 4-Zoll-Android-Panel von MOES als T6E. [Händlerangebot zum MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel-Assistant-Profil

In Versionen, die das Profil für das Sonoff NSPanel Pro allein anhand gemeinsamer Android-Kennungen auswählen, kann ein T6E oder S6E den Sonoff-Namen und dessen Einstellungen erhalten, wenn der Modell- oder Gerätename `px30` oder `rk3326` enthält oder die Produktversion mit `s6_android_` beginnt. Das Sonoff-Profil setzt das Sonoff-Zigbee-Gateway-Verzeichnis und eine ausgeblendete native Navigationsleiste voraus. Es erkennt das eWeLink-Launcher-Paket und enthält keine Relaiszuordnung für das S6E. [Bericht zu einem geflashten Firmware-Image auf einer mutmaßlichen S6E-Platine](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [Diskussion von T6E-Besitzern](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

S6E-Besitzer berichten von einem Zigbee-Funkmodul an `ttyS5`, einem Test, für den das Sonoff-Gateway-Verzeichnis angelegt werden musste, und Relaisleitungen an `gpio114` und `gpio115`. Der Maintainer der Tools beobachtete außerdem, dass ein T6E und ein Sonoff 86P ähnliche Systemkomponenten hatten, Broadcasts von Apps ohne Systemstatus aber unterschiedlich behandelten. Die Installation von Panel Assistant und die Steuerung von Funkmodul und Relais sind bei diesen Varianten weiterhin nicht verifiziert. [Bericht zur seriellen Zigbee-Schnittstelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [Bericht zum Gateway-Verzeichnis](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [Bericht zu den S6E-Relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [Firmware-Vergleich zum T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
