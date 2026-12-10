---
title: Profile testen und Fehler beheben
description: Wie du ein Panel-Profil schrittweise an echter Hardware prüfst, welche Nachweise du festhältst und wie du den Betrieb wiederherstellst, wenn ein Kandidat Probleme verursacht.
---

Eine gültige YAML-Datei reicht als Nachweis für ein Hardwareprofil noch nicht aus. Die Validierung zeigt, ob ha-paneld das Dokument aufgrund seiner Struktur sicher interpretieren kann. Ob die deklarierten Angaben und ausgewählten Treiber zum tatsächlichen Panel passen, zeigen erst schrittweise Tests.

## Vor der Aktivierung

Sorge dafür, dass jemand das Panel vor Ort sehen und berühren kann, wenn ein Kandidat den Ein/Aus-Zustand des Bildschirms, die Erfassung von Eingaben, LEDs, Relais, Launcher, Pakete oder privilegierte Hardware beeinflusst. Unterlasse bei Profiltests auf einem entfernten Panel Neustarts, das Deinstallieren der Panel-App und das Flashen des Geräts. Starte ein entferntes PIN-gesperrtes Panel nicht neu. Die dateibasierte Verschlüsselung von Android kann verhindern, dass ha-paneld vor dem Entsperren startet.

Prüfe vor dem Vormerken einer Änderung, ob die aktive Revision fehlerfrei läuft und auf der Seite „Profil“ das erwartete Wiederherstellungsziel angezeigt wird. Exportiere sowohl die aktive Revision als auch den neuen Kandidaten. Stelle vor Tests des Bildschirmverhaltens sicher, dass das Panel über die lokale Verwaltungsoberfläche erreichbar bleibt und ein normales Dashboard eingerichtet ist.

## Schrittweiser Testablauf

### Stufe 1 – Nur Identität und Zuordnung

Beginne mit Metadaten, Anforderungen und exakten Zuordnungsregeln. Lass optionale Hardware zunächst weg. Importiere und validiere den Kandidaten und vergleiche ihn, ohne ihn zu aktivieren. Prüfe, ob der vorgesehene Fingerabdruck passt und ähnliche Fingerabdrücke ausgeschlossen bleiben. Das gilt besonders für Panels mit demselben Rockchip-Referenzmodell. Hat ein Profil auch einen breit gefassten Fallback, gib dieser Gruppe eine niedrigere Zweigpriorität. Teste eine Kollision zwischen Profilen, bei der die exakte Regel für ein anderes Produkt Vorrang haben muss.

Aktiviere zuerst diese minimale Revision. Prüfe, ob der Dienst wieder verfügbar ist, die Seite „Profil“ die Revision als aktiv meldet, die mit Generic sicher nutzbaren Funktionen weiterhin funktionieren und du durch Zurückrollen wieder zur vorherigen Revision gelangst.

### Stufe 2 – Standardfunktionen von Android

Ergänze beschreibende Angaben zu Display und Sensoren sowie die üblichen Android-Mechanismen. Prüfe Helligkeit, Audio, Navigation, Dashboard-Darstellung, die von Android bereitgestellten Licht- und Näherungssensoren sowie den Funktionsbericht. Wenn Android einen optionalen Sensor nicht bereitstellt, sollte das Profil mit eingeschränktem Funktionsumfang weiterarbeiten.

### Stufe 3 – Passive Kandidaten und rein lesende Nachweise

Ergänze mögliche Pfade oder Firmwarevarianten, für die es Belege aus der passiven Diagnose gibt. Prüfe in der Diagnose, ob die Deklaration mit dem zur Laufzeit ermittelten Ergebnis übereinstimmt. Ein einkompilierter Treiber oder ein in der Firmware gefundener Knotenname reicht als Nachweis nicht aus. Das Zielpanel muss die tatsächliche Laufzeitschnittstelle bereitstellen und den Zugriff darauf erlauben.

### Stufe 4 – Jeweils eine für Nutzer sichtbare Hardwaresteuerung

Teste pro Revision nur eine LED, eine Taste, ein Relais oder einen Bildschirmmechanismus. Sorge dafür, dass das physische Ergebnis beobachtbar bleibt und es einen Wiederherstellungsweg gibt, der unabhängig von der neuen Steuerung funktioniert. Wenn der Kandidat den Bildschirm ausschaltet, weise zuerst nach, dass er sich durch Berührung am Panel wieder einschalten lässt. Verlasse dich erst danach auf Home Assistant oder den Näherungssensor. Das Panel darf durch ha-paneld nie in einem Zustand bleiben, in dem der Bildschirm dunkel bleibt und das Panel auf Eingaben nicht mehr reagiert.

