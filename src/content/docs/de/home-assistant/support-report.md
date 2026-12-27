---
title: 'Entwickler fragen'
description: 'Wende dich mit einem Problem oder einer Idee an den Entwickler und erfahre, was der Bericht enthält.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Ab 1.1.0-rc2 kannst du über **Entwickler fragen** ein Problem, eine Idee oder ein Dankeschön direkt an den Entwickler von Panel Assistant senden. Du findest die Funktion in der Seitenleiste von Panel Assistant, in den Reparaturen, im Menü **Konfigurieren** eines Panels und auf der Seite des Panels selbst.

<a id="ask-from-the-sidebar"></a>

## Über die Seitenleiste fragen

1. Öffne **Panel Assistant** in der Seitenleiste von Home Assistant und wähle das Panel aus, auf das sich deine Frage bezieht. Für alle anderen Anliegen bleibst du bei **Alle Panels**.
2. Wähle **Entwickler fragen**. Auf dem Smartphone findest du die Funktion im Menü **⋮**.
3. Schreib deine Nachricht, lass **Automatisch** ausgewählt und wähle **Absenden**.
4. Notiere dir die Referenznummer, zum Beispiel `PA-482913`. Gib sie auf [GitHub](https://panel-assistant.io/go/report-issue) oder [Discord](https://panel-assistant.io/go/discord) an, wenn du eine Antwort möchtest. Einsendungen sind anonym. Anhand der Referenznummer kann der Entwickler deine Einsendung finden.

Nur in der Seitenleiste gibt es ein Nachrichtenfeld. Dafür musst du Administrator in Home Assistant sein. Alle anderen sehen stattdessen einen Link zu GitHub.

<a id="what-is-in-the-report"></a>

## Was der Bericht enthält

| Wo du die Anfrage gestellt hast        | Was der Bericht enthält                                                                                                    |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Ein Panel, das sich öffnen lässt       | Diagnosedaten des Panels: Hardware, Softwareversionen, aktueller Status und, sofern verfügbar, die letzten Protokollzeilen |
| Ein Panel, das sich nicht öffnen lässt | Die letzten Informationen, die Home Assistant zur Verbindung des Panels hatte                                              |
| **Alle Panels**                        | Die Versionen von Panel Assistant und Home Assistant                                                                       |
| Eine Reparatur                         | Die vollständige Aufzeichnung des Fehlers einschließlich aller gespeicherten Ereignisse                                    |

<a id="ask-about-a-failed-installation-or-update"></a>

## Fragen zu einer fehlgeschlagenen Installation oder einem fehlgeschlagenen Update

1. Öffne in Home Assistant **Einstellungen → System → Reparaturen** und wähle den Eintrag für den fehlgeschlagenen Vorgang aus.
2. Wähle **Entwickler fragen**, lass **Automatisch** ausgewählt und wähle **OK**. In Versionen vor 1.1.0-rc2 wählst du stattdessen **An den Entwickler senden**. Wenn du eine ältere Version als 1.0.7 verwendest, [kopiere den Bericht](#copy-the-report-instead).
3. Gib die Referenz in einem [neuen Issue](https://panel-assistant.io/go/report-issue) oder auf [Discord](https://panel-assistant.io/go/discord) an. Beschreibe, was du gerade gemacht hast und was auf dem Panel passiert ist.

Wenn eine [USB-Installation](/de/install/install-over-usb/) fehlgeschlagen ist, öffne stattdessen die Supportdetails des Installationsprogramms.

<a id="ask-from-configure-or-the-panels-page"></a>

## Über „Konfigurieren“ oder die Seite des Panels nachfragen

Öffne in Home Assistant **Einstellungen → Geräte & Dienste** und wähle Panel Assistant aus. Wähle beim Eintrag des Panels **Konfigurieren** und dann **Entwickler fragen**. Wähle in Versionen vor 1.1.0-rc2 stattdessen **Bericht zu diesem Panel senden**.

Auf der Seite des Panels findest du **Entwickler fragen** auf der Karte **Funktionen**. Tippe in Versionen vor 1.1.0-rc2 auf **An den Entwickler senden** und dann auf **Senden**. Falls das Senden fehlschlägt, wähle **Manuell**, um die Diagnosedaten des Panels in ein Issue zu kopieren.

<a id="copy-the-report-instead"></a>

## Stattdessen den Bericht kopieren

1. Wähle **Entwickler fragen**, dann **Manuell** und anschließend **OK**. Öffne in Versionen vor 1.1.0-rc2 stattdessen die Reparatur und wähle **Supportbericht**.
2. Kopiere den Text. Klicke ab Panel Assistant 1.0.7 in das Textfeld und wähle zuerst „Alles auswählen“ und dann „Kopieren“.
3. [Erstelle ein Issue](https://panel-assistant.io/go/report-issue) und füge den Bericht ein. Ergänze, was du gerade gemacht hast und was passiert ist.

<a id="how-to-read-the-fields"></a>

## So liest du die Felder

| Feld                                                                         | Bedeutung                                                                                                                                                                 |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Softwareversionen                                                                                                                                                         |
| `repair.issue_id`                                                            | Reparatur-ID                                                                                                                                                              |
| `events[N]`                                                                  | Gespeicherte Ereignisse in zeitlicher Reihenfolge. Ein späteres Ereignis kann sich auf einen pausierten Wiederholungsversuch statt auf den ursprünglichen Fehler beziehen |
| `events[*]`                                                                  | Werte, die mehrere Ereignisse gemeinsam haben                                                                                                                             |
| `events.count`                                                               | Anzahl der Ereignisse                                                                                                                                                     |
| `kind`                                                                       | `install`, `update` oder `retry_hold`                                                                                                                                     |
| `at`                                                                         | Erfasster Zeitpunkt, sofern vorhanden                                                                                                                                     |
| `panel`                                                                      | Name oder Adresse des Panels                                                                                                                                              |
| `address`                                                                    | Adresse, die Home Assistant für das Panel verwendet hat                                                                                                                   |
| `entry_id`                                                                   | Integrationseintrag                                                                                                                                                       |
| `job_id`                                                                     | Installationsversuch                                                                                                                                                      |
| `reason`                                                                     | Gespeichertes Ergebnis oder gespeicherte Fehlermeldung                                                                                                                    |
| `target_version`, `artifact.*`                                               | Für ein Update ausgewählte Version                                                                                                                                        |
| `receipt.*`                                                                  | Installationsziel und Details zu den einzelnen Schritten                                                                                                                  |
| `receipt.result_code`                                                        | Allgemeines Ergebnis                                                                                                                                                      |
| `receipt.failure_stage`                                                      | Schritt, bei dem der Fehler aufgetreten ist                                                                                                                               |
| `receipt.result_subcode`                                                     | Genauere Diagnose. Die Werte können sich von Version zu Version ändern                                                                                                    |
| `exception`                                                                  | Technische Fehlerdetails. Die letzten Zeilen zeigen oft, was unmittelbar fehlgeschlagen ist                                                                               |
| `note:`                                                                      | Umfang der Kürzungen, damit der Bericht in ein einzelnes GitHub-Issue passt                                                                                               |

<a id="installation-results"></a>

### Installationsergebnisse

Suche unten nach deinem `receipt.result_code`. Bei einem Update oder Wiederholungsversuch kann stattdessen eine Meldung in `reason` stehen.

| Ergebnis                                      | Bedeutung                                                                    |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant hat keine Berechtigung für den Zugriff auf das Panel erhalten |
| `preflight_rejected`                          | Prüfungen vor der Installation fehlgeschlagen                                |
| `artifact_rejected`                           | App-Datei nicht akzeptiert                                                   |
| `transport_failed`                            | Kommunikation mit dem Panel fehlgeschlagen                                   |
| `install_failed`                              | Installationsschritt fehlgeschlagen                                          |
| `launch_failed`                               | Schritt zum Starten der App fehlgeschlagen                                   |
| `health_check_failed`                         | Prüfung nach der Installation fehlgeschlagen                                 |
| `ambiguous_mutation`, `verification_required` | Home Assistant konnte den Zustand des Panels nicht bestätigen                |

[Überprüfe das Panel](/de/manage/troubleshooting/#the-install-may-have-changed-the-panel) nach `ambiguous_mutation` oder `verification_required`, bevor du es erneut versuchst. Bei den anderen Ergebnissen erfährst du unter [Reparaturen](/de/home-assistant/repairs/#installer-failure), was du beheben musst und wann du es erneut versuchen solltest.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Einen KI-Assistenten um Hilfe bei der Auswertung des Berichts bitten

Kopiere diesen Prompt und füge dahinter deinen überprüften Bericht ein. Der Bericht zeigt nicht den aktuellen Zustand des Panels.

```text
Ich brauche Hilfe beim Verstehen eines Supportberichts für Panel Assistant aus dem Bereich „Reparaturen“ in Home Assistant. Panel Assistant ist eine Home Assistant-Integration, die eine App auf einem Android-Wandpanel installiert oder aktualisiert. Der Bericht ist ein Textblock mit exakten, durch Punkte gegliederten Feldnamen und den zugehörigen Werten. Gespeicherte Ereignisse zu Installationen, Updates oder pausierten Wiederholungsversuchen stehen unter events[N], beginnend mit events[0]. In einer kompakten Kopie wird nur das neueste Ereignis ausführlich dargestellt. Frühere Ereignisse werden zusammengefasst und gemeinsame Werte können einmalig unter events[*] stehen. Das Protokoll oder der Traceback des neuesten Ereignisses kann gekürzt sein.

Erkläre in einfachen Worten und in zeitlicher Reihenfolge, was passiert ist. Nenne die Fehlerursache, den Installationsschritt, sofern receipt.failure_stage vorhanden ist, und die aussagekräftigsten Belege im Bericht. Behandle receipt.result_subcode als Diagnosedetail und gehe nicht davon aus, dass es sich um einen garantierten öffentlichen Fehlercode handelt. Unterscheide beobachtete Tatsachen von Vermutungen. Schlage sichere Prüfungen vor, die ich in Home Assistant oder auf dem Panel durchführen kann. Wenn der Installationszustand auf dem Panel unklar ist, schlage keine Neuinstallation, kein Löschen von Daten und keinen erneuten Versuch vor, bis dieser Zustand überprüft wurde. Sag mir, welche Informationen fehlen und was ich in ein GitHub-Issue aufnehmen sollte. Gib in deiner Antwort keine privaten Adressen oder Kennungen wieder.

Supportbericht:
```
