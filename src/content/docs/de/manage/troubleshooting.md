---
title: Fehlerbehebung
description: Was bei einem Wandpanel häufig schiefgeht und wo du zuerst nachsehen solltest.
sourceCommit: 03a4ef94d2f13624feee19f2a8df41935d3bc2ac
---

Beginne beim Gerät des Panels in Home Assistant, das einen Statussensor und einen Diagnose-Download bietet, und bei der eigenen Statusseite des Panels: Wähle dazu **Besuchen** auf seiner Geräteseite in Home Assistant. Ihr Bericht unter `/diag` beantwortet die meisten der folgenden Fragen ohne Rätselraten.

Wenn du unmittelbar sehen möchtest, was das Panel gerade tut, überträgt die Registerkarte **Protokolle** auf dieser Seite das eigene Protokoll der Panel-App live. Tokens und Passwörter sind dabei unkenntlich gemacht. In Panel Assistant 1.1 siehst du die Zeilen aller verbundenen Panels in einer Liste. Öffne dazu **Alle Panels** in der Panel Assistant-Seitenleiste und wähle **Protokolle**. Du kannst nach Panel, Quelle (App, System oder Browserkonsole) und Mindeststufe filtern. Steht das Ziel unter **Einstellungen** auf derselben Seite auf Aus, zeigt die Registerkarte nur dann neue Zeilen live an, wenn sie geöffnet ist. Die Registerkarte hält die Zeilen nur im Arbeitsspeicher. Ein Neustart von Home Assistant löscht sie. Ein eingerichtetes Ziel kann eine eigene Kopie behalten.

![Die Registerkarte „Protokolle“ der Weboberfläche des Panels überträgt das Live-Protokoll der Panel-App, mit einem Filterfeld und Steuerelementen zum Folgen und Pausieren](/screenshots/ui-logs-dark.png)

## Das Dashboard ist leer, nur teilweise dargestellt oder voller Skriptfehler

Prüfe zuerst die System-WebView. Mit Abstand am häufigsten scheitert der erste Start daran. Eine alte WebView verursacht genau diese Symptome und wirkt dabei wie ein Fehler in der Panel-App. [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/) beschreibt, welcher Aktualisierungsweg für das jeweilige Panel verfügbar ist.

