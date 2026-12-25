---
title: Profile teilen und beisteuern
description: Wie du ein Panel-Profil teilst, es vor der Verwendung prüfst und für die Panel-App vorschlägst.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Dein Profil teilen

1. Besorge dir den vollständigen YAML-Text der Version, die du teilen möchtest:
   - Verwende in 1.0 auf der Seite **Profil** die Option **Exportieren**.
   - Öffne das Profil in Panel Assistant 1.1 unter **Alle Panels** → **Profile** und kopiere den gesamten Text.
2. [Fülle die Metadaten aus](#metadata-to-fill-in).
3. Nenne die getestete Hardware und Firmware in einer kurzen README-Datei oder einem Beitrag.
4. Füge die [Ergebnisse deiner stufenweisen Tests](/de/reference/profiles/testing/) und passive Diagnosedaten mit geschwärzten sensiblen Angaben hinzu. Siehe [Was du dokumentieren solltest](/de/reference/profiles/testing/#what-to-record).
5. [Entferne private Angaben](#privacy-and-redaction) aus allen Dateien, bevor du sie veröffentlichst.

Bette keine APKs, nativen Bibliotheken, Shell-Skripte, Firmware-Blobs, Zugangsdaten oder privaten Diagnosearchive in ein Profil ein. Steuere einen neuen Treiber separat zur Panel-App ha-paneld bei. Ein Profil kann ihn voraussetzen, sobald er in einer veröffentlichten Version enthalten ist.

<a id="privacy-and-redaction"></a>

## Datenschutz und Schwärzung

Entferne:

- Panel-Namen, Panel-IDs und Raumnamen;
- IP-Adressen einschließlich öffentlicher IPv6-Adressen sowie MAC-Adressen;
- WLAN-SSIDs oder Zugangsdaten;
- MQTT-Hostnamen, Benutzernamen und Passwörter;
- URLs, Tokens, Entitätszustände und Dashboard-Inhalte von Home Assistant;
- private Paket- oder Anwendungsdaten;
- Seriennummern oder Herstellerkennungen, die einem einzelnen Gerät eindeutig zugeordnet sind, sofern sie nicht zwingend erforderlich sind und bewusst offengelegt werden.

Behalte Build-Modell, Build-Gerät, Android-Version, ABI, Produktversion des Herstellers und Hardwarepfade bei. Sie helfen meist bei der Zuordnung. Prüfe auch einen bereinigten Bericht, bevor du ihn veröffentlichst.

<a id="check-a-profile-before-you-use-it"></a>

## Ein Profil vor der Verwendung prüfen

Die Veröffentlichung eines Profils allein bedeutet nicht, dass das Projekt es unterstützt oder empfiehlt. Eine Signatur belegt nicht, dass es für dein Panel geeignet ist. Ein Reifegrad wie `verified` beschreibt die Testnachweise und sagt nichts über die Vertrauenswürdigkeit einer Signatur aus.

1. Prüfe, ob die [Zuordnungsregeln](/de/reference/profiles/format/#match) dein Produkt identifizieren und nicht nur dessen Chip (SoC).
2. Prüfe die [Treiber](/de/reference/profiles/format/#capabilities-and-compiled-drivers), Berechtigungsanforderungen, Dateisystem- und Gerätepfade, Paketempfehlungen und IDs der vom Core verwalteten Update-Artefakte.
3. Überprüfe Autor, Quelle, Lizenz und den vom Herausgeber angegebenen Datei-Hash.
4. Behalte eine nachweislich funktionierende Revision und stelle sicher, dass eine verwaltete Zuweisung oder Standardregel die Rückkehr zu dieser Revision zulässt.
5. Sieh dir auf dem Zielpanel die Vorschau des Profils an, validiere es und vergleiche es mit der aktiven Revision.
6. Speichere und verwende das Profil wie unten beschrieben. Beim ersten Test muss jemand am Panel sein.

Die [Anleitung für Community-Profile](/de/reference/profiles/community/#trying-a-community-profile-safely) zeigt, wie du die Datei lädst und zur vorherigen Revision zurückkehrst.

**In 1.0:** Speichere das Profil auf der Seite **Profil** lokal und aktiviere nur die genaue Revision, die du geprüft hast.

**In Panel Assistant 1.1 mit der Panel-App 1.1:**

1. Öffne **Alle Panels** → **Profile**, wähle unter **Prüfen auf** das Zielpanel und dann **Prüfen**.
2. Verwende für den ersten Test **Neues Profil** oder **Kopie bearbeiten**. Wenn du Änderungen an einem gemeinsam genutzten Profil speicherst, können die zugewiesenen Panels automatisch aktualisiert werden. Das gilt auch für Offline-Panels, sobald sie wieder online sind.
3. Wähle **Profil speichern** und weise das Profil dann nur diesem einen Panel zu.

<a id="metadata-to-fill-in"></a>

## Auszufüllende Metadaten

- stabile Profil-ID und Version des Profilinhalts;
- verständliche Bezeichnung der Panel-Familie und des Modells;
- Autor oder pflegende Organisation;
- `metadata.source`: die Homepage des Profils;
- `metadata.links`: optionale Produkt-, Hersteller-, Community- oder Referenzseiten;
- eine Lizenz, die die Weiterverbreitung erlaubt;
- Reifegrad gemäß der folgenden Tabelle;
- genaue Angaben zu den getesteten Modellen, Android-Builds und Firmware-Versionen sowie zu wichtigen ungetesteten Varianten;
- Einschränkungen, reduzierter Funktionsumfang und Hinweise zur Wiederherstellung;
- Quellen für Hardwareangaben, die nicht offensichtlich sind oder sich nicht zur Laufzeit abfragen lassen.

Links müssen HTTPS verwenden. Die [Formatreferenz](/de/reference/profiles/format/#metadata-and-requires) listet die genauen Felder auf.

| Reifegrad      | Wann du ihn verwendest                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Die Datei basiert hauptsächlich auf [Generic](/de/reference/profiles/#starting-from-generic) oder auf Angaben aus der Firmware oder dem Handel. |
| `experimental` | Das Profil lief bereits auf Hardware, aber wichtige Steuerfunktionen oder Firmware-Varianten sind noch nicht verifiziert.                       |
| `verified`     | Das angegebene Verhalten wurde auf der genannten Hardware getestet. Nachweise für Rollback und Wiederherstellung liegen vor.                    |

Halte Vermutungen als Einschränkung fest, niemals als vorhandene Fähigkeit.

<a id="propose-a-profile-for-the-panel-app"></a>

## Ein Profil für die Panel-App vorschlagen

Mit ha-paneld ausgelieferte Profile lassen sich in der installierten App nicht bearbeiten. Beliebtheit oder eine gültige Datei reichen nicht aus. Reiche alles ein, was du auch [teilen](#share-your-profile) würdest, und ergänze Folgendes:

- einen Satz von Testdaten zur Zuordnung nach dem Prinzip „exakt vor allgemein“ mit Testfällen für Treffer und knappe Nichttreffer;
- Tests für das Schema und für Bedingungen, die profilübergreifend für die Fähigkeiten gelten müssen;
- Nachweise für jeden privilegierten Pfad, jedes ausgewählte, vom Core verwaltete Update-Artefakt und jede Hardwareangabe, die die App nicht selbst ermitteln kann;
- Nachweise dafür, dass das Profil seinen Funktionsumfang bei Bedarf sicher einschränkt;
- Validierung auf jeder als unterstützt angegebenen Firmware-Familie oder ausdrückliche Angaben zu Varianten oder Einschränkungen bei unvollständiger Abdeckung;
- beaufsichtigte Tests der für Benutzer sichtbaren Hardware, des Rollbacks und des Verhaltens, das sicherstellt, dass der Bildschirm nie leer bleibt;
- eine öffentliche Hardwareseite zu SoC/ABI, Display, Sensoren, LEDs, Relais, Tasten, Funkmodulen, Berechtigungen und Bereitstellungsmethode;
- Aktualisierungen des Verzeichnisses unterstützter Hardware und beider Listen für Panel-Hardware in den Issue-Vorlagen;
- öffentliche Angaben zum Download oder zur Archivierung der Firmware, sofern sie rechtmäßig weitergegeben werden darf, aber keine Firmware-Blobs;
- Versionshinweise, die Auswirkungen auf die Einrichtung und etwaigen Handlungsbedarf bei bestehenden Installationen benennen.

Ein Profil kann auf dem Reifegrad `draft` oder `experimental` bleiben, bis Nachweise von physischer Hardware vorliegen.

<a id="maintain-a-shared-profile"></a>

## Ein geteiltes Profil pflegen

- Veröffentliche jede Änderung unter einer [neuen Version des Profilinhalts](/de/reference/profiles/format/#identity-and-versions). Ändere niemals eine bereits veröffentlichte Version.
- Bewahre alte Dateien und Hashes auf.
- Weise an hervorgehobener Stelle auf Änderungen an Zuordnung, Treibern, Berechtigungen und Standardwerten hin. Unterscheide reine Metadatenkorrekturen klar von Verhaltensänderungen.
- Teste mit der ältesten als kompatibel angegebenen ha-paneld-Version und erneut nach Änderungen am Core-Schema oder an Treibern.
- Wenn du die Pflege einstellst, gib dies in den Quellmetadaten an und grenze den Bereich der getesteten Firmware-Versionen ein.
