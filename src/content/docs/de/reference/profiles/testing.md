---
title: Profile testen und Fehler beheben
description: Wie du ein Panel-Profil an echter Hardware testest, was du festhalten solltest und wie du bei Problemen den Betrieb wiederherstellst.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Teste ein Profil schrittweise an einem Panel, das du sehen und berühren kannst. Die Validierung prüft nur, ob sich die Datei sicher lesen lässt, nicht, ob sie dein Panel korrekt beschreibt.

<a id="before-activation"></a>

## Vor der Aktivierung

Starte bei Profiltests ein entferntes Panel nicht neu, deinstalliere die Panel-App nicht und flashe das Gerät nicht. Nach einem Neustart eines PIN-gesperrten Panels startet ha-paneld möglicherweise erst, wenn jemand das Panel entsperrt.

1. Öffne die Profilverwaltung für deine Version:
   - **Panel-App 1.0:** die Seite **Profil** des Panels.
   - **Panel Assistant 1.1 mit der Panel-App 1.1:** **Alle Panels** → **Profile**. Wähle das Panel unter **Panel-Werkzeuge** und öffne dann **Wiederherstellung**.
2. Prüfe, ob das aktuelle Profil funktioniert und zu welchem Profil du zurückkehren kannst.
3. Bewahre exakte YAML-Kopien der aktiven und der neuen Revision auf.
4. Prüfe, ob du die [lokale Seite des Panels](/de/home-assistant/connect-a-panel/#open-the-status-page) öffnen kannst und ein normales Dashboard eingerichtet ist.

<a id="staged-test-sequence"></a>

## Schrittweiser Testablauf

<a id="stage-1-identity-and-matching-only"></a>

### Stufe 1 – Nur Identität und Zuordnung

1. Beginne mit Metadaten, Anforderungen und exakten [Zuordnungsregeln](/de/reference/profiles/format/#match-rules). Lass optionale Hardware zunächst weg.
2. Prüfe das YAML, ohne das Profil zu aktivieren.
   - **1.0:** Importiere und validiere das YAML.
   - **1.1:** Wähle das Panel unter **Prüfen auf** und dann **Prüfen**.
3. Prüfe, ob die Regeln auf dein Panel zutreffen und ähnliche Panels ausschließen, besonders solche mit demselben Rockchip-Referenzmodell. Gib jeder weit gefassten Ausweichgruppe eine niedrigere Zweigpriorität und teste, ob die exakte Regel eines anderen Produkts Vorrang vor ihr hat.
4. Speichere das Profil und verwende es dann.
   - **1.0:** Speichere eine inaktive lokale Revision und aktiviere sie dann.
   - **1.1:** Speichere ein eigenständiges Profil und weise es dann dem Testpanel zu. Wenn du Änderungen an einem gemeinsamen Profil speicherst, können dadurch alle Panels aktualisiert werden, die diesem Profil folgen.
5. Prüfe, ob die gewünschte Revision läuft und die Grundfunktionen weiterhin funktionieren.
6. Teste, ob du zum vorherigen Profil zurückkehren kannst.
   - **1.0:** Wähle **Zurückrollen**.
   - **1.1:** Suche das Panel unter **Deine Panels** und wähle sein vorheriges Profil oder **Automatisch**.

In 1.1 ist **Zum letzten funktionierenden Profil zurückkehren** nicht verfügbar, solange dem Panel oder Paneltyp ein Profil zugewiesen ist. Verwende stattdessen Schritt 6.

<a id="stage-2-standard-android-capabilities"></a>

### Stufe 2 – Standardfunktionen von Android

Ergänze Angaben zu Display und Sensoren sowie die üblichen Android-Funktionen. Prüfe Helligkeit, Audio, Navigation, Dashboard, Licht- und Näherungssensoren sowie den Funktionsbericht.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Stufe 3 – Passive Kandidaten und Nachweise durch reinen Lesezugriff

Ergänze mögliche Pfade oder Firmwarevarianten, für die es Belege aus der passiven Diagnose gibt. Vergleiche die Angaben im Profil mit den Ergebnissen zur Laufzeit. Ein in der Firmware gefundener Name reicht als Nachweis nicht aus. Das Panel muss die entsprechende Schnittstelle bereitstellen und ihre Nutzung erlauben.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Stufe 4 – Jeweils eine für Nutzer sichtbare Hardwaresteuerung

Teste pro Revision nur eine LED, eine Taste, ein Relais oder eine Funktion zur Bildschirmsteuerung. Halte einen Wiederherstellungsweg bereit, der ohne die neue Steuerung auskommt.

- **Bildschirm aus:** Prüfe zuerst, ob sich das Panel durch Berührung oder mit einer physischen Taste aufwecken lässt. Das Aufwecken über Home Assistant oder den Näherungssensor allein reicht nicht aus.
- **Tasten und andere Eingaben:** Prüfe den Ereignisknoten, den Typ, den Code und das Verhalten beim Drücken und Loslassen. Prüfe, ob der exklusive Zugriff auf die Eingabe eine wichtige Android-Aktion blockiert. Greife nie allein aufgrund der Ereignisnummer exklusiv auf eine Ein/Aus- oder Navigationseingabe zu.
- **Relais und netzspannungsführende Hardware:** Bleib beim Panel und verwende eine elektrisch sichere Prüflast. Prüfe sowohl das Ausschalten als auch das Einschalten. Schließe aus sysfs-Knoten allein nie darauf, dass ein Relais vorhanden ist.

<a id="stage-5-authority-dependent-behaviour"></a>

### Stufe 5 – Verhalten abhängig von Berechtigungen

Teste einen Zugriffsweg über Root oder einen Helper erst, wenn alle bisherigen Tests erfolgreich waren. Prüfe, ob der Zugriffsweg verfügbar ist. Teste dann einen fehlenden Helper, verweigertes `su`, einen unzugänglichen Knoten und fehlerhaft formatierte Rücklesedaten. In jedem Fall sollte der Vorgang sicher fehlschlagen.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Stufe 6 – Neustart, Upgrade und Wiederherstellung

1. Starte ha-paneld neu, indem du zum vorherigen Profil und wieder zurückwechselst. Starte das Panel nur neu, wenn du direkt am Gerät bist und der Neustart auch sonst sicher ist.
2. Prüfe, ob die ausgewählte Revision wieder aktiv wird, ein Verlust von Berechtigungen gemeldet wird und die lokale Seite des Panels nach einer fehlgeschlagenen Treiberprüfung erreichbar bleibt.
3. Prüfe, ob bei geänderten Fähigkeiten neue Entitäten in Home Assistant hinzukommen und alte entfernt werden.

<a id="what-to-record"></a>

## Was du festhalten solltest

Die Diagnose unter `http://<panel-ip>:8888/diag` liefert Angaben zur Identität, zu den Versionen und zu den Fähigkeiten des Panels.

- Hersteller und Modell des Panels sowie die genaue Zeichenfolge der Android-Produktversion
- Profil-ID, Version, Revision und Inhaltshash
- ha-paneld-Version
- Android-Version und ABI
- tatsächlich verfügbarer Zugriffsweg (Standard-Android, Helper, Hersteller-`su` oder der deklarierte alternative Weg)
- Diagnosebefunde, die die Wahl des Treibers stützen
- beobachtete physische Wirkung und Ergebnis der Wiederherstellung
- getestete Firmwareversionen und wichtige ungetestete Versionen
- alle fehlenden, verweigerten oder nur eingeschränkt verfügbaren Fähigkeiten

Veröffentliche keine Panel-Adressen, Panel-IDs, WLAN-Daten oder MQTT-Zugangsdaten. Lass URLs und Tokens für Home Assistant, Dashboard-Inhalte und private App-Daten weg.

<a id="troubleshooting"></a>

## Fehlerbehebung

<a id="the-panel-is-dark-or-unresponsive"></a>

### Das Panel ist dunkel oder reagiert nicht

Brich die Tests ab. Kehre von einem anderen Gerät aus mit Schritt 6 aus [Stufe 1](#stage-1-identity-and-matching-only) zum letzten funktionierenden Profil zurück. Falls das nicht möglich ist oder der Bildschirm dunkel bleibt, folge der Anleitung [Ein festgefahrenes Panel retten](/de/hardware/guides/rescue-a-stuck-panel/), um die Helligkeit oder die Hintergrundbeleuchtung wiederherzustellen.

Behalte kein Profil, bei dem der Bildschirm dunkel bleiben kann, ohne dass sich das Panel direkt am Gerät aufwecken lässt.

<a id="the-yaml-will-not-import"></a>

### Das YAML lässt sich nicht importieren

Gehe zu der Stelle, die in der Fehlermeldung mit Feldpfad, Zeile und Spalte angegeben ist. Suche nach doppelten Schlüsseln, falschen Einrückungen, unbekannten Feldern, falschen Werttypen, nicht unterstützten Treibern oder Optionen oder einem neueren Schema. Gleiche die Felder mit der [Formatreferenz](/de/reference/profiles/format/) ab.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Laut Validierung braucht das Profil einen neueren Kern oder einen fehlenden Treiber

Aktualisiere ha-paneld auf eine kompatible Version oder entferne, was das Profil nicht braucht. Weder die Installation eines Helpers noch die Gewährung von Root-Zugriff kann einen fehlenden Treiber ergänzen.

<a id="the-profile-does-not-match"></a>

### Das Profil passt nicht zum Panel

Vergleiche den [Fingerabdruck des Entwurfs](/de/reference/profiles/#starting-from-generic) genau mit der Regel. Achte auch auf die Zeichensetzung in der Herstellerangabe und das Format der Produktversion. Korrigiere die eng gefasste Regel, statt einen weit gefassten Chip-Alias hinzuzufügen. Bei einem Gleichstand zwischen zwei mitgelieferten Profilen verwendet das Panel Generic. Korrigiere die Reihenfolge so, dass exakte Regeln Vorrang vor Ausweichregeln haben.

Das Panel wählt lokale Profile oder Community-Profile nie anhand der Zuordnungspriorität aus. Auf einem eigenständigen Panel musst du das Profil selbst aktivieren. Ein verwaltetes Panel folgt dem zugewiesenen Profil oder dem für das Panel geltenden gemeinsamen Standardprofil.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Das Profil ist gültig, aber eine Fähigkeit ist nicht verfügbar

Prüfe die Karte **Fähigkeiten** auf der [Statusseite](/de/home-assistant/connect-a-panel/#open-the-status-page). Möglicherweise fehlt der Knoten in der Firmware, die Android-Sicherheitsfunktion SELinux verweigert der App den Zugriff oder ein privilegierter Zugriffsweg ist nicht verfügbar. Vielleicht fehlt deinem Modell die entsprechende Hardware.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Die Aktivierung meldet „ausstehend“ und die Verbindung zur Seite bricht ab

Ein kurzer Verbindungsabbruch ist normal, während die App neu startet. Verbinde dich erneut und prüfe, ob das neue Profil aktiv oder ausstehend ist oder automatisch zurückgerollt wurde. Prüfe in 1.1 die gemeldete laufende Version. Eine gespeicherte Zuweisung allein bestätigt keine Aktivierung.

<a id="the-candidate-auto-rolled-back"></a>

### Der Kandidat wurde automatisch zurückgerollt

1. Lass die letzte funktionierende Revision aktiv. Prüfe in 1.1, ob eine Zuweisung oder ein gemeinsames Standardprofil die Wiederherstellung übersteuern oder verhindern kann.
2. Exportiere oder behalte das fehlgeschlagene Profil und lies die Aktivierungsdiagnose. Aktiviere nicht immer wieder dieselbe Datei.
3. Beschränke die Änderung auf eine Fähigkeit, prüfe deren Anforderungen und Berechtigungen und teste die Änderung dann als neue Revision.

<a id="a-save-preview-or-activation-is-stale"></a>

### Die Vorschau zum Speichern oder die Aktivierung ist veraltet

- **1.0, beim Speichern:** Validiere das unveränderte YAML erneut und wähle noch einmal **Revision speichern**.
- **1.0, beim Aktivieren:** Aktualisiere den Katalog, vergleiche erneut und aktiviere dann genau die Revision, die du geprüft hast.
- **1.1:** Falls jemand anderes das gemeinsame Profil geändert hat, lade es neu und vergleiche erneut. Um deinen eigenen Entwurf zu behalten, wähle stattdessen **Kopie bearbeiten**.

<a id="the-local-profile-catalogue-is-full"></a>

### Der lokale Profilkatalog ist voll

Exportiere in 1.0 alle Revisionen, die du noch brauchst, und lösche dann auf der Seite **Profil** alte inaktive lokale Revisionen. Aktive und ausstehende Revisionen sowie die letzte funktionierende Revision lassen sich nicht löschen.

Die Panel-App 1.1 entfernt ältere importierte Revisionen eines Profils, sobald eine neuere Revision aus Panel Assistant läuft. Sie behält alle Revisionen, die sie für die Wiederherstellung braucht. **Diese Version löschen…** entfernt nur die Kopie in Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant zeigt weiterhin eine entfernte Entität an

Warte, bis das Panel wieder verbunden ist, bevor du Entitäten manuell löschst.
