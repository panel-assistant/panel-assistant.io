---
title: Installationssicherheit
description: Wie du ein Panel sicherst, was vor einem Update gesichert wird und was du tun kannst, wenn eine Installation unterbrochen wird.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Sicherung vor App-Updates

Erstelle immer eine vollständige Sicherung, bevor du die App entfernst oder ihre Daten löschst. Erstelle auch vor einem App-Update eine vollständige Sicherung, da die automatische Sicherung fehlschlagen kann.

1. Wähle in Home Assistant in der Seitenleiste von Panel Assistant das Panel aus.
2. Öffne **Installation**. Wähle unter **Sicherung und Wiederherstellung** die Option **Sicherung herunterladen**.
3. Lege eine Passphrase fest, um eine verschlüsselte `.hpb`-Datei zu erhalten. Eine verlorene Passphrase lässt sich nicht wiederherstellen. Eine unverschlüsselte Sicherung ist eine `.zip`-Datei.
4. Stelle sicher, dass die heruntergeladene Datei nicht leer ist, und bewahre sie sicher auf. Beide Formate können Zugangsdaten enthalten.

Um die Sicherung wiederherzustellen, öffne **Installation** und dann **Wiederherstellen**. Das Ergebnis erscheint auf derselben Karte.

In Panel Assistant 1.1 kannst du eine automatische Sicherung auch über **Alle Panels → Sicherungen** in der Seitenleiste wiederherstellen.

Die Sicherung enthält die Einstellungen, den gespeicherten Panelzustand und den Profilkatalog. Wenn die Option **Anmeldung bei Home Assistant Companion einschließen** verfügbar und aktiviert ist, enthält die Sicherung auch diese Anmeldung. Nach einer Wiederherstellung baut das Panel seinen Entitätenkatalog und die Verläufe für Näherung und Umgebungslicht neu auf.

Panel Assistant versucht, vor jedem App-Update aus Home Assistant die Einstellungen zu sichern. Wenn diese Sicherung fehlschlägt:

- **Panel Assistant 1.0** stoppt das Update. Es bewahrt bis zu fünf Sicherungen pro Panel auf.
- **Panel Assistant 1.1** stoppt das Update, wenn das Panel weiterhin beschäftigt ist. In den meisten anderen Fällen führt es das Update ohne neue Sicherung durch und zeigt die Benachrichtigung **Sicherung vor dem Update fehlgeschlagen** an. Es bewahrt Sicherungen nach ihrem Alter auf. Zusätzlich bleiben pro Panel bis zu fünf der neuesten vor Updates erstellten Momentaufnahmen erhalten.

<a id="if-an-install-stops-part-way"></a>

## Wenn eine Installation unterbrochen wird

Du kannst die Installation erneut ausführen. Prüfe aber zuerst, ob eine Meldung vorliegt.

- **Über das Netzwerk:** Wenn Home Assistant eine Meldung anzeigt, [schlage sie in der Fehlerbehebung nach](/de/manage/troubleshooting/#a-network-install-stopped-partway) und folge den dort beschriebenen Schritten. Andernfalls füge das Panel mit derselben Adresse erneut hinzu. Home Assistant prüft das Panel, bevor es etwas ändert.
- **Über USB:** Folge den Anweisungen des Installationsprogramms. Wenn du es geschlossen hast, öffne es über Home Assistant im selben Browser erneut. Es prüft den unterbrochenen Schritt und setzt dann die Installation fort.

<a id="if-the-panel-app-is-already-installed"></a>

## Wenn die Panel-App bereits installiert ist

- **Über das Netzwerk:** Home Assistant verbindet das Panel und installiert nichts.
- **Über USB:** Ist auf dem Panel genau die ausgewählte Version installiert, schließt das Installationsprogramm die Einrichtung ab. Bei jeder anderen Version stellt es die Verbindung wieder her, ohne [die App zu aktualisieren](/de/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Was Panel Assistant unberührt lässt

Bei der Installation wird die App zum Startbildschirm des Panels und einige Android-Einstellungen werden geändert. Lies vor dem Start, [was sich bei der Einrichtung ändert](/de/install/installing-ha-paneld/#on-the-panel).

Panel Assistant rootet ein Panel niemals und ändert auch nie seine Firmware. Auf einigen gerooteten Panels kannst du [die Firmware selbst sichern](/de/hardware/guides/firmware-backup-and-restore/).
