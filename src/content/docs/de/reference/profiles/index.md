---
title: Laufzeitprofile für Panels
description: So schreibst, testest und aktivierst du ein Profil für ein Modell eines Android-Wandpanels.
sidebar:
  label: Übersicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ein Profil ist eine YAML-Textdatei. Es gibt der Panel-App ha-paneld vor, wie sie ein Panelmodell erkennt und welche integrierten Treiber sie verwenden darf.

- **Panel Assistant 1.1 mit der Panel-App 1.1:** [Verwende den Profileditor in Home Assistant](#panel-assistant-11).
- **Panel-App 1.0:** [Verwende die Seite „Profil“ des Panels](#panel-app-10).

Um die Version deiner Panel-App zu sehen, öffne `http://<panel-ip>:8888/diag` und lies die Zeile `ha-paneld`.

Lies zuerst die [Testcheckliste](/de/reference/profiles/testing/). Bei jedem Hardware- oder Pakettest muss jemand am Panel sein.

## Panel Assistant 1.1

1. Öffne in Home Assistant **Alle Panels** → **Profile**.
2. Beginne mit deinem Profil. Überschreibe beim Einfügen nicht das Profil, das beim Öffnen der Seite angezeigt wird. Es könnte in Gebrauch sein.
   - **Neues Profil:** Wähle **Neues Profil** und ersetze den vorgegebenen Text durch dein YAML oder ein [Beispiel](#examples).
   - **Bestehendes Profil ändern:** Öffne es, wähle **Kopie bearbeiten** und ändere dann die Kopie. Die zu ändernde Einstellung findest du in der [Formatreferenz](/de/reference/profiles/format/#fields).
3. Wähle unter **Prüfen auf** das Panel und dann **Prüfen**. Sieh dir die Validierung und den Vergleich an. Noch ändert sich nichts.
4. Wenn du eine Änderung an einem gemeinsamen Profil speicherst, können alle zugewiesenen Panels aktualisiert werden. Das gilt auch für Panels, die offline sind, sobald sie sich wieder verbinden.

   Wähle **Profil speichern**, um es in Home Assistant abzulegen. Damit ein Panel ein neues oder kopiertes Profil verwendet, musst du es ihm zuerst zuweisen.

5. Teste dein neues oder kopiertes Profil über die Schaltfläche **Auf … ausprobieren** mit dem Namen des Panels, während jemand am Panel ist.
6. Prüfe die aktive Revision und die Funktionen, sobald die App wieder erreichbar ist.

Um zurückzuwechseln, suche das Panel unter **Deine Panels** und wähle **Automatisch** oder das zuvor verwendete Profil. Unter **Wiederherstellung** bleibt **Zum letzten funktionierenden Profil zurückkehren** deaktiviert, solange dem Panel ein von dir ausgewähltes Profil zugewiesen ist.

## Panel-App 1.0

1. Öffne die Geräteseite des Panels in Home Assistant, wähle **Besuchen** und öffne dann **Profil**. Oder verwende den vom Panel gemeldeten HTTP-Port, standardmäßig `http://<panel-ip>:8888/profiles`.
2. Wenn ha-paneld das Panel erkennt, wähle **Exportieren**, um das aktive Profil zu sichern, und dann **Fork erstellen**, um eine bearbeitbare Kopie anzulegen. Verwendet das Panel **Generic**, folge der Anleitung [Mit Generic beginnen](#starting-from-generic).
3. Ergänze anhand der [Formatreferenz](/de/reference/profiles/format/) eine stabile kleingeschriebene ID, eine Version sowie Angaben zu Herkunft und Kompatibilität. Beginne mit exakten [Zuordnungsregeln](#matching).
4. Wähle **Importieren** und **YAML validieren**, um eine Vorschau zu sehen. Prüfe die bei der Validierung gemeldeten Probleme, die Risikohinweise und die Unterschiede zum aktiven Profil, einschließlich Zuordnungsregeln, Treibern und Hardwarepfaden.
5. Wähle **Revision speichern**. Die gespeicherte Revision bleibt inaktiv und lässt sich nicht bearbeiten.
6. Wenn jemand am Panel ist, wähle **Aktivieren** und bestätige die genaue Revision. Die Panel-App startet neu.
7. Prüfe die aktive Revision, die Funktionen und die Entitäten in Home Assistant und teste dann **Zurückrollen**. Schlägt die Aktivierung fehl, kann das Panel zur letzten funktionierenden Revision zurückkehren.

<a id="starting-from-generic"></a>

## Mit Generic beginnen

`Generic` ist das Ausweichprofil für Panels, die ha-paneld nicht erkennt. Es verwendet normale Android-Prüfungen und sichere Hardwareabfragen. Es setzt keine herstellerspezifische Hardware wie Relais, Tasten oder Funkmodule voraus.

1. Wähle in Version 1.0 auf der Seite **Profil** die Schaltfläche **Profilentwurf fürs Gerät erstellen**. Der Entwurf erfasst den Fingerabdruck des Panels und kennzeichnet unbekannte Werte.
2. Der Entwurf öffnet sich schreibgeschützt. Wähle **Entwurf zum Bearbeiten kopieren**.
3. Ergänze eine ID mit einem Präfix für den Autor oder die Organisation, etwa `org.example.wallpanel-x1`. Gib Version, Autor, Quelle, Lizenz, Reifegrad, den Bereich der getesteten Firmwareversionen und bekannte Einschränkungen an.
4. Verwende für die [Zuordnung](/de/reference/profiles/format/#match-rules) das genaue Herstellermodell oder die genaue Produktversion. Vermeide Chipnamen wie `px30`, `rk3326`, `rk3566` oder `rk3576`, die auch völlig andere Panels verwenden können.
5. Lass unbekannte Hardware weg oder kennzeichne sie als unbekannt. Ein Dateiname, ein Verkaufsangebot oder ein Kerneltreiber beweist nicht, dass die Hardware vorhanden ist.
6. Ergänze jeweils eine Funktion mit Nachweisen aus den [Teststufen](/de/reference/profiles/testing/#staged-test-sequence). Durchlaufe für jede Funktion die Schritte 4 bis 7 unter [Panel-App 1.0](#panel-app-10), bevor du die nächste hinzufügst.

Entferne vor dem Teilen eines Entwurfs oder Berichts Panelnamen, Adressen, Angaben zu Home Assistant, Zugangsdaten und Dashboard-Inhalte. Siehe [Datenschutz und Schwärzung](/de/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Beispiele

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) ist ein Ausgangspunkt für ein fiktives Panel. Ändere vor der Prüfung ID, Herkunft, Fingerabdruck, getestete Firmware und Einschränkungen.
- [Mitgelieferte Profile](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sind vollständige Beispiele. Kopiere ihre privilegierten Treiber oder Update-Artefakte nicht ohne Hardwarenachweise.
- [Community-Profile](/de/reference/profiles/community/) sind Dateien, die du selbst importierst. Auf der Seite erfährst du, was du vor der Verwendung prüfen solltest.

<a id="what-a-profile-can-do"></a>

## Was ein Profil tun kann

Ein Profil kann Zuordnungsregeln, Hardwaredaten, Firmwarevarianten, Displayempfehlungen und Parameter für bereits in ha-paneld enthaltene Treiber festlegen.

Ein Profil kann weder ausführbaren Code noch Shell-Befehle, Befehle für den Hilfsdaemon, Kernel-ioctls, native Bibliotheken oder neue Hardwareprotokolle hinzufügen.

Ein Profil gewährt keinen Root-Zugriff und installiert keinen Root-Helper. Ein privilegierter Treiber ist nur verfügbar, wenn der erforderliche Zugriff auf dem laufenden Panel funktioniert.

Roote ein Panel nicht allein wegen der Anforderungen eines Profils. Dashboards, Kopplung und normale Android-Steuerungen funktionieren ohne [Root-Zugriff](/de/hardware/guides/root-access/).

<a id="matching"></a>

## Zuordnung

Eine falsche Zuordnung kann zur Auswahl eines ungeeigneten Treibers führen. Verwende die genaueste mögliche Regel:

1. ein für das Produkt eindeutiges Herstellermodell oder einen eindeutigen Codenamen;
2. ein exaktes Produktversionsformat oder ein eng verankertes Präfix;
3. eine Kombination unabhängiger Build-Felder;
4. einen allgemeinen Chip- oder Referenzplattformnamen nur als bewusst gewählte Ausweichlösung.

Gib jeder exakten Gruppe eine höhere Priorität als ihrer allgemeineren Ausweichgruppe. Zuerst wird die Gruppenpriorität verglichen, dann die Profilpriorität. Bei Gleichstand zwischen mitgelieferten Profilen wird Generic verwendet.

Das Panel wählt nie automatisch ein importiertes Profil oder ein Community-Profil aus. Auf einem eigenständigen Panel aktivierst du es selbst. Ein verwaltetes Panel verwendet das ihm zugewiesene Profil oder das gemeinsame Standardprofil, das für dieses Panel gilt.

<a id="profile-states-on-the-panel"></a>

## Profilzustände auf dem Panel

| Zustand                             | Bedeutung                                                                                                        |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Mitgeliefert**                    | Mit ha-paneld ausgeliefert und schreibgeschützt. Du kannst es exportieren oder einen Fork erstellen.             |
| **Lokale inaktive Revision**        | Auf diesem Panel gespeichert, aber nicht in Gebrauch.                                                            |
| **Ausstehend**                      | Zur Aktivierung angenommen, während der Dienst neu startet.                                                      |
| **Aktiv**                           | Vom Panel verwendet.                                                                                             |
| **Letzte funktionierende Revision** | Die zuvor verwendete, bewährte Revision bleibt für die Wiederherstellung und das manuelle Zurückrollen erhalten. |
| **Automatisch zurückgerollt**       | Nach fehlgeschlagener Aktivierung wurde diese Revision durch die letzte funktionierende Revision ersetzt.        |

Mit **Automatik verwenden** wechselt ein Panel mit fest zugewiesenem Profil beim nächsten kontrollierten Neustart zurück zur automatischen Zuordnung mitgelieferter Profile.

Entferne eine aktive oder letzte funktionierende Revision erst, wenn ein anderer gültiger Wiederherstellungsweg vorhanden ist.

<a id="updating-an-installed-profile"></a>

## Ein installiertes Profil aktualisieren

1. Erhöhe die Profilversion, wenn sich die Erkenntnisse zur Hardware oder das Verhalten ändern.
2. Vergleiche das Update vor dem Speichern mit der aktiven Revision und lies den Kompatibilitätsbericht. In Panel Assistant 1.1 können beim Speichern eines gemeinsamen Profils die zugewiesenen Panels automatisch aktualisiert werden.
3. Wiederhole die betreffenden [Teststufen](/de/reference/profiles/testing/#staged-test-sequence) auch bei kleinen Änderungen an folgenden Punkten:
   - Zuordnung, privilegierte Treiber oder Pfade;
   - Firmwarevarianten, Pakete, Rezepte oder Update-Artefakte.

ha-paneld prüft installierte Profile nach einem App-Update erneut. Ein Profil kann nicht aktiv werden, wenn es eine neuere App, einen nicht verfügbaren Treiber oder ein nicht unterstütztes Schema benötigt.
