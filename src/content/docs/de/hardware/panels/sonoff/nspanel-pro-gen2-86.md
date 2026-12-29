---
title: Sonoff NSPanel Pro Gen2 86
description: Hardwaredaten zum Sonoff NSPanel Pro Gen2 86, dem NSPanel Pro mit zwei Relais, das dieselbe Rockchip-Plattform und Firmware-Reihe wie das 86P nutzt.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 Zoll, 480 × 480
support: Nur Besitzerbericht
root: Ja, userdebug-Build mit su (Besitzerbericht)
webview_ships_with: '131.0.6778.200 auf Firmware 4.10.0 (Bericht eines Besitzers)'
webview_can_reach: '155.0.8059.39 mit adb install (Bericht eines Besitzers)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Der Bericht behandelt Hardware und Näherungserkennung. Das Dashboard wird darin nicht beschrieben.
      - behavior: proximity
        outcome: fails
        notes: Mit dem Profil für das NSPanel Pro der ersten Generation funktionierte die Näherungserkennung als binärer Android-Sensor. Nachdem Version 1.0.6 beide Geräte auf das Gen2-Profil umgestellt hatte, wurde die gespeicherte Kalibrierung nicht mehr angewendet und die geführte Einrichtung ließ sich nicht abschließen. Der Rohwert unter /sys/class/st_psensor/psensor_value reagiert auf den Abstand.
    limitations:
      - Beim Start entfernte Sonoffs eigene Panel-App den Bedienungshilfedienst von Panel Assistant. Der Besitzer lässt die Sonoff-App deshalb deaktiviert.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

1. Aktiviere den **eWeLink-Entwicklermodus** in der eWeLink-App auf deinem Smartphone, nicht auf dem Panel. Folge den [Schritten für Firmware 1.3.2 und höher](/de/hardware/panels/sonoff/#gaining-adb-and-root-access), da die Position des USB-Anschlusses beim Gen2 nicht dokumentiert ist.
2. Dadurch werden **Netzwerk-ADB auf TCP-Port 5555** und USB-Debugging aktiviert. Beides wird nach jedem Neustart wieder aktiviert.
3. [Über das Netzwerk installieren](/de/install/installing-ha-paneld/#over-the-network).

Dieses Debugging-Verfahren wurde durch Untersuchung der internationalen Firmware `4.8.0` bis `4.9.6` bestätigt, ohne es auf einem Panel zu testen. Nur für `4.6.0` und `4.7.0` berichten Besitzer, dass sie dieses Verfahren auf ihren Panels getestet haben. Wenn das Panel festhängt, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Was funktioniert

- **Installation:** Ein Besitzer berichtete, dass die Installation schon vor Version 1.0.5 der Panel-App reibungslos verlief und die App funktionierte. Ein Besitzer hat auch Version 1.0.6 auf zwei Panels installiert.
- **Relais:** Die Panel-App von Panel Assistant erkennt ab Version 1.0.5 das Gen2 und schaltet beide Relais. Sie erscheinen als `switch.<panel>_relay_1` und `_relay_2`.
- **Zigbee:** Die Panel-App bietet auf dem Gen2 keine Zigbee-Steuerung. Der [Zigbee-Router-Schalter](/de/hardware/panels/sonoff/#zigbee-gateway) des 86P, mit dem du ein Zigbee-Netzwerk erweitern kannst, entfällt.
- **Näherungserkennung (Aufwecken beim Näherkommen):** Verwende die Panel-App ab Version 1.0.7 und starte dann die [geführte Einrichtung](/de/manage/adaptive-proximity/#guided-setup). Diese Version fügt dem Gen2-Profil den Licht- und den Näherungssensor hinzu und kann eine kompatible gespeicherte Kalibrierung wiederverwenden.
- **Näherungserkennung mit 1.0.6:** Ein Besitzer konnte die Einrichtung auf zwei Panels nach dem Wechsel vom Profil der ersten Generation nicht abschließen. Zu Version 1.0.7 liegt hier kein Besitzerbericht vor.

Wenn sich dein Gen2 anders verhält, sende einen [Fehler- oder Supportbericht](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Technische Daten

Sonoff bietet das Panel für die EU-86-mm-Unterputzdose als NSPanel Pro Gen2 in Schwarz (NSPanel86PB-Relay) und Weiß (NSPanel86PW-Relay) an. Das ältere 86P läuft mit Android 8.1.

|            |                                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC        | Rockchip **RK3326-S**: 4× Cortex-A35 mit bis zu 1,5 GHz, Mali-G31 (Herstellerangabe)                                                       |
| Bildschirm | **Quadratisch, 480×480**, 3,95 Zoll (Herstellerangabe)                                                                                     |
| RAM        | 2 GB (Herstellerangabe)                                                                                                                    |
| Speicher   | 32 GB eMMC (Herstellerangabe)                                                                                                              |
| Android    | **11** (API 30), `userdebug`-Build mit `su`, SELinux im Permissive-Modus (Besitzerbericht)                                                 |
| Relais     | **Zwei**, 5 A je Kanal, insgesamt 10 A bei ohmscher Last (Herstellerangabe)                                                                |
| Funk       | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, beim [86P](/de/hardware/panels/sonoff/nspanel-pro-86p/) ein MG21), Dualband-WLAN, Bluetooth LE |
| Audio      | **Mikrofon** und **Lautsprecher** (Herstellerangabe). Das Mikrofon bestand den Sprachtest auf beiden Geräten eines Besitzers.              |
| Sensoren   | Licht und Näherung (Herstellerangabe)                                                                                                      |
| Quelle     | [Sonoff-Produktseite](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Bericht eines Besitzers

fxsml meldete in [android #227](https://github.com/panel-assistant/android/issues/227) die folgenden Angaben zu zwei Geräten.

|                                                           | Gen2 86 (beide Geräte)                                                                                   |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` auf dem einen Gerät, `ns_relay_4.7.0` auf dem anderen                                   |
| Produkt                                                   | `PX30_Android11`                                                                                         |
| Licht und Näherung                                        | `2-0048`: `ls_stk3acx` und `ps_stk3acx` (Sensortek)                                                      |
| Touchscreen                                               | `1-002e`: `chsc_cap_touch`                                                                               |
| Näherungssignal                                           | Binär 0 oder 1 über den Android-Sensor. Abgestufter Rohwert unter `/sys/class/st_psensor/psensor_value`. |
| [System WebView](/de/hardware/guides/update-the-webview/) | 131.0.6778.200 installiert                                                                               |

Der Ruhewert der Näherungserkennung unterscheidet sich von Gerät zu Gerät. Entscheidend ist daher nur die Abweichung vom Ruhewert.

Ein weiterer Besitzer, pete1, [berichtet im eWeLink-Forum](https://forum.ewelink.cc/t/209666), dass auf Firmware `4.10.0` WebView 131.0.6778.200 vorinstalliert ist. Nach dem Austausch gegen 155.0.8059.39 mit `adb install` stürzte die Home Assistant-App nicht mehr ab.
