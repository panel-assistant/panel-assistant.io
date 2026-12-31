---
title: Panel vorbereiten
description: Schalte das Debugging ein, bevor du ein Panel hinzufügst, und prüfe, ob seine WebView dein Dashboard anzeigen kann.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Lies zuerst die [Hardwareseite](/de/hardware/) deines Panels. Die Schritte hängen vom Modell und der Firmware ab.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Entwickleroptionen und Debugging sind eingeschaltet

1. Öffne auf den meisten Panels **Einstellungen**, dann **Über das Gerät**. Tippe siebenmal auf **Build-Nummer**, bis das Panel meldet, dass du Entwickler bist.
2. Öffne in den Einstellungen die **Entwickleroptionen**.
3. Schalte für die [Installation per USB-Kabel](/de/install/install-over-usb/) **USB-Debugging** ein. Für die Installation über dein Netzwerk schalte **Netzwerk-ADB auf TCP-Port 5555** ein.
4. Wenn du auf dem Bildschirm des Panels aufgefordert wirst, die Verbindung zu autorisieren, setze das Häkchen bei **Von diesem Computer immer zulassen** und tippe dann auf **Zulassen**. Damit kann Home Assistant die App auf dem Panel installieren und aktualisieren.

Manche Hersteller verstecken diese Einstellungen oder benennen sie anders. Bei einigen Firmwareversionen des Sonoff NSPanel Pro benötigst du zunächst [die eWeLink-App auf dem Smartphone oder einen Computer mit adb](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).

Auf der Hardwareseite deines Modells steht, ob es einen Schalter für Netzwerk-ADB gibt. Wenn kein Netzwerkzugriff möglich ist, verwende USB. Wenn laut Hardwareseite auch der USB-Zugang ungeprüft ist, frage den Lieferanten vor der Installation nach einer Anleitung.

Beim Sonoff NSPanel Pro 120P kann die Installation über USB die Apps und Einstellungen des Panels löschen. [Versuche es daher zuerst über das Netzwerk](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).

Die Android-Funktion „Drahtloses Debugging“ mit Kopplung ist eine andere Verbindungsmethode und wird von diesem Installer nicht unterstützt.

Für die Installation benötigst du weder Root-Zugriff noch eine feste Adresse. Panel Assistant findet dein Panel auch dann, wenn sich seine Adresse ändert.

<a id="withdraw-the-approval"></a>

### Autorisierung widerrufen

Das Panel speichert die Autorisierung, auch wenn du die App entfernst. Neuere Android-Versionen können die Autorisierung aufheben, wenn sie sieben Tage lang nicht genutzt wurde. Wenn Home Assistant die Autorisierung erneut benötigt, fragt es dich danach.

Öffne zum Widerrufen auf den meisten Panels die **Entwickleroptionen** und wähle **USB-Debugging-Autorisierungen widerrufen**. Damit widerrufst du die Autorisierung für alle Computer.

<a id="2-the-system-webview-is-current"></a>

## 2. Die System-WebView ist aktuell

Die System-WebView stellt dein Dashboard dar. Eine alte WebView kann dazu führen, dass das Dashboard leer bleibt oder nur teilweise angezeigt wird. Der Einrichtungsassistent warnt dich, wenn die WebView zu alt ist.

Sowohl der Netzwerk- als auch der USB-Installer können auf unterstützten Panels ein auf Kompatibilität geprüftes Update anfordern. Wenn das Update nicht abgeschlossen wird, kannst du den Einrichtungsassistenten des Panels trotzdem abschließen. Home Assistant wartet dann, bis das Panel dein Dashboard anzeigen kann. Um es erneut zu versuchen, öffne in Home Assistant unter **Einstellungen**, **System**, **Reparaturen** die Update-Reparatur des Panels und wähle **Erneut versuchen**.

Wenn sich das Update nicht installieren lässt, folge der Anleitung [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Bevor du ein Panel rootest oder neu flashst

Panel Assistant rootet keine Panels und flasht sie auch nicht neu. Wenn du das von Hand machst, lassen sich manche Änderungen nicht rückgängig machen. Lies zuerst [Firmware-Sicherung und -Wiederherstellung](/de/hardware/guides/firmware-backup-and-restore/) und [was gesichert werden kann](/de/manage/updates-and-recovery/).
