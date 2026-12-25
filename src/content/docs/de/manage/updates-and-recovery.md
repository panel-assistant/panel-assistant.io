---
title: Updates und Wiederherstellung
description: Wie du die App auf einem Panel aktuell hältst und was sich wiederherstellen lässt, wenn etwas schiefgeht.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Ein Panel aktualisieren

1. [Erstelle zuerst eine Sicherung](#make-a-backup), um auf Nummer sicher zu gehen.
2. Öffne in Home Assistant **Einstellungen → System → Updates** und suche die Update-Entität des Panels.
3. Wenn sie eine neuere Version anbietet, installiere sie. Panel Assistant bestätigt, dass das Panel wieder ordnungsgemäß läuft.

Auf unterstützten Panels kann das Update auch eine kompatible System-WebView installieren, die dein Dashboard anzeigt. Wenn dieser Schritt unvollständig bleibt, wähle **Erneut versuchen** in der [Reparatur](/de/home-assistant/repairs/) für das Update des Panels. Für andere Panels siehe [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatische Updates

Panel Assistant 1.0 aktualisiert ein Panel nur auf deine Aufforderung. Öffne in Panel Assistant 1.1 **Alle Panels → Einstellungen**. Unter **System** findest du **Panels automatisch aktualisieren**.

- **Ein:** Wenn du Panel Assistant aktualisierst, wird auch die passende Version der Panel-App nacheinander auf allen Panels installiert. Ist ein Panel ausgeschaltet, erhält es das Update, sobald es wieder eingeschaltet ist.
- **Aus:** Updates starten nur auf deine Aufforderung.

Bei Neuinstallationen ist die Einstellung standardmäßig aktiviert. Wenn du schon vor Version 1.1 Panels hattest, ist sie deaktiviert.

<a id="panels-that-need-adb"></a>

### Panels, die ADB benötigen

Manche Panels können App-Updates nicht selbst installieren. Panel Assistant aktualisiert sie über ADB, die Debugging-Verbindung von Android.

Wenn ein Panel eine Genehmigung benötigt, zeigt Home Assistant eine Reparatur an, die das Panel nennt. Folge den Anweisungen der Reparatur und bestätige die Aufforderung auf diesem Panel.

Du kannst die [Genehmigung später widerrufen](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

<a id="a-panel-that-cannot-be-updated"></a>

### Ein Panel, das sich nicht aktualisieren lässt

Wenn ADB auf einem Panel nicht mehr funktioniert, das darauf angewiesen ist, läuft das Panel mit seiner bisherigen Version weiter. Sobald Home Assistant das erkennt, zeigt es eine Reparatur an, die das Panel nennt. In Panel Assistant 1.1 geschieht das bei einem verbundenen Panel meist nach einem fehlgeschlagenen Update.

Ein Update der Herstellerfirmware, ein Zurücksetzen auf Werkseinstellungen oder eine Herstelleroption, die die mitgelieferte Software wiederherstellt, können ADB ausschalten. Bei den meisten Panels funktionieren Updates wieder, wenn du die Entwickleroptionen und USB-Debugging erneut aktivierst. Siehe [Panel vorbereiten](/de/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Verwende ein USB-Kabel, wenn die Reparatur bestehen bleibt oder das Panel das Netzwerk-Debugging selbst ausschaltet. Beispiele dafür sind ein Meta Portal nach einem Neustart und ein Shelly Wall Display nach einem Zurücksetzen.

Bei einem Sonoff NSPanel Pro 120P können über USB die Apps und Einstellungen des Panels gelöscht werden. [Versuche es daher zuerst über das Netzwerk](/de/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Wenn das Panel fest ans Stromnetz angeschlossen ist, schalte die Sicherung aus, bevor du es von der Wand nimmst. Lass die Sicherung ausgeschaltet, solange das Panel mit einem Computer verbunden ist.
2. Schließe das Panel per USB an deinen Computer an.
3. Starte das USB-Installationsprogramm aus Home Assistant, wie unter [Über USB installieren](/de/install/install-over-usb/#it-starts-inside-home-assistant) beschrieben. Du musst die App vorher nicht entfernen.
4. Wenn das Panel fragt, aktiviere **Von diesem Computer immer zulassen** und tippe auf **Zulassen**. Warte, bis das Installationsprogramm meldet, dass Panel Assistant das Panel wieder erreichen kann.
5. Installiere das Update des Panels über Home Assistant. Die Einstellungen und der Verlauf des Panels bleiben erhalten.

Wenn Home Assistant außerdem **Updates auf … erlauben** anzeigt, hat das Panel diese Home-Assistant-Instanz noch nicht akzeptiert:

1. Öffne diese Reparatur. Oder gehe zu **Einstellungen**, **Geräte & Dienste**, **Panel Assistant**, wähle für das Panel **Konfigurieren** und dann **Updates erlauben**.
2. Wenn das Panel fragt, aktiviere **Von diesem Computer immer zulassen** und tippe auf **Zulassen**.

<a id="what-an-update-protects"></a>

## Was ein Update schützt

Vor einem Update der Panel-App über Home Assistant versucht Panel Assistant, eine Sicherung der Paneleinstellungen zu erstellen und zu prüfen. Wenn diese Sicherung fehlschlägt:

- **Panel Assistant 1.0** bricht das Update ab.
- **Panel Assistant 1.1** bricht das Update ab, wenn das Panel weiterhin beschäftigt ist. In den meisten anderen Fällen fährt es ohne neue Sicherung fort und zeigt die Benachrichtigung **Sicherung vor dem Update fehlgeschlagen** an.

Siehe [Was die Sicherungen enthalten und wie du eine wiederherstellst](/de/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Eine Sicherung erstellen

Erstelle vor jeder Änderung, bei der du unsicher bist, eine Sicherung.

1. Wähle in der Seitenleiste von Panel Assistant das Panel aus und öffne **Installation**.
2. Wähle unter **Sichern & Wiederherstellen** die Option **Sicherung herunterladen**. Gib eine Passphrase für eine verschlüsselte `.hpb`-Datei ein oder wähle eine unverschlüsselte `.zip`-Datei. Bewahre die heruntergeladene Datei auf.

Wie du eine Sicherung auf einem anderen Panel verwendest, erfährst du unter [Ein defektes Panel ersetzen](/de/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Wenn eine Wiederherstellung nicht abgeschlossen wird

In Panel Assistant 1.1 wird die Einstellung **REST API** auf dem Panel aktiviert, wenn eine Wiederherstellung fehlschlägt, nur teilweise gelingt oder unterbrochen wird. So kannst du das Panel weiterhin über dein Netzwerk erreichen und es erneut versuchen.

Nach einer Unterbrechung geschieht das beim nächsten Start der App. Wenn das Panel die Änderung nicht speichern kann, steht das im Ergebnis der Wiederherstellung. Die App versucht es dann beim nächsten Start erneut.

Um die Einstellung zu deaktivieren, öffne **Konfigurieren** auf dem Panel oder auf dessen Seite in der Seitenleiste von Panel Assistant. **REST API** findest du unter **System** in den erweiterten Einstellungen. Wenn du die Seite über die Adresse des Panels auf einem anderen Gerät öffnest, kannst du die Einstellung dort nicht ändern.

<a id="recovery"></a>

## Wiederherstellung

- **Das Dashboard lädt nach einem Update nicht:** siehe [Fehlerbehebung](/de/manage/troubleshooting/).
- **Schwarzer Bildschirm, eingefrorener Launcher oder Startschleife bei einem Wandpanel ohne Tasten:** siehe [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant rührt die Firmware niemals an. Bei manchen gerooteten Panels kannst du die [Firmware von Hand sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/).

:::danger
Die Wiederherstellung der Firmware ist experimentell und wurde nicht an einem unbrauchbar gewordenen Gerät getestet. Jede Arbeit an den Partitionen kann das Panel unbrauchbar machen. Lies die Anleitung vollständig, bevor du beginnst.
:::
