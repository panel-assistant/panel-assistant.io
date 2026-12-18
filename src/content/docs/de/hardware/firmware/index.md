---
title: Firmware
description: Durchsuche indexierte Firmware-Builds von Sonoff, Shelly und Meta Portal nach Modell und Version, mit aufgezeichneter Verfügbarkeit und Archivlinks.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: Übersicht
  order: 0
---

Hersteller von Wandpanels veröffentlichen fast nichts über ihre Firmware. Download-URLs sind nicht öffentlich aufgelistet, ändern sich ohne Ankündigung und verschwinden, wenn eine neuere Version erscheint. Auch Versionshinweise fehlen häufig. Der Firmware-Index erfasst die gefundenen Builds, damit ein bekannter Build weiterhin gefunden, überprüft und, sofern er archiviert wurde, wiederhergestellt werden kann, nachdem der Hersteller ihn entfernt hat.

## Was der Index erfasst

Für jedes Firmware-Objekt erfasst der Index das Modell, die Version, die Download-URL und die Größe sowie Verfügbarkeitsprüfungen und Wayback-Aufnahmen, sofern sie verzeichnet sind. [Durchsuche alle indexierten Builds nach Modell und Version](/de/hardware/firmware/builds/). Die [Quelldateien](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) kombinieren Katalogdaten von Sonoff und Shelly mit manuell geprüften Paketmetadaten von Meta Portal. Die tägliche URL-Überwachung liefert den Verfügbarkeitsverlauf für Sonoff und Shelly.

:::note
Der Index führt nur Builds auf, die gefunden wurden. Ein fehlender Eintrag lässt nicht erkennen, ob der Hersteller diesen Build veröffentlicht hat.
:::

## Firmware nach Hersteller

:::danger[Shelly Wall Display: Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere moderne Shelly Wall Display-Modelle (X2i, XL, X1i, U1 oder D1) bis zur Qualifizierung nicht auf Firmware 2.8.6 oder 2.8.7.** Auf WallDisplayV2-Modellen entfernt Firmware 2.8.6 die modellspezifische Ausnahmeregel der Gerätebesitzer-Sperre und fügt einen Watchdog für `ACTION_PREFERRED_ACTIVITY_CHANGED` hinzu. Dieser erzwingt erneut Shellys Stargate-Launcher als dauerhaft bevorzugte HOME-App, sobald die Hauptaktivität von Stargate ausgeführt wird oder die HOME-App wechselt (Gen 1 `WallDisplay` kompiliert einen No-Op-`DeviceAdminBridge`-Stub und lässt `ShellyDeviceAdminReceiver` sowie `PreferredActivityReceiver` weg, sodass diese HOME-Sperre dort nicht durchgesetzt wird). Außerdem entfällt **Alle Updates deinstallieren**. Firmware 2.8.7 behält dieselbe Sperre bei. Siehe [Firmwarehinweis zur Shelly Wall Display-Familie](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/de/hardware/firmware/nspanel-pro/): das URL-Schema des CoolKit-CDN, die Überprüfung einer URL, der Update-Pfad und das an der Hardware verifizierte Flash-Verfahren. Seine [Builds für 86P und 120P](/de/hardware/firmware/builds/) sind separat aufgeführt.
- Shelly Wall Display: Die OTA-Zweige, Update-Endpunkte und das Dateiformat sind auf der [Seite zur Shelly Wall Display-Produktfamilie](/de/hardware/panels/shelly/#firmware-ota-mechanismus) beschrieben. Der [Build-Index](/de/hardware/firmware/builds/) ordnet die gemeinsam genutzten OTA-Zweige den jeweiligen dokumentierten Modellen zu.
- Smatek S9E: Die beiden analysierten Original-Firmware-Images und ihre Unterschiede sind auf der Seite [Smatek S9E](/de/hardware/panels/smatek/s9e/#firmwareversionen) beschrieben.
- [Meta Portal](/de/hardware/panels/meta/): Der [Build-Index](/de/hardware/firmware/builds/) enthält manuell geprüfte Paketmetadaten und Links zu archivierten Herstellerdownloads.

Bevor du die Firmware auf einem Panel änderst, lies [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/).

Um die Unterstützung für ein bisher nicht abgedecktes Panel zu erleichtern, kannst du nach der Anleitung [Einen Firmware-Dump einreichen](/de/hardware/firmware/submit/) einen ADB-Dump mit rein lesendem Zugriff erstellen, sensible Kennungen entfernen lassen und das Archiv teilen.

<span id="firmware-updates-and-capabilities"></span>

## Firmware-Updates und Funktionen

Die Bewertungen neuer Panel-Produktfamilien und Firmware-Veröffentlichungen der Hersteller durch Panel Assistant berücksichtigen sowohl Sicherheitskorrekturen als auch nützliche Zugriffsmöglichkeiten für Eigentümer, einschließlich potenzieller [Zugangswege über CVE-2026-43499](/de/hardware/guides/root-access/#mögliche-zugangswege-auf-anderer-firmware). Ein indexierter Download ist kein Beleg dafür, dass ein Build bewertet wurde.

Wenn nachgewiesen ist, dass ein Update einen Zugang schließt, der nützliche Funktionen von Panel Assistant ermöglicht, sollten die Hinweise zum jeweiligen Modell die genauen funktionierenden und betroffenen Builds, die verlorene Funktion, die Sicherheitsfolgen des Beibehaltens des älteren Builds und den verfügbaren Wiederherstellungsweg nennen. Das Aufschieben dieses konkreten Updates kann dann empfohlen werden, wenn der Nutzen der Funktion die damit verbundenen Sicherheitsnachteile für diese Konfiguration rechtfertigt. Dies ist keine Empfehlung, jede verwundbare Firmware beizubehalten oder ein Panel auf eine ältere Firmware zurückzusetzen.

Gleiche vor deiner Entscheidung dein genaues Modell und deinen Build mit diesen Hinweisen ab. Eine Korrektur im Upstream-Linux beweist nicht, dass ein Hersteller sie ausgeliefert hat; eine unveränderte Kernel-Version beweist nicht, dass sie fehlt. Ohne verifizierte, buildspezifische Belege solltest du sowohl den Erhalt der Funktionen als auch den Status der Verwundbarkeit als unbekannt betrachten.
