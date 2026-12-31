---
title: 'Reparaturen'
description: 'So behebst du die Probleme, die Panel Assistant in Home Assistant unter „Reparaturen“ meldet.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Öffne in Home Assistant **Einstellungen → System → Reparaturen** und wähle die Meldung von Panel Assistant aus. **Mehr erfahren** öffnet den passenden Abschnitt weiter unten. Gibt es keinen passenden Abschnitt, folge den Anweisungen in der Reparaturmeldung.

Wenn keine Reparaturmeldung das Problem erklärt, sieh unter [Fehlerbehebung](/de/manage/troubleshooting/) nach.

<a id="remove-panel-assistant-from-panel"></a>

## Panel Assistant von &lt;panel&gt; entfernen

Auf dem Panel ändert sich erst etwas, wenn du bestätigst.

- **Wenn du die App behalten möchtest:** Wähle **Panel Assistant behalten**.
- **Wenn du die App entfernen möchtest:** Wähle **Panel Assistant entfernen**, lies nach, [was beim Entfernen passiert und wie du die App neu installierst](/de/manage/removal-risks/), und wähle dann **OK**.

Wenn die App erfolgreich entfernt wurde, wird das Panel auch aus Home Assistant gelöscht. Falls dich die Reparaturmeldung auffordert, Home Assistant auf dem Panel zuzulassen, tue das und bestätige anschließend erneut das Entfernen.

<a id="panel-app-too-old"></a>

## Panel-App zu alt

