---
title: Adaptive Näherungserkennung und Wecken per Winken
description: Richte den Näherungssensor des Panels ein, wecke den Bildschirm per Winken und lege fest, wann er sich ausschaltet.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Um den Bildschirm per Winken zu wecken, öffne **Konfiguration** in der [Weboberfläche des Panels](/de/home-assistant/custom-integration/). Öffne **Verhalten** und schalte **Wecken per Winken** ein. Die Funktion ist standardmäßig ausgeschaltet.

Dafür muss das Panel einen funktionierenden Näherungssensor eingelernt haben. Wird er in der Weboberfläche nicht als einsatzbereit angezeigt, starte die geführte Einrichtung.

Bei manchen Panels reicht es, wenn sich eine Hand nähert. Bei anderen musst du zweimal winken. Das legt das Sensorprofil oder die geführte Einrichtung fest.

<a id="guided-setup"></a>

## Geführte Einrichtung

1. Öffne **Konfiguration** und dann **Anwesenheit & Aufwecken**.
2. Wähle **Näherungserkennung auf dem Panel einrichten**, falls diese Option angeboten wird.
3. Folge den Anweisungen auf dem Bildschirm des Panels selbst.
4. Prüfe das Ergebnis und speichere es auf dem Panel.

![Die geführte Einrichtung der Näherungserkennung des Panels bei Schritt 3 von 7: Du wirst aufgefordert, wie gewohnt auf das Panel zuzugehen, während ein Countdown läuft](/screenshots/proximity-setup-screen-480.gif)

Die Einrichtung ist optional, wenn **Anwesenheit** auf **Automatisch** steht und der Sensor eine Entfernung meldet. Meldet der Sensor nur nah oder fern, ist die Einrichtung erforderlich, sofern sein Profil keine Standardwerte enthält.

**Profil-Standardwerte wiederherstellen** ersetzt deine gespeicherte Kalibrierung durch die Standardwerte des Sensorprofils, sofern diese verfügbar sind.

<a id="screen-sleep"></a>

## Bildschirm ausschalten

Unter **Konfiguration** findest du die Karte **Automatischer Ruhemodus**. Ist **Automatischer Ruhemodus** eingeschaltet, schaltet das Panel den Bildschirm aus, wenn niemand in der Nähe ist. Unter **Anwesenheit** legst du fest, wie das Panel dies erkennt:

- **Automatisch** lernt anhand deiner Berührungen, die Messwerte eines Entfernungssensors zu interpretieren. Andere Sensoren verwenden die Standardwerte des Profils oder die geführte Einrichtung.
- **Home Assistant-Gerät** verwendet Anwesenheitsgeräte im Bereich des Panels.
- **Manuell** verwendet die Messwerte aus der geführten Einrichtung.
- **Hybridmodus** beginnt mit diesen Messwerten und lernt weiter.

Wenn das Panel einen Anwesenheitssensor verwendet, wartet es nach der letzten erkannten Anwesenheit oder Berührung mindestens 10 Minuten. Es kann lernen, länger zu warten, bis zu einer Stunde.

Steht Anwesenheit auf **Aus** oder ist für **Home Assistant-Gerät** kein geeignetes Gerät verfügbar, schaltet sich der Bildschirm nach der **Verzögerung bei Berührungsinaktivität** aus. Standardmäßig sind das 30 Sekunden ohne Berührung.

<a id="room-lights"></a>

### Raumbeleuchtung

**Raumbeleuchtung zählt als Anwesenheit** erfordert Panel Assistant 1.1 und die Panel-App 1.1. Die Option ist standardmäßig ausgeschaltet. Sie funktioniert in allen Anwesenheitsmodi, aber nur bei eingeschaltetem automatischem Ruhemodus.

Berücksichtigt werden die Lichter im Bereich des Panels oder die Lichter, die du auswählst. Geht eines davon an, wacht der Bildschirm auf. Bleibt eines eingeschaltet, zählt das als Anwesenheit.

Sind alle Lichter aus und wird niemand erkannt, schaltet sich der Bildschirm nach Ablauf der oben genannten Wartezeit aus.

<a id="home-assistant-entities"></a>

## Entitäten in Home Assistant

Ein Panel mit einem funktionierenden Näherungssensor, den es eingelernt hat, fügt folgende Entitäten hinzu:

- `binary_sensor.<panel>_proximity`: nah oder fern.
- `sensor.<panel>_proximity_level`: von 0 (fern) bis 100 (nah). Ein Sensor, der nur nah oder fern meldet, liefert nur 0 oder 100.

Solange das Panel verbunden ist, zeigen beide Entitäten **Unbekannt** an, wenn nicht genügend Anhaltspunkte vorliegen oder der Sensor nicht ordnungsgemäß funktioniert.

Panel Assistant 1.1 fügt außerdem eine Zahlenentität für die Verzögerung bei Berührungsinaktivität hinzu. Sie ist bei der Erstellung deaktiviert.
