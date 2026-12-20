---
title: Einen Supportbericht verstehen
description: Einen Fehler bei der Installation oder Aktualisierung mit Panel Assistant nachvollziehen und den Bericht teilen, wenn du Hilfe benötigst.
sourceCommit: 8eeaa5fae655155d6bdca33322869afe356ca542
---

Wenn eine Netzwerkinstallation oder ein Update der Panel-App fehlschlägt, öffne den zugehörigen Eintrag unter **Einstellungen → System → Reparaturen** in Home Assistant und wähle **Supportbericht**. Der Bericht bewahrt die genauen Feldnamen und Werte in einem kopierbaren Textblock. Er beginnt mit `panel_assistant.version` und `panel_assistant.build`, gefolgt von `home_assistant.version` und der Repair ID in `repair.issue_id`. Gespeicherte Ereignisse stehen unter `events[N]`, wobei `N` bei 0 beginnt.

Ab Panel Assistant 1.0.7 steht der Bericht in einem Textfeld. Klicke in das Feld und wähle zuerst „Alles auswählen“ und dann „Kopieren“. Die Kopie zeigt das neueste Ereignis ausführlich und fasst frühere Ereignisse mit Zeitpunkt, Art und Grund zusammen, sofern diese Angaben vorliegen. Eine Zusammenfassung kann auch die Zielversion und die letzte Zeile der Ausnahme enthalten, falls diese Zeile von der des neuesten Ereignisses abweicht. Gemeinsame Werte können gesammelt unter `events[*]` stehen. `events.count` gibt die Anzahl der Ereignisse an. Ist die Kopie immer noch zu lang für ein einzelnes GitHub-Issue, kann sie beim neuesten Ereignis zuerst die ältesten Panel-Protokollzeilen weglassen und bei Bedarf danach den Anfang der Ausnahme-Trace kürzen. Eine Zeile mit `note:` gibt an, wie viel dabei gekürzt wurde.

## Bericht an den Entwickler senden

