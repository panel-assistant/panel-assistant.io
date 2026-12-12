---
title: Profile teilen und beisteuern
description: Wie du ein Community-Profil für Panels sicher zusammenstellst, prüfst und austauschst und welche Voraussetzungen ein Profil erfüllen muss, bevor es mit der Panel-App ausgeliefert werden kann.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

Laufzeitprofile ermöglichen es, Unterstützung für Panels auszutauschen, ohne dass jeder Benutzer ha-paneld kompilieren muss. Dadurch wird nicht jede ausgetauschte Datei zu einem offiziell unterstützten Profil. Halte das Experimentieren in der Community einfach und mache dabei Herkunft, Nachweise und Reifegrad sichtbar.

## Community-Profile und kuratierte Profile

Ein **Community-Profil** wird unabhängig erstellt und ausgetauscht und anschließend bewusst von einem Panel-Administrator installiert. Es kann das vollständige öffentliche Profilschema und den einkompilierten Treiberkatalog nutzen, aber sein Vorhandensein in einem Issue, Forumsbeitrag oder Drittanbieter-Repository bedeutet weder eine Supportzusage noch eine Sicherheitsbestätigung durch das Projekt.

Ein **mitgeliefertes/kuratiertes Profil** wird mit ha-paneld ausgeliefert. Es ist in der installierten App unveränderlich und folgt den Standards des Projekts für Veröffentlichungen, Prüfungen, Tests und Dokumentation. Benutzer können es exportieren oder einen lokalen Fork erstellen, aber lokale Änderungen verändern die mitgelieferte Quelle nicht.

Die Übernahme eines Community-Profils als mitgeliefertes Profil ist eine gesonderte Entscheidung über einen Beitrag. Beliebtheit oder ein gültiges Schema reichen nicht aus; für die Zuordnung, nicht durch Abfragen ermittelbare Hardwarefakten, privilegierte Pfade, die Firmware-Abdeckung und die sichere Einschränkung des Funktionsumfangs sind jeweils prüfbare Nachweise erforderlich.

## Metadaten und Herkunft

Vervollständige die Metadaten des Profils, bevor du es teilst:

- stabile Profil-ID und Version des Profilinhalts;
- für Menschen lesbare Panel-Familie/Modellbezeichnung;
- Autor oder pflegende Organisation;
- Quelle/Homepage, auf der Aktualisierungen und Nachweise zu finden sind;
- optionale Produkt-, Anbieter-, Community- oder Referenzlinks, die mit ihrem Zielhostnamen angezeigt werden;
- eine Lizenz, die die Weiterverbreitung erlaubt;
- Reifegrad wie Entwurf, experimentell oder verifiziert;
- genaue Angaben zu den getesteten Modellen, Android-Builds und Firmware-Versionen;
- wichtige ungetestete Varianten;
- Einschränkungen, reduzierte Fähigkeiten und Hinweise zur Wiederherstellung;
- Quellenangaben für Hardwarefakten, die sich nicht zur Laufzeit durch Abfragen ermitteln lassen.

Verwende `draft` (Entwurf), wenn die Datei hauptsächlich aus Generic oder anhand von Firmware-/Handelsnachweisen erzeugt wurde, `experimental` (experimentell), wenn sie auf Hardware aktiviert wurde, aber wichtige Steuerfunktionen oder Firmware-Varianten noch nicht verifiziert sind, und `verified` (verifiziert) nur dann, wenn das behauptete Verhalten auf der angegebenen Hardware erprobt wurde und Nachweise für Rollback/Wiederherstellung vorliegen. Diese Bezeichnungen beschreiben die Nachweislage, nicht das Vertrauen aufgrund von Codesignierung.

Halte Vermutungen als Einschränkung fest, nicht als vorhandene Fähigkeit. Beispielsweise beweist eine Kernel-Konfiguration, die einen Sensortreiber enthält, nicht, dass der Sensor eingebaut, angeschlossen, über Android verfügbar oder für ha-paneld zugänglich ist.

Profillinks sind Navigationshilfen, keine ausführbare Konfiguration oder Empfehlung. Sie müssen HTTPS verwenden und werden nur geöffnet, wenn der Administrator sie auswählt; ha-paneld ruft von diesen URLs keine entfernten Bilder, Metadaten, Skripte oder Profilaktualisierungen ab. Verwende `metadata.source` für die kanonische Profil-Homepage und `metadata.links` für zusätzliche Produkt-, Anbieter-, Wikipedia-, Repository- oder technische Referenzseiten.

## Was du teilen solltest

Ein nützliches Community-Profilpaket besteht normalerweise nur aus:

1. der exportierten YAML-Revision;
2. einer kurzen README oder einem Beitrag, der die getestete Hardware und Firmware benennt;
3. passiven Diagnosedaten mit geschwärzten sensiblen Angaben;
4. Ergebnissen der stufenweisen Tests aus [Tests und Fehlerbehebung](/de/reference/profiles/testing/);
5. Quellenlinks für nicht offensichtliche Fakten;
6. bekannten Wiederherstellungsschritten und Einschränkungen.

Bette keine APKs, nativen Bibliotheken, Shell-Skripte, Firmware-Blobs, Zugangsdaten oder privaten Diagnosearchive in ein Profil ein. Wenn ein neuer Treiber erforderlich ist, steuere ihn separat zu ha-paneld bei; das Profil kann ihn voraussetzen, sobald die Implementierung in einer veröffentlichten Core-Version verfügbar ist.

## Sicherer Austausch

Prüfe ein Profil als Konfiguration mit Auswirkungen auf die Hardware:

