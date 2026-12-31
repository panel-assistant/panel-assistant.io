---
title: Über USB installieren
description: Installiere die Panel-App mit einem USB-Kabel direkt aus deinem Browser, bevor das Panel an die Wand kommt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installiere die Panel-App mit einem USB-Kabel direkt aus deinem Browser. Du musst das Netzwerk-Debugging (ADB) auf dem Panel nicht aktivieren.

Ist das Panel fest mit dem Stromnetz verbunden, schalte die Sicherung aus, bevor du es von der Wand nimmst. Lass die Sicherung ausgeschaltet, solange das Panel mit einem Computer verbunden ist.

Bei einem Sonoff NSPanel Pro 120P kann die Installation über USB die Apps und Einstellungen des Panels löschen. [Versuche es deshalb zuerst über das Netzwerk](/de/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Was du brauchst

- Die [Panel Assistant-Integration](/de/home-assistant/custom-integration/) und ein Administratorkonto für Home Assistant.
- Chrome, Edge oder einen anderen Chromium-basierten Browser. Firefox und Safari funktionieren nicht.
- Ein USB-Kabel, das Daten überträgt. Manche Kabel liefern nur Strom.
- [Aktiviertes **USB-Debugging**](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) in den Entwickleroptionen des Panels.
- Zugang zum USB-Anschluss, der im Gehäuse liegen kann. Sieh auf der [Hardwareseite](/de/hardware/) deines Modells nach oder frag den Verkäufer. Wenn dort steht, dass der USB-Zugang noch nicht verifiziert ist, frag den Lieferanten vor der Installation nach einer Anleitung.

<a id="it-starts-inside-home-assistant"></a>

## Der Start erfolgt in Home Assistant

1. Ist das Panel fest mit dem Stromnetz verbunden, prüfe, ob die Sicherung ausgeschaltet ist. Schließe das Panel an den Computer an, auf dem dein Browser läuft, nicht an den Home Assistant-Server.
2. Gehe in Home Assistant zu **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen** und wähle **Panel Assistant**.
3. Wähle **Über USB an diesem Computer installieren** und dann **USB-Installationsprogramm öffnen**.
4. Behalte die empfohlene Version bei und drücke **Weiter**.
5. Ein neues Fenster öffnet sich. Lass das Fenster geöffnet, das Kabel angeschlossen und Home Assistant erreichbar, bis das Installationsprogramm meldet, dass die Installation abgeschlossen ist.
6. Drücke **Mein Panel finden** und wähle das Panel aus der Liste.
7. Wenn das Panel dich auffordert, USB-Debugging zuzulassen, aktiviere **Von diesem Computer immer zulassen** und bestätige die Anfrage.
8. Bestätige die Installation, wenn du dazu aufgefordert wirst.
9. Wenn das Panel noch nicht mit dem WLAN verbunden ist, wähle im Installer dein Netzwerk aus. Öffnet der Installer stattdessen die WLAN-Einstellungen des Panels, verbinde es dort mit deinem Netzwerk. Du kannst diesen Schritt überspringen und die Verbindung später herstellen, brauchst sie aber für die Einrichtung.

Wenn der Computer und das Panel im selben Netzwerk sind, öffnet das Installationsprogramm automatisch den Einrichtungsassistenten des Panels. Wenn das Installationsprogramm anhält oder meldet, dass das Panel bei einem anderen Home Assistant angemeldet ist, folge den angezeigten Anweisungen. Wenn du dazu aufgefordert wirst, schließe die Einrichtung auf dem Bildschirm des Panels ab.

<a id="if-something-goes-wrong"></a>

## Wenn etwas schiefgeht

- **Das Panel fehlt in der Liste:** Prüfe, ob USB-Debugging eingeschaltet ist, und probiere dann ein anderes Kabel aus. Drücke erneut **Mein Panel finden**.
  - Unter Windows kann auch ein fehlender USB-Treiber verhindern, dass das Panel in der Liste erscheint. Mac- und Linux-Computer brauchen normalerweise keinen zusätzlichen Treiber.
- **Das Kabel hat sich gelöst:** Schließe es wieder an und warte, bis das Panel gestartet ist. Wenn du zu einem erneuten Versuch aufgefordert wirst, drücke **Erneut versuchen** und dann **Mein Panel finden**.
- **Das Fenster des Installationsprogramms wurde geschlossen:** Öffne es erneut über Home Assistant im selben Browser und wähle dieselbe Version. Wenn alle Prüfungen erfolgreich sind, fährt das Installationsprogramm dort fort, wo es aufgehört hat.

<a id="afterwards"></a>

## Danach

Wenn du die WLAN-Einrichtung übersprungen hast, öffne auf dem Bildschirm des Panels die **Netzwerkeinstellungen** oder die eigene Einstellungen-App des Panels. Verbinde es dort mit deinem Netzwerk.

Wenn das Panel nach der Einrichtung nicht in Home Assistant erscheint, wähle erneut **Integration hinzufügen** und **Panel Assistant**. Wähle dann **Panel in deinem Netzwerk hinzufügen** und gib die [Adresse des Panels](/de/install/installing-ha-paneld/#over-the-network) ein.

Du kannst das USB-Installationsprogramm auf einem Panel, auf dem die App bereits installiert ist, erneut ausführen. Es aktualisiert die App jedoch nicht. Wie du die App aktualisierst, erfährst du unter [Updates und Wiederherstellung](/de/manage/updates-and-recovery/).