Öffne in Home Assistant **Einstellungen → System → Updates**, installiere das App-Update für dieses Panel und warte, bis es sich wieder verbindet. Wird kein Update angeboten, folge der [Anleitung für ein Panel, das sich nicht aktualisieren lässt](/de/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Installiere nicht auf gut Glück eine ältere Version.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Auf dem Panel läuft noch die alte App

Ab Version 1.0 kann Panel Assistant die alte ha-paneld-App nicht automatisch migrieren. Wenn du sie ersetzt, wird das Panel in Home Assistant als neues Gerät mit neuem Verlauf angelegt.

1. Öffne in der Weboberfläche der alten App **Installieren** und wähle **Einstellungen exportieren**. Bei Versionen vor 0.9.5 wähle stattdessen unter **Konfigurieren** die Option **Paket exportieren**.

   Sichere die Datei, bevor du die App entfernst. Passwörter und Tokens sind standardmäßig nicht enthalten. Notiere dir daher alle, die du wieder brauchst.

2. Lies nach, [welche Folgen das Entfernen für dein Panel haben kann](/de/manage/removal-risks/), bevor du den Startbildschirm änderst. Lass ADB über das Netzwerk auf Port **5555** aktiviert, damit Panel Assistant die neue App installieren kann.

   Starte das Panel zwischen dem Entfernen der alten App und der Installation der neuen App nicht neu. Von manchen Startbildschirmen aus lassen sich die Android-Einstellungen nicht öffnen. Das betrifft unter anderem Shelly Wall Displays und Sonoff NSPanel Pro-Panels mit einer Firmwareversion unter 4.0.0.

   Du brauchst die Android-Einstellungen, wenn das Panel nicht in Panel Assistant eingerichtet ist oder die alte App eine Version vor 0.9.8 hat. Prüfe jetzt, ob du [die Android-Einstellungen aus der alten App öffnen kannst](/de/manage/removal-risks/#opening-android-settings-from-ha-paneld). Falls das nicht geht, brich hier ab und verwende die alte App weiter.

   Wenn du mit der alten App Hersteller-Apps deaktiviert hast, öffne in der alten App die Seite **Installieren** und wähle **Startbildschirm wiederherstellen**. Bei Versionen vor 0.9.8 wähle stattdessen unter **Herstellerpakete** neben jeder App **Wieder aktivieren** (vor 0.9.5 unter **Konfigurieren**).

3. Entferne die alte App. Wenn das Panel in Panel Assistant eingerichtet ist und die alte App mindestens Version 0.9.8 hat, öffne in Home Assistant das Menü **Konfigurieren** des Panels.

   Wähle **Von diesem Panel entfernen** und dann **OK**. Dadurch wird die alte App deinstalliert und das Panel aus Home Assistant gelöscht.

   Öffne andernfalls die Android-Einstellungen aus der alten App. Das gilt auch, wenn das Entfernen mit einem Fehler abbricht, den du nicht beheben kannst. Wähle unter Apps zuerst eine andere Startbildschirm-App als Standard aus. Öffne dann ha-paneld und wähle **Deinstallieren**.

   Wenn du die Android-Einstellungen nicht öffnen kannst oder keine andere Startbildschirm-App zur Auswahl steht, deinstalliere die App nicht. Verwende die alte App weiter. Setze das Panel nicht zurück.

4. Entferne alle noch vorhandenen Einträge für dieses Panel aus Panel Assistant. [Füge das Panel dann hinzu](/de/install/installing-ha-paneld/) und verwende dafür die aktuelle Version von Panel Assistant. Wenn du nach einer Version gefragt wirst, wähle die neueste 1.0-Version. Ab App-Version 1.1.0-rc2 lassen sich die Einstellungen der alten App nicht mehr importieren.

   Schließe die Einrichtung des Panels auf der verlinkten Seite ab. Kehre dann zu Home Assistant zurück und wähle **OK**.

5. Öffne in der Weboberfläche der neuen App **Installieren**, wähle **Einstellungen importieren…** und anschließend deine Exportdatei aus. Prüfe die Änderungen, bevor du sie übernimmst.

   MQTT-Einstellungen werden nicht übernommen. Die Standardwerte der alten App können die der neuen App ersetzen. Prüfe daher unter **Konfigurieren** den Sprachassistenten und den Entitätsfilter.

6. Öffne **Konfigurieren → Verbindung mit Home Assistant** und wähle neben **Browser-Anmeldung** die Option **Erneut verbinden**. Beim Import kann ein Teil der Anmeldedaten gelöscht werden.

   Prüfe, ob das Dashboard geladen wird und das Panel in Home Assistant als verbunden angezeigt wird. Aktualisiere dann die Automationen, die die alten Entitäten verwenden.

<a id="panel-permissions"></a>

## Panel-Berechtigungen

Einige Panel-Funktionen sind erst verfügbar, wenn Android die nötigen Berechtigungen erteilt hat. Das Dashboard funktioniert weiterhin.

1. Öffne auf dem Panel die Android-Einstellungen → Apps → Panel Assistant. Erlaube den Zugriff auf Kamera und Mikrofon sowie Benachrichtigungen, sofern die jeweiligen Optionen aufgeführt sind.
2. Aktiviere unter „Spezieller App-Zugriff“ die Optionen „Systemeinstellungen ändern“ und „Über anderen Apps einblenden“.
3. Aktiviere Panel Assistant unter Bedienungshilfen.
4. Kehre zur Reparaturmeldung zurück und wähle **OK**.

Die Kameraberechtigung ist erforderlich, solange die Kamera eingeschaltet ist. Die Mikrofonberechtigung ist erforderlich, solange die Kamera oder der Sprachassistent eingeschaltet ist.

<a id="finish-setting-up"></a>

## Einrichtung abschließen

1. Vergewissere dich, dass das Panel eingeschaltet und verbunden ist. Schließe bei Bedarf den Einrichtungsassistenten auf dem Panel ab.
2. Warte, bis alle laufenden Installationen oder Updates auf diesem Panel abgeschlossen sind.
3. Öffne die Reparaturmeldung, wähle **Einrichtung jetzt abschließen**, sofern die Option angeboten wird, und dann **OK**.
4. Lass Home Assistant auf dem Panel zu, wenn du dazu aufgefordert wirst. Wenn Android nach Geräteadministratorrechten fragt, bestätige die Anfrage, damit die App den Bildschirm sperren kann.

Falls die Einrichtung weiterhin fehlschlägt, behebe die in der Reparaturmeldung unter **Ergebnis der Prüfung** angegebene Ursache und versuche es erneut.

Wenn du das Panel unverändert lassen möchtest, wähle **Nicht mehr fragen**, sofern die Option angeboten wird. Bei der nächsten Installation oder dem nächsten Update, das du für dieses Panel startest, wird dieser Einrichtungsschritt erneut ausgeführt.

<a id="panel-proximity-setup"></a>

## Näherungssensor des Panels einrichten

Das Panel lässt sich erst durch Winken aufwecken, wenn der Näherungssensor eingerichtet ist. Panels, die das Aufwecken durch Berührung unterstützen, lassen sich weiterhin so aufwecken.

1. Öffne auf der Seite **Konfigurieren** dieses Panels den Abschnitt **Anwesenheit & Aufwecken** und wähle **Näherungssensor auf dem Panel einrichten**.
2. Stell dich vor das Panel und folge den Anweisungen auf dem Bildschirm.

Wenn du das nicht möchtest oder sich die Einrichtung nicht abschließen lässt, deaktiviere **Durch Winken aufwecken** oder wähle bei der Reparaturmeldung **Ignorieren**.

Für den automatischen Ruhezustand kann dieselbe Einrichtung erforderlich sein, wenn **Anwesenheit** auf **Automatisch**, **Manuell** oder **Hybrid** eingestellt ist. Der automatische Ruhezustand bleibt ausgesetzt, bis der Sensor kalibriert ist. Auf manchen Panels können die Modi **Automatisch** und **Hybrid** aus deinen Berührungen lernen.

<a id="dashboard-unfiltered"></a>

## Dashboard ungefiltert

Das Panel lädt alle Entitäten aus Home Assistant statt nur diejenigen, die sein Dashboard verwendet.

1. Öffne in der Seitenleiste von Panel Assistant dieses Panel und dann **Entitäten**, um zu sehen, worauf es wartet.
2. Triff dort alle ausstehenden Entscheidungen zu markierten Regeln.
3. Wenn Home Assistant die Anmeldung abgelehnt hat, melde dich unter **Konfigurieren** erneut an.
4. Wenn Panel Assistant eine neuere Browser-Engine für das Panel anbietet, installiere sie.

Das Panel kehrt dann zum gefilterten Dashboard zurück und die Reparaturmeldung verschwindet automatisch.

<a id="voice-microphone-silent"></a>

## Mikrofon des Sprachassistenten bleibt stumm

Das Panel wartet nicht auf ein Aktivierungswort, weil bei der Mikrofonprüfung nur Stille oder gleichmäßige Hintergrundgeräusche aufgezeichnet wurden.

1. Öffne in der Seitenleiste von Panel Assistant dieses Panel und dann **Konfigurieren → Sprachassistent**.
2. Schalte den Sprachassistenten aus und wieder ein, um die Prüfung zu wiederholen.
3. Falls die Prüfung erneut fehlschlägt, ändere die erweiterte Einstellung **Audioquelle** auf derselben Karte.

Nach erfolgreicher Prüfung verschwindet die Reparaturmeldung. Sie verschwindet auch, wenn du den Sprachassistenten ausschaltest.

<a id="voice-microphone-no-audio"></a>

## Keine Audiodaten vom Mikrofon des Sprachassistenten

Das Panel wartet nicht auf ein Aktivierungswort, weil bei der Mikrofonprüfung keine Audiodaten eingegangen sind. Folge den Schritten unter [Mikrofon des Sprachassistenten bleibt stumm](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Keine Audiodaten vom Mikrofon des Sprachassistenten – Details

Bei der Mikrofonprüfung sind keine Audiodaten eingegangen. Die Reparaturmeldung zeigt den vom Panel gemeldeten Fehler an. Folge den Schritten unter [Mikrofon des Sprachassistenten bleibt stumm](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Aktivierungswort beibehalten

Dieses Panel hat ein eigenes Modell mit derselben Aktivierungswort-ID und verwendet daher nicht das gemeinsame Modell. Wenn das beabsichtigt ist, lass die Einstellung unverändert.

Um das gemeinsame Modell zu verwenden, öffne das Panel in Panel Assistant und wähle dann **Konfiguration**, **Aktivierungswörter**. Blende in 1.1 zuerst die erweiterten Einstellungen der Karte **Sprachassistent** ein.

Importiere dort das zugehörige .json-Manifest und die .tflite-Datei des gemeinsamen Modells. Dadurch wird die gemeinsame Kopie ersetzt und andere Panels werden möglicherweise aktualisiert.

Wenn das Panel stattdessen **In allen Panels ändern** anzeigt, folge der Anleitung zum [Ersetzen eines gemeinsamen Aktivierungsworts](/de/manage/custom-wake-words/#replacing-a-shared-wake-word). Du benötigst beide Dateien und einen neuen Namen dafür. Wenn du die Dateien nicht hast, lass alles unverändert.

<a id="wake-word-refused"></a>

## Aktivierungswort abgelehnt

Dieses Panel hat das gemeinsame Aktivierungswort abgelehnt. Die anderen Aktivierungswörter des Panels funktionieren weiterhin.

1. Gehe vom in der Reparatur genannten Grund aus und korrigiere das microWakeWord-Modell oder trainiere es neu.
2. Öffne dieses Panel in Panel Assistant und wähle dann **Konfigurieren**, **Aktivierungswörter**.
3. Blende in 1.1 zuerst die erweiterten Einstellungen der Karte **Sprachassistent** ein. Importiere das zugehörige .json-Manifest und die .tflite-Datei. Dadurch wird die gemeinsame Kopie ersetzt und andere Panels werden möglicherweise aktualisiert.
4. Wähle das Aktivierungswort aus, wenn das Panel darauf hören soll.

Wenn das Panel stattdessen **In allen Panels ändern** anzeigt, folge der Anleitung zum [Ersetzen eines gemeinsamen Aktivierungsworts](/de/manage/custom-wake-words/#replacing-a-shared-wake-word) und verwende dabei die korrigierten Dateien. Behalte das alte Aktivierungswort, bis das neue funktioniert, denn wenn du es entfernst, wird es von allen Panels entfernt.

<a id="volume-number-removed"></a>

## Zahlenentität für die Lautstärke entfernt

Die Lautstärke des Panels wird jetzt über dessen Mediaplayer gesteuert. Die separate Zahlenentität für die Lautstärke wurde entfernt.

1. Öffne Automatisierungen oder Skripte und suche die in der Reparatur aufgeführten Einträge.
2. Ersetze die Aktionen number.set_value für die entfernte Zahlenentität durch media_player.volume_set für den Mediaplayer des Panels.
3. Setze volume_level auf einen Wert zwischen 0 und 1, zum Beispiel 0.5 für 50 %.
4. Aktualisiere alle weiteren Verweise auf die alte Zahlenentität, speichere die Änderungen und prüfe, ob jeder Verweis funktioniert. Ignoriere anschließend die Reparatur.

<a id="restart-required"></a>

## Neustart erforderlich

Home Assistant verwendet noch die vorherige Version von Panel Assistant. Öffne die Reparatur und wähle **OK**, wenn du bereit bist, Home Assistant neu zu starten.

<a id="panel-user-mismatch"></a>

## Panel-Benutzer stimmt nicht überein

Ein bei Home Assistant angemeldeter Benutzer hat eine Verbindung als dieses Panel angefordert. Wähle **OK** nur, wenn du den in der Reparatur genannten Benutzer für dieses Panel eingerichtet hast. Wenn du die Anfrage nicht erwartet hast, schließe den Dialog und ignoriere die Reparatur.

Wenn das Panel bereits ein anderes Konto hat, wird dieses nach der Bestätigung nicht mehr akzeptiert.

<a id="no-update-route"></a>

## Keine Möglichkeit zur Aktualisierung

Folge der [Anleitung für ein Panel, das sich nicht aktualisieren lässt](/de/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Stelle den Debugging-Zugriff oder die USB-Verbindung nur dann wieder her, wenn die Anleitung dich dazu auffordert.

Das Panel funktioniert mit der aktuellen App-Version weiter.

<a id="merged-panel-identity"></a>

## Zusammengeführte Panel-Identität

Mehrere Panels melden dieselbe Identität, sodass Home Assistant sie nicht unterscheiden kann.

1. Aktualisiere die App auf allen betroffenen Panels, damit jedes seine eigene Identität meldet.
2. Lösche das zusammengeführte Gerät in Home Assistant. Dadurch werden auch seine Steuerelemente, Sensoren, sein Speicherverlauf und seine Aktivierungsaufnahmen gelöscht. Die App auf dem Panel und ihre Einstellungen bleiben jedoch erhalten.
3. Füge jedes Panel einzeln wieder hinzu.
4. Überprüfe alle Entitäten, die durch eine frühere Version deaktiviert wurden. Sie werden nicht automatisch wiederhergestellt.

<a id="installer-failure"></a>

## Fehler im Installationsprogramm

Öffne den [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) der Reparatur, behebe die darin genannte Ursache und wähle dann **Erneut versuchen**.

Solange du nicht weißt, was installiert ist, starte keine neue automatische Installation, deinstalliere nichts und setze das Panel nicht zurück. Siehe [Wiederherstellung der Installation](/de/manage/troubleshooting/#a-network-install-stopped-partway).

**Fehler löschen** löscht den Bericht und ändert nichts am Panel.

<a id="installer-failure-authorization-failed"></a>

## Fehler im Installationsprogramm: Autorisierung fehlgeschlagen

Die Installation wurde gestoppt, bevor etwas am Panel geändert wurde. Füge das Panel mit derselben Adresse erneut hinzu und autorisiere Home Assistant auf dem Panel, falls du dazu aufgefordert wirst. Falls das fehlschlägt, sende einen [Supportbericht](/de/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Fehler im Installationsprogramm: Vorabprüfung nicht bestanden

Die App wurde nicht installiert, weil das Panel eine Prüfung nicht bestanden hat. Behebe das im [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) genannte Problem. Prüfe, ob du weiterhin das ausgewählte Panel und die ausgewählte Version verwenden möchtest, und wähle dann **Erneut versuchen**.

<a id="installer-failure-artifact-rejected"></a>

## Fehler im Installationsprogramm: Installationspaket abgelehnt

Die App wurde nicht installiert, weil die Version nicht überprüft oder vorbereitet werden konnte. Behebe das im [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) genannte Problem und versuche es dann über die Reparatur erneut.

<a id="installer-failure-transport-failed"></a>

## Fehler im Installationsprogramm: Übertragung fehlgeschlagen

Home Assistant konnte die Übertragung oder Installation der App nicht abschließen. Stelle die Verbindung zum Panel wieder her und wähle dann **Erneut versuchen**. Panel Assistant überprüft das Panel, bevor der Vorgang fortgesetzt wird.

<a id="installer-failure-install-failed"></a>

## Fehler im Installationsprogramm: Installation fehlgeschlagen

Android hat die Installation abgelehnt. Behebe den im [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) genannten Android-Fehler und wähle dann **Erneut versuchen**.

<a id="installer-failure-launch-failed"></a>

## Fehler im Installationsprogramm: App-Start fehlgeschlagen

Die App ist installiert, wurde aber nicht gestartet. Öffne Panel Assistant über die App-Liste des Panels und wähle dann **Erneut versuchen**. Wenn sich die App nicht öffnen lässt, lies den [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Fehler im Installationsprogramm: Funktionsprüfung fehlgeschlagen

Home Assistant hat von der App über TCP-Port 8888 keine Antwort erhalten.

1. Prüfe, ob das Panel eingeschaltet und mit seinem üblichen Netzwerk verbunden ist. Öffne dann Panel Assistant auf dem Panel.
2. Prüfe in deinem Router, ob die Adresse des Panels mit der in Home Assistant eingegebenen Adresse übereinstimmt.
3. Wenn sie übereinstimmt, erlaube Home Assistant in deinen Firewall- oder Netzwerkregeln den Zugriff auf das Panel über TCP-Port 8888.
4. Füge das Panel mit seiner aktuellen Adresse erneut hinzu.
5. Wenn die Reparatur danach noch angezeigt wird, wähle **Fehler löschen**.

<a id="installer-failure-ambiguous-mutation"></a>

## Fehler im Installationsprogramm: Änderungen am Panel unklar

Panel Assistant kann nicht feststellen, ob der fehlgeschlagene Versuch das Panel verändert hat. Deinstalliere die App nicht, lösche keine App-Daten und setze das Panel nicht zurück, um die Meldung zu entfernen.

Lies den [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) der Reparatur.

Wenn Panel Assistant auf dem Panel installiert ist und sich öffnen lässt, wähle **Erneut versuchen**. Andernfalls [bitte um Hilfe](/de/manage/troubleshooting/#the-install-may-have-changed-the-panel), bevor du es erneut versuchst.

<a id="installer-failure-verification-required"></a>

## Fehler im Installationsprogramm: Überprüfung erforderlich

Panel Assistant muss das Panel überprüfen, bevor es etwas Weiteres installiert.

Deinstalliere die App nicht, lösche keine App-Daten und setze das Panel nicht zurück, um die Meldung zu entfernen. Lies den [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead).

Wenn Panel Assistant auf dem Panel installiert ist und sich öffnen lässt, wähle **Erneut versuchen**. Andernfalls [bitte um Hilfe](/de/manage/troubleshooting/#the-install-may-have-changed-the-panel), bevor du es erneut versuchst.

<a id="installer-failure-update"></a>

## Fehler im Installationsprogramm: Aktualisierung

Home Assistant konnte nicht bestätigen, dass die Aktualisierung abgeschlossen wurde. Möglicherweise ist die App bereits aktualisiert, die Browser-Engine (WebView) aber noch nicht. Solange du dir unsicher bist, deinstalliere die App nicht und setze das Panel nicht zurück.

1. Wenn die Reparatur **Aktualisierungen zulassen** anbietet, wähle diese Option, um Home Assistant auf dem Panel zu autorisieren.
2. Lies den [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) und behebe das darin genannte Verbindungs- oder Installationsproblem.
3. Wähle **Erneut versuchen**. Wenn nur noch die Browser-Engine aktualisiert werden muss und die App-Version bestätigt ist, wird die App nicht erneut installiert.

Wenn sich die Browser-Engine nicht aktualisieren lässt, lies die [WebView-Anleitung](/de/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Fehler im Installationsprogramm: Erneuter Versuch angehalten

Eine Sicherheitsprüfung oder ein unerwarteter Fehler hat den erneuten Versuch angehalten. Solange du dir unsicher bist, was installiert ist, installiere die App nicht neu, deinstalliere sie nicht und setze das Panel nicht zurück.

Behebe die im [Supportbericht](/de/home-assistant/support-report/#copy-the-report-instead) genannte Ursache. Prüfe, ob du weiterhin das ausgewählte Panel und die ausgewählte Version verwenden möchtest, und wähle dann **Erneut versuchen**.

<a id="panel-address-unreachable"></a>

## Panel-Adresse nicht erreichbar

Home Assistant kann das Panel weiterhin steuern, aber das Panel antwortet nicht mehr unter der gespeicherten Adresse. Verbinde das Panel wieder mit deinem Netzwerk oder [füge dasselbe Panel erneut hinzu](/de/install/installing-ha-paneld/), diesmal unter seiner aktuellen Adresse. Gib unter dieser Adresse kein anderes Panel frei.

<a id="panel-address-unverified"></a>

## Panel-Adresse nicht verifiziert

Home Assistant kann das Panel weiterhin steuern, konnte aber die Adresse des Panels nicht verifizieren. Verbinde das Panel wieder mit deinem Netzwerk oder [füge dasselbe Panel erneut hinzu](/de/install/installing-ha-paneld/), diesmal unter seiner aktuellen Adresse. Gib unter dieser Adresse kein anderes Panel frei.

<a id="panel-identity-mismatch"></a>

## Panel-Identität stimmt nicht überein

Möglicherweise antwortet unter der Adresse dieses Panels ein anderes Panel oder eine andere Installation. Daher werden die Statusdaten des Panels nicht akzeptiert und die Steuerung wird verweigert.

Überprüfe das Panel und seine Adresse. Wenn sich die Adresse des Panels geändert hat, füge es unter seiner aktuellen Adresse erneut hinzu. Gib niemals eine andere Identität allein deshalb frei, weil sie die alte Adresse verwendet.

<a id="panel-link-shared"></a>

## Mehrfach zugeordnete Panel-Verknüpfung

Panel Assistant kann nicht feststellen, zu welchem vorhandenen Eintrag ein neu installiertes Panel gehört. Behalte die Einträge der Panels, die du noch verwendest. Entferne nur ungenutzte Einträge oder füge das neu installierte Panel separat hinzu.

<a id="panel-identity-confirmation"></a>

## Panel-Identität bestätigen

Panel Assistant konnte Panels mit neuen Identitäten nicht ihren bisherigen Konfigurationen zuordnen. Überprüfe für jedes Panel in der Liste den Namen und die Adresse. Wähle **OK** nur, wenn jedes aufgeführte Panel zu seiner bisherigen Konfiguration gehört.

<a id="installer-failure-adb-authorization"></a>

## Installationsfehler: ADB-Autorisierung

1. Wähle in der Reparatur **Updates zulassen** und dann **OK**.
2. Aktiviere auf dem angegebenen Panel **Von diesem Computer immer zulassen** und tippe auf **Zulassen**.
3. Kehre zur Reparatur zurück und wähle **Erneut versuchen**.

<a id="adb-update-authorization"></a>

## Autorisierung für Updates über ADB

Home Assistant kann dieses Panel erst aktualisieren, wenn das Panel dies zulässt. Öffne die Reparatur und wähle **OK**. Aktiviere auf dem angegebenen Panel **Von diesem Computer immer zulassen** und tippe auf **Zulassen**.

<a id="home-assistant-certificate"></a>

## Zertifikat von Home Assistant

Das Panel ist angemeldet, kann aber das Zertifikat unter seiner Home Assistant-Adresse nicht verifizieren. Für die Zertifikatswiederherstellung brauchst du Panel Assistant 1.1 und eine Panel-App, die diese Funktion unterstützt.

1. Wenn die Reparatur anzeigt, dass die Wiederherstellung läuft, gib dem Panel Zeit, die Verbindung wiederherzustellen.
2. Überprüfe andernfalls, ob die auf dem Panel eingestellte Adresse auf deine Home Assistant-Instanz verweist.
3. Überprüfe, ob das Zertifikat noch gültig ist und diese Adresse abdeckt.
4. Wenn ein Reverse-Proxy das Zertifikat bereitstellt, richte auf dem Proxy ein Zertifikat ein, dem das Panel bereits vertraut. Du kannst auch eine Home Assistant-Adresse mit einem vertrauenswürdigen Zertifikat verwenden.

Einige Panels können nach fünf Minuten ohne Verbindung den verwalteten ADB-Zugriff über das Netzwerk für die Zertifikatswiederherstellung wieder aktivieren. Sobald sie wieder verbunden sind, deaktivieren sie ihn wieder.

<a id="local-https-for-new-panels"></a>

### Lokales HTTPS für neue Panels

Wenn Home Assistant unverschlüsseltes HTTP verwendet, kannst du für neue Panels eine separate HTTPS-Adresse hinzufügen. Dafür brauchst du Panel Assistant 1.1.0-rc2 oder neuer und eine Panel-App, die diese Funktion unterstützt.

1. Öffne in Home Assistant **Einstellungen → Geräte & Dienste → Panel Assistant** und wähle bei einem beliebigen Panel **Konfiguration**.
2. Wähle **Lokales HTTPS**, schalte **Lokales HTTPS für neue Panels aktivieren** ein und wähle **Absenden**.

Die Adresse verwendet Port 8124 (TCP) der erkannten privaten IP-Adresse von Home Assistant. Dein aktueller HTTP-Port, vorhandene Clients und bereits konfigurierte Panels bleiben unverändert.

Schließe die Anmeldung auf einem neuen Panel ab, damit es die Adresse und das Zertifikat verwenden kann.

<a id="panel-storage-low"></a>

## Wenig Speicherplatz auf dem Panel

Das Panel funktioniert weiterhin, aber der Platz für das nächste App-Update reicht möglicherweise nicht aus.

1. Starte das Panel neu und entsperre es, falls du dazu aufgefordert wirst.
2. Ist die Reparatur nach zehn Minuten noch da, entferne ungenutzte Apps in den Android-Einstellungen des Panels.

Behalte Panel Assistant und seine Daten auf dem Panel. Wenn du die App-Daten löschst, gehen die Einstellungen und die Kopplung verloren.

<a id="another-home-assistant"></a>

## Andere Home Assistant-Instanz

Dieses Panel ist für eine andere Home Assistant-Instanz eingerichtet. Wenn du es hier hinzufügst, bleiben der gespeicherte Server und das gespeicherte Konto unverändert.

Wenn das Panel zum anderen Server gehört, lass seine Einstellungen unverändert und ignoriere diese Reparatur. So verbindest du es stattdessen mit dieser Instanz:

1. Öffne direkt auf dem Bildschirm des Panels **Konfiguration** und dann **Home Assistant-Verbindung**.
2. Gib die Adresse dieser Home Assistant-Instanz ein und speichere sie.
3. Stelle die Verbindung wieder her und melde dich mit dem Konto an, das das Panel verwenden soll.

<a id="entity-filter-not-converged"></a>

## Entitätsfilter nicht synchronisiert

Seit mindestens 30 Minuten hat das Panel ein und dieselbe Aktualisierung des Entitätsfilters nicht übernommen. Das Dashboard des Panels verwendet weiterhin die bisherige Auswahl an Entitäten. Diese Reparatur ist ab Panel Assistant 1.1 verfügbar.

Wenn auf dem Dashboard etwas fehlt oder veraltet ist, starte das Panel neu. Entsperre es, wenn du dazu aufgefordert wirst. Die Reparatur verschwindet, sobald das Panel die Aktualisierung übernimmt.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse des Entitätsfilters nicht verfügbar

Panel Assistant konnte ein Dashboard nicht lesen oder analysieren. Überprüfe, ob sich das Dashboard in Home Assistant öffnen lässt. Wenn der Status bestehen bleibt, suche unter **Einstellungen → System → Protokolle** nach Fehlern von Panel Assistant.

Dieser Status ist ab Panel Assistant 1.1 verfügbar.

<a id="panel-storage-writes"></a>

## Schreibzugriffe auf den Panel-Speicher

Das Panel funktioniert weiterhin. In letzter Zeit hat es so viele Daten geschrieben, dass der Speicher vorzeitig verschleißen könnte. Die Reparatur zeigt die täglich geschriebene Datenmenge und den Grenzwert für dieses Panel an.

1. Installiere alle App-Updates, die Home Assistant für dieses Panel anbietet. Neuere Versionen der App schreiben weniger Daten.
2. Entferne in den Android-Einstellungen des Panels alle Apps, die du nicht verwendest. Behalte Panel Assistant und die zugehörigen Daten auf dem Panel.
3. Wenn die Reparatur nach einer Woche noch angezeigt wird, öffne sie, wähle **Entwickler fragen**, lass **Automatisch** ausgewählt und wähle **OK**.

Ein einzelner Tag mit einer hohen Schreibmenge, etwa durch ein App-Update, löst diese Reparatur normalerweise nicht aus. Dafür muss die durchschnittliche tägliche Schreibmenge über drei bis sieben Tage hoch sein. Sobald dieser Durchschnitt sinkt, verschwindet die Reparatur von selbst. Das kann mehrere Tage dauern.

Um früher zu sehen, ob eine Änderung geholfen hat, prüfe auf der Geräteseite des Panels den Wert **Pro Tag auf den Speicher geschrieben**. Er bezieht sich auf die letzten 24 Stunden.

Diese Reparatur ist ab Panel Assistant 1.1 verfügbar.

<a id="home-screen-kept"></a>

## Startbildschirm beibehalten

Android behält auf diesem Panel seinen eigenen Launcher als Startbildschirm bei. Panel Assistant läuft weiterhin und die Einrichtung ist abgeschlossen. Wähle **Ignorieren**.

<a id="root-access-lost"></a>

## Root-Zugriff verloren

Starte das Panel neu, um den Root-Zugriff wiederherzustellen. Wenn das Panel keine Bildschirmsperre hat, kann Home Assistant es über die Reparatur neu starten. Starte es andernfalls manuell neu und entsperre es.
