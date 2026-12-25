---
title: Bekannte Probleme
description: Bekannte Einschränkungen von Panel Assistant und der Panel-App und was du jeweils tun kannst.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Melde weitere Probleme im [Issue-Tracker](https://github.com/panel-assistant/ha-integration/issues). Gib das Panelmodell an und beschreibe, was du beobachtet hast.

<a id="voice-can-start-switched-on"></a>

## Die Sprachsteuerung kann anfangs eingeschaltet sein

Wenn das Panel nicht auf ein Aktivierungswort lauschen soll, öffne die [Seite **Konfigurieren**](/de/manage/voice-assistant/#turn-it-on) des Panels und deaktiviere unter **Sprache** die Option **Sprachassistent**. Wenn Panel Assistant bereits weiß, dass das Panel ein Mikrofon hat, ist die Sprachsteuerung anfangs eingeschaltet, es sei denn, du hast sie zuvor ausgeschaltet.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Beim Aufwachen kann das Panel nach seiner PIN fragen

Entferne die PIN der Bildschirmsperre, wenn das Panel direkt mit seinem Dashboard aufwachen soll. Manche Panels können sich sperren, wenn sich der Bildschirm ausschaltet.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Ein Panel ohne Root kann beim Wiederherstellen Einstellungen überspringen

Prüfe das Ergebnis der Wiederherstellung auf übersprungene Einstellungen oder Fehler. Die Sicherung eines gerooteten Panels kann Einstellungen enthalten, die ein [Panel ohne Root](/de/hardware/guides/root-access/#routes-by-panel) nicht anwenden kann. Die Wiederherstellung listet die übersprungenen Einstellungen auf und wendet die unterstützten an.