Wenn die WebView aktuell ist, beschreibt der Abschnitt [Start und Wiederherstellung](/de/manage/built-in-renderer/#startup-and-recovery), was das Panel tut, wenn ein Dashboard nicht geladen werden kann, und wie du den Grund dafür herausfindest.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- und Let's-Encrypt-Zertifikatsfehler

Wenn Home Assistant im Desktop-Browser über HTTPS lädt, ein Wandpanel dem Zertifikat aber nicht vertraut, prüfe, zu welchem Stammzertifikat die von deinem Reverse-Proxy ausgelieferte Let's-Encrypt-Zertifikatskette führt, und vergleiche es mit den unten aufgeführten Stammzertifikaten. In Panel Assistant 1.1 zeigt die Zeile `[tls-trust]` im `/diag`-Bericht des Panels, welchen davon das Panel vertraut.

- **ISRG Root X1 (`6187b673.0`):** In allen archivierten vollständigen ROMs für Wandpanels im CA-Speicher des Android-Systems vorhanden. Übliche RSA-Zertifikatsketten von Let's Encrypt und ECDSA-Zertifikate mit der Standardkette bis X1 werden auf diesen Panels ohne weitere Einrichtung als gültig erkannt.
- **ISRG Root X2 (`8794b4e3.0`):** In den archivierten vollständigen ROMs für Wandpanels nur bei Panels mit Android 14 (etwa Sunworld P76S01 und ZHICAI SMT1019) und bei Shelly Wall Display ab Firmware 2.8.5 im Systemspeicher vorhanden. In allen anderen archivierten Panels mit Android 8.1, 9, 10 oder 11 fehlt dieses Stammzertifikat.

Wenn die TLS-Prüfung auf einem Panel ohne `ISRG Root X2` fehlschlägt, während Desktop-Browser das Zertifikat des Let's-Encrypt-Reverse-Proxys akzeptieren, prüfe, ob der Proxy eine reine ECDSA-Kette über `ISRG Root X2` ohne Quersignatur von `ISRG Root X1` ausliefert. Stelle den Reverse-Proxy oder ACME-Client auf die Standard-Zertifikatskette bis `ISRG Root X1` um. Dann kann jedes Panel die Kette prüfen, ohne die TLS-Prüfung abzuschwächen.

## Das Dashboard ist langsam

Ein Teil davon liegt am Panel, ein Teil am Dashboard. [Leistung](/de/manage/performance/) beschreibt, was die Statusseite des Panels messen kann und was meist hilft. Die [Hardwareübersicht](/de/hardware/) ordnet die unterstützten Panels nach Leistung ein, damit du erkennen kannst, ob du der Hardware zu viel abverlangst.

## Das Installationsprogramm kann das Panel nicht erreichen

Über das Netzwerk: Prüfe die Adresse des Panels und ob Netzwerk-Debugging (Netzwerk-ADB auf TCP-Port 5555) in den Einstellungen des Panels selbst noch eingeschaltet ist, denn manche Panels schalten es nach einem Neustart wieder aus. Wenn das Panel eine Autorisierungsaufforderung anzeigt, bestätige sie auf seinem Bildschirm. Über USB: Achte darauf, dass du einen Chromium-basierten Browser verwendest, dass das Kabel zum Computer führt, auf dem der Browser läuft, und dass USB-Debugging aktiviert ist. Wie du die Entwickleroptionen erreichst und Debugging einschaltest, unterscheidet sich je nach Modell. Das beschreiben [Panel vorbereiten](/de/install/prepare-a-panel/) und die [Hardwareseiten](/de/hardware/). Wenn das Panel einfach keine Netzwerkverbindung annimmt, [installiere stattdessen über USB](/de/install/install-over-usb/): Das Panel benötigt kein Netzwerk-ADB, während dein Browser für die verifizierte Version mit Home Assistant verbunden bleibt.

## Eine Netzwerkinstallation wurde unterbrochen

Wenn Home Assistant eine Netzwerkinstallation stoppt, sagt seine Meldung, wie weit die Installation gekommen ist. Suche unten den Satz, der zu deiner Meldung passt. In jedem Fall gilt: Deinstalliere Panel Assistant nicht, lösche seine Daten nicht und setze das Panel nicht zurück. Der Zustand des Panels zeigt dir, wo die Installation angehalten hat.

Wenn die folgenden Schritte dich auffordern, die Integration erneut hinzuzufügen, das Panel aber schon hinzugefügt ist und die Meldung beim Erlauben von Updates über **Konfigurieren** oder eine Reparatur erschien, versuche es dort erneut und füge die Integration nicht erneut hinzu.

### Es wurde kein APK installiert

Wenn die Meldung sagt, dass kein APK installiert oder keine Änderung am Panel vorgenommen wurde, hat die Installation angehalten, bevor sie etwas verändert hat. Prüfe, ob das Panel eingeschaltet und unter derselben Adresse in deinem Netzwerk ist. Füge dann die Panel Assistant-Integration erneut hinzu und gib dieselbe Adresse ein. Home Assistant prüft das Panel erneut, bevor es etwas verändert. Wenn die Installation ein zweites Mal an derselben Stelle anhält, sieh auf dem Panel nach und folge dem nächsten Abschnitt, falls Panel Assistant darauf vorhanden ist.

### Installiert, aber nicht gestartet oder geprüft

Wenn die Meldung sagt, dass das APK installiert ist, Panel Assistant aber nicht gestartet wurde oder seine Prüfung nicht bestanden hat, ist die App auf dem Panel und nur der letzte Schritt fehlt. Öffne Panel Assistant über die App-Liste des Panels und warte auf seinen Einrichtungsbildschirm. Füge dann die Panel Assistant-Integration mit derselben Adresse erneut hinzu: Wenn die App antwortet, bietet Home Assistant an, sie zu verbinden („Panel Assistant ist installiert, aber nicht verbunden“), und installiert nichts. Wenn Home Assistant meldet, dass die installierte App nicht die von dir gewählte Version ist, wähle die installierte Version. Die Android-Einstellungen des Panels zeigen sie unter Apps › Panel Assistant an. Wenn Panel Assistant sich nicht öffnet oder sein Einrichtungsbildschirm nie erscheint, wiederhole die automatische Installation nicht. Bitte wie im nächsten Abschnitt beschrieben um Hilfe.

### Die Installation hat das Panel möglicherweise verändert

Wenn die Meldung sagt, dass das Installationsprogramm „mit einem unbekannten Ergebnis angehalten“ hat, die Installation das Panel möglicherweise verändert hat, Home Assistant das Ergebnis nicht überprüfen konnte oder nicht nachweisen kann, dass ein Fortfahren sicher ist, konnte Home Assistant nicht erkennen, wie weit das Panel gekommen ist. Es hält deshalb an, statt zu raten. Wiederhole die automatische Installation noch nicht. Sieh zuerst auf dem Panel nach: Wenn der Einrichtungsbildschirm oder das Dashboard von Panel Assistant angezeigt wird oder die App sich über die App-Liste öffnen lässt, folge dem vorherigen Abschnitt, um sie zu verbinden. Wenn Panel Assistant nicht auf dem Panel ist, frage in den [Issues der Integration](https://github.com/panel-assistant/ha-integration/issues) und nenne das Panelmodell, die gewählte Version, die vollständige Meldung und die Home Assistant-Protokollzeilen der Installation (suche im Protokoll nach `panel_assistant`).

## Die Hardware des Panels fehlt in Home Assistant

Wenn manche Entitäten erscheinen und andere nicht, liegt das meist am Hardwareprofil des Modells und nicht an einem Verbindungsproblem. Die [Hardwareseiten](/de/hardware/) beschreiben, was jedes Panel bereitstellt.

## Das Panel zeigt einen schwarzen Bildschirm oder eine festhängende App

Die meisten Wandpanels haben keine physischen Lautstärke- oder Ein/Aus-Tasten. Die üblichen Android-Wiederherstellungsanleitungen greifen deshalb nicht. [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/) beginnt mit elektrischer Sicherheit und Maßnahmen ohne Datenverlust und beschreibt anschließend die Wiederherstellungswege der Hersteller für die einzelnen Panels.

## Die Uhrzeit oder Zeitzone des Panels stimmt nicht

In Panel Assistant 1.1 mit der Panel-App 1.1 ist **Uhrzeit und Zeitzone von Home Assistant verwenden** standardmäßig eingeschaltet. Das Panel prüft alle fünf Minuten über die bestehende Verbindung die Uhrzeit von Home Assistant und übernimmt Änderungen an Uhrzeit und Zeitzone, soweit das Panel dies zulässt. Kann es eine größere Zeitabweichung oder eine abweichende Zeitzone nicht korrigieren, zeigt es eine Warnung. Androids Einstellungen für die automatische Uhrzeit und ein von dir eingestellter NTP-Server bleiben erhalten. Schalte die Option aus, damit Android die Uhrzeit verwaltet. Geht die Uhr so stark falsch, dass das Panel keine sichere Verbindung aufbauen kann, musst du sie gegebenenfalls von Hand stellen.

## Etwas anderes

Wenn du die Antwort weder auf dieser Website noch in der verlinkten Referenzdokumentation findest, frage in den [Issues der Integration](https://github.com/panel-assistant/ha-integration/issues) oder, wenn es um die Panel-App selbst geht, in den [ha-paneld-Issues](https://github.com/panel-assistant/android/issues). Nenne das Panelmodell und die Version von der Geräteseite des Panels und füge den Diagnose-Download bei, denn diese drei Angaben sind der Ausgangspunkt für jede Antwort. Die Diagnosedaten sind bereits bereinigt. Lies sie trotzdem vor einer öffentlichen Veröffentlichung durch und entferne alles Verbliebene, das dein Panel, dein Netzwerk oder deine Home Assistant-Einrichtung identifiziert.
