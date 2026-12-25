---
title: Eigene Aktivierungswörter
description: Importiere ein microWakeWord-Modell auf deinen Panels, teste es, stimme es ab oder trainiere ein eigenes Modell.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du brauchst zwei Dateien. Die eine ist das Manifest, eine kleine `.json`-Datei, die das Modell beschreibt. Die andere ist das zugehörige quantisierte [microWakeWord](https://github.com/kahrendt/microWakeWord)-Streamingmodell, eine `.tflite`-Datei.

Lade ein zusammengehöriges Dateipaar aus einer vertrauenswürdigen Quelle herunter, etwa aus `models/v2/` im [ESPHome-Repository mit Aktivierungswortmodellen](https://github.com/esphome/micro-wake-word-models). Oder [trainiere ein eigenes Modell](#training-a-model).

<a id="importing-the-model"></a>

## Das Modell importieren

Öffne auf einem Panel mit Mikrofon die **Konfiguration**. Wenn auf der Karte **Sprache** die Option **Unter „Alle Panels“ ändern** angezeigt wird, importiere das Modell für alle Panels. Andernfalls importiere es auf einem einzelnen Panel.

<a id="on-all-panels-panel-assistant-11"></a>

### Auf allen Panels (Panel Assistant 1.1)

1. Öffne in der Panel Assistant-Seitenleiste **Alle Panels → Einstellungen**.
2. Klappe die erweiterten Einstellungen der Karte **Sprachassistent** auf. Wähle unter **Aktivierungswort hinzufügen** die Option **Trainiertes Aktivierungswort importieren…** und dann **Hinzufügen**.
3. Wähle die `.json`- und die `.tflite`-Datei zusammen aus.
4. Prüfe, ob das neue Wort unter **Aktivierungswörter** angehakt ist, und wähle dann auf derselben Karte unter **Startet** seine [Pipeline](/de/manage/voice-assistant/#wake-words-and-pipelines).

Panel Assistant sendet das Modell beim Verbindungsaufbau an kompatible Panels mit Mikrofon, die den gemeinsamen Spracheinstellungen folgen.

Die ID des Aktivierungsworts stammt aus dem Namen der `.json`-Datei. Sind unter dieser ID bereits andere Dateien gespeichert, folge der Anleitung unter [Ein gemeinsames Aktivierungswort ersetzen](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Auf einem einzelnen Panel

Beim Import über die Panel Assistant-Seitenleiste wird das Modell auch mit anderen kompatiblen Panels mit Mikrofon geteilt. Dabei kann es ein gemeinsames Modell mit derselben ID ersetzen. Um das Modell nur auf diesem Panel zu importieren, öffne das Panel direkt unter `http://<panel>:8888`.

1. Suche auf der Seite **Konfiguration** des Panels in den erweiterten Einstellungen der Karte **Sprache** nach **Trainiertes Aktivierungswort importieren**.
2. Wähle die `.json`- und die `.tflite`-Datei zusammen aus und drücke dann auf **Importieren**. Wenn du ein Panel im Hardened-Modus direkt von einem anderen Gerät aus geöffnet hast, bestätige den Import auf diesem Panel.
3. Hake das Aktivierungswort unter **Aktivierungswörter** an und wähle unter **Aktivierungswort-Pipelines** seine Pipeline. Wiederhole dies in Version 1.0 auf jedem Panel, das das Aktivierungswort verwenden soll.

Hier stammt die ID aus dem Namen der `.tflite`-Datei. Sie muss mit einem Buchstaben beginnen und darf nicht mit der ID eines mitgelieferten Aktivierungsworts übereinstimmen. Ein erneuter Import mit derselben ID ersetzt die frühere Kopie, es sei denn, das Panel kann das neue Modell nicht ausführen.

Das Manifest darf bis zu 16 KiB groß sein, das Modell bis zu 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Wenn ein Panel das Modell nicht übernimmt

Suche in Home Assistant unter „Reparaturen“ nach [Aktivierungswort beibehalten](/de/home-assistant/repairs/#wake-word-kept) oder [Aktivierungswort abgelehnt](/de/home-assistant/repairs/#wake-word-refused). Für ein nicht verbundenes Panel wird möglicherweise keine Reparatur angezeigt.

<a id="replacing-a-shared-wake-word"></a>

### Ein gemeinsames Aktivierungswort ersetzen

In Panel Assistant 1.1:

1. Benenne die `.json`-Datei um. Es reicht nicht, nur die `.tflite`-Datei umzubenennen.
2. Öffne **Alle Panels → Einstellungen** und importiere dann beide Dateien in den erweiterten Einstellungen der Karte **Sprachassistent**.
3. Wähle für das neue Aktivierungswort unter **Startet** dieselbe Option wie für das alte und entferne dann das Häkchen beim alten. Haben beide denselben Namen, steht das alte über dem neuen.
4. Wenn das neue Aktivierungswort auf deinen Panels funktioniert, wähle beim alten **Entfernen**. Dadurch wird es von allen Panels entfernt. Funktioniert das neue nicht, hake das alte wieder an und stelle unter **Startet** erneut die bisherige Option ein.

<a id="testing-and-tuning"></a>

## Testen und abstimmen

1. Öffne in Panel Assistant 1.1 **Alle Panels → Protokolle** und filtere nach dem **App**-Protokoll des Panels. Öffne in Version 1.0 `http://<panel>:8888/logs`.
2. Blende **Info**-Meldungen ein und sprich dann das Aktivierungswort, während der Sprachassistent zuhört.
3. Suche nach einer knapp verfehlten Erkennung, also einer Bewertung unter dem Schwellenwert. Ein Beispiel ist `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Die Bewertungen liegen oft knapp unter dem Schwellenwert:** Erhöhe die **Aktivierungsempfindlichkeit** auf der Karte **Sprache**. Oder senke `probability_cutoff` im Manifest leicht.

**Das Panel wird versehentlich aktiviert:** Senke die **Aktivierungsempfindlichkeit** oder erhöhe `probability_cutoff`. In Panel Assistant 1.1 kannst du dir mit den [Aktivierungsaufnahmen](/de/manage/voice-assistant/#wake-clips) anhören, was die Aktivierung ausgelöst hat.

**Es erscheint kein Eintrag für eine knapp verfehlte Erkennung:** Prüfe, ob das Mikrofon funktioniert und das Aktivierungswort ausgewählt ist. Sehr niedrige Bewertungen werden nicht protokolliert.

**Die Erkennung ist weiterhin schlecht:** Trainiere das Modell erneut mit abwechslungsreicheren Beispielen.

Wenn du das Manifest oder das Modell geändert hast, importiere beide Dateien erneut. Bei einem gemeinsamen Aktivierungswort in Version 1.1 folge der Anleitung unter [Ein gemeinsames Aktivierungswort ersetzen](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Ein Modell trainieren

Folge dem [microWakeWord-Trainingsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) von Kevin Ahrendt. Du legst deine Phrase fest und das Notebook erzeugt gesprochene Beispiele, trainiert das Modell und exportiert eine `.tflite`-Datei. [Schreibe anschließend das zugehörige Manifest](#writing-the-manifest).

Laut Notebook eignen sich Modelle, die mit seinen Beispieldatensätzen trainiert wurden, für die persönliche, nicht kommerzielle Nutzung.

<a id="writing-the-manifest"></a>

## Das Manifest schreiben

Passe dieses Beispiel, das mitgelieferte Manifest für Hey Jarvis, an dein Modell an:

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

| Feld                  | Wert                                                                                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                                                   |
| `model`               | Name der `.tflite`-Datei ohne Verzeichnispfad                                                                                                                                                             |
| `probability_cutoff`  | 0 bis 1. Höhere Werte führen zu weniger Fehlaktivierungen, aber mehr verpassten Aktivierungen. Die mitgelieferten Modelle verwenden `0.9` bis `0.97`.                                                     |
| `feature_step_size`   | Ganze Millisekunden, in Version 1.1 von 1 bis 30. Die mitgelieferten Modelle verwenden 10.                                                                                                                |
| `sliding_window_size` | Anzahl der Bewertungen, aus denen der Mittelwert gebildet wird, in Version 1.1 von 1 bis 1.000. Bei kleineren Werten reagiert das Modell schneller, bei größeren ignoriert es kurze Störgeräusche besser. |
| `wake_word`           | Optional. Der in den Einstellungen angezeigte Name. Standardmäßig wird die ID verwendet.                                                                                                                  |
| `tensor_arena_size`   | Optional, bis zu 1 MiB                                                                                                                                                                                    |

`author`, `website`, `trained_languages` und `version` sind ebenfalls optional. `minimum_esphome_version` ist eine ESPHome-Metadatenangabe. Beginne mit dem Schwellenwert und der Fenstergröße, die in der Dokumentation deines Modells oder bei deinem Notebook-Durchlauf empfohlen werden.
