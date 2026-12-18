---
title: Eigene Aktivierungswörter
description: Ein eigenes Aktivierungswort mit microWakeWord trainieren, auf einem Panel importieren, auf mehreren Panels verteilen und abstimmen.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Die vier mitgelieferten Aktivierungswörter sind [microWakeWord](https://github.com/kahrendt/microWakeWord)-Modelle. Der [Sprachassistent](/de/manage/voice-assistant/) eines Panels kann auch kompatible quantisierte microWakeWord-Streamingmodelle verwenden. Diese Seite beschreibt das Training, das Manifest, den Import der Dateien und das Testen.

## Ein Modell trainieren

microWakeWord ist ein eigenständiges Open-Source-Projekt von Kevin Ahrendt unter der Apache-2.0-Lizenz. Sein [Trainingsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) führt durch den gesamten Ablauf und ist die maßgebliche Referenz. Im Überblick:

1. **Phrase auswählen und synthetische Beispiele erzeugen.** Du legst die Zielphrase fest. Das Notebook verwendet [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator), um bis zu 1.000 gesprochene Beispiele mit unterschiedlichen Stimmen zu erzeugen.
2. **Beispiele erweitern.** Das Notebook versieht das synthetische Audio mit Effekten (Entzerrung, Verzerrung, Tonhöhenänderung, Faltung mit Raumimpulsantworten sowie Beimischen von Hintergrundgeräuschen und Musik aus Beispieldatensätzen mit Audio). So lernt das Modell nicht nur, eine einzige saubere Aufnahme zu erkennen.
3. **Trainieren.** Das Modell wird für eine konfigurierbare Anzahl von Schritten trainiert und dann von einem nicht streamenden Modell in die Streaming-Form umgewandelt, die das Panel tatsächlich ausführt. Laut Notebook ist das Training in Google Colab möglich, aber deutlich langsamer als mit einer lokalen GPU.
4. **Exportieren.** Das trainierte Modell wird als quantisierte, streamende TensorFlow Lite-Datei exportiert. Diese `.tflite`-Datei importierst du später.

Gibt es bereits ein fertiges Modell für deine Phrase, lade das JSON-Manifest und das passende Modell aus einer vertrauenswürdigen Quelle herunter. Das [ESPHome-Repository mit Aktivierungswortmodellen](https://github.com/esphome/micro-wake-word-models) unter der Apache-2.0-Lizenz veröffentlicht solche Paare unter `models/v2/`. Das Panel prüft weiterhin, ob seine Engine das Modell ausführen kann. Laut Notebook eignen sich Modelle, die mit seinen Beispieldatensätzen trainiert wurden, für die persönliche, nicht kommerzielle Nutzung.

## Das Manifest schreiben

Jedes Aktivierungswort benötigt neben seiner `.tflite`-Datei ein kleines JSON-Manifest. Verwende das microWakeWord-Format Version 2 von ESPHome als Ausgangspunkt. Auch ein Manifest in diesem Format muss die Grenzen des Panels einhalten.

- `"type"`: immer `"micro"`.
- `"model"`: der Name der `.tflite`-Datei (ohne Schrägstriche).
- `"micro"` enthält `probability_cutoff` (0 bis 1), `feature_step_size` (positive Ganzzahl in Millisekunden) und `sliding_window_size` (positive Ganzzahl). Panel-App und Integration in Version 1.1 begrenzen die Schrittweite auf 1 bis 30 ms und die Fenstergröße auf 1 bis 1.000 Bewertungen. Die mitgelieferten Modelle verwenden eine Schrittweite von 10 ms.

Optionale Felder: `wake_word` (die in der Oberfläche angezeigte Phrase; ohne Angabe wird die ID des Aktivierungsworts verwendet), `author`, `website`, `trained_languages`, `version` und `micro.tensor_arena_size` (bis zu 1 MiB). `minimum_esphome_version` im Beispiel enthält eine ESPHome-Metadatenangabe.

Als Beispiel für die Struktur dient das mitgelieferte Hey Jarvis-Manifest:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

### `probability_cutoff` und `sliding_window_size` wählen

Beide wägen Fehlaktivierungen gegen verpasste Aktivierungen ab. Für keinen gibt es einen für alle Modelle richtigen Wert:

- **`probability_cutoff`** ist der Konfidenzschwellenwert, den das Modell für eine Erkennung überschreiten muss. Erhöhst du ihn, reagiert das Panel seltener auf Dinge, die deiner Phrase nur ähnlich klingen. Es übersieht aber auch eher eine echte, leiser oder beiläufiger gesprochene Phrase. Senkst du ihn, gilt das Gegenteil. Die mitgelieferten Modelle liegen ungefähr bei `0.97`. Das Trainingsnotebook empfiehlt, den Schwellenwert anhand der tatsächlichen Leistung des trainierten Modells anzupassen, statt einen universell passenden Wert anzunehmen.
- **`sliding_window_size`** bestimmt, über wie viele aufeinanderfolgende Modellbewertungen gemittelt wird, bevor das Panel eine Aktivierung auslöst. Ein kleineres Fenster reagiert schneller, ist aber anfälliger für einzelne Störspitzen. Ein größeres glättet diese, aktiviert jedoch etwas langsamer.

Beginne mit den Werten aus der Dokumentation deines Modells oder deinem Notebook-Durchlauf, importiere es und stimme es anhand des unter [Testen und abstimmen](#testen-und-abstimmen) beschriebenen Protokolls knapp verfehlter Erkennungen ab.

## Das Modell importieren

### Über die Seite „Konfiguration“ des Panels

Verwende diesen Weg auf einem Panel mit Mikrofon, auf dem du Aktivierungswörter lokal verwaltest. Öffne **Konfiguration** und suche auf der Karte **Sprachassistent** nach **Trainiertes Aktivierungswort importieren**. Klappe bei Bedarf die erweiterten Einstellungen auf. Wenn unter **Konfiguration** **Unter „All panels“ ändern** angezeigt wird, importiere stattdessen unter **Alle Panels → Einstellungen**. Wähle das `.json`-Manifest und die `.tflite`-Datei zusammen aus und wähle **Importieren**. Bei Version 1.0.7 der Panel-App musst du einen aus der Ferne direkt am Panel im Hardened-Modus gestarteten Import am Panel bestätigen. Das Panel prüft das Modell mit seiner eigenen Engine. Schlägt die Prüfung fehl, bleibt eine zuvor importierte Kopie mit derselben ID erhalten. Das Manifest darf höchstens 16 KiB groß sein, das Modell 2 MiB.

Auf diesem Weg wird die ID aus dem Namen der `.tflite`-Datei abgeleitet. Das Panel verwendet den Dateinamen ohne Endung in Kleinbuchstaben, ersetzt Gruppen von Zeichen außerhalb von a–z und 0–9 durch Unterstriche, entfernt führende und abschließende Unterstriche und verwendet bis zu 64 Zeichen. Die ID muss mit einem Buchstaben beginnen. Die ID eines mitgelieferten Aktivierungsworts ist nicht zulässig. Ein erfolgreicher Import mit derselben ID ersetzt die zuvor importierte Kopie auf diesem Panel.

Ein lokaler Import stellt das Aktivierungswort zur Auswahl. Aktiviere es unter **Aktivierungswörter** und wähle unter **Aktivierungswort-Pipelines** seine Pipeline. Sobald Home Assistant die aktualisierte Sprachkonfiguration des Panels erhält, erscheint das Modell auch in der Aktivierungswortauswahl der Assist-Entität des Panels.

### Auf mehreren Panels

**Mit der Integration in Version 1.1 und kompatiblen Panel-Apps.** Öffne in der Panel Assistant-Seitenleiste **Alle Panels → Einstellungen** und suche die Karte **Sprachassistent**. Klappe die erweiterten Einstellungen auf. Wähle unter **Aktivierungswort hinzufügen** die Option **Trainiertes Aktivierungswort importieren…** und dann **Hinzufügen**. Wähle die `.json`- und die `.tflite`-Datei zusammen aus. Auf diesem Weg stammt die ID aus dem Namen der `.json`-Datei. Gib beiden Dateien denselben Namen vor der Endung, wenn du auch lokal auf dem Panel importierst.

Panel Assistant prüft den Upload und speichert die gemeinsame Kopie in Home Assistant. Beim Verbindungsaufbau sendet es das Modell an kompatible Panels mit Mikrofon, die den gemeinsamen Spracheinstellungen folgen. Jedes Panel prüft das Modell mit seiner eigenen Engine. Wenn in der zentralen Auswahl noch Platz ist, wählt Panel Assistant das Aktivierungswort dort aus. Prüfe unter **Aktivierungswörter**, ob es ausgewählt ist, und wähle seine Pipeline auf derselben Karte. Bewahrt Panel Assistant bereits andere Dateien unter derselben ID auf, entferne zunächst das gemeinsame Aktivierungswort oder importiere ein Paar mit neuer ID.

**Mit der Panel-App und der Integration in Version 1.0.7.** Ein direkter Import bleibt auf dem jeweiligen Panel. Wähle zum Teilen in der Panel Assistant-Seitenleiste ein Panel und öffne dort **Konfiguration**. Nachdem dieses Panel das Modell geprüft hat, speichert Panel Assistant eine gemeinsame Kopie und sendet sie an andere kompatible Panels mit Mikrofon. Ein neuerer Import über die Seitenleiste kann mit derselben ID eine zuvor geteilte Kopie ersetzen. Wähle zur Verwendung das Aktivierungswort und die Pipeline auf jedem Panel einzeln aus.

Findet Panel Assistant unter der geteilten ID ein anderes Modell, das es nicht als frühere geteilte Kopie erkennt, lässt es das Modell installiert und meldet die [Aktivierungswort-Reparatur zum beibehaltenen Modell](/de/home-assistant/repairs/#wake-word-kept). Lehnt das Panel das Modell bei der Installation ab, lies den Grund in der [Reparatur zum abgelehnten Modell](/de/home-assistant/repairs/#wake-word-refused). Fehlt die Verbindung oder unterstützt das Panel den Installationsbefehl nicht, kann es bei einer Warnung bleiben.

## Testen und abstimmen

Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und öffne **Protokolle**. Ist das Panel direkt über den Standardport erreichbar, verwende `http://<panel>:8888/logs`. In Panel Assistant 1.1 kannst du auch **Alle Panels → Protokolle** öffnen und nach dem Panel und der Quelle **App** filtern. Stelle sicher, dass das Protokoll **Info**-Meldungen anzeigt. Sprich ein ausgewähltes Aktivierungswort, während der Sprachassistent zuhört. Die App kann eine knapp verfehlte Erkennung wie `wake word my_wake_word heard at 0.86, short of its cutoff` mit der höchsten gemittelten Bewertung des Versuchs protokollieren. Bleiben die Bewertungen wiederholt knapp unter der Schwelle, versuche einen etwas niedrigeren `probability_cutoff` im Manifest oder erhöhe die **Aktivierungsempfindlichkeit** auf der Karte **Sprachassistent** des Panels. Erscheint kein solcher Eintrag, prüfe das Mikrofon und die Auswahl des Aktivierungsworts. Bewertungen unter der Diagnoseschwelle erzeugen keinen Eintrag für knapp verfehlte Erkennungen. Ist die Erkennung weiterhin schlecht, versuche abwechslungsreichere Trainingsbeispiele. In Panel Assistant 1.1 speichern [Aufnahmen vor der Aktivierung](/de/manage/voice-assistant/#aufnahmen-vor-der-aktivierung) den Ton vor der Aktivierung. Du kannst hören, worauf das Panel reagiert hat, und die Aufnahmen als WAV-Dateien mit Aktivierungswort und Bewertung herunterladen.