Prüfe bei Eingabegeräten den Ereignisknoten, Typ und Code, das Verhalten beim Drücken und Loslassen sowie die Frage, ob der exklusive Zugriff eine wichtige Android-Aktion unterdrückt. Greife nicht allein deshalb exklusiv auf die Ein/Aus- oder Navigationseingabe zu, weil ihre Ereignisnummer plausibel aussieht.

Verwende für Relais und netzspannungsführende Hardware eine elektrisch sichere Prüflast unter Aufsicht. Prüfe den Aus- und den Ein-Zustand. Schließe aus scheinbaren sysfs-Knoten allein nie auf ein tatsächlich vorhandenes Relais.

### Stufe 5 – Verhalten abhängig von Berechtigungen

Teste einen deklarierten privilegierten Zugriffsweg erst, wenn der Standardweg fehlerfrei funktioniert. Prüfe die tatsächlich verfügbaren Berechtigungen unabhängig von der Deklaration im Profil.

Ein über Root oder den Helper betriebener Treiber darf nur die einkompilierte Operation mit validierten Parametern ausführen. Prüfe einen fehlenden Helper, verweigertes `su`, einen unzugänglichen Knoten und fehlerhaft formatierte Rücklesedaten als reguläre Fehlerfälle.

### Stufe 6 – Neustart, Upgrade und Wiederherstellung

Starte ha-paneld über die Profilaktivierung neu. Teste danach einen gewöhnlichen Geräteneustart nur, wenn jemand am Gerät ist und der Neustart auch sonst sicher ist. Prüfe, ob die ausgewählte Revision wieder aktiv wird, ob ein Verlust von Berechtigungen als solcher gemeldet wird und ob die Verwaltungsoberfläche bei einer fehlgeschlagenen Treiberprüfung verfügbar bleibt.

Zeige die Vorschau eines absichtlich ungültigen oder inkompatiblen Kandidaten an. Weise nach, dass er sich über die normale Oberfläche weder speichern noch aktivieren lässt. Prüfe in der Entwicklung zusätzlich den Fall, dass eine bereits installierte Revision nach einem Upgrade des Kerns inkompatibel wird. Bestätige dabei, dass ha-paneld automatisch zur zuletzt als fehlerfrei bekannten Revision zurückkehrt. Prüfe bei geänderten Fähigkeiten, ob Home Assistant neue Entitäten dieses Panels erkennt und veraltete, zuvor erkannte Entitäten dieses Panels entfernt.

## Was du festhalten solltest

Die folgenden Angaben sind für jede getestete Fähigkeit hilfreich.

- Hersteller und Modell des Panels sowie die genaue Zeichenfolge der Android-Produktversion
- Profil-ID, Version, Revision und Inhaltshash
- ha-paneld-Version
- Android-Version und ABI
- der tatsächlich verfügbare Zugriffsweg (Standard-Android, Helper, Hersteller-`su` oder der ausdrücklich deklarierte alternative Weg)
- Befunde aus der passiven Diagnose, die die Wahl des Treibers stützen
- das beobachtete physische Ergebnis und das Ergebnis der Wiederherstellung
- getestete Firmwareversionen und wichtige ungetestete Versionen
- alle fehlenden, verweigerten oder nur eingeschränkt verfügbaren Fähigkeiten

Veröffentliche keine Panel-Adressen, Panel-IDs, Wi-Fi-Daten, MQTT-Zugangsdaten, URLs oder Tokens für Home Assistant, Dashboard-Inhalte oder privaten Paket- und Anwendungsdaten.

## Fehlerbehebung

### Das YAML lässt sich nicht importieren

Nutze den in der Fehlermeldung angegebenen Feldpfad sowie die Zeilen- und Spaltennummer. Häufige Ursachen sind doppelte Schlüssel, fehlerhafte Einrückung, unbekannte Felder, ein Skalar mit falschem Typ, ein nicht unterstützter Enum-Wert, eine nicht unterstützte Treiber-ID oder ein Dokument für ein neueres Schema. Verschiebe ein unbekanntes Feld nicht als Umgehung in einen anderen Abschnitt. Validiere das Dokument anhand des Schemas und Treiberkatalogs des Zielpanels.

### Laut Validierung ist ein neuerer Kern nötig oder ein erforderlicher Treiber fehlt

Die installierte Version von ha-paneld kann das gewünschte Verhalten nicht sicher interpretieren. Aktualisiere ha-paneld auf eine kompatible Version oder beschränke das Profil auf die Mechanismen, die es tatsächlich braucht. Durch die Installation eines Helpers oder die Gewährung von Root-Zugriff kommt kein Treiber hinzu, der nicht in die App einkompiliert wurde.

