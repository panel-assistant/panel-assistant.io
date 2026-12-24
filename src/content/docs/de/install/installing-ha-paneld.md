---
title: Panel hinzufügen
description: Ein Panel über Home Assistant hinzufügen – über das Netzwerk oder ein USB-Kabel.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

Du fügst ein Panel über Home Assistant hinzu, ohne Befehlszeile. Es gibt zwei Wege. Bei beiden erscheint das Panel am Ende als Gerät.

Arbeite unabhängig vom gewählten Weg zuerst [Panel vorbereiten](/de/install/prepare-a-panel/) durch.

Öffne auf einem neuen Sonoff NSPanel Pro mindestens einmal die integrierte eWeLink-App auf dem Panel, bevor du einen der beiden Installer startest.

## Über das Netzwerk

Für ein Panel, das bereits in deinem Netzwerk ist. Gehe zu **Einstellungen**, **Geräte & Dienste**, füge **Panel Assistant** hinzu und gib die Adresse des Panels an. Die Integration prüft, was auf dem Panel installiert ist, bittet dich bei Bedarf um die Bestätigung einer Debugging-Abfrage auf dem Bildschirm des Panels, lässt dich die Installation bestätigen, installiert die Panel-App, startet sie und erstellt erst danach das Gerät. Läuft die App bereits auf dem Panel, übernimmt sie diese stattdessen. Das geht schneller.

## Über USB

Für ein Panel, das noch im Karton liegt oder dessen Herstellersoftware den Netzwerkzugriff erschwert. Schließe es an deinen Laptop an und installiere über deinen Browser mit dem USB-Kabel. Dein Browser bleibt mit Home Assistant verbunden, das die geprüfte Veröffentlichung bereitstellt. Das Panel benötigt kein Netzwerk-ADB. Starte den Ablauf über **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen**, **Panel Assistant**, **Über USB auf diesem Computer installieren**. Dafür ist ein Chromium-basierter Browser erforderlich. Siehe [Über USB installieren](/de/install/install-over-usb/).

Beide Installer können auf unterstützten Panels auch ein geprüftes, kompatibles Update der Browser-Engine anfordern. Wenn ein Update nicht abgeschlossen werden kann, verhindert das weder die Einrichtung noch die Kopplung. Hinweise zur Wiederherstellung findest du unter [Panel vorbereiten](/de/install/prepare-a-panel/).

## Was der Installer schützt

Beide Wege prüfen das Panel, bevor sie etwas ändern. Der Netzwerkweg übernimmt eine vorhandene App, statt sie neu zu installieren. USB überschreibt keine andere vorhandene Installation. Ist genau der ausgewählte Build bereits installiert, schließt der Installer dessen Einrichtung ab. Der USB-Installer kann den gespeicherten Fortschritt für dasselbe Panel und dieselbe Version wieder aufnehmen, wenn seine Prüfungen erfolgreich sind. Zu Sicherungen vor einem App-Update siehe [Updates und Wiederherstellung](/de/manage/updates-and-recovery/).

## Was sich bei der Einrichtung ändert

### Auf dem Panel

Panel Assistant nimmt diese Änderungen nur während einer von dir gestarteten Installation oder eines von dir gestarteten Updates vor oder wenn du die Meldung unter Reparaturen bestätigst, um den Vorgang abzuschließen. Bei der regelmäßigen Prüfung des Panels durch Home Assistant, beim erneuten Verbinden oder bei einem Neustart werden diese Änderungen nur dann erneut vorgenommen, wenn dadurch eine von dir gestartete Installation abgeschlossen wird. Wenn du also eine Einstellung auf dem Panel zurückänderst, bleibt sie bis zum nächsten Update so, wie du sie eingestellt hast. Ausgenommen sind der Bedienungshilfendienst und das Netzwerk-Debugging auf gerooteten Panels. Beides ist unten beschrieben.

- **Startbildschirm.** Die App wird zum Startbildschirm des Panels. Jede Installation und jedes Update legt sie erneut als Startbildschirm fest.
- **Berechtigungen.** Zugriff auf Kamera und Mikrofon, sofern das Panel sie hat, Benachrichtigungen ab Android 13 und die Rechte, Systemeinstellungen zu ändern, Inhalte über anderen Apps einzublenden, eigene Updates zu installieren und sichere Einstellungen zu ändern. Wenn du eine Berechtigung deaktiviert hast, bleibt sie deaktiviert.
- **Netzwerk-Debugging.** Panel Assistant aktualisiert die App per Netzwerk-Debugging (ADB auf Port 5555). Bei einer USB-Neuinstallation versucht der Installer, es einzuschalten. Ob das Netzwerk-Debugging nach einem Neustart eingeschaltet bleibt, hängt von der Firmware des Panels und davon ab, wie es eingeschaltet wurde. Ab Version 1.0.5 der Panel-App belässt ein gerootetes Panel das Netzwerk-Debugging in dem Zustand, den die Firmware vorgibt. Wenn du die Einstellung **ADB ausgeschaltet lassen** auf dem Panel aktivierst (standardmäßig aus), schließt sich der Port, sobald sich das Panel mit Home Assistant verbindet. Der Port bleibt geschlossen, weil Panel Assistant die app-eigene Verbindung nutzt.
- **Geräteadministrator.** Nach der Einrichtung kann Panel Assistant der Panel-App erlauben, den Bildschirm zu sperren. Die App braucht diese Berechtigung nur, wenn das Panel die Android-Bildschirmsperre zum Ausschalten des Bildschirms nutzen kann, auch wenn sie nur als Ausweichlösung dient.
- **Bedienungshilfendienst.** Er wird eingeschaltet und bei jedem Start der App wieder aktiviert. Die App nutzt ihn für Folgendes:
  - das Drücken von Hardwaretasten an Home Assistant melden
  - Zurück und die Übersicht der zuletzt verwendeten Apps auf Panels ohne Navigationstasten anzeigen
  - auf Panels ohne Root-Zugriff über die Panel-Seite Screenshots aufnehmen (ab Android 11) und Eingaben per Tippen auslösen
  - sich selbst auswählen, wenn Android fragt, welche App als Startbildschirm dienen soll
  - auf Installieren tippen, wenn Android um Bestätigung eines Updates der App bittet
  - auf einem Meta Portal beim Start Metas Anfrage für die Einblendung über anderen Apps schließen und den Gerätenamen setzen
