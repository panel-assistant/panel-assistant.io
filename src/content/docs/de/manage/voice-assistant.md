---
title: Sprachassistent
description: Schalte den Sprachassistenten eines Panels für Assist in Home Assistant ein, wähle Aktivierungswörter und Pipelines und behebe häufige Probleme.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ein Panel mit Mikrofon kann Sprachbefehle für [Assist](https://www.home-assistant.io/voice_control/) in Home Assistant entgegennehmen und die Antworten vorlesen.

<a id="turn-it-on"></a>

## Einschalten

Du brauchst eine Assist-Pipeline mit Spracherkennung und Sprachausgabe. Home Assistant nennt eine Pipeline einen Assistenten. Dem automatisch für dich erstellten Assistenten fehlt möglicherweise beides. Wie du beides hinzufügst, erfährst du in der [Assist-Dokumentation von Home Assistant](https://www.home-assistant.io/voice_control/).

1. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und öffne **Konfiguration**.
2. Schalte auf der Karte **Sprache** die Option **Sprachassistent** ein. Nach einer Neuinstallation ist sie möglicherweise schon eingeschaltet.
3. Wähle die Aktivierungswörter aus:
   - **Wenn auf der Karte „Sprache“ die Option „In allen Panels ändern“ angezeigt wird**, öffne in der Seitenleiste von Panel Assistant **Alle Panels → Einstellungen**. Kreuze auf der Karte **Sprachassistent** die gewünschten Aktivierungswörter an.
   - **Andernfalls** kreuze sie auf der Karte **Sprache** des Panels unter **Aktivierungswörter** an.
4. Um einem Aktivierungswort eine eigene Pipeline zuzuweisen, etwa für eine andere Sprache, klappe die erweiterten Einstellungen der jeweiligen Karte auf. Auf der Karte **Sprache** des Panels wählst du dafür **Aktivierungswort-Pipelines**.

Fehlt der Schalter **Sprachassistent**, meldet das Panel kein Mikrofon. Auf der [Hardwareseite](/de/hardware/) deines Panels sind möglicherweise Mikrofon und Lautsprecher aufgeführt.

Schalte **Sprachassistent** aus, wenn das Panel nicht auf ein Aktivierungswort lauschen soll. Eine andere Funktion, etwa der Raumton der Kamera, kann das Mikrofon weiterhin verwenden.

Um sämtliche Mikrofoneingaben zu unterbinden, aktiviere [**Mikrofon stummschalten**](#settings) (Panel Assistant 1.1 mit der Panel-App 1.1). Mit der Panel-App 1.0 schaltest du auf der Seite **Konfiguration** die Optionen **Sprachassistent** und, falls angezeigt, **Kamera** aus.

<a id="wake-words-and-pipelines"></a>

## Aktivierungswörter und Pipelines

Das Panel enthält die Aktivierungswörter **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** und **Alexa**. Du kannst mehrere gleichzeitig verwenden oder [eigene Aktivierungswörter](/de/manage/custom-wake-words/) hinzufügen und [abstimmen](/de/manage/custom-wake-words/#testing-and-tuning). Ein Aktivierungswort verwendet die von Home Assistant bevorzugte Pipeline, sofern du keine andere auswählst.

- **Panel Assistant 1.1 mit der Panel-App 1.1:** Panels mit Mikrofon verwenden eine gemeinsame Liste von Aktivierungswörtern und Pipelines. Die Liste enthält anfangs alle Wörter, die diese Panels bereits verwenden. Dadurch kann ein Panel anfangen, auf ein neues Wort zu lauschen. Sobald die Liste existiert, kannst du die Aktivierungswörter nicht mehr in den Einstellungen der Assist-Entität ändern.
- **Panel-App 1.0:** Jedes Panel behält seine eigenen Aktivierungswörter und Pipelines auf der Seite „Konfiguration“.
- **Panel Assistant 1.0:** Unter **Einstellungen > Sprachassistenten** kannst du auch die Aktivierungswörter ändern, aber nicht die zugehörigen Pipelines.

Das Panel erkennt Aktivierungswörter selbst. Solange der Sprachassistent auf eines wartet, sendet das Panel keine Audiodaten an Home Assistant.

Nach der Aktivierung sendet es Audiodaten, bis dein Befehl zu Ende ist. Ist [**Aufnahmen vor der Aktivierung speichern**](#wake-clips) eingeschaltet, sendet es zusätzlich die 3 Sekunden vor der Aktivierung.

Ab 1.1.0-rc2 sorgt auch **Sprachsteuerung der nächsten Generation** in Home Assistant Labs dafür, dass das Panel diese 3 Sekunden sendet. Sprich dann das Aktivierungswort und den Befehl in einem Atemzug aus. Das Panel gibt keinen Aktivierungston aus.

Für Rückfragen, von einer Automatisierung gestartete Konversationen und die Assist-Schaltfläche im Dashboard brauchst du kein Aktivierungswort. Auch Aufnahmen im Dashboard und der Raumton der Kamera können das Mikrofon nutzen.

<a id="during-a-conversation"></a>

## Während einer Konversation

Wenn das Panel ein Aktivierungswort hört, gibt es einen kurzen Signalton aus und zeigt eine Welle an. Die Bildschirmränder pulsieren in einer Farbe, an der du die Pipeline erkennst. Stellt der Konversationsagent eine Rückfrage, hört das Panel wieder zu, ohne dass du das Aktivierungswort wiederholen musst. Leuchten die Bildschirmränder durchgehend orange, wird gerade eine Durchsage abgespielt oder ein Anruf klingelt.

In Panel Assistant 1.1 werden Mediaplayer, die gerade etwas im Bereich des Panels abspielen, leiser gestellt oder stummgeschaltet. Danach wird der vorherige Zustand wiederhergestellt. Um das zu verhindern, öffne in Home Assistant in den Optionen des Panels den Schritt **Sprache**. Schalte **Andere Mediaplayer in diesem Bereich leiser stellen, während das Panel zuhört** aus.

Wenn zwei Geräte innerhalb von zwei Sekunden dasselbe Aktivierungswort melden, antwortet nur eines, auch wenn sie sich in verschiedenen Bereichen befinden. Bei Panels mit der Panel-App 1.1.0-rc2 im selben Bereich antwortet das Panel, das das Aktivierungswort am besten gehört hat.

Gib den Geräten unterschiedliche Aktivierungswörter, um auszuwählen, welches antwortet. Verwenden sie die gemeinsame Liste unter **Alle Panels**, schalte **Sprachassistent** auf dem Panel aus, das nicht antworten soll.

<a id="announcements-and-starting-a-conversation"></a>

## Durchsagen und Gesprächsstart

Für diese Aktionen muss **Sprachassistent** eingeschaltet sein:

- **`assist_satellite.announce`** liest eine Nachricht vor, optional mit einem kurzen Signalton davor.
- **`assist_satellite.start_conversation`** liest eine Aufforderung vor und wartet anschließend auf die gesprochene Antwort. Der Konversationsagent muss das unterstützen. Der in Home Assistant integrierte Agent unterstützt es nicht.

Ohne Mikrofon oder Sprachassistenten kannst du die [Sprachausgabe](/de/manage/text-to-speech/#use-a-text-to-speech-voice) verwenden.

Ab 1.1.0-rc2 kannst du mit der Karte **Panel Assistant Durchsage** Durchsagen an deine Panels senden oder sie anrufen. Auf einem Smartphone oder Computer musst du Home Assistant dafür über HTTPS öffnen, auch zu Hause. Das Dashboard auf dem Panel selbst benötigt kein HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Die Assist-Schaltfläche von Home Assistant im Dashboard

Ab Version 1.1 der Panel-App kannst du über die Assist-Schaltfläche von Home Assistant den Sprachassistenten des Panels über HTTP oder HTTPS starten. **Sprachassistent** muss eingeschaltet und das Mikrofon nutzbar sein. Andernfalls öffnet Home Assistant seinen eigenen Assist-Dialog. Ist das Mikrofon stummgeschaltet, sagt das Panel, dass es nicht zuhören kann.

Ab Version 1.1 der Panel-App kann eine Dashboardseite Ton aufnehmen, wenn Home Assistant über HTTPS geladen wird. Während eine Seite aufnimmt, pausiert die Erkennung des Aktivierungsworts. Um Aufnahmen im Dashboard zu unterbinden, schalte unter Konfiguration → Dashboard die Option **Dashboard-Mikrofon** aus.

<a id="settings"></a>

## Einstellungen

Klappe die erweiterten Einstellungen der Karte **Sprache** auf, um diese Optionen anzuzeigen:

- **Aktivierungsempfindlichkeit:** Niedrig, Normal oder Hoch. Bei „Hoch“ reagiert das Panel leichter, aber auch häufiger versehentlich.
- **Mikrofonverstärkung (dB):** Erhöhe sie, wenn das Panel auf das Aktivierungswort reagiert, aber Befehle von der anderen Seite des Raums falsch versteht.
- **Audioquelle:** Belasse die Einstellung auf **Spracherkennung**, sofern du keine andere Anweisung erhalten hast.

Panel Assistant 1.1 und die Panel-App 1.1 ergänzen diese Einstellungen auf der Karte „Sprache“:

- **Mikrofon stummschalten:** Unterbindet sämtliche Mikrofoneingaben auf dem Panel für die Erkennung des Aktivierungsworts, Assist, den Raumton der Kamera und Dashboardseiten. Auf der Geräteseite des Panels in Home Assistant gibt es dafür auch einen Schalter.
- **Raumgeräuschsensor** (standardmäßig aus): Stellt den Sensor „Raumgeräuschpegel“ bereit. Er zeigt an, wie viele Dezibel der Geräuschpegel über dem Ruhepegel des Panels liegt. Es wird kein Ton aufgezeichnet oder gesendet. Der Sensor verwendet das Mikrofon auch bei ausgeschaltetem Sprachassistenten.
- **Adaptive Sprachlautstärke** (standardmäßig aus): Gibt Antworten und Durchsagen in einem ruhigen Raum leiser wieder. Dazu muss der Raumgeräuschsensor eingeschaltet sein. Mit **Adaptive Lautstärke, ruhiger Raum (%)** stellst du ein, wie leise die Sprachausgabe wird. Der Standardwert beträgt 70 % der Panel-Lautstärke.

<a id="wake-clips"></a>

## Aufnahmen vor der Aktivierung

Mit **Aufnahmen vor der Aktivierung speichern** kannst du hören, worauf das Panel reagiert hat. Bei jeder Aktivierung, die eine Konversation startet, sendet die Funktion die Audiodaten der vorherigen 3 Sekunden an Home Assistant.

Die Funktion setzt Panel Assistant 1.1 und die Panel-App 1.1 voraus. Sie wird nur angezeigt, solange das Panel mit Panel Assistant verbunden ist.

1. Klappe auf dem Panel selbst oder auf seiner Seite „Konfiguration“ in Panel Assistant die erweiterten Einstellungen der Karte **Sprache** auf.
2. Wähle aus, ob du 1 Stunde, 1 Tag oder 7 Tage lang Aufnahmen sammeln möchtest. Danach endet die Erfassung automatisch.
3. Auf der Seite „Konfiguration“ in Panel Assistant kannst du die Aufnahmen abspielen, herunterladen oder löschen.

Home Assistant löscht jede Aufnahme etwa 30 Tage nach dem Empfang. Die Aufnahmen sind nicht in den Backups von Home Assistant enthalten.

<a id="troubleshooting"></a>

## Fehlerbehebung

**Das Panel reagiert nie auf das Aktivierungswort.** Prüfe, ob **Sprachassistent** eingeschaltet und dein Aktivierungswort angekreuzt ist. Stelle dann die [**Aktivierungsempfindlichkeit**](#settings) auf „Hoch“.

**Das Panel reagiert, versteht dich aber nicht oder zeigt „Das habe ich nicht verstanden“ an.** Prüfe, ob die Pipeline des Aktivierungsworts sowohl Spracherkennung als auch Sprachausgabe bietet. Erhöhe dann die [**Mikrofonverstärkung (dB)**](#settings) etwas.

**Die Assist-Entität ist nicht verfügbar oder deaktiviert.** Prüfe, ob das Panel mit Home Assistant verbunden und **Sprachassistent** eingeschaltet ist. Panel Assistant deaktiviert die Entität, wenn ein verbundenes, kompatibles Panel meldet, dass die Sprachsteuerung ausgeschaltet ist.
