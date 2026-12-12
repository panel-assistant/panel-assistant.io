---
title: Architektur der Geräteprofile
description: Wie die Panel-App pro Dienstlaufzeit ein unveränderliches Profil ermittelt, Panels zuordnet und Hardwarewissen von kompilierten Treibern trennt.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Jedes unterstützte Panel hat genau ein maßgebliches Profil. Darin steht, was ha-paneld für diese Hardware gesondert behandelt. Allgemeine Funktionsmodule nutzen das ermittelte Profil, sodass hardwarespezifische Pfade und Besonderheiten zentral hinterlegt sind. Damit lässt sich an einer Stelle nachlesen, was ha-paneld für das jeweilige Panel tut.

Profile sind versionierte YAML-Dokumente, die zur Laufzeit geladen werden. ha-paneld liefert unveränderliche Profile für die vom Projekt betreute Hardware mit. Administratoren können lokale Revisionen einsehen, abspalten, importieren und aktivieren, ohne die Android-App neu zu bauen. Beide Quellen durchlaufen denselben Parser, dieselbe Validierung und Zuordnung und nutzen denselben Katalog kompilierter Treiber. Das zur Laufzeit geladene YAML bündelt die Hardwarekenntnisse zu einem Panel unabhängig vom Veröffentlichungszyklus der App. Die kompilierten Treiber setzen die einzelnen Funktionen um.