- **Browser-Engine.** Bei Panels, die das benötigen, kann eine Installation oder ein Update wie oben beschrieben auch Androids WebView aktualisieren. Das ist die Browser-Engine, die dein Dashboard darstellt.
- **Anzeige- und Textgröße.** Wird bei Modellen, die das benötigen, einmalig eingestellt.
- **Meta Portal.** Metas Bildschirmschoner wird ausgeschaltet. Metas Kontrollzentrum blendet seine Leiste zum Hochwischen nicht mehr über anderen Apps ein. Die Android-Paketprüfung wird deaktiviert, damit die App sich selbst aktualisieren kann. Diese letzte Änderung betrifft die Sicherheit. Das Portal prüft bei der Installation neuer Apps nicht mehr, ob sie von Meta signiert wurden.
- **Shelly Wall Display.** Der Shelly-Launcher blendet sein Bedienelement in der Ecke nicht mehr über anderen Apps ein.

Zwei Dinge laufen automatisch. Nach dem Neustart eines gerooteten Panels startet Home Assistant den Root-Helfer der App erneut, falls er nicht mehr läuft. Der Helfer kümmert sich um das Netzwerk-Debugging. Bei jeder erneuten Verbindung eines Shelly Wall Display prüft Home Assistant das Panel per Netzwerk-Debugging. Falls die Shelly-Firmware die App angehalten hat, drückt Home Assistant einmal die Startbildschirmtaste, um die App wieder anzuzeigen.

Beim ersten Start schaltet die App außerdem Klingelton und Benachrichtigungstöne stumm, wodurch der Startton verstummt. Sie setzt den Bildschirm-Timeout von Android auf den längsten Wert, damit die Firmware den Bildschirm nicht abdunkelt. Beides kannst du in den App-Einstellungen abschalten.

Wähle in den Optionen von Panel Assistant für dieses Panel **Von diesem Panel entfernen**, um die Einrichtung rückgängig zu machen. Dadurch werden der zuvor verwendete Startbildschirm, die frühere Anzeige- und Textgröße sowie die geänderten Herstellereinstellungen wiederhergestellt. Das Netzwerk-Debugging und die aktualisierte Browser-Engine bleiben, wie sie sind.

### In deinem Netzwerk und online

- **Geräte, die Netzwerk-Debugging ankündigen.** Jedes Android-Gerät, das Netzwerk-Debugging ankündigt, wird als Panel angeboten, auf dem du die App installieren kannst.
- **Panels, die andere Apps kennen.** Nur wenn du den Ablauf zum Hinzufügen eines Panels öffnest, sucht Panel Assistant nach Panels, die Fully Kiosk, Shelly, ESPHome oder die Companion-App bereits kennen. Dabei prüft die Integration kurz die Ports für Netzwerk-Debugging und die App.
  - In **Panel Assistant 1.1** kannst du auch _Nach dem Start von Home Assistant danach suchen_ einschalten (in der Seitenleiste unter **Alle Panels**, **Einstellungen**, _Panels, die andere Apps kennen_). Die Einstellung ist standardmäßig aus. Panel Assistant führt dieselbe Prüfung dann einmal im Hintergrund aus.
    - Frühestens 15 Minuten nach dem Start von Home Assistant und erst, wenn Home Assistant im Leerlauf ist. Bleibt Home Assistant nach diesen 15 Minuten noch eine Stunde beschäftigt, wird die Prüfung bis zum nächsten Start übersprungen.
    - Vier Geräte gleichzeitig, höchstens sieben Sekunden pro Gerät.
    - Bereits hinzugefügte Adressen werden nie kontaktiert.
    - Jedes gefundene Panel erscheint unter **Entdeckt**. Die Prüfung endet, wenn Home Assistant stoppt oder du die Einstellung ausschaltest.
- **Online.** Die Seite für die USB-Installation wird von install.panel-assistant.io geladen. Alle sechs Stunden prüft Home Assistant auf panel-assistant.io, ob es neue Versionen der Panel-App gibt. Ist diese Liste nicht verfügbar, fragt Home Assistant bei GitHub nach. WebView-Updates werden von panel-assistant.io heruntergeladen.

## Nach der Installation

Das Panel erscheint als Gerät mit einem Statussensor und Diagnosedaten sowie auf der Panel Assistant-Seite in der Seitenleiste. Danach schließt du den eigenen Einrichtungsassistenten des Panels ab, in dem du dem Panel einen Namen gibst und sein Dashboard auswählst. Bis die Einrichtung abgeschlossen ist, zeigt der Bildschirm des Panels einen QR-Code und eine Schaltfläche **Einrichten**. Du kannst die Einrichtung also auch über ein Telefon oder direkt auf dem Panel abschließen. Um später das Dashboard zu ändern, öffne die Geräteseite des Panels in Home Assistant und wähle **Besuchen**. Wenn du die Adresse des Panels direkt öffnest, verwende seinen gemeldeten HTTP-Port. Der Standard ist 8888.

Weiter mit [Panel verbinden](/de/home-assistant/connect-a-panel/).
