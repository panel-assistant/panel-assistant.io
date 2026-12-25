---
title: adb- und Root-Zugriff erhalten
description: Wie du auf jedem dokumentierten Wandpanel adb- und Root-Zugriff erhältst und wofür die Panel-App Root verwendet.
sidebar:
  label: adb- und Root-Zugriff
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Die Panel-App lässt sich ohne Root installieren und verwenden. Root gibt dir die volle Kontrolle über Android, die gewöhnlichen Apps fehlt. Für die [Zusatzfunktionen, die Root benötigen](#what-root-is-for), prüfe zuerst die folgenden Punkte und folge dann der [Anleitung für dein Panel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Bevor du etwas änderst

:::caution
Sorge dafür, dass adb zuverlässig funktioniert, bevor du den Startbildschirm (Launcher), die Einstellungen oder eine andere App des Herstellers deaktivierst. Sonst kannst du den Zugang zum Panel verlieren.
:::

- **Autorisiere den adb-Schlüssel deines Rechners**, idealerweise mit adb über das Netzwerk.
- **Stelle sicher, dass du weiterhin navigieren kannst.** Wenn das Panel keine Tasten hat, nutze die Navigationsaktionen „Zurück“ und „Zuletzt verwendet“ der Panel-App.
- **Erstelle vor Firmwareänderungen eine Sicherung.** Sobald ein Tuya TPA10 oder Electron WF1589T gerootet ist, [sichere seine Firmware](/de/hardware/guides/firmware-backup-and-restore/). Lies bei einem NSPanel Pro, Smatek S9E oder Shelly stattdessen die [Hinweise zum jeweiligen Panel](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Mach dich mit der Wiederherstellung vertraut.** Wenn das Panel hängen bleibt, folge der Anleitung [Ein hängendes Panel retten](/de/hardware/guides/rescue-a-stuck-panel/).
- **Sei am Panel, wenn es mit einer PIN geschützt ist.** Manche Wege erfordern `adb disable-verity`, was das Panel neu startet. Die Apps können erst starten, wenn jemand die PIN eingibt.
- **Prüfe [Hersteller-Updates](/de/hardware/firmware/#firmware-updates-and-capabilities), bevor du sie installierst oder [pausierst](/de/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Sie können Änderungen am Zugriff rückgängig machen, aber auch Sicherheitslücken beheben.

<a id="routes-by-panel"></a>

## Zugangswege je nach Panel

- **[Sonoff NSPanel Pro](/de/hardware/panels/sonoff/#gaining-adb-and-root-access)**: Kein adb-Passwort. Der `userdebug`-Build erlaubt `adb root`. Der Zugang zum Entwicklermodus variiert je nach eWeLink-Firmware.
- **[Tuya TPA10](/de/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb ist passwortgeschützt. Nutze beim getesteten Build `2.6.8-beta.33` die integrierte Diagnose-App des Panels über USB. Root (`su`) ist bereits vorhanden. Laut Besitzerberichten fehlt `su` bei `2.9.604` und `3.0.605`.
- **[Electron WF1589T](/de/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: Der `userdebug`-Build erlaubt `adb root`. Die App steuert die LED ohne Root.
- **[Electron WF2489T (ZHICAI SMT1019)](/de/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Der Produktionsbuild für den Handel bietet keinen Root-Zugriff, der `userdebug`-Build des Lieferanten dagegen schon.
- **[SMT156](/de/hardware/panels/electron/smt156/)**: Bei der beschriebenen Installation steht Apps kein `su` zur Verfügung. `adb root` über USB, der Engineering-Modus des Herstellers und die dauerhafte Entsperrung wurden nicht getestet.
- **[Smatek S9E](/de/hardware/panels/smatek/s9e/)**: Manche Geräte werden mit entsperrtem Entwicklermodus ausgeliefert. Für Firmware 1.1.0 wurde `su` auf App-Ebene gemeldet. Der Zugang variiert jedoch je nach Gerät und Firmware.
- **[Shelly Wall Display X2i](/de/hardware/panels/shelly/wall-display-x2i/)**: Bei der getesteten Werksfirmware 2.5.4 lässt sich USB-Debugging über die Einstellungen-App freischalten. Root ist nicht vorhanden. Weder das vollständige Ausschalten des Bildschirms noch die Relais benötigen Root.
- **[Andere Shelly Wall Displays](/de/hardware/panels/shelly/)**: Nicht getestet. Wenn du eine adb-Verbindung herstellen kannst, funktioniert `adb root` möglicherweise auf der älteren Firmware, die auf einen `userdebug`-Basisbuild ausgelegt ist.

<a id="what-root-is-for"></a>

## Wofür Root benötigt wird

Das Dashboard, die Standardsensoren, die Helligkeitsregelung und die unterstützte Navigation funktionieren ohne Root. Je nach Panel ermöglicht Root zusätzlich:

- **LED, Tastenbeleuchtung und Klimasensoren**, wenn Android gewöhnlichen Apps den Zugriff darauf verwehrt.
- **Vollständiges Ausschalten der Hintergrundbeleuchtung.** Ohne Root lassen sich manche Panels nur auf Helligkeitsstufe null dimmen.
- **Neustart des Panels über die App und Änderung des CPU-Governors.** Beides funktioniert ohne Root nicht.
- **Android auf das Dashboard beschränken**, eine Einstellung unter „Konfigurieren“.
- **Relais und GPIO-Leitungen**, wenn das Panel sie nur mit Root zugänglich macht.

Ohne Root bleiben einige dieser Bedienelemente möglicherweise sichtbar, funktionieren aber nicht.

<a id="potential-routes-on-other-firmware"></a>

## Mögliche Zugangswege bei anderer Firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) ist eine Sicherheitslücke im Linux-Kernel und kommt bislang nur für Untersuchungen infrage. Panel Assistant nutzt sie nicht.

Die Kernel-Version allein belegt nicht, dass sich die Lücke auf deiner Firmware nutzen lässt. Die [Forschung zu Meta Portal](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) führt gemeldete Builds und Einschränkungen auf. Ob sich die Lücke auf Shelly-Panels und gepatchten Hersteller-Builds nutzen lässt, ist nicht belegt.