### Das Profil passt nicht zum Panel

Vergleiche den Fingerabdruck des Entwurfs genau mit der Regel. Achte auch auf die Zeichensetzung in der Herstellerangabe und das Format der Produktversion. Korrigiere vorzugsweise eine eng gefasste Regel, bevor du einen breit gefassten SoC-Alias hinzufügst. Bei einem Gleichstand zwischen mitgelieferten Profilen greift aus Sicherheitsgründen Generic. Korrigiere die Belege für die Zuordnung und lege die Reihenfolge der Zweige bewusst so fest, dass exakte Regeln Vorrang vor Fallbacks haben. Eine bloße Erhöhung der Prioritäten reicht dafür nicht aus. Eine lokale Revision oder eine Revision aus der Community musst du unabhängig von ihrer Abgleichpriorität ausdrücklich auswählen.

### Das Profil ist gültig, aber eine Fähigkeit ist nicht verfügbar

Die Validierung prüft die Deklaration und ihre Parameter. Die tatsächliche Hardware musst du separat prüfen. Sieh dir das Ergebnis der Laufzeitprüfung und die tatsächlich verfügbaren Berechtigungen an. Der Knoten kann in dieser Firmware fehlen, SELinux kann der App den Zugriff verweigern, der deklarierte privilegierte Zugriffsweg kann fehlen oder im verkauften Modell kann Hardware fehlen, die eine verwandte Variante enthält.

### Die Aktivierung meldet „ausstehend“ und die Verbindung zur Seite bricht ab

Das ist während des Dienstneustarts zu erwarten. Die Seite „Profil“ fragt den Zustand des Dienstes und den Katalog regelmäßig ab. Verbinde dich erneut mit demselben Panel und prüfe, ob der Kandidat jetzt aktiv ist, kurz ausstehend blieb oder automatisch zurückgerollt wurde.

### Der Kandidat wurde automatisch zurückgerollt

Lass die zuletzt als fehlerfrei bekannte Revision aktiv. Exportiere den fehlgeschlagenen Kandidaten und prüfe die Diagnose zur Aktivierung, bevor du ihn bearbeitest und eine neue Revision daraus machst. Versuche nicht wiederholt, einen Kandidaten mit exakt denselben Bytes zu aktivieren. Beschränke die Änderung auf eine Fähigkeit, prüfe die Anforderungen und Berechtigungen und teste erneut.

### Die Vorschau zum Speichern oder die Aktivierung ist veraltet

Wenn beim Speichern eine veraltete Vorschau gemeldet wird, verwende für das unveränderte YAML erneut „YAML validieren“. Klicke danach erneut auf „Revision speichern“. Zum Speichern dient ein kurzlebiges Token, das genau an die Bytes des YAML gebunden ist und nur einmal verwendet werden kann. Wenn die Aktivierung eine veraltete Katalogrevision meldet, aktualisiere den Katalog, vergleiche erneut und versuche dann, genau die geprüfte Revision zu aktivieren.

### Der lokale Profilkatalog ist voll

Exportiere jede Revision, die du noch brauchst. Lösche danach nicht mehr benötigte inaktive lokale Revisionen. Der Katalog begrenzt absichtlich die Gesamtzahl der Revisionen, die Anzahl der Revisionen pro Profil-ID und die Gesamtzahl der YAML-Bytes. Aktive oder ausstehende Revisionen sowie die zuletzt als fehlerfrei bekannte Revision lassen sich nicht löschen. Aktiviere und prüfe zuerst einen Ersatz, bevor du ein geschütztes Ziel für das Zurückrollen ausmusterst.

### Home Assistant zeigt weiterhin eine entfernte Entität an

Lass die neu gestartete Panel-App wieder eine Verbindung herstellen, damit die Bereinigung Home Assistant erreicht. Solange das Panel offline ist, kann die Bereinigung Home Assistant noch nicht erreichen. Prüfe, ob das Panel verbunden ist, bevor du Entitäten manuell löschst.

### Das Panel ist dunkel oder reagiert nicht

Nutze sofort den vorgesehenen lokalen Wiederherstellungsweg und unterbrich die Profiltests. Stelle Helligkeit beziehungsweise Hintergrundbeleuchtung und das zuletzt als fehlerfrei bekannte Profil wieder her. Ein Profilkandidat, durch den der Bildschirm dunkel bleiben und sich nicht wieder aufwecken lassen kann, ist auch dann unzulässig, wenn das Aufwecken aus der Ferne über Home Assistant normalerweise funktioniert.
