---
title: Laufzeitprofile für Panels
description: Wie Panel-Profile ein Android-Wandpanelmodell beschreiben und wie du sie schreibst, testest und aktivierst.
sidebar:
  label: Übersicht
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Panel-Profile beschreiben die Besonderheiten eines Android-Wandpanelmodells: wie ha-paneld es erkennt, welche kompilierten Hardwaretreiber es nutzen darf, bekannte Display- und Sensoreigenschaften und firmwareabhängige Varianten. Profile sind menschenlesbare YAML-Dateien. Sie lassen sich in einer laufenden ha-paneld-Installation prüfen, exportieren, bearbeiten, importieren und aktivieren, ohne die Android-App neu zu bauen.

Diese Seite ist die praktische Anleitung zum Erstellen. Die [Format- und Kompatibilitätsreferenz](/de/reference/profiles/format/) beschreibt das Dokumentmodell. Lies vor dem Aktivieren von Hardwaresteuerungen [Tests und Fehlerbehebung](/de/reference/profiles/testing/) und vor dem Veröffentlichen eines Profils die [Anleitung zum Teilen und Beitragen](/de/reference/profiles/sharing/). Außerdem gibt es einen klar getrennten Katalog von [Community-Profilen](/de/reference/profiles/community/); diese Dateien werden manuell importiert und sind keine mitgelieferte Unterstützung.

Die mit der App ausgelieferten Profile liegen im ha-paneld-Repository unter [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Die Profilseite des Panels in Version 1.0 zeigt das YAML einer mitgelieferten Revision im Editor, mit Prüfhinweisen zu Empfehlungen für Paketdeaktivierung, Root-Pfaden und WebView-Artefaktmetadaten sowie darunter den beobachteten Gerätedaten](/screenshots/ui-profile-dark.png)

## Was ein Profil tun kann

Ein Profil kann aus bereits von ha-paneld bereitgestellten Treibern und Transformationen auswählen und deren typisierte Parameter liefern. Es kann Hardwaredaten, Zuordnungsregeln, Firmwarevarianten, Displayempfehlungen, mögliche Funktionen und die auf dem Panel möglicherweise nützliche Android-Berechtigungsstufe beschreiben.

Ein Profil kann keinen ausführbaren Code, keine Shell-Befehle, Helper-Daemon-Verben, Kernel-ioctls, nativen Bibliotheken oder neuen Hardwareprotokolle hinzufügen. Benötigt ein Panel einen Mechanismus, den Profileditor oder Formatreferenz nicht aufführen, muss dieser zuerst in ha-paneld selbst implementiert und geprüft werden. Diese Grenze hält ausgetauschte YAML-Dateien prüfbar und verhindert, dass ein Profil zu einem beliebigen Root-Skript wird.

