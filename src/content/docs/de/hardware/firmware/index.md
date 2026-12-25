---
title: Firmware
description: Durchsuche indexierte Firmware-Builds von Sonoff, Shelly und Meta Portal nach Modell und Version, mit Angaben zur Verfügbarkeit und Archivlinks.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Übersicht
  order: 0
---

[Finde einen Firmware-Build nach Modell und Version](/de/hardware/firmware/builds/). Wenn der Link des Herstellers nicht mehr funktioniert, nutze die archivierte Kopie, sofern eine verzeichnet ist. Bevor du die Firmware auf einem Panel änderst, lies [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere ein X2i, XL, X1i, U1 oder D1 vorerst nicht auf Firmware 2.8.6 oder 2.8.7.** In beiden Versionen ersetzt Shellys eigener Startbildschirm den von dir gewählten, jedes Mal, wenn Shellys Startbildschirm ausgeführt wird oder die Startbildschirm-App wechselt. Keines der beiden Updates lässt sich über das Einstellungsmenü von Shelly rückgängig machen, da mit Version 2.8.6 die Option **Alle Updates deinstallieren** entfallen ist.

Beim ursprünglichen Wall Display und beim X2 (Gen 1, `WallDisplay`) tritt dieses Problem mit dem Startbildschirm nicht auf. Siehe den [Firmwarehinweis zu Shelly](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware nach Hersteller

- **Sonoff NSPanel Pro:** [Download-Adressen, Update-Pfad und Anleitung zum Flashen](/de/hardware/firmware/nspanel-pro/). Der Build-Index führt 86P und 120P separat auf.
- **Shelly Wall Display:** [Einen Build auswählen und installieren](/de/hardware/panels/shelly/#firmware-ota-mechanism). Der Build-Index zeigt, welche Update-Dateien die einzelnen dokumentierten Modelle verwenden.
- **Meta Portal:** [Builds für jedes Modell](/de/hardware/panels/meta/#firmware) mit archivierten Herstellerdownloads.
- **Smatek S9E:** [Die beiden von uns analysierten Herstellerversionen](/de/hardware/panels/smatek/s9e/#firmware-versions). Die ursprünglichen Downloads funktionieren nicht mehr.

Falls dein Panel noch nicht aufgeführt ist, [sende uns eine Kopie seiner Firmware](/de/hardware/firmware/submit/). Damit hilfst du uns, die Unterstützung dafür hinzuzufügen.

Der Index führt nur Builds auf, die gefunden wurden. Ein fehlender Build kann also trotzdem existieren. Ein Eintrag bedeutet nicht, dass wir den Build bewertet haben.

<a id="firmware-updates-and-capabilities"></a>

## Firmware-Updates und Funktionen

Ein Update kann eine Sicherheitslücke schließen und zugleich den Zugriff sperren, den Funktionen von Panel Assistant benötigen. Prüfe vor dem Update die Angaben zu deinem genauen Modell und Build auf der [Seite deines Panels](/de/hardware/#panels). Wenn du ein Update aufschiebst, fehlen dir auch die darin enthaltenen Sicherheitskorrekturen. Wäge ihren Nutzen gegen den Zugriff ab, den du verlieren würdest.

Die Empfehlung, ein bestimmtes Update aufzuschieben, ist keine Empfehlung, zu einer älteren Firmware-Version zurückzukehren oder jede alte Firmware beizubehalten.

Wenn die Seite deines Panels deinen Build nicht abdeckt, betrachte es als ungeklärt, welchen Zugriff du verlieren würdest und ob die Sicherheitslücke behoben ist. An der [Kernel-Version allein](/de/hardware/guides/root-access/#potential-routes-on-other-firmware) lässt sich nicht erkennen, ob eine Sicherheitslücke behoben ist.
