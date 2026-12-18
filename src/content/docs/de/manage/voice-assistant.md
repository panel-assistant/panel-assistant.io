---
title: Sprachassistent
description: Das Mikrofon eines Panels als Sprachassistenten für Assist in Home Assistant verwenden – Aktivierungswörter, Pipelines, Durchsagen und Fehlerbehebung.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Ein Panel mit Mikrofon kann als Sprachassistent für [Assist](https://www.home-assistant.io/voice_control/) in Home Assistant dienen. Es lauscht auf ein Aktivierungswort, überträgt deinen Befehl an Home Assistant und gibt die Antwort über seinen Lautsprecher aus. Du musst kein separates Gerät hinzufügen: Der Sprachassistent ist eine Entität `assist_satellite.<panel>` am vorhandenen Home Assistant-Gerät des Panels. Audio wird über dieselbe Verbindung übertragen, die das Panel bereits verwendet.

:::note
Die Karte „Sprachassistent“ wird angeboten, wenn das Geräteprofil ein Mikrofon angibt oder Android ein integriertes Mikrofon auf einem Panel meldet, dessen Profil dazu keine Angabe macht. Ein ungeprüftes Mikrofon muss die Aufnahmeprüfung des Panels bestehen, bevor das Lauschen beginnt. Wenn ein Profil ausdrücklich kein Mikrofon angibt, wird „Sprachassistent“ nicht angeboten.
:::

## Einschalten

Bei einer neuen Installation ist Sprachsteuerung standardmäßig eingeschaltet, wenn das Geräteprofil des Panels ein Mikrofon angibt. Vorhandene gespeicherte Einstellungen bleiben erhalten. Schalte auf anderen Panels, auf denen die Karte „Sprachassistent“ angeboten wird, **Sprachassistent** ein, um sie zu nutzen. Schalte ihn aus, wenn das Panel nicht auf ein Aktivierungswort lauschen soll.

1. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und öffne **Konfiguration** (zum Beispiel `http://<panel>:8888/` beim Standardport).
2. Aktiviere auf der Karte **Sprachassistent** die Einstellung **Sprachassistent**.
3. Aktiviere unter **Aktivierungswörter** jedes Wort, auf das das Panel lauschen soll.
4. Wähle unter **Aktivierungswort-Pipelines**, welche Assist-Pipeline jedes aktivierte Aktivierungswort verwenden soll.

Wenn der Sprachassistent aus ist, gibt er seinen Zugriff auf das Mikrofon frei. Meldet ein verbundenes, kompatibles Panel, dass der Sprachassistent ausgeschaltet ist, deaktiviert die Panel-Assistant-Integration die Assist-Entität des Panels in Home Assistant. Eine andere aktivierte Funktion, etwa Raumton der Kamera, kann das Mikrofon weiterhin verwenden.

## Aktivierungswörter und Pipelines

Das Panel enthält vier Aktivierungswörter: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** und **Alexa**. Mehrere können gleichzeitig aktiv sein und auf unterschiedliche Assist-Pipelines verweisen. So kann ein Aktivierungswort in einer anderen Sprache antworten oder einen anderen Konversationsagenten verwenden als ein anderes. Bleibt die Pipeline eines Aktivierungsworts auf dem Standardwert, verwendet es die von Home Assistant aktuell bevorzugte Pipeline. Wenn eine zugewiesene Pipeline später gelöscht wird, fällt dieses Aktivierungswort ebenfalls auf die bevorzugte Pipeline zurück.

Du kannst die aktiven Aktivierungswörter auch direkt in Home Assistant ändern: Die Einstellungen der Assist-Entität unter **Einstellungen > Sprachassistenten** oder auf der Geräteseite des Panels zeigen dieselbe Liste und schreiben Änderungen auf das Panel zurück. Welche Pipeline jedes Aktivierungswort verwendet, legst du auf der Seite „Konfiguration“ des Panels fest.

Die Erkennung des Aktivierungsworts läuft auf dem Panel selbst, weder in der Cloud noch auf deinem Home Assistant-Server. Das Panel sendet erst Audio an Home Assistant, wenn es ein Aktivierungswort hört, und nur so lange, wie die Spracherkennung deinen Befehl noch empfängt. Es hört mit der Übertragung auf, sobald Home Assistant das Ende des Befehls meldet. Solange **Aufnahmen vor der Aktivierung speichern** eingeschaltet ist, sendet das Panel zusätzlich die 3 Sekunden vor jeder Aktivierung, die eine Konversation startet. So kannst du hören, worauf das Panel reagiert hat. Siehe [Aufnahmen vor der Aktivierung](#aufnahmen-vor-der-aktivierung).

Du möchtest ein Aktivierungswort, das nicht in dieser Liste steht? Siehe [Eigene Aktivierungswörter](/de/manage/custom-wake-words/).

## Was das Panel anzeigt

Ein kurzer Signalton und eine Welle markieren den Moment, in dem das Panel ein Aktivierungswort hört. Während es zuhört, nachdenkt oder antwortet, bekommen die Bildschirmränder eine dezente, langsam pulsierende Färbung. Die Farbe zeigt, welche Pipeline antwortet: Panel Assistant weist jeder Pipeline bei ihrer ersten Verwendung durch irgendein Panel eine Farbe zu und behält diese Zuordnung bei. Dieselbe Pipeline sieht daher auf jedem Panel im Haus gleich aus. Hier musst du nichts konfigurieren.

Wenn der Konversationsagent der Pipeline eine Rückfrage stellt, beginnt das Panel selbstständig wieder zuzuhören, ohne dass du das Aktivierungswort wiederholen musst.

Wenn Home Assistant die gesprochene Antwort streamt, kann das Panel mit Panel Assistant 1.1 schon beim Eintreffen der ersten Audiodaten zu sprechen beginnen. Stellt der Agent eine Rückfrage, hört das Panel nach der vollständigen Wiedergabe wieder zu.

## Durchsagen und eine Konversation starten

Wenn der Sprachassistent eingeschaltet ist, spricht `assist_satellite.announce` eine Nachricht aus einer beliebigen Automatisierung oder einem Skript auf dem Panel, optional mit einem kurzen Signalton davor. `assist_satellite.start_conversation` spricht eine Aufforderung und lauscht anschließend auf die Antwort. Home Assistant erlaubt dies nur mit einem Konversationsagenten, der das eigenständige Starten einer Konversation unterstützt. Der integrierte Home Assistant-Agent unterstützt das nicht. Beide Dienste benötigen den eingeschalteten Sprachassistenten. Auf einem Panel ohne Mikrofon oder mit ausgeschaltetem Sprachassistenten kannst du über den Mediaplayer des Panels eine beliebige Text-to-Speech-Stimme verwenden. Siehe [Text-to-Speech](/de/manage/text-to-speech/#eine-text-to-speech-stimme-verwenden).

## Andere Mediaplayer im Raum

In Panel Assistant 1.1 gibt es in den Optionen des Panels in Home Assistant den Schritt **Sprachassistent**. Dort ist **Andere Mediaplayer in diesem Bereich leiser stellen, während das Panel zuhört** standardmäßig eingeschaltet. Bei einer Konversation werden gerade wiedergebende Mediaplayer im Bereich des Panels leiser gestellt oder stummgeschaltet, unabhängig von ihrer Integration. Danach wird der vorherige Zustand wiederhergestellt. Das übernimmt nur das Panel, das bei der Erkennung des Aktivierungsworts ausgewählt wurde.

## Mehrere Assistenten in einem Raum

Wenn zwei Geräte innerhalb von zwei Sekunden dasselbe Aktivierungswort an Assist in derselben Home Assistant-Instanz melden, ignoriert Assist die zweite Meldung. Das gilt auch für Geräte in verschiedenen Bereichen. Gib den Geräten unterschiedliche Aktivierungswörter, um per Sprache auszuwählen, welches antwortet.

<a id="the-dashboards-own-assist-button"></a>

## Die Assist-Schaltfläche von Home Assistant im Dashboard

Ab Version 1.1 der Panel-App kannst du über die Assist-Schaltfläche von Home Assistant den Sprachassistenten des Panels starten. Das funktioniert über HTTP oder HTTPS, wenn **Sprachassistent** eingeschaltet ist und das Mikrofon genutzt werden kann. Bietet das Panel kein natives Assist an, öffnet Home Assistant seinen eigenen Assist-Dialog.

Für Aufnahmen im Browser muss Home Assistant über HTTPS geladen werden. Nur Seiten mit demselben Ursprung (Origin) wie Home Assistant können das Mikrofon nutzen. Seiten mit einem anderen Ursprung können auch dann nicht aufnehmen, wenn sie im Dashboard eingebettet sind. Während eine Seite aufnimmt, pausiert die Erkennung des Aktivierungsworts. Nach Ende der Aufnahme wird die Erkennung fortgesetzt.

Wenn du Aufnahmen im Browser abschalten möchtest, schalte unter Konfiguration → Dashboard die Option **Dashboard-Mikrofon** aus. Diese Einstellung gilt nur für Aufnahmen im Browser.

## Einstellungen

Die Karte „Sprachassistent“ bietet neben der Aktivierungswortliste einige weitere Einstellmöglichkeiten:

- **Aktivierungsempfindlichkeit:** Niedrig, Normal oder Hoch. „Hoch“ senkt den Schwellenwert des Aktivierungswortmodells. Das Panel reagiert dadurch leichter, aber auch eher auf eine falsche Übereinstimmung. „Niedrig“ verlangt vor der Aktivierung eine deutlichere Übereinstimmung.
- **Mikrofonverstärkung (dB):** Verstärkt nur das Audio, das zur Transkription an Home Assistant gesendet wird, niemals das Audio, das der Aktivierungswort-Erkenner selbst analysiert. Erhöhe sie, wenn das Aktivierungswort zuverlässig auslöst, aber aus der Entfernung gesprochene Befehle überhört oder falsch verstanden werden.
- **Audioquelle:** Die Android-Audioquelle für die Mikrofonaufnahme. Belasse den Standard (`voice_recognition`), sofern du keine andere Anweisung erhalten hast.

Panel Assistant 1.1 und die Panel-App 1.1 ergänzen diese Einstellungen auf der Karte **Sprachassistent**:

- **Mikrofon stummschalten** unterbindet sämtliche Mikrofoneingaben auf dem Panel, darunter das Aktivierungswort, Assist, den Raumton der Kamera und den Mikrofonzugriff von Dashboardseiten. Ein Anruf im Dashboard, etwa über eine Gegensprechkarte, bleibt verbunden, überträgt aber nur Stille. Android kann das Mikrofon deshalb weiterhin als aktiv anzeigen. Am Gerät des Panels in Home Assistant gibt es dafür auch einen Schalter, den du in Automatisierungen verwenden kannst. Die Android-eigene Mikrofonstummschaltung ist davon unabhängig, sofern das Panel sie anbietet.
- **Raumgeräuschsensor** (standardmäßig aus) meldet den Geräuschpegel als Sensor „Raumgeräuschpegel“ an Home Assistant, in Dezibel über dem Ruhepegel des Panels. Das Panel überträgt nur den Messwert. Es zeichnet keinen Ton auf und sendet keinen. Auch bei ausgeschaltetem Sprachassistenten aktiviert diese Einstellung das Mikrofon für die Messung.
- **Adaptive Sprachlautstärke** (standardmäßig aus) nutzt den Messwert des Raumgeräuschsensors, um Antworten und Durchsagen in einem ruhigen Raum leiser und in einem lauten Raum bis zur eingestellten Panel-Lautstärke wiederzugeben. Dazu muss der Raumgeräuschsensor eingeschaltet sein. Musik und andere Medien bleiben auf der Panel-Lautstärke. Mit **Adaptive Lautstärke in einem ruhigen Raum (%)** stellst du ein, wie leise die Sprachausgabe wird. Der Standardwert beträgt 40 % der Panel-Lautstärke.

## Aufnahmen vor der Aktivierung

**Aufnahmen vor der Aktivierung speichern** erfasst die 3 Sekunden vor jeder Aktivierung, die eine Konversation startet, und sendet den Ton an Home Assistant. So kannst du hören, worauf das Panel reagiert hat, etwa bei einer versehentlichen Aktivierung oder beim [Trainieren eines Aktivierungsworts](/de/manage/custom-wake-words/#testen-und-abstimmen). Die Funktion setzt Panel Assistant 1.1 und die Panel-App 1.1 voraus und ist nur verfügbar, solange das Panel mit Panel Assistant verbunden ist.

Auf der Karte **Sprachassistent** legst du ein Ende für die Erfassung fest: nach 1 Stunde, 1 Tag oder 7 Tagen. Zum gewählten Zeitpunkt endet sie automatisch. Home Assistant löscht jede Aufnahme 30 Tage nach ihrer Erstellung und nimmt sie nicht in seine Backups auf. Auf der Seite **Konfiguration** des Panels in Panel Assistant kannst du einzelne Aufnahmen abspielen oder löschen und alle Aufnahmen gesammelt herunterladen oder löschen. Zu jeder Aufnahme siehst du das Aktivierungswort, seine Bewertung und ob ein Befehl folgte. Nur der Eigentümer des Panels kann die Aufnahme einschalten. Panel Assistant, Profile und importierte Einstellungen können sie nicht einschalten.

## Fehlerbehebung

**Das Panel reagiert nie auf das Aktivierungswort.** Prüfe, ob **Sprachassistent** eingeschaltet und das gesprochene Wort unter **Aktivierungswörter** aktiviert ist. Probiere **Aktivierungsempfindlichkeit: Hoch** und sprich von deinem üblichen Standort, nicht direkt neben dem Mikrofon.

**Es reagiert, versteht aber den Befehl nicht.** Erhöhe **Mikrofonverstärkung (dB)** etwas und versuche es erneut. Das betrifft nur das zur Transkription gesendete Audio und sorgt nicht von sich aus für leichteres Aktivieren. Wenn du ein eigenes Aktivierungswort trainierst, protokolliert das Panel auch knapp verfehlte Erkennungen mit ihrer erreichten Bewertung. So erkennst du am direktesten, ob ein verpasstes Aktivierungswort knapp danebenlag oder deutlich verfehlt wurde. Siehe [Eigene Aktivierungswörter](/de/manage/custom-wake-words/#testen-und-abstimmen).

**Die Assist-Entität ist nicht verfügbar oder deaktiviert.** Prüfe, ob das Panel mit Home Assistant verbunden und **Sprachassistent** eingeschaltet ist. Wenn sowohl die Panel-App als auch die Integration mindestens Version 1.0.0 haben, kannst du den Sprachassistenten auf einem verbundenen, kompatiblen Panel unter Umständen einschalten, indem du die Assist-Entität in Home Assistant wieder aktivierst. Das funktioniert, wenn die Integration die Entität deaktiviert hat, weil der Sprachassistent ausgeschaltet war. Wenn die Option dort verfügbar ist, kannst du **Sprachassistent** auch auf der Seite **Konfiguration** des Panels einschalten.