Profile erteilen auch keine Berechtigungen. Ein privilegierter Treiber bleibt nicht verfügbar, solange sein erforderlicher tatsächlicher Zugangsweg nicht erfolgreich ist. Siehe [Berechtigungen: Standard-Android und privilegierte Wege](#berechtigungen-standard-android-und-privilegierte-wege).

## Schnellstart ohne Entwicklungsumgebung

Du brauchst nur eine profilfähige ha-paneld-Installation und einen Webbrowser. Android Studio, Gradle, das Android SDK oder ein Repository-Checkout sind nicht erforderlich.

**Veröffentlichte Panel-App 1.0:** Verwende die eigenständige Seite **Profil** des Panels.

1. Öffne die Geräteseite des Panels in Home Assistant, wähle **Besuchen** und öffne dann **Profil**. Verwende bei einer direkten Verbindung den vom Panel gemeldeten HTTP-Port (`http://<panel-ip>:8888/profiles` beim Standardport).
2. Wenn ha-paneld das Panel bereits erkennt, bewahre mit **Exportieren** die genaue aktive Profilrevision auf. Mitgelieferte Profile sind unveränderlich. **Fork erstellen** legt eine eigenständige lokale Kopie zur Bearbeitung an.
3. Wenn das Panel **Generic** verwendet, wähle **Profilentwurf fürs Gerät erstellen**. Der Entwurf enthält den Fingerabdruck des Panels und ausdrücklich unbekannte oder als TODO markierte Werte. Er errät keine Hardware mit privilegiertem Zugriff und führt keine aktive Prüfung aus.
4. Gib dem Profil eine stabile kleingeschriebene ID und eine Version, vervollständige Herkunfts- und Kompatibilitätsmetadaten und beginne mit exakten Zuordnungsregeln. Nutze das [Beispiel unten](#beispiele) und die [Formatreferenz](/de/reference/profiles/format/).
5. Wähle **Importieren** und **YAML validieren**, um eine Vorschau des Kandidaten zu erhalten. Prüfe Gerätefingerabdruck, Treiber und Hardwarepfade, Änderungen an Home-Assistant-Entitäten und die erforderlichen Berechtigungen.
6. Wähle **Revision speichern**, um eine unveränderliche, inaktive lokale Revision anzulegen.
7. Folge der [Testcheckliste](/de/reference/profiles/testing/). Bei Änderungen an Bildschirm, Eingaben, LEDs, Relais, Paketen oder anderen privilegierten Funktionen muss jemand vor Ort sein. **Aktivieren** verlangt die Bestätigung der genauen Revision und startet die Panel-App neu.
8. Prüfe nach dem Neustart die erwartete aktive Revision, die Fähigkeiten und Home-Assistant-Entitäten und teste <span lang="en">**Rollback**</span>. Schlägt die Aktivierung fehl, kann das Panel zur letzten funktionierenden Revision zurückkehren.

**Entwicklungsbuilds von Panel Assistant 1.1 mit kompatibler Panel-App:** Öffne in Home Assistant **Alle Panels** → **Profile**. In älteren Integrationen zeigt die kompatible Panel-App 1.1 auf der eingebetteten Seite einen Hinweis zum weiteren Vorgehen.

1. Füge das YAML in den Editor ein. Wähle das Zielpanel unter **Prüfen auf** und dann **Prüfen**. Sieh dir vor dem Speichern die Validierung und den Vergleich des Panels an. Die Prüfung lässt die Bibliothek und das laufende Panel unverändert.
2. Wähle **Profil speichern**, um die Revision in Home Assistant abzulegen. Ein neues eigenständiges Profil muss einem Panel zugewiesen werden, bevor dieses es verwendet. Speicherst du Änderungen an einem gemeinsamen Profil, können zugewiesene Panels automatisch aktualisiert werden, auch wenn sie erst später wieder online gehen.
3. Teste ein eigenständiges Profil mit **Auf … ausprobieren** (mit dem Namen des ausgewählten Panels), während jemand vor Ort ist. Prüfe die laufende Revision und die Fähigkeiten, sobald die App wieder erreichbar ist. Wähle das Panel unter **Panel-Werkzeuge** und öffne **Wiederherstellung**, um die verfügbaren Aktionen zu prüfen. Eine zentrale Zuweisung oder Standardregel kann die Wiederherstellung übersteuern oder verhindern.

Bewahre das exportierte YAML als austauschbare Quelle zusammen mit seinem Herkunftsnachweis und den Ergebnissen der schrittweisen Hardwaretests auf.

## Beispiele

Das Beispiel [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) verwendet das öffentliche Profilschema. Es ist Lehrmaterial und keine Aussage darüber, dass die fiktive Hardware existiert. Es ist ein vorsichtiger Ausgangspunkt mit Standard-Android und aktiviert weder Herstellerprotokolle noch Root-/Helper-Pfade, Relais, evdev-Eingaben, Update-Artefakte, Paketsollzustände oder Bereitstellungsrezepte.

Ändere ID, Herkunft, exakten Gerätefingerabdruck, getestete Firmware und Einschränkungen, bevor du das Beispiel auf einem echten Panel prüfst. Speichere es für Tests als inaktive Revision auf der Seite **Profil** in 1.0 oder als eigenständiges Profil im 1.1-Entwicklungseditor **Profile**. Eine passende Geräteidentität allein weist kein Community-Profil zu.

Exportiere für vollständige Produktionsbeispiele eines der unveränderlichen mitgelieferten Profile aus einem laufenden Panel oder lies die [mitgelieferten YAML-Dateien](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Diese Profile nutzen dasselbe Schema, können aber privilegierte kompilierte Treiber und vom Kern verwaltete Artefakte auswählen, die ohne Hardwarenachweise nicht kopiert werden sollten.

## Der Profillebenszyklus

ha-paneld behandelt Profilinhalte als unveränderliche Revisionen statt als direkt bearbeitbares Einstellungsobjekt. Der folgende Ablauf beschreibt den panelinternen Katalog und den Zustand beim Start, einschließlich des eigenständigen Workflows der veröffentlichten Version 1.0.

- **Mitgeliefert**: Mit ha-paneld ausgeliefert und unveränderlich. Ein mitgeliefertes Profil kann exportiert oder abgespalten werden.
- **Lokale inaktive Revision**: Auf diesem Panel importiert oder erstellt, validiert und gespeichert, aber nicht von laufenden Steuerungen verwendet.
- **Ausstehend**: Die genaue Revision wurde zur Aktivierung angenommen und der Dienst startet neu.
- **Aktiv**: Die Revision, mit der die aktuellen Sensoren, Hardwaresteuerungen, das Funktionsmodell der Oberfläche und die Home Assistant-Erkennung aufgebaut wurden.
- **Letzte funktionierende Revision**: Die vorherige bewährte Auswahl, die nach erfolgreichem Start einer neuen Revision für Wiederherstellung und manuelles Zurückrollen aufbewahrt wird.
- **Automatisch zurückgerollt**: Ein Kandidat, dessen Aktivierung fehlschlug und der automatisch durch die letzte funktionierende Revision ersetzt wurde.

Beim Speichern wird eine unveränderliche Revision an genau den YAML-Inhalt ihrer Validierungsvorschau gebunden. Aktivierung und Löschung prüfen außerdem die Kataloggeneration; wenn ein anderer Browser oder Administrator den Katalog geändert hat, werden diese veralteten Vorgänge abgelehnt. Aktualisiere die Seite und vergleiche erneut, bevor du auf Grundlage des neuen Zustands handelst.

Das Löschen einer inaktiven lokalen Revision ändert das aktive Panel nicht. Eine aktive oder letzte funktionierende Revision darf erst entfernt werden, wenn ein anderer gültiger Wiederherstellungsweg existiert.

**Automatik verwenden** führt ein festgelegtes Panel beim nächsten kontrollierten Neustart zur Fingerabdruckzuordnung mitgelieferter Profile zurück. Importierte und Community-Revisionen nehmen nie an dieser automatischen Auswahl teil; sie bleiben nur für die ausdrückliche festgelegte Aktivierung verfügbar.

## Mit Generic beginnen

`Generic` ist der vorsichtige Fallback für ein unbekanntes Panel. Er verwendet normale Android-Funktionsprüfungen und sichere Laufzeitprüfungen, erfindet aber bewusst keine Herstellerhardware, evdev-Tasten, Relais, Funkmodule, Klimachips, Update-Artefakte oder Paketaktionen.

Damit ist Generic der richtige Ausgangspunkt für Community-Profile:

1. Wähle in der veröffentlichten App 1.0 auf **Profil** die Aktion **Profilentwurf fürs Gerät erstellen**. Der Entwurf erfasst die für ha-paneld verfügbaren exakten Angaben zu Build-Modell, Build-Gerät und Produktversion sowie ausgewählte passive Beobachtungen. Prüfe vor dem Teilen den separaten passiven Bericht, dessen Umfang begrenzt ist und aus dem sensible Angaben entfernt wurden.
2. Bereinige und prüfe ihn vor dem Teilen. Der erzeugte Bericht ist für Support gedacht, aber der Autor bleibt dafür verantwortlich, Panelnamen, Adressen, Home Assistant-Details, Zugangsdaten und Dashboard-Inhalte zu entfernen.
3. Ergänze zuerst Identität und Herkunft. Nutze eine stabile kleingeschriebene ID mit Autoren-/Organisationspräfix, etwa `org.example.wallpanel-x1`, sowie eine anfängliche Profilversion, Angaben zu Autor/Quelle/Lizenz, einen Reifegrad, den getesteten Firmwarebereich und bekannte Einschränkungen.
4. Ergänze enge, exakte Fingerabdruckregeln. Ein Herstellermodell oder Produktversionspräfix ist meist sicherer als ein breiter SoC-Alias wie `px30`, `rk3326`, `rk3566` oder `rk3576`, den auch andere Panels verwenden können.
5. Lass unbekannte Funktionsabschnitte weg oder kennzeichne sie ausdrücklich als unbekannt. Ein Dateiname, Verkaufsangebot oder in die Firmware einkompilierter Kerneltreiber beweist weder vorhandene Hardware noch deren Erreichbarkeit aus einer Android-App.
6. Ergänze jeweils eine durch Nachweise belegte Funktion, validiere, vergleiche und teste sie, bevor du fortfährst.

Der Entwurf ist absichtlich rein lesend und passiv. Mache aus erkundenden Shell-Befehlen oder einmaligen Root-Experimenten keine Profilfelder. Wenn eine neue aktive Prüfung oder ein Treiber tatsächlich erforderlich ist, schlage sie als begrenzte ha-paneld-Implementierung mit eigener Validierung und eigenen Tests vor.

## Ein Panel sicher zuordnen

Die Zuordnung ist eine Sicherheitsentscheidung, nicht nur eine Komfortfunktion. Eine falsche Zuordnung kann einen ungeeigneten Treiber auswählen oder Funktionen beanspruchen, die zu einem anderen Produkt mit derselben Referenzplatine gehören.

Bevorzuge genaue Produktidentität in dieser Reihenfolge:

1. ein für das Produkt eindeutiges Herstellermodell oder einen Geräte-Codenamen;
2. ein exaktes Produktversionsformat oder einen eng verankerten Präfix;
3. eine Kombination unabhängiger Build-Felder;
4. einen breiten SoC-/Referenzplattform-Alias nur als bewussten Kompatibilitätsfallback.

Weise jeder exakten Gruppe eine höhere Zweigpriorität als ihrem breiten Fallback zu. ha-paneld vergleicht zuerst die Priorität der passenden Gruppe und dann die Profilpriorität; ein exakter Gleichstand mitgelieferter Profile führt sicher zu Generic. Prioritäten bilden eine bewusste Zweigreihenfolge ab, ersetzen aber keinen engen Fingerabdruck.

Community- und importierte Revisionen nehmen selbst bei exakter Geräteübereinstimmung nicht an der panelinternen automatischen Auswahl teil. Die Übereinstimmung hilft bei der Beurteilung der Datei. Im eigenständigen Ablauf legt nur eine ausdrückliche Aktivierung die exakte lokale Revision und ihren Hash fest. Ein verwaltetes Panel folgt dem zugewiesenen Bibliotheksprofil oder dem geltenden gemeinsamen Standard.

Nutze ein benanntes, vom Kern verwaltetes Strategiefeld für einen unterstützten Unterschied innerhalb einer Hardwarefamilie, etwa eine Produktbezeichnung oder Dichteregel. Das Format enthält keine allgemeine Ausdruckssprache oder beliebige Variantenpatches. Näherungsskalierung, Polarität und binäres Verhalten gegenüber Entfernungsmesswerten sind bewusst keine Profilstrategien. Ein Profil kann in `sensors.proximity_calibration` gemessene Kalibrierungswerte mitführen, die Laufzeit prüft jedoch die tatsächliche Sensorquelle. Nutze getrennte Profile, wenn die verfügbaren benannten Strategien einen echten Unterschied bei Erfassung, Treiber, Berechtigungsgrenze oder Wiederherstellung nicht beschreiben können.

## Berechtigungen: Standard-Android und privilegierte Wege

Profile beschreiben mögliche Mechanismen; tatsächliche Prüfungen entscheiden, ob das laufende Panel sie nutzen kann.

### Standard-Android

Beginne hier. Dashboard-Darstellung, Panel Assistant-Kopplung und normale Android-Sensoren, Helligkeit, Audio, Navigation und die lokale Weboberfläche benötigen kein Root. Ein neues Profil sollte seine Identität und sein Standard-Android-Verhalten belegen, bevor es einen privilegierten Treiber ergänzt.

### Hersteller-Root oder der ha-paneld-Helper

Ein kompilierter Treiber kann einen funktionierenden Hersteller-`su`-Weg oder den separat installierten Root-Helper von ha-paneld erfordern. Die Deklaration dieser Anforderung schafft den Weg nicht, installiert den Helper nicht und erweitert seine Positivliste nicht. Der Helper akzeptiert nur kompilierte, begrenzte Befehle und authentifiziert seine Gegenstelle; ein Profil liefert validierte Parameter für diese Befehle, niemals Befehlstext.

Empfiehl nicht, ein ohne Root geliefertes Gerät nur für ein Profil zu rooten. Dokumentiere den eingeschränkten Funktionsumfang ehrlich. Die Hardwareseite erklärt [Root-Zugriff](/de/hardware/guides/root-access/).

## Ein installiertes Profil aktualisieren

Profilinhaltsversionen und Dokumentschemaversionen lösen unterschiedliche Probleme. Erhöhe die Profilversion, wenn sich Hardwarewissen oder Verhalten ändern. Die Schemaversion ändert sich nur, wenn ha-paneld die Dokumentsprache ändert.

Vergleiche ein Update vor dem Speichern mit der aktiven Revision und lies den Kompatibilitätsbericht. Prüfe Änderungen an einem gemeinsamen Profil im 1.1-Entwicklungseditor vor dem Speichern, denn zugewiesene Panels können die neue Revision automatisch übernehmen. Ein ha-paneld-Update validiert installierte Profile vor der Nutzung erneut. Eine Datei, die einen neueren Kern, einen nicht verfügbaren Treiber oder ein nicht unterstütztes zukünftiges Schema voraussetzt, kann nicht aktiv werden.

Behandle Änderungen an Zuordnung, privilegierten Treibern, Pfaden, Firmwarevarianten, Paketsollzuständen, Rezeptauswahl oder vom Kern verwalteten Update-Artefakten als verhaltensrelevant, selbst bei kleinem YAML-Diff. Wiederhole die betreffenden Teststufen und erhöhe die Profilversion.

## Nächste Schritte

- [Profilformat und Kompatibilität](/de/reference/profiles/format/)
- [Tests und Fehlerbehebung](/de/reference/profiles/testing/)
- [Profile teilen und beitragen](/de/reference/profiles/sharing/)
- [Geräteprofilarchitektur](/de/reference/profiles/architecture/)
- [Sicherheitslage](/de/reference/security/)
- [Panel-Hardware](/de/hardware/)
