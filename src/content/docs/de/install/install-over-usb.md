---
title: Über USB installieren
description: Ein fabrikneues Panel mit einem USB-Kabel direkt aus deinem Browser in Betrieb nehmen, bevor es an die Wand kommt.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

Der USB-Weg eignet sich für ein Panel, das noch in der Verpackung liegt, oder dessen Herstellersoftware den Netzwerkzugang erschwert. Schließe das Panel an den Computer an, an dem du sitzt, und dein Browser installiert die Panel-App direkt über das Kabel. Das Panel braucht kein Netzwerk-ADB. Dein Browser muss mit Home Assistant verbunden bleiben, das die verifizierte Version bereitstellt. Die meisten nutzen diesen Weg genau einmal, bevor das Panel montiert wird.

## Der Start erfolgt in Home Assistant

Ein Administrator startet das USB-Installationsprogramm aus Home Assistant: Gehe zu **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen**, wähle **Panel Assistant** und dann **Über USB an diesem Computer installieren**. Der Link **Panel hinzufügen** auf der Panel Assistant-Seite in der Seitenleiste öffnet dieselbe Auswahl. Home Assistant prüft die Version und übergibt sie an das Installationsprogramm, das sich in einem eigenen sicheren Fenster öffnet. Deshalb gibt es auf dieser Website keine Installationsschaltfläche: Die Seite, die die Arbeit erledigt, akzeptiert nur eine Version von deinem eigenen Home Assistant. So gelangt nichts auf dein Panel, das Home Assistant nicht verifiziert hat.

## Was du brauchst

- Die installierte [Integration](/de/home-assistant/custom-integration/) und ein Administratorkonto.
- Einen Chromium-basierten Browser wie Chrome oder Edge. Firefox und Safari können nicht mit USB-Geräten kommunizieren.
- Ein USB-Datenkabel vom Panel zum Computer, auf dem dieser Browser läuft. Nicht zum Home Assistant-Server.
- Zugang zum USB-Anschluss des Panels. Bei einem Wandpanel kann er auf der Rückseite oder im Gehäuse liegen. Sieh zuerst auf der [Hardwareseite](/de/hardware/) deines Modells nach. Wenn dort nicht steht, wo der Anschluss liegt, frag den Verkäufer. Ist das Panel fest mit dem Stromnetz verbunden, schalte die Sicherung aus, bevor du es von der Wand nimmst. Lass die Sicherung ausgeschaltet, solange das Panel mit einem Computer verbunden ist.
- Aktiviertes USB-Debugging in den Entwickleroptionen des Panels. Wenn das Panel beim Anschließen eine Autorisierungsabfrage zeigt, muss jemand am Panel sie bestätigen; manche Panels fragen nie. Die [Hardwareseiten](/de/hardware/) nennen bekannte Debugging-Verfahren und kennzeichnen Modelle, deren erster USB-Zugang noch nicht verifiziert ist.

## Was passiert

1. Wähle **USB-Installationsprogramm öffnen**. Behalte auf der geöffneten Seite die empfohlene Version bei und drücke **Weiter**. Home Assistant bietet die neuesten kompatiblen Versionen an, die es verifizieren kann. Testversionen sind gekennzeichnet und werden angeboten, wenn die laufende Integration sie zulässt.
2. Das Installationsprogramm öffnet sich in einem neuen Fenster und verifiziert die Version. Drücke **Mein Panel finden** und wähle das Panel aus der Liste deines Browsers.
3. Wenn das Panel dich auffordert, USB-Debugging zuzulassen, aktiviere **Von diesem Computer immer zulassen** und bestätige auf dem Bildschirm des Panels. Manche Panels fragen nicht; das Installationsprogramm fährt dann direkt fort.
4. Bestätige bei einer Neuinstallation, bevor die App kopiert oder installiert wird. Wenn bereits genau der ausgewählte Build installiert ist, schließt „Weiter“ dessen Einrichtung ab. Wenn bereits ein anderer Build der App installiert ist, verbindet das Installationsprogramm ihn wieder mit Panel Assistant, indem es bei Bedarf Netzwerk-ADB aktiviert; es installiert kein Update.
5. Lass das Kabel angeschlossen und das Fenster des Installers geöffnet, bis dieser den Abschluss der Installation meldet. Ist das Panel noch nicht im WLAN, öffnet der Installer die WLAN-Einstellungen auf dem Panel über USB, wartet, bis du es dort verbunden hast, und führt die Einrichtung im selben Tab fort, sobald das Panel eine Adresse in deinem Netzwerk erhält. Du kannst diesen Schritt auch überspringen und das WLAN später auf dem Bildschirm des Panels verbinden. Wenn der Computer im selben Netzwerk ist, öffnet der Installer den Einrichtungsassistenten des Panels automatisch; fordert er dich auf, die Einrichtung auf dem Panel abzuschließen, oder meldet er, dass das Panel bei einem anderen Home Assistant angemeldet ist, folge den angezeigten Anweisungen.

Wenn das Panel in der Liste deines Browsers fehlt, prüfe, ob USB-Debugging eingeschaltet ist, und probiere dann ein anderes Kabel aus. Manche Kabel versorgen das Panel mit Strom, übertragen aber keine Daten. Unter Windows kann auch ein fehlender USB-Treiber verhindern, dass das Panel in der Liste erscheint. Mac- und Linux-Computer brauchen normalerweise keinen zusätzlichen Treiber.

Wenn das Kabel zwischendurch herausgezogen wird, schließe es wieder an und warte, bis das Panel gestartet ist. Wenn die Fehlermeldung dich zu einem erneuten Versuch auffordert, drücke **Erneut versuchen** und dann **Mein Panel finden**. Wurde das Fenster des Installers geschlossen, öffne es erneut über Home Assistant im selben Browser und wähle dieselbe Version. Der USB-Installer kann den gespeicherten Fortschritt für dasselbe Panel und dieselbe Version wieder aufnehmen, wenn seine Prüfungen erfolgreich sind. Folge den Anweisungen auf dem Bildschirm, falls der Installer anhält.

## Danach

Auf dem Panel läuft jetzt die App. Wenn du die WLAN-Einrichtung während der Installation übersprungen hast, verbinde das Panel über **Netzwerkeinstellungen** auf dem Bildschirm des Panels (oder über seine eigene Einstellungen-App) mit deinem Netzwerk: Sowohl sein Einrichtungsassistent als auch seine Verbindung zu Home Assistant benötigen das. Wenn das Panel nach Abschluss seiner Einrichtung nicht in Home Assistant erscheint, gehe zu **Einstellungen**, **Geräte & Dienste**, **Integration hinzufügen**, wähle **Panel Assistant**, dann **Panel im Netzwerk hinzufügen** und gib die Adresse des Panels ein. Das USB-Installationsprogramm aktualisiert kein Panel, auf dem die App bereits läuft; siehe dafür [Updates und Wiederherstellung](/de/manage/updates-and-recovery/).
