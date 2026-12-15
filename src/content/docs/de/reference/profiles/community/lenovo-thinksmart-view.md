---
title: Lenovo ThinkSmart View (LineageOS)
description: Nachweise zum Community-Profil für das Lenovo ThinkSmart View eines Mitwirkenden, das mit LineageOS 15.1 (Android 8.1) neu geflasht wurde.
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Dies ist ein Community-Profil, das nur per Import verfügbar ist und auf dem Diagnosebericht eines Mitwirkenden sowie Bildschirmtests mit einer Person vor Ort in GitHub [#130](https://github.com/panel-assistant/android/issues/130) basiert. Es beschreibt ein Lenovo ThinkSmart View, das mit LineageOS 15.1 (Android 8.1) neu geflasht wurde, nicht die ab Werk installierte Lenovo-Firmware. Es wird vom Projekt weder mitgeliefert noch automatisch ausgewählt oder validiert.
:::

Das Panel im Bericht ist ein Lenovo ThinkSmart View mit der Android-Identität `lenovo starview` / `starfire`, auf dem ein Community-Image von LineageOS 15.1 (Android 8.1) mit Root läuft. Das Profil Generic kann es dimmen, nachdem **Systemeinstellungen ändern** erlaubt wurde. Bei Android-Helligkeit null bleibt es jedoch sichtbar beleuchtet, da diese Firmware kein Linux-Gerät der Backlight-Klasse bereitstellt. Ein Test mit einer Person vor Ort bestätigte, dass `KEYCODE_SLEEP` Android vollständig in den Ruhezustand versetzt.

|                        |                                                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil-Fingerabdruck   | Modell `lenovo starview` und Gerät `starfire` im verlinkten `0.3.0`-Entwurf; Profilrevision `0.4.0` (für die Panel-App ab 1.1.0) benötigt zusätzlich `ro.lineage.device=starfire`, sodass Lenovo-Firmware ab Werk niemals passt |
| SoC                    | Qualcomm Snapdragon 624 / MSM8953, acht Cortex-A53-Kerne (ausschließlich 32-Bit-Userspace mit `armeabi-v7a`)                                                                                                                    |
| Android                | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux im Modus permissive                                                                                                                                                    |
| Gemeldete Firmware     | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                         |
| Display                | 1280×800, 8,0 Zoll (`ro.sf.lcd_density=260`), ungefähr 189 ppi                                                                                                                                                                  |
| RAM / Speicher         | 1,8 GB / 7,8 GB auf dem Panel im Bericht                                                                                                                                                                                        |
| Root                   | Laut Bericht waren ein für Apps zugängliches `su` nach Android-Art und der Root-Helfer von ha-paneld aktiv                                                                                                                      |
| Sensoren               | Android-Umgebungslicht- und Näherungssensoren erscheinen im exportierten Profilentwurf; Lenovo führt beide für dieses Produkt auf                                                                                               |
| LED                    | Keine unterstützte RGB-LED des Panels. Die Linux-LED-Einträge im Diagnosebericht sind nicht als für Nutzer zugängliches Licht deklariert                                                                                        |
| Bildschirm ausschalten | `keyevent`; für `KEYCODE_SLEEP` wurde nachgewiesen, dass es Android tatsächlich in den Ruhezustand versetzt                                                                                                                     |

## Bildschirm- und Aufweckverhalten

Das Profil [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) stellt das Ausschalten des Bildschirms von `brightness-zero` auf `keyevent` um. Dadurch fordert das Steuerelement **Bildschirm** in Home Assistant den Ruhezustand von Android an, statt die Helligkeit auf das noch sichtbare Minimum der Firmware zu setzen. Der verlinkte `0.3.0`-Entwurf erkennt `lenovo starview` / `starfire` ohne Prüfung einer LineageOS-Eigenschaft; Profilrevision `0.4.0` (für die Panel-App ab 1.1.0) ergänzt `ro.lineage.device=starfire`, sodass Lenovo-Firmware ab Werk niemals passt.

Der Hardwaretest stellte das lokale Verhalten fest: Berührung weckt das schlafende Panel nicht auf, jede der beiden physischen Lautstärketasten dagegen schon. Mit aktiviertem Profil bestätigte der Mitwirkende anschließend, dass Home Assistant das Panel dimmen, vollständig ausschalten und wieder aufwecken kann ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Ein direkter `KEYCODE_WAKEUP`-Befehl weckte diese Firmware nicht auf, aber der keyevent-Aufweckpfad von ha-paneld verlässt sich nicht allein auf diesen Befehl; er verwendet zusätzlich einen Wakelock-Impuls ohne erhöhte Rechte.

Es darf weder eine PIN noch ein Muster oder ein Passwort eingerichtet sein. Der keyevent-Pfad verweigert es, ein gesichertes Panel in den Ruhezustand zu versetzen, und dimmt es stattdessen, da ein an der Wand montiertes Gerät beim Aufwachen in einen Bildschirm zur Eingabe von Zugangsdaten unbedienbar bleiben kann.

## Sensoren und weitere Hardware

Der exportierte Geräteentwurf enthielt sowohl Android-Beobachtungen zum Umgebungslicht als auch zur Nähe, und Lenovos Produktspezifikation führt dieselben Sensoren auf. Das Profil deklariert daher den gewöhnlichen Android-Sensortreiber, ohne gerätespezifische Schwellenwerte oder Kalibrierung. Bestätige nach der Aktivierung, dass beide Werte auf reale Veränderungen reagieren.

Lenovo führt für ThinkSmart View-Konfigurationen Kamera- und Mikrofonhardware auf, aber keiner der beiden Aufnahmepfade wurde auf dieser Community-Firmware nachgewiesen. Sie bleiben in dieser Revision deaktiviert. Auch die GPIO- und Linux-LED-Namen im Diagnosebericht bleiben unangetastet, da kein unterstützter Weg zur Ansteuerung einer für Nutzer zugänglichen LED nachgewiesen wurde.

## Erste Aktivierung

Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/), um [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (dem verlinkten `0.3.0`-Entwurf fehlt die Prüfung `ro.lineage.device=starfire`, die in Profilrevision `0.4.0` für die Panel-App ab 1.1.0 ergänzt wurde) zu importieren, zu validieren und zu aktivieren, während jemand vor dem Panel steht. Nach dem Neustart:

1. Prüfe, dass `Unofficial Lenovo ThinkSmart View (LineageOS)` aktiv ist und das Panel nicht auf Generic zurückgefallen ist.
2. Schalte **Bildschirm** über Home Assistant aus und bestätige, dass Android vollständig in den Ruhezustand wechselt.
3. Schalte **Bildschirm** über Home Assistant ein und bestätige, dass das Dashboard ohne Sperrbildschirm wieder erscheint. Falls dies fehlschlägt, verwende eine physische Lautstärketaste, um das Panel wieder aufzuwecken.
4. Bestätige, dass Berührung allein das Panel nicht aufweckt, wie im ursprünglichen Hardwaretest.
5. Prüfe, ob die Umgebungslicht- und Näherungswerte auf physische Veränderungen reagieren.
6. Teste den Wiederherstellungsweg aus der Community-Anleitung, solange noch jemand vor Ort am Panel ist, bevor du dich unbeaufsichtigt auf das Profil verlässt.

Der Bericht des Mitwirkenden deckt die Schritte 2 und 3 auf der gemeldeten Firmware ab; genau das hält `tested_firmware` fest.
