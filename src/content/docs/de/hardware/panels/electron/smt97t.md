---
title: SMT97T
description: Hardwaredaten zum Electron SMT97T, einem 9,7-Zoll-Wandpanel mit Rockchip rk3566, zwei Relais und einer direkt aus der App steuerbaren RGB-LED. Es ist an der Build-Kennung ZX-SMT97 zu erkennen.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 Zoll
support: Nur Bericht eines Besitzers
root: Nicht nachgewiesen
webview_ships_with: 'Nicht ermittelt'
webview_can_reach: 'Nicht ermittelt'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Diese Seite und das Profil `zx-smt97` der Panel-App beruhen auf dem [Hardwarebericht eines Besitzers](https://github.com/panel-assistant/ha-integration/issues/37). Das Profil ist ab Version 1.0.5 der Panel-App verfügbar. Die Relaisunterstützung beruht auf der Beschreibung der Herstellerschnittstelle für die Relais durch den Besitzer und wurde noch nicht an einem Gerät mit Panel Assistant bestätigt.
:::

Das SMT97T ist ein 9,7-Zoll-Wandpanel von **Electron** (ELC) mit Android 13. Es meldet wie das [SMT156](/de/hardware/panels/electron/smt156/) sowohl als Modell als auch als Gerät exakt `rk3566_t`. Die Panel-App unterscheidet die beiden anhand der Firmware-Build-Kennung `ro.build.display.id`, die beim SMT97T mit `ZX-SMT97` beginnt.

## Erster Debugging-Zugang

**Netzwerk-ADB auf TCP-Port 5555 ohne Computer: nicht nachgewiesen.** Aus dem Besitzerbericht geht nicht hervor, wie Debugging auf einem neuen Panel erstmals aktiviert wird.

**Auch das Verfahren für das erste USB-Debugging ist nicht nachgewiesen.** Frage den Lieferanten nach Debugging-Anweisungen für deine genaue Firmware und lass dir bestätigen, dass das Panel einen USB-Datenanschluss hat. Wenn USB-Debugging verfügbar ist, nutze das [USB-Installationsprogramm](/de/install/install-over-usb/).

Root-Prüfungen erfordern eine bereits funktionierende ADB-Verbindung. Root-Zugriff und erster Debugging-Zugang sind getrennte Fragen.

## Was der Besitzer berichtet hat

|                        |                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfingerabdruck    | Modell und Gerät `rk3566_t`, Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                      |
| SoC                    | Rockchip rk3566                                                                                                                                                       |
| Android                | 13 (API 33), `userdebug`-Build, SELinux im Permissive-Modus                                                                                                           |
| Dashboard              | Funktioniert im Hochformat, auch mit einer Kamerakarte, die ein Livebild zeigt                                                                                        |
| Helligkeit, Ruhemodus  | Lassen sich über Home Assistant steuern. Das Betätigen der physischen Ein-/Aus-Taste wird Home Assistant noch nicht gemeldet                                          |
| RGB-LED                | Funktioniert mit Farben und Effekten                                                                                                                                  |
| Lichtsensor            | Liefert nur grob abgestufte Messwerte                                                                                                                                 |
| Näherung               | Keine Messwerte. Aufwecken per Handbewegung funktioniert nicht                                                                                                        |
| Lautsprecher, Mikrofon | Funktionieren, auch mit lokal auf dem Gerät erkanntem Aktivierungswort                                                                                                |
| Relais                 | **Zwei**, GPIO 4 und 5 am Hersteller-Geräteknoten `/dev/gpio_control`, auf den eine gewöhnliche App zugreifen kann. Die Panel-App steuert die Relais ab Version 1.0.5 |

## Relais

Beim [NSPanel Pro Gen2](/de/hardware/panels/sonoff/nspanel-pro-gen2-86/) sind die Relais als sysfs-Klasse verfügbar. Beim SMT97T schaltet die Hersteller-App die Relais über einen ioctl-Aufruf am Geräteknoten `/dev/gpio_control` und übergibt dabei die GPIO-Nummer. Relais 1 entspricht GPIO 4 und Relais 2 entspricht GPIO 5. Der Geräteknoten ist für alle les- und schreibbar. Die Panel-App steuert ihn daher mit eigenem nativem Code ohne Root oder Hilfsprogramm an. Die Relais erscheinen in Home Assistant nur, wenn dieser Geräteknoten vorhanden ist. Das SMT97-Profil steht ausschließlich auf der dafür vorgesehenen Hardware zur Auswahl.

Wenn du ein SMT97T hast, hilft uns ein [Fehlerbericht oder Supportbericht](https://github.com/panel-assistant/android/issues/new/choose), besonders wenn er bestätigt, dass beide Relais schalten und ihren Zustand melden.
