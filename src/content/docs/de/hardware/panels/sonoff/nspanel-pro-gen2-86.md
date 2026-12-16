---
title: Sonoff NSPanel Pro Gen2 86
description: Hardwaredaten zum Sonoff NSPanel Pro Gen2 86, dem NSPanel Pro mit zwei Relais auf derselben Rockchip-Plattform und Firmware-Versionsreihe wie das 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 Zoll, 480 × 480
support: Nur Besitzerbericht
root: Ja, userdebug-Build mit su (Besitzerbericht)
webview_ships_with: '131.0.6778.200 auf zwei Geräten eines Besitzers. Ob diese Version ab Werk installiert ist, wurde nicht festgestellt.'
webview_can_reach: 'Für dieses Modell nicht festgestellt'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (zwei Relais)
    firmware:
      build: ns_relay_4.6.0 und ns_relay_4.7.0 (zwei Geräte), Produkt PX30_Android11, userdebug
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
        notes: Mit dem NSPanel-Pro-Profil der ersten Generation funktionierte die Näherungserkennung als binärer Android-Sensor. Nachdem Version 1.0.6 beide Geräte auf das Gen2-Profil umgestellt hatte, galt die gespeicherte Kalibrierung nicht mehr und die geführte Einrichtung ließ sich nicht abschließen. Der Rohwert unter /sys/class/st_psensor/psensor_value reagiert auf den Abstand.
    limitations:
      - Beim Start entfernte Sonoffs eigene Panel-App den Bedienungshilfedienst von Panel Assistant. Der Besitzer lässt die Sonoff-App deshalb deaktiviert.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Als neues Produkt verkauft, auf derselben Plattform aufgebaut.** Das Gen2 86 ist das Modell der [NSPanel-Pro-Reihe](/de/hardware/panels/sonoff/) mit zwei Relais. Es verwendet dieselbe Firmware-Versionsreihe wie das [86P](/de/hardware/panels/sonoff/nspanel-pro-86p/), läuft aber mit Android 11 statt 8.1. Ab Version 1.0.5 hat die Panel-App ein eigenes NSPanel-Pro-Gen2-Profil. Es erkennt die Produktkennung `PX30_Android11` des Gen2 und schaltet seine beiden Relais. Der Besitzer fxsml hat Panel Assistant 1.0.6 auf zwei Gen2-Geräten installiert und die folgenden Angaben gemeldet. Danke, fxsml! Wenn sich dein Gen2 anders verhält, hilft ein [Fehler- oder Supportbericht](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff bietet das NSPanel Pro Gen2 86 als neues Panel für die EU-86-mm-Unterputzdose in Schwarz (NSPanel86PB-Relay) und Weiß (NSPanel86PW-Relay) an. Gegenüber dem 86P ändert sich die Hardware rund um dieselbe Plattform: zwei Relais, ein neueres Zigbee-Funkmodul und die Rockchip-Chipvariante RK3326-S. Als Ausgangspunkt dient die [Familienseite](/de/hardware/panels/sonoff/) mit Angaben von Root-Zugriff und WebView-Updates bis zum Zigbee-Gateway. Melde Abweichungen, die du auf einem Gen2 feststellst.

## Erster Debugging-Zugang

Die untersuchte internationale Firmware (`4.8.0` bis `4.9.6`) nutzt für den eWeLink-Entwicklermodus denselben Ablauf wie das [ursprüngliche 86P und 120P mit Firmware 4.x](/de/hardware/panels/sonoff/#gaining-adb-and-root-access). Der Entwicklermodus aktiviert **Netzwerk-ADB auf TCP-Port 5555** und USB-Debugging, speichert diese Einstellung im Rockchip-Speicher `vendor_storage` und stellt sie bei jedem Neustart wieder her.

Die Bestätigung auf realer Hardware stammt weiterhin aus Besitzerberichten zu `4.6.0` und `4.7.0`. Für `4.8.0` bis `4.9.6` ist das Verhalten durch Untersuchung der Firmware belegt, ohne Prüfung am Gerät. Wenn das Panel festhängt, siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Auch erhältlich als

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 Smart-Home-Bedienpanel mit Zweikanalrelais, Typ 86.

|            |                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3326-S**, 4× Cortex-A35 mit bis zu 1,5 GHz, Mali-G31 (Herstellerangabe)                                            |
| Bildschirm | **480×480 quadratisch**, 3,95 Zoll (Herstellerangabe)                                                                           |
| RAM        | 2 GB (Herstellerangabe)                                                                                                         |
| Speicher   | 32 GB eMMC (Herstellerangabe)                                                                                                   |
| Android    | **11** (API 30), `userdebug`-Build mit `su`, SELinux im Permissive-Modus (Besitzerbericht)                                      |
| Relais     | **Zwei**, 5 A je Kanal, insgesamt 10 A bei ohmscher Last (Herstellerangabe). Schaltbar über das Gen2-Profil ab Panel-App 1.0.5. |
| Funk       | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, beim 86P ein MG21), Dualband-WLAN, Bluetooth LE                                     |
| Sensoren   | Licht und Näherung, Lautsprecher und Mikrofon (Herstellerangabe)                                                                |
| Quelle     | [Sonoff-Produktseite](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

<a id="reported-by-an-owner"></a>

## Bericht eines Besitzers

fxsml meldete in [android #227](https://github.com/panel-assistant/android/issues/227) Angaben zu zwei Gen2-86-Geräten mit Relais, eines mit Firmware `ns_relay_4.6.0` und das andere mit `ns_relay_4.7.0`. Die Angaben stimmen für beide Geräte überein und unterscheiden sich in mehreren Punkten vom [ursprünglichen NSPanel Pro](/de/hardware/panels/sonoff/).

|                    | Gen2 86 (beide Geräte)                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| Firmware           | `ns_relay_4.6.0` und `ns_relay_4.7.0`                                                                        |
| Android            | 11 (API 30), `userdebug`, `su` verfügbar, SELinux im Permissive-Modus                                        |
| Produkt            | `PX30_Android11`                                                                                             |
| Licht und Näherung | `2-0048`: `ls_stk3acx` und `ps_stk3acx` (Sensortek). Die ursprünglichen Panels verwenden `2-0046` `stk3a5x`. |
| Touch              | `1-002e`: `chsc_cap_touch`                                                                                   |
| Näherungssignal    | Binär 0 oder 1 über den Android-Sensor. Abgestufter Rohwert unter `/sys/class/st_psensor/psensor_value`.     |
| System-WebView     | 131.0.6778.200 installiert. Ob ab Werk oder durch ein Update, wurde nicht festgestellt.                      |

Wie bei den ursprünglichen Panels unterscheiden sich die Ruhewerte der Näherungserkennung zwischen den beiden Geräten. Entscheidend ist daher nur die Abweichung vom Ruhewert. Auf dem Gerät mit 4.7.0 lag der Rohwert bei etwa 5.780, wenn niemand davorstand, bei etwa 7.950 mit einer Person in Bedienentfernung und bei 28.000 bis 36.000 mit einer Hand in etwa 10 cm Abstand.

Mit Version 1.0.6 ließ sich die geführte Einrichtung der Näherungserkennung auf keinem der beiden Geräte abschließen, nachdem das Panel vom NSPanel-Pro-Profil der ersten Generation zum Gen2-Profil gewechselt war. Die Panel-App 1.0.7 enthält das Gen2-Profil in Revision 1.0.2, das das Mikrofon sowie den Licht- und den Näherungssensor deklariert. Die App kann außerdem eine kompatible Näherungskalibrierung wiederverwenden, die für denselben Sensor unter dem vorherigen Profil gespeichert wurde. Der Bericht über die beiden Geräte stammt aus der Zeit vor diesen Änderungen.

<a id="what-carries-over-from-the-86p"></a>

## Was vom 86P übernommen wird

Sonoff liefert das Gen2 und die ursprünglichen Panels mit derselben Firmware-Versionsreihe aus. Version 4.7.0 deckt beide ab. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Ab Version 1.0.5 hat das Gen2 ein eigenes Profil, das die Relais hinzufügt. Android-Version, Sensorchip und Touch-Controller unterscheiden sich wie oben beschrieben vom 86P.
