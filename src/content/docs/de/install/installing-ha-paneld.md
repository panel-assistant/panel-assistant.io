---
title: Panel hinzufügen
description: Ein Panel über Home Assistant hinzufügen – über das Netzwerk oder ein USB-Kabel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Du möchtest ein defektes Panel ersetzen? Lies zuerst [Ein defektes Panel ersetzen](/de/manage/replace-a-panel/).

[Bereite zuerst das Panel vor](/de/install/prepare-a-panel/). Öffne auf einem neuen Sonoff NSPanel Pro außerdem mindestens einmal die integrierte eWeLink-App auf dem Panel.

Wenn das Panel noch im Karton liegt oder die Herstellersoftware den Netzwerkzugriff erschwert, [installiere die App über USB](/de/install/install-over-usb/).

<a id="over-the-network"></a>

## Über das Netzwerk

1. Gehe in Home Assistant zu **Einstellungen**, **Geräte & Dienste** und füge **Panel Assistant** hinzu.
2. Gib die Adresse des Panels ein. Du findest sie in der Liste der verbundenen Geräte deines Routers.
3. Wenn das Panel fragt, ob du Debugging zulassen möchtest, setze das Häkchen bei **Von diesem Computer immer zulassen** und tippe auf **Zulassen**.
4. Bestätige die Installation in Home Assistant.
5. Schließe den Einrichtungsassistenten auf dem Bildschirm des Panels ab oder scanne den QR-Code, um die Einrichtung auf dem Smartphone abzuschließen. Dabei gibst du dem Panel einen Namen und wählst sein Dashboard aus.

Home Assistant fügt das Panel dann als Gerät hinzu.

