---
title: Ein defektes Panel ersetzen
description: Ersetze ein defektes Wandpanel durch ein neues und behalte deine Entitäts-IDs, deinen Verlauf und die meisten Automatisierungen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ein neues Panel kann die Entitäts-IDs des alten übernehmen. So funktionieren deine Dashboards und die meisten Automatisierungen weiter und dein Verlauf bleibt erhalten.

:::caution
Lösche das alte Panel noch nicht. In Panel Assistant 1.0 werden dabei auch seine Sicherungen gelöscht.
:::

Du bist dir nicht sicher, ob das Panel defekt ist? Probiere zuerst die Anleitung [Ein hängengebliebenes Panel retten](/de/hardware/guides/rescue-a-stuck-panel/) aus.

<a id="let-the-new-panel-take-over"></a>

## Lass das neue Panel die Aufgaben des alten übernehmen

Ab Panel Assistant 1.1.0-rc2 kann ein neues Panel den Namen, den Bereich, die Entitäten, den Verlauf und die Automationen des alten Panels übernehmen.

1. Schalte das alte Panel aus. Ist es fest ans Stromnetz angeschlossen, schalte die Sicherung aus, bevor du die Panels austauschst.
2. Warte, bis das alte Panel in Home Assistant als nicht verfügbar angezeigt wird.
3. [Füge das neue Panel](/de/install/installing-ha-paneld/) über das Netzwerk hinzu. Wähle bei **Ersetzt dieses Panel ein anderes?** das alte Panel aus und bestätige die Auswahl.
4. Öffne in der Seitenleiste von Panel Assistant **Alle Panels** und dann **Sicherungen**. Stelle auf der Karte des Panels eine Sicherung aus der Zeit vor dem Austausch wieder her. In [Schritt 6](#6-restore-the-settings) erfährst du, wann du das überspringen kannst.

Wenn Home Assistant diese Frage nicht stellt oder du die Installation über USB durchführst, folge stattdessen den nummerierten Abschnitten unten.

<a id="1-write-down-its-details"></a>

## 1. Details zum alten Panel notieren

Notiere dir auf der Geräteseite des alten Panels in Home Assistant:

- den Namen, den Bereich und die verwendeten Entitäts-IDs, die du in den Einstellungen der jeweiligen Entität findest
- die dort aufgeführten Automatisierungen, Skripte und Szenen
- die Entitäten, die du umbenannt, ausgeblendet oder aktiviert hast, die als Licht, Schloss oder Ventilator angezeigten Relais und die Helfer

Du hast das Panel schon gelöscht? Öffne deine Automatisierungen, Skripte und Dashboard-Karten zum Bearbeiten, um die Entitäts-IDs zu finden. Notiere dir, wo ein unbekanntes Gerät angezeigt wird.

<a id="2-save-its-last-backup"></a>

## 2. Letztes Backup sichern

Überspringe diesen Schritt in Panel Assistant 1.1. Die Backups bleiben nach dem Löschen des Panels 30 Tage lang erhalten.

Kopiere in Version 1.0 den Ordner `panel_assistant/backups` aus dem Konfigurationsordner von Home Assistant auf deinen Computer. Dafür kannst du eine App zur Dateifreigabe unter **Einstellungen**, **Apps** verwenden. Bewahre die Kopie vor fremdem Zugriff geschützt auf, da sie Anmeldedaten enthält.

Kein Backup vorhanden? Du kannst die Einstellungen erneut von Hand vornehmen.

<a id="3-delete-the-old-panel"></a>

## 3. Altes Panel löschen

Gehe zu **Einstellungen**, **Geräte und Dienste**, **Panel Assistant**. Öffne das Dreipunktmenü des alten Panels und wähle **Löschen**.

<a id="4-add-the-new-panel"></a>

## 4. Neues Panel hinzufügen

Wenn das Panel fest ans Stromnetz angeschlossen ist, schalte vor dem Austausch die Sicherung aus. [Füge dann das neue Panel hinzu](/de/install/installing-ha-paneld/). Im Einrichtungsassistenten:

- **Anzeigename:** Verwende den Namen aus den alten Entitäts-IDs. Bei `sensor.hallway_wall_panel_temperature` ist Hallway der Bereich und Wall Panel der Name.
- **Bereich:** Wähle den alten Bereich nur aus, wenn er in den alten IDs vor dem vollständigen Namen steht. Bei `sensor.porch_panel_temperature` lautet der Name Porch Panel und es gibt keinen Bereich. Lass das Feld andernfalls hier und im abschließenden Fenster von Home Assistant leer und lege den Bereich nach Schritt 6 fest.

<a id="5-check-the-entity-ids"></a>

## 5. Entitäts-IDs prüfen

Wenn die IDs von deinen Notizen abweichen, öffne die Geräteseite des neuen Panels:

1. Lege den Bereich fest, falls er fehlt, es sei denn, du sollst das Feld laut Schritt 4 leer lassen.
2. Öffne das Dreipunktmenü und wähle **Entitäts-IDs neu erstellen**. Die neuen IDs werden angezeigt, bevor etwas geändert wird.
3. Wenn dadurch mehr deiner alten IDs wiederhergestellt werden, wähle **Aktualisieren**. Wähle andernfalls **Abbrechen**.
4. Ändere alle noch abweichenden IDs in den Einstellungen der jeweiligen Entität.

<a id="6-restore-the-settings"></a>

## 6. Einstellungen wiederherstellen

Überspringe diesen Schritt, wenn das neue Panel ein anderes Modell ist und du das Hardwareprofil des alten Panels von Hand ausgewählt hast.

- **1.1:** Öffne in der Seitenleiste von Panel Assistant **Alle Panels**, **Backups**. Wähle auf der Karte des neuen Panels **Von einem anderen Panel wiederherstellen**. Wenn diese Option oder das alte Panel fehlt, nimm die Einstellungen von Hand vor.
- **1.0:** Wähle in der Seitenleiste von Panel Assistant das neue Panel und dann **Installieren**. Wähle unter **Backup und Wiederherstellung** die neueste Datei, deren Vorschau das alte Panel zeigt, und dann **Dieses Paket jetzt wiederherstellen**.

<a id="7-redo-the-rest"></a>

## 7. Restliche Einstellungen erneut vornehmen

Home Assistant löscht zusammen mit dem alten Panel auch Folgendes:

- die Namen, Symbole und Labels, die du den Entitäten gegeben hast, und die Angaben dazu, welche Entitäten du ausgeblendet oder aktiviert hast
- deine Auswahl, worauf Assist zugreifen darf. Stelle deshalb sicher, dass keine privaten Inhalte erneut freigegeben sind
- die Zuordnung von Relais als Licht, Schloss oder Ventilator und einige Helfer

Auch Automatisierungen und Skripte, die das Panel als Gerät verwenden, funktionieren nicht mehr, manche **ohne Warnung**. Öffne sie einzeln, wähle das neue Panel aus und speichere die Änderungen.
