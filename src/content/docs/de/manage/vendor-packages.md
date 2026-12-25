---
title: Herstellerpakete
description: Verhindere, dass eine Hersteller-App beim Hochfahren erneut startet und dein Dashboard überlagert. Die Änderung lässt sich rückgängig machen und gilt nur für die von dir ausgewählten Pakete.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wenn eine Hersteller-App beim Hochfahren startet oder ein schwebendes Widget über dein Dashboard legt, schränke sie ein. Ein Beispiel dafür ist `com.eWeLinkControlPanel` auf dem Sonoff NSPanel Pro 120 nach einem Firmware-Update.

Das Panel benötigt **Root-Zugriff oder den [Root-Helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Ohne diesen Zugriff bleibt die Karte **Herstellerpakete** gesperrt und erklärt, welcher Zugriff fehlt.

<a id="tame-a-package"></a>

## Ein Paket einschränken

:::caution
Schränke nur Herstellersoftware ein, die du kennst. Lass sie im Zweifel unverändert. Wenn du einen Hersteller-Launcher (Startbildschirm-App) deaktivierst, den du verwendest, kann es schwierig werden, das Panel zu bedienen.

Wenn das passiert und du die Karte **Herstellerpakete** noch öffnen kannst, wähle dort **Wieder aktivieren**.
:::

Auf einem Tuya TPA10 musst du [zuerst adb zum Laufen bringen und die Hardwaretasten ersetzen](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), sonst kannst du dich aussperren.

1. Öffne in Home Assistant **Panel Assistant** in der Seitenleiste und wähle das Panel aus.
2. Öffne **Installation** und suche die Karte **Herstellerpakete**.
3. Drücke **Paket suchen…** und sieh zuerst unter **Für dieses Panel empfohlen** nach. Ein kurzer Hinweis zu jeder App erklärt, warum sie aufgeführt ist.
4. Wenn die App dort fehlt, sieh unter **Andere Apps** oder **Höchste CPU-Auslastung** nach oder gib ihren Paketnamen ein.
5. Drücke neben der App **Einschränken**. Falls **Alle empfohlenen Apps einschränken** angezeigt wird, schränkt diese Schaltfläche nur geeignete Apps mit der Kennzeichnung **empfohlen** ein.

Deine Auswahl wird wirksam, sobald die Ersteinrichtung abgeschlossen ist. Bei jedem Start wendet die Panel-App deine Auswahl erneut auf geeignete Apps an.

Das Einschränken stoppt die App und verhindert, dass sie beim Hochfahren startet oder das Dashboard überlagert. Die App und ihre Daten bleiben auf dem Panel.

Die Systemoberfläche, die Einstellungen, die Telefonie, das Android-Framework und Panel Assistant selbst kannst du nicht einschränken.

<a id="undo-it"></a>

## Einschränkung rückgängig machen

Drücke auf der Karte **Herstellerpakete** neben der App **Wieder aktivieren**. Hatte die App vor der Einschränkung die Berechtigung, das Dashboard zu überlagern, versucht die Panel-App auch, diese Berechtigung wiederherzustellen.

<a id="open-the-panels-address-directly"></a>

## Die Adresse des Panels direkt öffnen

Mit der Panel-App 1.0 kannst du auch `http://<panel-ip>:8888/install` (Standardport) verwenden. Wenn der gehärtete Modus aktiv ist und du ein anderes Gerät verwendest, bestätige jede Änderung am Panel.

Sobald Panel Assistant 1.1 ein Panel mit der Panel-App 1.1 verwaltet, verwende stattdessen die Seitenleiste. Von einem anderen Gerät aus kannst du über die Adresse nur dann Pakete auflisten, einschränken oder wieder aktivieren, wenn auf dem Panel die Einstellung **REST API** aktiviert ist.