Wenn Panel Assistant meldet, dass auf dem Panel noch die alte App läuft, [ersetze sie zuerst](/de/home-assistant/repairs/#old-app-needs-090). Wenn die Installation vorzeitig abbricht, siehe [Fehlerbehebung](/de/manage/troubleshooting/#a-network-install-stopped-partway).

[Verbinde als Nächstes das Panel](/de/home-assistant/connect-a-panel/), um seine Hardware in Home Assistant zu nutzen.

<a id="what-setup-changes"></a>

## Was sich bei der Einrichtung ändert

<a id="on-the-panel"></a>

### Auf dem Panel

Panel Assistant nimmt Änderungen nur während einer Installation oder eines Updates vor oder wenn du unter Reparaturen eine Meldung bestätigst, um den Vorgang abzuschließen. Ab Version 1.1 können Updates [automatisch erfolgen](/de/manage/updates-and-recovery/#automatic-updates).

Wenn du eine Einstellung zurücksetzt, bleibt sie bis zum nächsten Update so. Ausnahmen sind der Bedienungshilfendienst sowie auf gerooteten Panels das Netzwerk-Debugging. Beide sind unten beschrieben.

- **Startbildschirm.** Bei jeder Installation und jedem Update wird die App als Startbildschirm des Panels festgelegt, sofern du keine andere Dashboard-App ausgewählt hast.
- **Berechtigungen.** Wenn du eine Berechtigung deaktiviert hast, bleibt sie deaktiviert. Die App erhält:
  - Zugriff auf Kamera und Mikrofon, sofern das Panel sie hat. Der [Kamerastream](/de/reference/security/#what-the-panel-opens) ist standardmäßig ausgeschaltet
  - die Berechtigung, Benachrichtigungen zu senden, ab Android 13
  - die Rechte, Systemeinstellungen zu ändern, Inhalte über anderen Apps einzublenden, eigene Updates zu installieren und sichere Einstellungen zu ändern
- **Sprachassistent.** Auf vielen Panels mit Mikrofon ist er von Anfang an eingeschaltet und wartet auf ein Aktivierungswort. Um ihn auszuschalten, deaktiviere auf der Seite **Konfigurieren** des Panels auf der Karte **Sprache** die Option [**Sprachassistent**](/de/manage/voice-assistant/#turn-it-on).
- **Netzwerk-Debugging.** Panel Assistant aktualisiert die App über ADB auf Port 5555. Bei einer USB-Neuinstallation versucht der Installer, das Netzwerk-Debugging einzuschalten. Auf manchen Panels bleibt es nach einem Neustart nicht eingeschaltet.
  - Ab Version 1.0.5 der Panel-App belässt ein gerootetes Panel das Netzwerk-Debugging in dem Zustand, den die Firmware vorgibt.
  - Auf unterstützten gerooteten Panels kannst du in den Einstellungen des Panels **ADB ausgeschaltet lassen** aktivieren. Dadurch bleibt der Port geschlossen, solange das Panel mit Home Assistant verbunden ist. Panel Assistant nutzt dann die app-eigene Verbindung.
- **Geräteadministrator.** Wenn die Android-Bildschirmsperre den Bildschirm ausschalten kann, erhält die App möglicherweise die Berechtigung, ihn zu sperren.
- **Bedienungshilfendienst.** Die App schaltet ihn bei jedem Start ein. Wenn du ihn ausschaltest, schaltet sie ihn meist innerhalb weniger Sekunden wieder ein. Die App nutzt ihn für Folgendes:
  - das Drücken von Hardwaretasten an Home Assistant melden
  - Zurück und die Übersicht der zuletzt verwendeten Apps auf Panels ohne Navigationstasten anzeigen
  - auf Panels ohne Root-Zugriff über die Panel-Seite Screenshots aufnehmen (ab Android 11) und Eingaben per Tippen auslösen
  - sich selbst auswählen, wenn Android fragt, welche App als Startbildschirm dienen soll
  - auf Installieren tippen, wenn Android um Bestätigung eines Updates der App bittet
  - auf einem Meta Portal beim Start Metas Anfrage für die Einblendung über anderen Apps schließen und den Gerätenamen setzen
- **Browser-Engine.** Auf unterstützten Panels kann bei Bedarf Androids WebView aktualisiert werden. Diese Browser-Engine stellt dein Dashboard dar. Wenn das Update fehlschlägt, kannst du [die Einrichtung trotzdem abschließen](/de/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Anzeige- und Textgröße.** Wird bei Modellen, die das benötigen, einmalig eingestellt.
- **Bildschirm-Timeout.** Wird beim ersten Start auf den längsten Wert gesetzt. Um das zu verhindern, deaktiviere in den App-Einstellungen **Abdunkeln bei Inaktivität verhindern**.
- **Startton.** Auf einem gerooteten Panel schaltet die App beim ersten Start Klingelton und Benachrichtigungstöne stumm. Um das zu verhindern, deaktiviere **Startton stummschalten**.
- **Meta Portal.**
  - Metas Bildschirmschoner wird ausgeschaltet.
  - Metas Kontrollzentrum blendet seine Leiste zum Hochwischen nicht mehr über anderen Apps ein.
  - Panel Assistant versucht, die Android-Paketprüfung zu deaktivieren, damit die App sich selbst aktualisieren kann. Wenn das gelingt, prüft das Portal vor der Installation neuer Apps nicht mehr, ob sie von Meta signiert wurden.
- **Shelly Wall Display.** Der Shelly-Launcher blendet sein Bedienelement in der Ecke nicht mehr über anderen Apps ein.

Home Assistant führt außerdem selbstständig folgende Aktionen aus:

- Nach dem Neustart eines gerooteten Panels startet Home Assistant den Root-Helfer der App erneut, falls er nicht mehr läuft.
- Wenn die Shelly-Firmware die App auf einem Wall Display X2i anhält, drückt Home Assistant per Netzwerk-Debugging die Startbildschirmtaste, um die App wieder zu öffnen.

Bevor du die Einrichtung rückgängig machst, lies [Bevor du ha-paneld entfernst](/de/manage/removal-risks/). Beim Entfernen werden die App und ihre Einstellungen gelöscht. Auf manchen Panels lassen sich die Android-Einstellungen danach nicht mehr öffnen.

Öffne dann in Home Assistant das Menü **Konfigurieren** des Panels und wähle **Von diesem Panel entfernen**. Panel Assistant versucht, den zuvor verwendeten Startbildschirm, die frühere Anzeige- und Textgröße sowie die geänderten Herstellereinstellungen wiederherzustellen.

Beim Entfernen wird das Netzwerk-Debugging nicht ausgeschaltet. Ab 1.1.0-rc2 wird dabei auch ein Update der Browser-Engine rückgängig gemacht, das mit der Panel-App 1.1.0-rc2 oder neuer installiert wurde. Alle anderen Updates bleiben erhalten.

<a id="on-your-network-and-online"></a>

### In deinem Netzwerk und online

- **Geräte, die sich im Netzwerk ankündigen.** Jedes Android-Gerät, das Netzwerk-Debugging ankündigt, wird als Panel angeboten. Das gilt auch für jedes Shelly Wall Display, das sich im Netzwerk ankündigt.
- **Panels, die andere Apps kennen.** Wenn du „Panel hinzufügen“ öffnest, sucht Panel Assistant nach Panels, die Fully Kiosk, Shelly, ESPHome oder die Companion-App bereits kennen. Dabei prüft die Integration kurz die Ports für Netzwerk-Debugging und die App.
- **Hintergrundprüfung.** Ab Version 1.1 läuft diese Prüfung auch frühestens 15 Minuten nach dem Start von Home Assistant, sofern Home Assistant nicht durchgehend ausgelastet ist. Gefundene Panels erscheinen unter „Entdeckt“.
  - Um die Prüfung auszuschalten, öffne in der Seitenleiste **Alle Panels** und dann **Einstellungen**. Schalte unter _Panels, die andere Apps kennen_ die Option _Nach dem Start von Home Assistant danach suchen_ aus.
- **Online.**
  - Die Seite für die USB-Installation wird von install.panel-assistant.io geladen.
  - Alle sechs Stunden prüft Home Assistant auf panel-assistant.io, ob es neue Versionen der App gibt. Schlägt die Prüfung fehl, fragt Home Assistant bei GitHub nach.
  - WebView-Updates werden von panel-assistant.io heruntergeladen.
