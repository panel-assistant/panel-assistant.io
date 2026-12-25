---
title: JBL Link View (opal)
description: Importiere und prüfe das Community-Profil für selbst vorbereitete JBL Link View (opal) mit Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Verwende dieses Community-Profil auf einem JBL Link View (`opal`), den du bereits selbst vorbereitet hast. Der Eintrag im Katalog bedeutet nicht, dass die Panel-App auf dem Display im Auslieferungszustand läuft. Panel Assistant enthält keine Werkzeuge zum Entsperren oder Flashen.

Das Profil basiert auf einer statischen Analyse der Firmware `OIMK.211005.001`. Das Projekt hat es nicht auf Hardware getestet.

<a id="try-the-profile"></a>

## Profil ausprobieren

Führe diese Schritte aus, während jemand den Bildschirm sehen und berühren kann.

1. Befolge das [Verfahren im Community-Katalog](/de/reference/profiles/community/#trying-a-community-profile-safely), um `community-jbl-link-view.yaml` zu importieren, zu prüfen und zu aktivieren. Lade die Datei aus [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) herunter. Das Profil benötigt Panel Assistant 1.1.
2. Die Panel-App startet neu. Bestätige auf der Seite „Profile“, dass `Unofficial JBL Link View (opal)` aktiv ist und das Profil nicht auf „Generisch“ zurückgesetzt wurde.
3. Prüfe das Dimmen, das Ausschalten des Bildschirms und das Aufwecken per Berührung sowohl in der Panel-Oberfläche als auch in Home Assistant.
4. Bestätige, dass die Messwerte auf Änderungen des Umgebungslichts reagieren. Deaktiviere niemals `com.google.android.things.sparrow.oem`. Dieses Paket steuert den Lichtsensor und die physischen Tasten.
5. Teste, ob du die Änderung rückgängig machen kannst, bevor du das Panel unbeaufsichtigt lässt. Wähle auf der Seite „Profile“ unter **Deine Panels** die Option **Automatisch**, prüfe, ob das Profil wechselt, und wähle dann wieder dieses Profil aus.

<a id="update-webview"></a>

## WebView aktualisieren

Aktualisiere das veraltete vorinstallierte WebView, das auch der integrierte Renderer verwendet. Verwende einen `armeabi-v7a`-Build von `com.android.webview` für API 27. Diese Firmware akzeptiert kein anderes Paket. Chromium 138 ist die neueste Version, die dieses Profil zulässt.

Der System-Zertifikatsspeicher enthält `ISRG Root X1` (`6187b673.0`), aber nicht `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Bekannte Probleme

- **Zu leise Mikrofone:** Im Auslieferungszustand sind sie für ein Aktivierungswort oder die Assist-Sprachsteuerung zu leise. Ergänze bei einer `userdebug`-Installation in `/system/etc/mixer_paths.xml` unter `speaker-dmic-endfire-TERT_MI2S_TX` die Einträge `DEC1 Volume=108` und `DEC2 Volume=108`.
- **Falsche Uhrzeit:** `/system/usr/share/zoneinfo/tzdata` stammt aus dem Jahr 2021. Aktualisiere die Datei, wenn sich die Sommerzeitregeln in deiner Region seitdem geändert haben. Sonst kann die Uhr um eine Stunde abweichen.

<a id="hardware-and-profile-facts"></a>

## Angaben zu Hardware und Profil

|                        |                                                                                                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil-Fingerabdruck   | Modell `iot_msm8x53_som`, Gerät `msm8x53_som` und `ro.oem.product.brand` `jbl`                                                                                                      |
| Keine Übereinstimmung  | Lenovo Smart Display 8 und 10 (`amber` / `blueberry`) oder eine `iot_msm8x53_som`-Platine ohne Markenkennung                                                                        |
| SoC                    | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), acht Cortex-A53-Kerne                                                                                                              |
| Android                | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                    |
| Userspace-ABI          | Ausschließlich 32-Bit-`armeabi-v7a` (`ro.product.cpu.abilist64` ist leer)                                                                                                           |
| Display                | 800×1280, MIPI-DSI im Querformat, 8,0 Zoll, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                              |
| Root                   | Nicht erforderlich (`su_form: none`, `app_can_su: false`)                                                                                                                           |
| Sensoren               | Android-Umgebungslichtsensor (`TYPE_LIGHT`) über `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                |
| Kamera / Audio         | 5-MP-Frontkamera mit Sichtschutzschieber, zwei Mikrofone, zwei 10-W-Stereolautsprecher (Kamera- und Mikrofonaufnahmen sind bis zum Test am Gerät nicht als unterstützt ausgewiesen) |
| Relais / Funk          | Keine Relais, weder Zigbee noch Thread                                                                                                                                              |
| Bildschirm ausschalten | `brightness-zero`: Helligkeit der Hintergrundbeleuchtung auf `0` und eine Überlagerung zum Aufwecken per Berührung, da die Firmware den Android-Ruhezustand verweigert              |