Dieselbe Reparatur bietet auch die Option **An den Entwickler senden**. Sie sendet den vollständigen Bericht mit allen Ereignissen und ihren Feldern über einen privaten Kanal an den Entwickler von Panel Assistant. Nur der Entwickler kann den Bericht dort lesen. Nach dem Senden wird eine Referenz wie `PA-482913` angezeigt. Gib in einem [neuen Issue](https://panel-assistant.io/go/report-issue) oder auf Discord nur diese Referenz an und beschreibe, was du gerade getan hast und was auf dem Panel passiert ist. Das Senden ist freiwillig. Die Referenz hilft erst, wenn du sie dem Entwickler mitteilst.

Ab Panel Assistant 1.0.7 bieten einige Reparaturen auch bei anderen Fehlern als fehlgeschlagenen Installationen oder Updates die Option **An den Entwickler senden**. Falls die Reparatur keine Option zum Senden anbietet oder keine Reparatur das Problem beschreibt, öffne Panel Assistant in Home Assistant unter **Einstellungen → Geräte & Dienste**. Wähle beim Eintrag des Panels **Konfigurieren** und dann **Bericht zu diesem Panel senden**. Wenn du den Versand bestätigst, fügt Panel Assistant die Diagnosedaten und die neuesten Protokollzeilen des Panels hinzu, sofern es sie abrufen kann.

Mit Panel Assistant 1.0.7 kannst du auch auf der Statusseite des Panels einen Bericht senden. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen**. Klicke dann auf der Karte **Funktionen** auf **An Entwickler senden** und anschließend auf **Senden**. Kann das Panel den Bericht an Panel Assistant übergeben, sendet die Integration ihn, und das Panel braucht keinen eigenen Internetzugang. Andernfalls versucht das Panel, den Bericht direkt zu senden, und benötigt dafür Internetzugang. Falls der Versand fehlschlägt, lade die Diagnose über dieselbe Karte herunter und hänge sie an ein Issue an.

Wenn du in Panel Assistant 1.1 bei einer Reparatur **OK** wählst und die Seite mit einer Fehlermeldung geöffnet bleibt, kannst du dort **Erneut versuchen**, **An den Entwickler senden** oder **Supportbericht** wählen.

Wenn eine [USB-Installation](/de/install/install-over-usb/) fehlgeschlagen ist, öffne stattdessen die Supportdetails des Installationsprogramms.

Lies den kopierten Bericht, bevor du ihn irgendwo öffentlich einfügst. Er kann eine Panel-Adresse, Gerätekennungen, Details zur Veröffentlichung und eine Ausnahme-Trace enthalten. Entferne alles, was du nicht in einem öffentlichen Issue veröffentlichen möchtest. Behalte nach Möglichkeit den Fehlergrund und die zugehörigen Details bei; sie helfen zu erklären, was passiert ist.

Wenn du den Bericht lieber nicht sendest, [öffne ein Issue für die Home Assistant-Integration](https://panel-assistant.io/go/report-issue) und füge den kopierten Bericht in den Beschreibungstext ein. Ergänze, was du getan hast, was du erwartet hast und was auf dem Panel passiert ist. Wenn das Panel erreichbar ist, kann sein [Diagnose-Download](/de/manage/troubleshooting/) weitere Hinweise liefern.

## Die Felder verstehen

- `events[N]` führt gespeicherte Ereignisse der Reihe nach auf, beginnend mit `events[0]`. Ein späteres Ereignis kann eine zurückgehaltene Wiederholung beschreiben statt des ursprünglichen Fehlers.
- `kind` gibt an, ob das Ereignis aus einem Versuch vom Typ `install`, `update` oder `retry_hold` stammt. `at` ist, sofern vorhanden, die gespeicherte Uhrzeit.
- `panel` ist der Anzeigename oder die Adresse des Panels; `address` ist das Netzwerkziel, das Home Assistant verwendet hat. `entry_id` kennzeichnet den Home Assistant-Integrationseintrag. `job_id` kennzeichnet einen Installationsversuch.
- `reason` enthält das gespeicherte Ergebnis oder die Fehlermeldung. Bei einer Installation gibt `receipt.result_code` das allgemeine Ergebnis an, und `receipt.failure_stage` nennt den Schritt, der beim Fehlschlag aktiv war. Ein `receipt.result_subcode` grenzt, sofern vorhanden, die Diagnose ein; sein Wert kann sich zwischen Veröffentlichungen ändern.
- `target_version` und `artifact.*` beschreiben die für eine Aktualisierung ausgewählte Veröffentlichung. `receipt.*` enthält den Installationsbeleg einschließlich Angaben zum Ziel und zu den Schritten. `exception` ist eine technische Trace; ihre letzten Zeilen weisen häufig auf den unmittelbaren Fehler hin.

Das Installationsergebnis `authorization_failed` bedeutet, dass Home Assistant keine Berechtigung für die Arbeit mit dem Panel erhalten konnte. `preflight_rejected` bedeutet, dass das Panel die Prüfungen vor der Installation nicht bestanden hat. `artifact_rejected` bedeutet, dass die ausgewählte App-Datei nicht akzeptiert wurde. `transport_failed` bedeutet, dass die Kommunikation mit dem Panel fehlgeschlagen ist. `install_failed` und `launch_failed` benennen den Installationsschritt beziehungsweise den App-Start. `health_check_failed` bedeutet, dass die App die Prüfung nach der Installation nicht bestanden hat. `ambiguous_mutation` oder `verification_required` bedeutet, dass Home Assistant den Zustand des Panels nicht nachweisen konnte; prüfe das Panel vor einem weiteren Versuch. Bei einer Aktualisierung oder Wiederholung kann `reason` stattdessen eine beschreibende Fehlermeldung enthalten.

## Einen KI-Assistenten um Hilfe beim Lesen bitten

Kopiere diesen Prompt und füge anschließend deinen geprüften Bericht direkt dahinter ein. Ein Assistent kann die Hinweise erklären und Prüfungen vorschlagen, aber aus dem Bericht allein kann er den aktuellen Zustand des Panels nicht erkennen.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
