---
title: Architektur der Geräteprofile
description: Wie die Panel-App ein Profil auswählt, welche Möglichkeiten und Grenzen ein Profil hat und was passiert, wenn es versagt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wie du ein Profil erstellst, testest oder änderst, erfährst du unter [Laufzeitprofile für Panels](/de/reference/profiles/).

Ein Profil ist eine YAML-Datei mit Angaben zu einem bestimmten Paneltyp. Ein Panel verwendet immer nur ein Profil gleichzeitig. Die App trifft ihre Auswahl in dieser Reihenfolge:

1. Die genaue Profilrevision, die du für das Panel ausgewählt hast. Das ist ein fixiertes Profil.
2. Das mitgelieferte Profil, das am besten zum Panel passt.
3. Die mitgelieferte Datei `generic.yaml`, wenn nichts passt oder die besten Treffer exakt gleichauf liegen.
4. Ein Notfallmodus ohne Hardwarefunktionen, wenn `generic.yaml` fehlt oder ungültig ist. Du kannst das Panel weiterhin lokal verwalten.

Wenn das Panel das falsche Profil verwendet oder ein neues Profil schlecht funktioniert, wähle ein anderes aus:

- **Panel Assistant 1.1 mit der Panel-App 1.1:** Öffne in Home Assistant **Alle Panels** → **Profile**. Suche das Panel unter **Deine Panels** und wähle **Automatisch** oder [ein anderes Profil](/de/reference/profiles/#panel-assistant-11).
- **Panel-App 1.0:** Öffne auf dem Panel die [Seite **Profil**](/de/reference/profiles/#panel-app-10), wähle ein anderes Profil und dann **Aktivieren**. Mit **Zurücksetzen** kehrst du zum vorherigen funktionsfähigen Profil zurück.

<a id="before-you-save-or-activate"></a>

## Vor dem Speichern oder Aktivieren

In Panel Assistant 1.1 zeigt **Prüfen** Validierungsprobleme und Unterschiede zum aktiven Profil des ausgewählten Panels an. Die Funktion warnt nicht vor den folgenden riskanten Einstellungen. Prüfe das YAML vor dem Speichern darauf, denn beim Speichern können auch die Panels aktualisiert werden, die diesem Profil folgen:

- von Root kontrollierte Pfade;
- Schreibzugriffe auf Relais oder GPIO;
- Lesezugriffe und exklusive Zugriffe auf evdev;
- empfohlene Intents zum Deaktivieren von Paketen;
- Metadaten zu älteren WebView-Artefakten;
- ein lokales Profil, das die ID eines mitgelieferten Profils wiederverwendet.

Die Vorschau auf der Seite **Profil** in Version 1.0 weist auf diese Risiken hin.

<a id="profile-versus-driver"></a>

## Aufgaben von Profilen und Treibern

- **Profil**: Enthält die Panel-Identität, Zuordnungsregeln, benannte Strategien, mögliche Funktionen, Treibereinstellungen und [weitere Felder](/de/reference/profiles/format/).
- **Treiber**: In die App integrierter Code, der einen Hardwaremechanismus prüft oder steuert.

Ein Profil kann nur Treiber auswählen, die in der laufenden App bereits vorhanden sind. Es darf weder Code, Skripte, Ausdrücke, bedingte Patches, Shell-Befehle, Helper-Verben, native Bibliotheken, ioctl-Nutzdaten noch ein neues Protokoll enthalten. Ein neuer Mechanismus muss zuerst mit einer neuen App-Version eingeführt werden.

Auf der Seite **Profil** in Version 1.0 meldet **YAML validieren**, wenn der App ein Treiber fehlt. Im Editor von Version 1.1 validiert das ausgewählte Panel das YAML.

Produkt- und Referenzlinks verwenden HTTPS und dienen nur zur Anzeige. Die App ruft sie nie ab.

<a id="activation"></a>

## Aktivierung

Bei einem Profilwechsel startet der Dienst der App neu. Auf der Seite **Profil** in Version 1.0 läuft das so ab:

1. Die App validiert das YAML, ohne den laufenden Betrieb des Panels zu ändern.
2. Sie zeigt den Hash der vorgeschlagenen Revision, die Kompatibilität, das Zuordnungsergebnis, die Risiken und die Unterschiede zur aktiven Revision an.
3. Beim Speichern oder Importieren wird eine inaktive Revision abgelegt, die sich nicht bearbeiten lässt.
4. Wenn du genau diese Revision aktivierst, speichert die App deine Auswahl und startet den Dienst neu.
5. Die App stuft die Aktivierung erst als erfolgreich ein, wenn beim Start der erforderliche Prüfpunkt für die Funktionsfähigkeit erreicht ist.
6. Wenn sich das Profil nicht laden lässt oder der Start fehlschlägt, wählt die App die letzte als funktionsfähig bekannte Revision aus und startet neu.

### Panel Assistant 1.1

Mit der Panel-App 1.1 liegt die Profilbibliothek in Home Assistant:

- **Profil speichern** legt eine Bibliotheksrevision ab und kann die Panels aktualisieren, denen dieses Profil zugewiesen ist.
- Ein für ein einzelnes Panel festgelegtes Profil hat Vorrang vor dem Standardprofil für seinen Typ.
- Das Panel validiert das Profil weiterhin selbst und startet zur Aktivierung neu.
- Die **Wiederherstellung** ist von der Bibliothek getrennt. Eine zentrale Zuweisung oder Standardregel kann eine Wiederherstellung übersteuern oder verhindern.

<a id="sources"></a>

## Quellen

[Mitgelieferte Profile](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sind im APK enthalten und lassen sich weder bearbeiten noch löschen. Beim Bearbeiten entsteht eine lokale Kopie.

Das Panel speichert jede importierte Revision anhand der Profil-ID und des kleingeschriebenen SHA-256-Hashes des exakten YAML-Inhalts. Beim Import auf dem Panel wird nur genau das YAML gespeichert, das du in der Vorschau gesehen hast.

<a id="matching"></a>

## Profilzuordnung

Für die Zuordnung liest die App das Android-Build-Modell, das Build-Gerät, die Produktversion des Herstellers und die Build-Anzeige-ID aus. `ro.build.display.id` heißt im YAML `build_display`. Die Panel-App 1.1 berücksichtigt weitere Angaben wie Board, Hardware und OEM-Marke. Siehe die [vollständige Liste](/de/reference/profiles/format/#match).

Mehrere Boards melden `px30_evb`. Deshalb prüft Version 1.1 zusätzlich die installierten Pakete, bestimmte Systemdateien sowie Größe und Pixeldichte des Bildschirms. Bei der Zuordnung schreibt die App weder auf die Hardware noch führt sie privilegierte Befehle aus.

Exakte Produkttreffer haben Vorrang vor mitgelieferten Ausweichprofilen für Plattformen wie `px30`, `rk3326`, `rk3566` und `rk3576`. Die App vergleicht zuerst die höchste Priorität einer passenden Gruppe und dann die Profilpriorität.

Lokale Profile und Community-Profile musst du aktivieren oder zuweisen. Das Panel lehnt solche Profile ab, wenn ihre Regeln nicht zum Panel passen. In Version 1.1 kann es ein mitgeliefertes Profil für ein anderes Modell akzeptieren. Prüfe deshalb zuerst das Modell. Bei einem fixierten Profil behält das Panel genau die gewählte Revision bei, auch wenn du eine neuere importierst.

Benannte, in die App integrierte Strategien können aus diesen Angaben einige Werte ableiten, etwa die Modellbezeichnung oder die Pixeldichte.

<a id="live-checks"></a>

## Prüfungen zur Laufzeit

Wo Android eine zuverlässige Prüfung ermöglicht, prüft der Treiber, ob die Hardware vorhanden und erreichbar ist.

- **Generic ist zurückhaltend.** Es kann zum Beispiel Standard-Android-Sensoren und verfügbare CPU-Governors nutzen. Relais, evdev-Tasten, herstellerspezifische Funkmodule, Klimasteuerchips und Update-Artefakte bleiben außen vor.
- **Generic kann Root nutzen.** Wenn das Panel das übliche Android-`su` bereitstellt, versucht Generic, es etwa für Screenshots und die Einstellung der CPU-Geschwindigkeit zu nutzen.
- **Ein Profil gewährt keinen Root-Zugriff.** Ein Root-Treiber ist nicht verfügbar, wenn die Laufzeitprüfungen für `su` oder den Helper fehlschlagen.
- **Fehlende Funktionen werden gemeldet.** Oberfläche und Diagnose zeigen, was funktioniert und wo der Zugriff fehlt.

Einige Angaben lassen sich nicht automatisch ermitteln und müssen deshalb aus dem Profil stammen:

- SoC-Modell und CPU-Kernklasse;
- ein eigener Knoten für die Tastenbeleuchtung;
- evdev-Tastenzuordnung;
- firmwareabhängiges Sensorverhalten;
- physische Pixeldichte des Bildschirms in PPI;
- die ID eines als funktionsfähig bekannten Update-Artefakts. Seine URL, seine Version und der Hash des Signaturgebers sind fest in die App integriert.

Ein Profil kann auch Messwerte zur Kalibrierung des Näherungssensors enthalten. Vor der Verwendung prüft die App den Sensor zur Laufzeit.

<a id="generic-passive-draft"></a>

## Passiver Generic-Entwurf

Wenn ein Panel Generic verwendet, kannst du auf der Seite **Profil** in Version 1.0 mit **Geräteentwurf erstellen** ein Ausgangsprofil erzeugen. Dabei schreibt die App weder auf die Hardware noch prüft sie diese aktiv. Sie ändert auch keine Einstellungen, führt `su` nicht aus und ruft den Helper nicht auf.

Unbekannte Werte sind gekennzeichnet. Siehe [Mit Generic beginnen](/de/reference/profiles/#starting-from-generic).

Der Editor von Panel Assistant 1.1 hat keine solche Schaltfläche. Verwende als Ausgangspunkt das [minimale Community-Beispiel](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schema und Kompatibilität

- Nur Schema 2 wird als Format akzeptiert. Gespeicherte Schema-1-Revisionen lassen sich erkennen, exportieren und löschen, aber weder aktivieren noch zum Zurücksetzen verwenden.
- Unbekannte Felder führen zu einem Validierungsfehler. Erforderliche Treiber- und Rezept-IDs müssen in der laufenden App vorhanden sein.
- Nach einem Update validiert die App installierte Profile erneut. Eine inkompatible lokale Revision kann ein funktionsfähiges aktives Profil nicht ersetzen.

Informationen zum Root-, Helper- und Netzwerkzugriff findest du im [Sicherheitskonzept](/de/reference/security/).