- lies die Zuordnungsregeln und stelle sicher, dass sie dein Produkt identifizieren und nicht nur dessen SoC;
- prüfe jeden Treiber und jede Berechtigungsanforderung;
- prüfe Dateisystem-/Gerätepfade, Paketempfehlungen und IDs der vom Core verwalteten Update-Artefakte;
- überprüfe Autor/Quelle/Lizenz und den vom Herausgeber erhaltenen Datei-Hash;
- Prüfe die Vorschau und Validierung auf dem Zielpanel und vergleiche den Kandidaten mit der aktiven Revision, bevor du ihn speicherst oder zuweist.
- Speichere in der veröffentlichten Version 1.0 auf der Seite **Profil** lokal und aktiviere nur die exakte geprüfte Revision.
- Öffne im kompatiblen Entwicklungsstand von Panel Assistant 1.1 **Alle Panels** → **Profile**. Wähle das Ziel unter **Prüfen auf** und dann **Prüfen**. **Profil speichern** legt den Inhalt in der Bibliothek ab. Speicherst du Änderungen an einem gemeinsamen Profil, können zugewiesene Panels automatisch aktualisiert werden, auch wenn sie erst später wieder online gehen. Verwende für den ersten beaufsichtigten Test ein eigenständiges Profil und weise es ausdrücklich nur einem Panel zu.
- Behalte eine funktionierende Revision zur Wiederherstellung und stelle sicher, dass eine verwaltete Zuweisung oder Standardregel die gewünschte Wiederherstellung zulässt.

Eine vom Autor separat veröffentlichte Signatur kann helfen, die Herkunft festzustellen, aber ha-paneld wertet sie nicht als Berechtigung und sie umgeht weder die Validierung noch Live-Berechtigungsprüfungen oder die Aktivierungsbestätigung. Nicht signiert bedeutet nicht zwangsläufig bösartig, und signiert bedeutet nicht, dass es für deine genaue Hardware geeignet ist.

## Datenschutz und Schwärzung

Bevor du ein Profil oder einen Diagnosebericht öffentlich anhängst, entferne:

- Panel-Namen, Panel-IDs und Raumnamen;
- IP-, MAC- und global routbare IPv6-Adressen;
- WLAN-SSIDs oder Zugangsdaten;
- MQTT-Hostnamen, Benutzernamen und Passwörter;
- URLs, Tokens, Entitätszustände und Dashboard-Inhalte von Home Assistant;
- private Paket-/Anwendungsdaten;
- Seriennummern oder Herstellerkennungen, die einem einzelnen Gerät eindeutig zugeordnet sind, sofern sie nicht zwingend erforderlich sind und bewusst offengelegt werden.

Build-Modell, Build-Gerät, Android-Version, ABI, Produktversion des Herstellers und begrenzte Hardwarepfade sind in der Regel die nützlichen Nachweise für die Zuordnung. Prüfe auch einen bereinigten generierten Bericht, bevor du ihn veröffentlichst.

## Anforderungen an einen Beitrag zur Mitlieferung

Ein Vorschlag zur Mitlieferung eines Profils sollte alle Unterlagen für Community-Profile sowie Folgendes enthalten:

- einen Zuordnungskorpus nach dem Prinzip „exakt vor allgemein“ mit Test-Fixtures für Treffer und knappe Nichttreffer;
- Testabdeckung für das Schema und profilübergreifende Invarianten der Fähigkeiten;
- Nachweise für jeden privilegierten Pfad, jedes ausgewählte, vom Core verwaltete Update-Artefakt und jede nicht durch Laufzeitprüfungen ermittelbare Hardwaretatsache;
- Validierung auf jeder als unterstützt angegebenen Firmware-Familie oder ausdrückliche Angaben zu Varianten/Einschränkungen bei unvollständiger Abdeckung;
- beaufsichtigte Tests der für Benutzer sichtbaren Hardware sowie des Rollbacks und der Wiederherstellung nach dem Ausschalten des Bildschirms;
- eine öffentliche Hardwareseite zu SoC/ABI, Display, Sensoren, LEDs/Relais/Tasten/Funkmodulen, Berechtigungen und Bereitstellungsmethode;
- Aktualisierungen des Verzeichnisses unterstützter Hardware und beider Listen für Panel-Hardware in den Issue-Vorlagen;
- öffentliche Informationen zur Beschaffung/Archivierung der Firmware, sofern diese rechtmäßig weitergegeben werden darf, ohne Firmware-Blobs zum Repository hinzuzufügen;
- Versionshinweise, die Auswirkungen auf die Einrichtung und einen etwaigen Handlungsbedarf bei bestehenden Installationen benennen.

Das Projekt kann ein nützliches Profil als Community-Profil oder auf experimentellem Reifegrad belassen, bis Nachweise an physischer Hardware vorliegen. Konservatives Generic-Verhalten ist der Mitlieferung von Vermutungen vorzuziehen, die gesichert wirken.

## Ein geteiltes Profil pflegen

Halte Releases unveränderlich. Veröffentliche bei Änderungen eine neue Version des Profilinhalts und bewahre alte Dateien/Hashes auf, damit Benutzer eine funktionierende Installation reproduzieren können. Beschreibe Änderungen an Zuordnung, Treibern, Berechtigungen und Standardwerten an hervorgehobener Stelle; reine Metadatenkorrekturen sollten von Revisionen mit Verhaltensänderungen unterscheidbar bleiben.

Teste mit der ältesten als kompatibel angegebenen ha-paneld-Version und validiere nach Änderungen am Core-Schema oder an Treibern erneut. Wenn die Pflege eingestellt wird, gib dies in den Quellmetadaten an und grenze den getesteten Firmware-Bereich ein, statt fortbestehende Kompatibilität anzudeuten.
