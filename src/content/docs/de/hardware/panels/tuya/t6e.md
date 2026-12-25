---
title: Tuya T6E
description: 'Hardwaredaten, Handelsvarianten und Einschränkungen des Profils von Panel Assistant für das 4-Zoll-Android-Panel T6E.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 Zoll, 480 × 480
support: Ungetestet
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Prüfe vor dem Kauf, ob im Angebot **Rockchip PX30** und **Android 8.1** angegeben sind. Panel Assistant wurde bisher auf keinem T6E verifiziert.

Einige 4-Zoll-Panels von Tuya sehen identisch aus, laufen aber unter Linux und können Panel Assistant nicht ausführen. Händler verkaufen beide Varianten in denselben Angeboten. Die Linux-Varianten heißen häufig `TPP01-Z` oder Smatek `P6EL` und haben einen Rockchip RK3308 und 256 MB RAM.

## Hardware

Smatek nennt die folgenden Komponenten. Bei anderen Marken kann die Ausstattung abweichen.

- 4-Zoll-Unterputzdisplay mit 480 × 480 Pixeln
- 1 GB RAM und 8 GB Speicher
- WLAN mit 2,4 GHz, Bluetooth Low Energy (BLE) und ein Tuya-Zigbee-Gateway
- Zwei **Mikrofone** und ein **Lautsprecher** mit 1 W. Die Sprachfunktion ist ungetestet.

Quellen: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Auch erhältlich als

- [Zemismart](https://www.zemismart.com/products/t6e): 4-Zoll-Panel für die EU in einer Tuya- oder Alexa-Ausführung.
- Avatto: Eine Variante des T6E hat [PX30 und Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Eine weitere T6E-Variante, das [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), läuft unter Linux auf einem RK3308B-S.
- MOES: 4-Zoll-T6E mit Android laut einem [Händlerangebot](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil von Panel Assistant

Verwende Panel Assistant 1.1 oder neuer. Panel Assistant erkennt diese Panels und wendet eines von zwei experimentellen Profilen an, die noch nicht an realer Hardware verifiziert wurden:

- `smatek-t6e-s6e`: Smatek T6E und das verwandte [S6E](/de/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M mit 4 Zoll, FX mit 6,8 Zoll und F7 mit 7 Zoll

Die Profile steuern weder die Relais noch das Zigbee-Funkmodul.

**Falsches Profil:** Versionen vor 1.1 können einem T6E oder S6E den Namen und die Einstellungen des Sonoff NSPanel Pro zuweisen. Auch Version 1.1 tut dies, wenn die Produktversion mit `s6_android_` beginnt oder eWeLink-Software installiert ist. Berichte: [Panel mit ausgetauschter Firmware, möglicherweise ein S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-Besitzer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** Aktuelle Dashboards von Home Assistant benötigen eine neuere Version von `com.android.webview` als die vorinstallierte. Die neueste unterstützte Version ist Chromium 138. Ob sich [WebView aktualisieren lässt](/de/hardware/guides/update-the-webview/), ist bei diesem Panel noch unbestätigt.

**HTTPS:** Die Zertifikatskette eines Zertifikats von Let's Encrypt muss bis zu `ISRG Root X1` reichen, da `ISRG Root X2` in der Firmware fehlt. [Zertifikatsfehler beheben](/de/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Angaben zur Verdrahtung

| Komponente       | S6E                                | Sznaner 86M, FX und F7              |
| ---------------- | ---------------------------------- | ----------------------------------- |
| Zigbee-Funkmodul | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Relais           | `gpio114` und `gpio115` (optional) | `/proc/vendor/relay_{first..forth}` |
| Klimasensor      | CHT8305 an `twi.1` (optional)      | Nicht dokumentiert                  |

Beim S6E müssen `/oem/ember-host/bin/*` und `ty_launcher` angehalten werden, bevor andere Software das Zigbee-Funkmodul nutzen kann.

Aus Firmwareanalysen und Besitzerberichten: [Serielle Zigbee-Schnittstelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [Gateway-Verzeichnis](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E-Relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [Vergleich der T6E-Firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
