---
title: Panel hinzufügen
description: Ein Panel über Home Assistant hinzufügen – über das Netzwerk oder ein USB-Kabel.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Du fügst ein Panel über Home Assistant hinzu, ohne Befehlszeile. Es gibt zwei Wege. Bei beiden erscheint das Panel am Ende als Gerät.

Arbeite unabhängig vom gewählten Weg zuerst [Panel vorbereiten](/de/install/prepare-a-panel/) durch.

## Über das Netzwerk

Für ein Panel, das bereits in deinem Netzwerk ist. Gehe zu **Einstellungen**, **Geräte & Dienste**, füge **Panel Assistant** hinzu und gib die Adresse des Panels an. Die Integration prüft, was auf dem Panel installiert ist, bittet dich bei Bedarf um die Bestätigung einer Debugging-Abfrage auf dem Bildschirm des Panels, lässt dich die Installation bestätigen, installiert die Panel-App, startet sie und erstellt erst danach das Gerät. Läuft die App bereits auf dem Panel, übernimmt sie diese stattdessen. Das geht schneller.

## Über USB

Für ein Panel, das noch im Karton liegt oder dessen Herstellersoftware den Netzwerkzugriff erschwert. Schließe es an deinen Laptop an und installiere über deinen Browser mit dem USB-Kabel. Dein Browser bleibt mit Home Assistant verbunden, das die geprüfte Veröffentlichung bereitstellt. Das Panel benötigt kein Netzwerk-ADB. Starte den Ablauf über **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen**, **Panel Assistant**, **Über USB auf diesem Computer installieren**. Dafür ist ein Chromium-basierter Browser erforderlich. Siehe [Über USB installieren](/de/install/install-over-usb/).

Beide Installer können auf unterstützten Panels auch ein geprüftes, kompatibles Update der Browser-Engine anfordern. Wenn ein Update nicht abgeschlossen werden kann, verhindert das weder die Einrichtung noch die Kopplung. Hinweise zur Wiederherstellung findest du unter [Panel vorbereiten](/de/install/prepare-a-panel/).

## Was der Installer schützt

Beide Wege prüfen das Panel, bevor sie etwas ändern. Der Netzwerkweg übernimmt eine vorhandene App, statt sie neu zu installieren. USB überschreibt keine andere vorhandene Installation. Ist genau der ausgewählte Build bereits installiert, schließt es dessen Einrichtung ab. Eine unterbrochene USB-Installation kann mit derselben Veröffentlichung erneut versucht werden. Dabei wird vor dem Fortfahren geprüft, was bereits abgeschlossen ist. Zu Sicherungen vor einem App-Update siehe [Updates und Wiederherstellung](/de/manage/updates-and-recovery/).

## Was sich bei der Einrichtung ändert

### Auf dem Panel

- **Netzwerk-Debugging.** Panel Assistant aktualisiert die App per Netzwerk-Debugging (ADB auf Port 5555). Eine USB-Installation schaltet es ein, und auf gerooteten Panels bleibt es nach der Installation auch über Neustarts hinweg eingeschaltet. Ab Version 1.0.5 der Panel-App belässt ein gerootetes Panel das Netzwerk-Debugging in dem Zustand, den die Firmware vorgibt. Wenn du die Einstellung **ADB ausgeschaltet lassen** auf dem Panel aktivierst (standardmäßig aus), schließt sich der Port, sobald sich das Panel mit Home Assistant verbindet. Der Port bleibt geschlossen, weil Panel Assistant die app-eigene Verbindung nutzt.
- **Geräteadministrator.** Sobald du den eigenen Einrichtungsassistenten des Panels abgeschlossen hast, erhält die App Geräteadministratorrechte. Sie nutzt sie nur, um den Bildschirm zu sperren, wenn Android ihn nach Ablauf des Bildschirm-Timeouts nicht ausschaltet.
- **Browser-Engine.** Bei Panels, die das benötigen, kann eine Installation oder ein Update wie oben beschrieben auch Androids WebView aktualisieren. Das ist die Browser-Engine, die dein Dashboard darstellt.

### In deinem Netzwerk und online

- **Panels, die andere Apps kennen.** Nur wenn du den Ablauf zum Hinzufügen eines Panels öffnest, sucht Panel Assistant nach Panels, die Fully Kiosk, Shelly, ESPHome oder die Companion-App bereits kennen. Dabei prüft die Integration kurz die Ports für Netzwerk-Debugging und die App.
  - In **Panel Assistant 1.1** kannst du auch _Nach dem Start von Home Assistant danach suchen_ einschalten (in der Seitenleiste unter **Alle Panels**, **Einstellungen**, _Panels, die andere Apps kennen_). Die Einstellung ist standardmäßig aus. Panel Assistant führt dieselbe Prüfung dann einmal im Hintergrund aus.
    - Frühestens 15 Minuten nach dem Start von Home Assistant und erst, wenn Home Assistant im Leerlauf ist. Bleibt Home Assistant nach diesen 15 Minuten noch eine Stunde beschäftigt, wird die Prüfung bis zum nächsten Start übersprungen.
    - Vier Geräte gleichzeitig, höchstens sieben Sekunden pro Gerät.
    - Bereits hinzugefügte Adressen werden nie kontaktiert.
    - Jedes gefundene Panel erscheint unter **Entdeckt**. Die Prüfung endet, wenn Home Assistant stoppt oder du die Einstellung ausschaltest.

## Nach der Installation

Das Panel erscheint als Gerät mit einem Statussensor und Diagnosedaten sowie auf der Panel Assistant-Seite in der Seitenleiste. Danach schließt du den eigenen Einrichtungsassistenten des Panels ab, in dem du dem Panel einen Namen gibst und sein Dashboard auswählst. Bis die Einrichtung abgeschlossen ist, zeigt der Bildschirm des Panels einen QR-Code und eine Schaltfläche **Einrichten**. Du kannst die Einrichtung also auch über ein Telefon oder direkt auf dem Panel abschließen. Um später das Dashboard zu ändern, öffne die Geräteseite des Panels in Home Assistant und wähle **Besuchen**. Wenn du die Adresse des Panels direkt öffnest, verwende seinen gemeldeten HTTP-Port. Der Standard ist 8888.

Weiter mit [Panel verbinden](/de/home-assistant/connect-a-panel/).