Die Anleitung zum Erstellen findest du unter [Laufzeitprofile für Panels](/de/reference/profiles/). Das Dokumentmodell beschreibt [Profilformat und Kompatibilität](/de/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Aufgaben von Profilen und Treibern

Ein Profil beschreibt Hardwaredaten und wählt Mechanismen aus. Ein Treiber setzt einen solchen Mechanismus um.

- **Profil**. Panel-Identität, Regeln für den Gerätefingerabdruck, benannte Strategien für Firmware und Modell, mögliche Funktionen, typisierte Treiberparameter, Metadaten zu Display, Sensoren und SoC, passive Referenzlinks, Update-Empfehlungen und Hinweise zum Zugriff.
- **Treiber**. Kompilierter Code, der eine Android-API, einen Geräteknoten, eine sysfs-Klasse, einen Helper-Befehl oder einen anderen Mechanismus mit begrenztem Umfang prüft oder nutzt.

Diese Trennung dient der Sicherheit und Wartbarkeit. Ein importiertes Profil kann nur Treiber auswählen, die der laufende Kern kennt. Es kann weder ausführbaren Code noch Shell-Befehle, Helper-Verben, native Bibliotheken, ioctl-Nutzdaten oder ein neues Protokoll enthalten. HTTPS-Produkt- und Referenzlinks werden ausschließlich angezeigt. ha-paneld ruft diese Links nie ab und wertet sie nie als Eingabe für die Provisionierung aus. Ein neuer Mechanismus erfordert die übliche Implementierung und Veröffentlichung in ha-paneld. Sobald er im Katalog steht, können weitere Panels ihn in YAML auswählen.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Ein ermitteltes Profil pro Dienstlaufzeit

Der Vordergrunddienst ermittelt das Profil einmal beim Start. Er gibt dasselbe unveränderliche Ergebnis an Sensoren, Hardware-Controller, die HTTP-Oberfläche und die Entitäten von Panel Assistant weiter. Deshalb erfordert ein Profilwechsel einen Neustart des Dienstes. Änderten sich einzelne Felder im laufenden Betrieb, könnten langlebige Controller, evdev-Listener und Home-Assistant-Entitäten unterschiedliche Annahmen über das Panel treffen.

Die panelinterne Aktivierung, wie sie die eigenständige Seite **Profil** der veröffentlichten App 1.0 anbietet, läuft so ab:

1. Nicht vertrauenswürdiges YAML einlesen und prüfen, ohne den Laufzeitzustand zu ändern.
2. Den exakten Hash des Kandidaten, das Ergebnis der Kompatibilitätsprüfung und der Zuordnung, die Risiken und die Unterschiede zur aktiven Revision anzeigen.
3. Eine unveränderliche, inaktive Revision speichern. Speichern und Importieren allein ändern die Auswahl nie.
4. Bei ausdrücklicher Aktivierung die gewünschte exakte Revision und Generation vermerken, die HTTP-Antwort zurückgeben und danach den Dienst neu starten.
5. Jeden Controller anhand dieser Revision ermitteln und erstellen.
6. Die Aktivierung erst dann als erfolgreich markieren, wenn der Start den vorgeschriebenen Prüfpunkt erreicht.
7. Wenn die Auflösung oder der Start fehlschlägt oder der Dienst nicht hochkommt, die letzte als funktionsfähig bekannte Revision auswählen und den Dienst vorsichtig neu starten.

In Schritt 4 kommt die HTTP-Antwort _vor_ dem Neustart. So erfährt der Aufrufer das Ergebnis, bevor die Verbindung abbricht.

Die Panel-App hält die lokale Verwaltung auch bei einem Profilfehler verfügbar. Kann kein installiertes panelspezifisches Profil ausgeführt werden, greift ha-paneld normalerweise auf das mitgelieferte `generic.yaml` zurück. Fehlt auch dieses Profil oder ist es beschädigt, bleibt die lokale Verwaltung über einen Notfallmodus ohne Hardwarefähigkeiten zugänglich.

Im kompatiblen Entwicklungsstand von Panel Assistant 1.1 liegt die verwaltete Profilbibliothek in Home Assistant. **Prüfen** prüft nicht gespeichertes YAML auf einem ausgewählten Panel. **Profil speichern** legt eine Bibliotheksrevision ab und kann die Revision der zugewiesenen Panels aktualisieren. Eine Zuweisung für ein einzelnes Panel hat Vorrang vor einem gemeinsamen Standard für den Gerätetyp. Bei der Übertragung prüft das Panel das Profil weiterhin selbst und aktiviert es mit einem Neustart. Die **Wiederherstellung** ist von der Bibliothek getrennt. Eine zentrale Zuweisung oder Standardregel kann eine Wiederherstellung übersteuern oder verhindern.

<a id="sources-and-immutability"></a>

## Quellen und unveränderliche Revisionen

Mitgelieferte Revisionen liegen im APK und lassen sich weder bearbeiten noch löschen. Beim Bearbeiten entsteht eine vollständige lokale Abspaltung, sodass die lokale Datei nie von verborgenem, veränderlichem Zustand in der mitgelieferten Kopie abhängt. Die mitgelieferten Dateien stehen im ha-paneld-Repository unter [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Das Panel speichert importierte Revisionen anhand der stabilen Profil-ID und des kleingeschriebenen SHA-256-Hashes des exakten YAML-Inhalts. Vorschau-Token binden den panelinternen Import an die zuvor geprüften Bytes. Die Kataloggenerationen des Panels verhindern, dass eine veraltete Aktion nach einer Änderung durch einen anderen Administrator eine andere Revision auswählt.

Das Panel verwendet entweder eine ausdrücklich fixierte Revision oder die automatische Profilauswahl. Das Speichern einer inaktiven Revision auf dem Panel ändert diese Auswahl nicht.

<a id="matching"></a>

## Profilzuordnung

Die automatische Zuordnung hat keine Seiteneffekte. Sie nutzt nur unveränderliche Build-Daten: Android-Build-Modell, Build-Gerät, Produktversionseigenschaft des Herstellers und Android-Build-Anzeige-ID (`ro.build.display.id`, im Profil-YAML als `build_display` abgeglichen). Sie prüft kein sysfs und führt keine privilegierten Befehle aus.

Mitgelieferte exakte Produktkennungen werden vor allgemeinen Regeln für Referenzplattformen wie `px30`, `rk3326`, `rk3566` und `rk3576` ausgewertet, da Geräte unterschiedlicher Hersteller denselben SoC verwenden können. Die Auswahl vergleicht zuerst die höchste Priorität einer passenden Gruppe und dann die Profilpriorität. Bei exaktem Gleichstand fällt sie sicher auf das mitgelieferte Generic-Profil zurück. Ist die Datei nicht verfügbar, greift die Ausweichkonfiguration ohne Hardwarefunktionen. Dank der zweistufigen Reihenfolge kann ein Profil sowohl eine exakte Kennung als auch eine Kompatibilitätsregel mit niedrigerer Priorität enthalten, ohne dass die breitere Regel die exakte Regel eines anderen Produkts verdrängt. Lokale Zuordnungsregeln und solche aus der Community erscheinen nur in der Vorschau und fließen nie in die automatische Auswahl ein. Eine lokale Revision kann die mitgelieferte Erkennung nur durch ausdrückliche Aktivierung übergehen. Nach dem Fixieren behält das Panel genau diese Revision bei, auch wenn später weitere Profile importiert werden.

Die Profilauswahl läuft in dieser Reihenfolge ab.

1. Eine ausdrücklich fixierte Revision verwenden, falls vorhanden.
2. Andernfalls unveränderliche Build-Daten lesen und mitgelieferte Profile sammeln, auf die die exakte Produktkennung oder eine Regel für die Referenzplattform zutrifft.
3. Die Kandidaten zuerst nach der höchsten Priorität einer passenden Gruppe und dann nach der Profilpriorität ordnen.
4. Auf das mitgelieferte `generic.yaml` zurückfallen, wenn nichts passt oder die besten Kandidaten exakt gleichauf liegen.
5. Auf die Ausweichkonfiguration ohne Hardwarefunktionen zurückfallen, wenn das mitgelieferte Generic-Profil fehlt oder ungültig ist.

Bei einem uneindeutigen Ergebnis verwendet das Panel zunächst Generic und nötigenfalls die Ausweichkonfiguration. So muss ha-paneld keine Hardwareeigenschaften erraten.

Benannte, im Kern implementierte Strategien können aus denselben Daten wenige, klar begrenzte Werte ableiten. Eine Produktvariante kann etwa die lokale Modellbezeichnung oder die empfohlene Displaydichte ändern. Das Schema bietet weder allgemeines Scripting noch beliebige Ausdrücke oder bedingte Änderungen am Profil. Profile können eine gemessene Näherungskalibrierung enthalten, darunter Messwerte für den freien Sensor und für Nähe sowie ein validiertes Winkmuster. Die Laufzeit prüft vor der Verwendung weiterhin die tatsächliche Datenquelle.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Laufzeitprüfungen machen Profile robuster

Ein Profil nennt **mögliche Funktionen und Besonderheiten**. Der zuständige Treiber prüft sie weiterhin zur Laufzeit, wenn die Plattform eine zuverlässige Prüfung erlaubt. Das Profil gibt an, wo oder wie gesucht wird. Die Prüfung zeigt, ob die Schnittstelle tatsächlich vorhanden und erreichbar ist.

Einige Angaben lassen sich nicht allgemein ermitteln und bleiben deshalb ausdrücklich im Profil hinterlegt. Dazu gehören das SoC-Modell und die CPU-Kernklasse, ein eigener Knoten für die Tastenbeleuchtung, eine evdev-Tastenzuordnung, firmwareabhängiges Sensorverhalten, die physische Pixeldichte des Bildschirms und die ID eines als funktionsfähig bekannten, vom Kern bereitgestellten Update-Artefakts. URL, Version und Signaturgeber-Hash dieses Artefakts sind fest in den Kern einkompiliert. Beim Teilen eines Profils müssen solche Angaben belegt und auf ihre Kompatibilität geprüft werden.

Das hat folgende Auswirkungen.

- **Generic ist zurückhaltend.** Standard-Android-Sensoren, verfügbare CPU-Governors und andere sichere Schnittstellen können beobachtet werden. Relais, evdev-Tasten, Herstellerfunkmodule, Klimasteuerchips, Update-Artefakte und privilegierte Pfade bleiben außen vor, bis ein geprüftes Profil sie deklariert.
- **Eine Deklaration erteilt keine Berechtigung.** Ein Root-Treiber ist nicht verfügbar, wenn die Laufzeitprüfungen für `su` oder den Helper fehlschlagen.
- **Funktionen richten sich nach dem tatsächlich verfügbaren Zugriff.** Oberfläche und Diagnose unterscheiden zwischen einer Deklaration, tatsächlicher Verfügbarkeit und einem fehlenden Berechtigungsweg.
- **Profile erweitern das Helper-Protokoll nie.** Root- und Helper-Befehle bleiben unabhängig vom YAML kompiliert, authentifiziert, auf eine Positivliste beschränkt und im Umfang begrenzt.

<a id="generic-passive-draft"></a>

## Passiver Generic-Entwurf

Für ein nicht erkanntes Panel lässt sich ein Entwurf exportieren, der nur auf passiv ermittelten Daten beruht. Die Entwurfserstellung liest den unveränderlichen Fingerabdruck und klar begrenzte Android-Daten. Sie darf weder auf Hardware schreiben noch Einstellungen ändern, `su` ausführen, den Helper aufrufen oder auf Verdacht aktive Prüfungen vornehmen.

Der Entwurf enthält absichtlich unbekannte Werte und TODO-Einträge. Er gibt der Community einen sicheren und reproduzierbaren Ausgangspunkt zum Erstellen eines Profils. Dateinamen und Angaben von Händlern reichen als Belege für Hardwarefunktionen nicht aus. Siehe [Mit Generic beginnen](/de/reference/profiles/#mit-generic-beginnen).

<a id="schema-and-compatibility"></a>

## Schema und Kompatibilität

Das laufende System stellt die typisierte Schemabeschreibung und den Treiberkatalog für die Validierung bereit. In der veröffentlichten App 1.0 findest du diese Informationen auf der eigenständigen Seite **Profil**. Im 1.1-Entwicklungseditor liefert das ausgewählte Panel sein Schema und prüft das YAML. Gewöhnliche unbekannte Felder führen zu einem Validierungsfehler. Erforderliche Treiber- und Rezept-IDs müssen im laufenden Kern verfügbar sein, und nur Schema 2 wird als Dokumentformat angenommen. Gespeicherte Schema-1-Revisionen auf dem Panel lassen sich weiterhin erkennen, exportieren und löschen, aber weder aktivieren noch zur Wiederherstellung auswählen.

Die Inhaltsversion eines Profils ist vom Dokumentschema unabhängig. Installierte Profile werden nach einem App-Update erneut validiert. Eine inkompatible lokale Revision kann ein funktionsfähiges aktives Profil nicht ersetzen.

<a id="risks-highlighted-before-import"></a>

## Risikohinweise vor dem Import

Die Validierung trennt Verhalten mit besonders weitreichenden Folgen von gewöhnlichen Metadaten. Die Vorschau weist auf von Root kontrollierte Pfade, Schreibzugriffe für Relais oder GPIO, Lesezugriffe und exklusive Zugriffe auf evdev, Empfehlungen zum Deaktivieren von Paketen, ältere Metadaten zu WebView-Artefakten und lokale Profile hin, die eine mitgelieferte Zuordnung übergehen. Diese Hinweise dienen der Prüfung und erteilen keine Berechtigungen. Die Aktivierung erfordert weiterhin die Bestätigung der exakten Revision. Jeder Treiber erzwingt seine eigene Parameterprüfung und seine Laufzeitprüfungen.

:::note
Die Vertrauensgrenzen zur Laufzeit für den Profilimport, den Root-Helper, `su` und den HTTP-Zugriff im LAN beschreibt das [Sicherheitskonzept](/de/reference/security/).
:::
