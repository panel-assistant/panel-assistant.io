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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Frage den Lieferanten, wie du USB-Debugging für deine genaue Firmware-Version aktivierst. Lass dir bestätigen, dass das Panel einen USB-Datenanschluss hat. Ein Ladeanschluss überträgt möglicherweise keine Daten.

Wenn USB-Debugging verfügbar ist, nutze das [USB-Installationsprogramm](/de/install/install-over-usb/) mit einem Computer und einem USB-Datenkabel.

Dieses Panel benötigt die Panel-App ab Version 1.0.5. Mit dieser Version wurde das Profil `zx-smt97` hinzugefügt.

Diese Angaben zum 9,7-Zoll-Panel von **Electron** (ELC) stammen aus dem [Hardwarebericht eines Besitzers](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Erster Debugging-Zugang

- **Netzwerk-ADB auf TCP-Port 5555 ohne Computer:** nicht nachgewiesen. Bisher ist kein Verfahren bekannt.
- **Verfahren zum erstmaligen Aktivieren von USB-Debugging:** nicht nachgewiesen. Frage den Lieferanten.
- **Root:** nicht nachgewiesen. Root-Prüfungen erfordern eine bereits funktionierende ADB-Verbindung.

<a id="what-the-owner-reported"></a>

## Was der Besitzer berichtet hat

|                        |                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| Profilfingerabdruck    | Modell und Gerät `rk3566_t`, Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                        |
| SoC                    | Rockchip rk3566                                                                                         |
| Android                | 13 (API 33), `userdebug`-Build, SELinux im Permissive-Modus                                             |
| Dashboard              | Funktioniert im Hochformat, auch mit einer Kamerakarte, die ein Livebild zeigt                          |
| Helligkeit, Ruhemodus  | Lassen sich über Home Assistant steuern. Das Betätigen der Ein-/Aus-Taste wird dort noch nicht gemeldet |
| RGB-LED                | Funktioniert mit Farben und Effekten                                                                    |
| Lichtsensor            | Liefert nur grob abgestufte Messwerte                                                                   |
| Näherung               | Keine Messwerte. Aufwecken per Handbewegung funktioniert nicht                                          |
| Lautsprecher, Mikrofon | Funktionieren, auch mit lokal auf dem Gerät erkanntem Aktivierungswort                                  |
| Relais                 | **Zwei**, GPIO 4 (Relais 1) und GPIO 5 (Relais 2) an `/dev/gpio_control`                                |

Das [SMT156](/de/hardware/panels/electron/smt156/) meldet dieselben Kennungen für Modell und Gerät. Beim SMT97T beginnt der Firmware-Name (`ro.build.display.id`) mit `ZX-SMT97`.

<a id="relays"></a>

## Relais

Die Panel-App schaltet ab Version 1.0.5 beide Relais ohne Root oder Hilfsprogramm. Das hat bisher niemand auf einem SMT97T mit Panel Assistant bestätigt. Die Relais erscheinen in Home Assistant nur, wenn die Relaisschnittstelle des Herstellers `/dev/gpio_control` vorhanden ist.

Bitte [teile uns mit](https://github.com/panel-assistant/android/issues/new/choose), ob beide Relais schalten und ihren Zustand melden.
