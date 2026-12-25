---
title: Panel verbinden
description: So bringst du dein Dashboard auf das Panel und siehst, wie die Hardware des Panels in Home Assistant erscheint.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Dashboard auswählen

So änderst du das Dashboard, das du bei der Einrichtung ausgewählt hast:

1. Öffne in Home Assistant **Einstellungen → Geräte & Dienste → Panel Assistant** und wähle das Gerät des Panels aus.
2. Wähle **Besuchen**.
3. Öffne den Tab **Konfigurieren**.
4. Wähle unter **Start-Dashboard** ein anderes Dashboard aus.

Wenn das Dashboard nicht geladen wird, siehe [Start und Wiederherstellung](/de/manage/built-in-renderer/#startup-and-recovery). Wenn es langsam ist, siehe [Leistung](/de/manage/performance/). Wie du das Konto änderst, das das Panel in Home Assistant verwendet, erfährst du unter [Panel-Konto](/de/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Hardware des Panels nutzen

Der Bildschirm, die LEDs, Tasten, Sensoren und Relais deines Modells erscheinen als Entitäten am Gerät des Panels. Du kannst sie in Automatisierungen verwenden. Auf den [Hardwareseiten](/de/hardware/) erfährst du, welche Hardware jedes Panel hat.

<a id="open-the-status-page"></a>

## Statusseite öffnen

**Besuchen** öffnet die Statusseite in der Seitenleiste von Panel Assistant. Dort siehst du, was das Panel gerade macht. Außerdem findest du dort den Diagnosebericht und den Tab **Konfigurieren**.

Jedes Panel stellt diese Seite auch in deinem lokalen Netzwerk bereit, standardmäßig unter `http://<panel>:8888/`. Ersetze `<panel>` durch die Adresse des Panels aus der Geräteliste deines Routers. Wenn Home Assistant das Panel nicht erreichen kann, führt **Besuchen** stattdessen zu dieser lokalen Seite.

Die Seite ist für ein [vertrauenswürdiges Heimnetzwerk](/de/reference/security/) ausgelegt. Behandle den Zugriff darauf genauso wie den Zugriff auf das Panel selbst.
