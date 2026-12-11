---
title: Herstellerpakete
description: Eine aufdringliche Hersteller-App daran hindern, beim Start erneut zu starten und dein Dashboard zu überlagern – rückgängig machbar und nur für die von dir ausgewählten Pakete.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Ein Firmware-Update kann eine Hersteller-App auf dem Panel hinterlassen, die bei jedem Start erneut startet und ein schwebendes Widget über dein Dashboard zeichnet. Auf dem Sonoff NSPanel Pro 120 sorgte ein Firmware-Update beispielsweise dafür, dass `com.eWeLinkControlPanel` beim Start ausgeführt wurde und ein Steuerungswidget über den jeweiligen Bildschirminhalt legte. Die Panel-App kann solche Pakete neutralisieren, aber nur diejenigen, die du angibst.

## Was die Funktion tut

Die Panel-App führt drei privilegierte Aktionen im Hintergrund aus. Sie wendet deine Auswahl erst an, wenn die Ersteinrichtung abgeschlossen ist. Beim Start wendet die App gespeicherte Auswahlen für geeignete Pakete erneut an, wenn Root-Zugriff oder der Root-Helper verfügbar ist.

| Schritt                                 | Mechanismus                                 | Wirkung                                                                                  |
| --------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Beenden erzwingen                       | `am force-stop <pkg>`                       | Stoppt die App und entfernt ein gegebenenfalls angezeigtes schwebendes Widget.           |
| Erneuten Start beim Booten deaktivieren | `pm disable-user --user 0 <pkg>`            | Verhindert ihren Start beim nächsten Booten. Mit `pm enable <pkg>` rückgängig zu machen. |
| Überlagerungen blockieren               | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Entzieht die Berechtigung, ein schwebendes Fenster über das Dashboard zu zeichnen.       |

Alle drei Aktionen sind privilegiert. Die Funktion benötigt daher **Root oder den [Root-Helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Auf Panels wie dem [Tuya TPA10](/de/hardware/panels/tuya/tpa10/), auf denen die App nicht direkt auf Root zugreifen kann, führt ein funktionsfähiger Helper die Befehle `STOP`, `DISABLE` und `OVERLAY` aus.

## Verwendung

Verwalte Herstellerpakete in der eigenen Weboberfläche des Panels im Tab **Installation**. Das kann beim Einrichten des Panels oder nach einem Firmware-Update nötig sein.

Öffne die Adresse des Panels direkt, zum Beispiel `http://<panel-ip>:8888/install` beim Standardport. **Besuchen** auf der Geräteseite des Panels in Home Assistant kann die Weboberfläche des Panels oder seine Seite in der Panel Assistant-Seitenleiste öffnen. Öffne in der Weboberfläche des Panels **Installation** und suche die Karte **Herstellerpakete**.

Drücke **Paket suchen…**, um eine Liste von Apps auf dem Panel zu öffnen, die du möglicherweise steuern möchtest. Sie ist zur leichteren Auswahl gruppiert:

- **Für dieses Panel empfohlen**: Firmware-Apps, die im Hardwareprofil gekennzeichnet sind. Das NSPanel Pro-Profil enthält `com.eWeLinkControlPanel`. Das Paket erscheint, wenn es installiert ist und eingeschränkt werden kann. Jeder Eintrag hat **Tags** (zum Beispiel `vendor` für Apps des Panelherstellers, `chipset` für Werks- und Test-Apps des Chipherstellers, `overlay` oder `boot`) und einen kurzen **Hinweis** aus dem Profil, warum er aufgeführt ist.
- **Andere Apps**: Apps auf dem Panel, die nicht zum Kern von Android gehören. Auf einem Panel ohne bekanntes Profil kannst du hier nach Herstellererweiterungen mit einem Launcher-Eintrag oder einer Overlay-Berechtigung suchen. Wenn ein Paket nicht aufgeführt ist, kannst du seinen Namen direkt eingeben.
- **Höchste CPU-Auslastung**: Pakete, die gerade am meisten CPU verbrauchen. Geschützte Pakete werden zur Einordnung angezeigt und haben keine Aktionsschaltfläche. Schränke nur ein Paket ein, das du erkennst.

Wähle für ein geeignetes Paket **Einschränken** oder gib den Paketnamen ein, wenn du ihn kennst. Wird **Alle empfohlenen einschränken** angezeigt, wählt die Schaltfläche die empfohlenen Pakete aus, die installiert sind und eingeschränkt werden können. Ein separates Speichern ist nicht nötig. Die Karte zeigt die ausgewählten Pakete jeweils mit **Wieder aktivieren**. In der Paketauswahl steht **Wieder aktivieren** auch für geeignete Pakete zur Verfügung, die bereits deaktiviert waren.

Bei einer Neueinrichtung sind keine Pakete ausgewählt. Ohne Root-Zugriff oder Helper bleibt die Karte sichtbar, aber gesperrt. Sie erklärt, welcher Zugriff fehlt. Wenn bei Panel-App 1.0.7 der Modus **Hardened** aktiv ist und du die Webadresse des Panels von einem anderen Gerät öffnest, bestätige **Einschränken**, **Alle empfohlenen einschränken** oder **Wieder aktivieren** direkt am Panel.

## Sicherheit

- **Rückgängig machbar.** Verwende **Wieder aktivieren**, um die Änderung rückgängig zu machen. Das Paket bleibt installiert und seine App-Daten bleiben erhalten. App- oder Firmware-Updates können ändern, welche Pakete vorhanden sind. Behält die Panel-App ihre Einstellungen, bleiben auch deine Auswahlen erhalten.
- **Kritische Pakete werden abgelehnt.** Die App schützt die Systemoberfläche, Einstellungen, Telefonie, das Android-Framework und Panel Assistant selbst. Der Root-Helper lehnt es ebenfalls ab, diese Pakete zu stoppen oder zu deaktivieren.
- **Gespeicherte Berechtigungen bleiben erhalten.** Wenn du ein von der Panel-App eingeschränktes Paket wieder aktivierst, versucht die App, dessen vor der Einschränkung erfasste Überlagerungsberechtigung wiederherzustellen. Schlägt das fehl, behält sie die gespeicherte Berechtigung für einen weiteren Versuch. Wurde ein Paket außerhalb der Panel-App deaktiviert und ist keine gespeicherte Überlagerungsberechtigung vorhanden, versucht **Wieder aktivieren** nur, das Paket zu aktivieren.

:::caution
Du wählst Pakete zum Deaktivieren aus. Bleibe daher bei Herstellersoftware, die du erkennst. Wenn du einen verwendeten Hersteller-Launcher deaktivierst, kann es schwierig werden, das Panel über seinen eigenen Bildschirm zu bedienen. Ist die Weboberfläche des Panels noch erreichbar, verwende **Wieder aktivieren** auf der Karte **Herstellerpakete**. Lass das Paket im Zweifel unverändert.
:::
