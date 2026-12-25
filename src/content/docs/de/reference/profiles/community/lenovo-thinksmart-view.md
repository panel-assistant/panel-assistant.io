---
title: Lenovo ThinkSmart View (LineageOS)
description: Richte das Community-Profil für ein Lenovo ThinkSmart View ein, das mit LineageOS 15.1 (Android 8.1) neu geflasht wurde.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importiere dieses Community-Profil, damit Home Assistant den Bildschirm vollständig aus- und wieder einschalten kann. Auch bei einer Helligkeit von null bleibt er sichtbar beleuchtet. Das Profil ist nur für ein ThinkSmart View vorgesehen, auf dem bereits LineageOS 15.1 (Android 8.1) läuft, nicht für die ab Werk installierte Lenovo-Firmware.

Das Projekt hat dieses Profil nicht validiert, und die Panel-App wählt es nie automatisch aus. Ein Mitwirkender hat [darüber berichtet](https://github.com/panel-assistant/android/issues/130) und [bestätigt](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655), dass Home Assistant das Panel dimmen, vollständig ausschalten und wieder aufwecken kann. Dabei lief die unter [Hardwaredetails](#hardware-details) angegebene Firmware.

<a id="first-activation"></a>

## Erste Aktivierung

Bleib während des gesamten Vorgangs vor dem Panel.

1. Entferne die PIN, das Entsperrmuster oder das Passwort und richte auch später keine dieser Sperren ein. Ist eine solche Sperre eingerichtet, wird das Panel beim Ausschalten von **Bildschirm** nur gedimmt, da es beim Aufwachen am Sperrbildschirm hängen bleiben könnte.
2. Lade für die Panel-App ab Version 1.1.0-rc1 [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) herunter. Für die Panel-App 1.0 lade den [älteren Entwurf `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) herunter, der nicht prüft, ob LineageOS installiert ist.
3. Importiere, prüfe und aktiviere die Datei gemäß der [Anleitung für Community-Profile](/de/reference/profiles/community/#trying-a-community-profile-safely).
4. Vergewissere dich nach dem Neustart, dass `Unofficial Lenovo ThinkSmart View (LineageOS)` als Profil aktiv ist und nicht Generic. Das Dimmen funktioniert nur, wenn die Panel-App die [Berechtigung **Systemeinstellungen ändern**](/de/home-assistant/repairs/#panel-permissions) hat.
5. Schalte **Bildschirm** über Home Assistant aus und bestätige, dass das Panel vollständig in den Ruhezustand wechselt. Eine Berührung sollte es nicht aufwecken.
6. Schalte **Bildschirm** ein und bestätige, dass das Dashboard ohne Sperrbildschirm wieder erscheint. Bleibt der Bildschirm aus, drücke eine der beiden Lautstärketasten.
7. Prüfe, ob die Umgebungslicht- und Näherungswerte auf tatsächliche Veränderungen reagieren.
8. Teste die Rückkehr zum vorherigen Profil, bevor du das Panel unbeaufsichtigt lässt. Das ist der letzte Schritt der Anleitung für Community-Profile.

<a id="which-firmware-matches"></a>

## Welche Firmware passt

Das verlinkte Profil ist für die Panel-App ab Version 1.1 vorgesehen und passt zu `lenovo starview` / `starfire` nur, wenn `ro.lineage.device=starfire` gesetzt ist. Zur Lenovo-Firmware ab Werk passt es nie. Der ältere Entwurf `0.3.0` für die Panel-App 1.0 enthält diese Prüfung nicht.

Um deinen Build zu prüfen, führe `adb shell getprop ro.lineage.device` aus. Die Ausgabe muss `starfire` lauten.

<a id="hardware-details"></a>

## Hardwaredetails

|                        |                                                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-Identität      | Modell `lenovo starview`, Gerät `starfire`                                                                                                                                       |
| SoC                    | Qualcomm Snapdragon 624 / MSM8953, acht Cortex-A53-Kerne (ausschließlich 32-Bit-Userspace mit `armeabi-v7a`)                                                                     |
| Android                | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux im Modus permissive                                                                                                     |
| Gemeldete Firmware     | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                          |
| Display                | 1280×800, 8,0 Zoll (`ro.sf.lcd_density=260`), ungefähr 189 ppi                                                                                                                   |
| RAM / Speicher         | 1,8 GB / 7,8 GB beim gemeldeten Panel                                                                                                                                            |
| Root                   | Laut Bericht waren ein für Apps zugängliches `su` und der Root-Helfer ha-paneld aktiv                                                                                            |
| Sensoren               | Umgebungslicht und Nähe, ohne gerätespezifische Kalibrierung oder Schwellenwerte. Reaktion auf tatsächliche Veränderungen nicht bestätigt                                        |
| LED                    | Keine LED unterstützt                                                                                                                                                            |
| Bildschirm ausschalten | `keyevent`: `KEYCODE_SLEEP` versetzt Android tatsächlich in den Ruhezustand. Bei `brightness-zero` (Helligkeit null) bleibt der Bildschirm sichtbar beleuchtet                   |
| Aufwecken              | Über Home Assistant oder eine der beiden Lautstärketasten, nicht durch Berührung oder `KEYCODE_WAKEUP` allein                                                                    |
| Kamera und Mikrofon    | Von Lenovo aufgeführt, hier nicht nachgewiesen und nicht im Profil enthalten. Die Einstellungen **Kamera** und **Sprachassistent** sind, sofern verfügbar, anfangs ausgeschaltet |
