---
title: Updates und Wiederherstellung
description: Die App auf einem Panel aktuell halten und was sich wiederherstellen lässt, wenn etwas schiefgeht.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

## Ein Panel aktualisieren

**Aus Home Assistant.** Jedes Panel hat eine Update-Entität. Wenn eine neuere Version veröffentlicht wird, bietet die Entität sie an, und ein Tastendruck startet die Installation. Panel Assistant installiert das Update und bestätigt, dass das Panel wieder ordnungsgemäß läuft. Diesen Weg solltest du nutzen. Die [Versionshinweise](/de/release-notes/) beschreiben, was sich in jeder Version geändert hat.

Ein Update beginnt, wenn Panel Assistant oder du es ausdrücklich anforderst. Die Panel-App installiert keine geplanten Updates. Installiere Updates der Panel-App über Home Assistant. Die Registerkarte **Installation** des Panels bietet keine separate Auswahl der App-Version mehr.

Ein über Home Assistant gestartetes Update der Panel-App kann auf unterstützten Panels auch eine geprüfte, kompatible System-WebView installieren. Wenn der Schritt für die Browser-Engine unvollständig bleibt, verwende **Erneut versuchen** in der Update-Reparatur. Dabei wird vorhandene Arbeit geprüft, bevor ein weiterer Versuch angefordert wird. Es gibt keine geplanten Wiederholungen. Andere Panels benötigen weiterhin den Play Store, die Herstellerfirmware oder den unter [System-WebView aktualisieren](/de/hardware/guides/update-the-webview/) beschriebenen manuellen Weg.

Ab Version 1.0.5 der Panel-App belässt ein unterstütztes gerootetes Panel Netzwerk-ADB in dem Zustand, den seine Firmware vorgibt, und sein Besitzer kann auf der Einstellungsseite des Panels **Keep ADB off** aktivieren, damit Netzwerk-ADB ausgeschaltet bleibt, wobei Panel Assistant das Panel in beiden Fällen über die authentifizierte Verbindung der App verwaltet. App-Updates und unterstützte Wartungsarbeiten verwenden diese Verbindung und den privilegierten Installer des Panels. Der lokale Wiederherstellungsdienst kann Netzwerk-ADB wieder öffnen, wenn die App-Verbindung nicht mehr erneuert wird oder die Wiederherstellung es erfordert.

### Panels, die ADB benötigen

Wenn du ein Update aus Home Assistant installierst, verwendet Panel Assistant automatisch ADB für Panels, die das Update nicht selbst installieren können. Wenn das Panel die Verbindung ohne Antippen auf dem Bildschirm annimmt, umfasst deine ursprüngliche Zustimmung zur Installation von Panel Assistant auch das Erstellen und Speichern eines ADB-Schlüssels für zukünftige Updates. Wenn das Panel eine Bestätigung auf seinem Bildschirm verlangt, zeigt Home Assistant eine Reparatur an, die das Panel nennt und die Autorisierung startet. Folge der Reparatur, um die Aufforderung auf diesem Panel zu bestätigen.

### Ein Panel, das sich nicht aktualisieren lässt

Manche Panels lassen sich nur über ADB aktualisieren, weil sie Apps nicht selbst installieren können. Bei ihnen ist ADB keine Komfortfunktion, sondern der gesamte Update-Weg. Wenn es nicht mehr funktioniert, läuft das Panel normal weiter und bleibt dabei unbemerkt bei seiner bisherigen Version. Home Assistant zeigt in diesem Fall eine Reparatur an, die das Panel nennt.

Die übliche Ursache ist eine Änderung auf dem Panel und nicht in Home Assistant. Ein Update der Herstellerfirmware, ein Zurücksetzen auf Werkseinstellungen oder eine Herstelleroption, die die mitgelieferte Software wiederherstellt, können die Entwickleroptionen von Android wieder ausschalten. Damit wird auch ADB abgeschaltet. Es gibt in diesem Moment keine Warnung, weil aus Sicht des Panels nichts falsch läuft.

Wenn du die Entwickleroptionen und USB-Debugging wieder aktivierst, stellst du bei den meisten Panels den Update-Weg wieder her. Die Schritte sind dieselben wie bei der ersten Vorbereitung dieses Panels: siehe [Panel vorbereiten](/de/install/prepare-a-panel/#1-entwickleroptionen-und-debugging-sind-eingeschaltet). Wie du diese Einstellungen erreichst, unterscheidet sich je nach Panel. Manche Hersteller verstecken sie hinter einer Folge von Berührungen auf einer Infoseite.

Wenn die Reparatur bestehen bleibt oder das Panel das Netzwerk-Debugging selbst ausschaltet, etwa ein Meta Portal nach einem Neustart oder ein Shelly Wall Display nach einem Zurücksetzen, schließe das Panel per USB an deinen Computer an und starte das USB-Installationsprogramm aus Home Assistant, wie unter [Über USB installieren](/de/install/install-over-usb/#der-start-erfolgt-in-home-assistant) beschrieben. Du musst vorher nichts entfernen: Auf einem Panel, auf dem die App bereits vorhanden ist, installiert das Installationsprogramm nichts. Wenn das Panel fragt, aktiviere **Von diesem Computer immer zulassen** und tippe auf **Zulassen**. Das Installationsprogramm schaltet dann das Netzwerk-Debugging wieder ein und meldet, dass Panel Assistant das Panel wieder erreichen kann. Home Assistant bietet von dort aus das Update des Panels an. Das Update behält seine Einstellungen und seinen Verlauf bei.

Wenn Home Assistant für das Panel außerdem **Updates auf … erlauben** anzeigt, ist es erreichbar, hat diesen Home Assistant aber noch nicht akzeptiert. Öffne diese Reparatur oder gehe zu **Einstellungen**, **Geräte & Dienste**, **Panel Assistant**, wähle für das Panel **Konfigurieren** und dann **Updates erlauben**. Tippe anschließend auf dem Panel auf **Zulassen**, wenn es danach fragt.

## Was ein Update schützt

Panel Assistant prüft das Panel, bevor es etwas ändert. Vor einem Update der Panel-App aus Home Assistant prüft Panel Assistant eine Sicherung der Paneleinstellungen. In Panel Assistant 1.0.3 werden bis zu fünf Sicherungen pro Panel aufbewahrt. In Panel Assistant 1.1 werden Sicherungen nach ihrem Alter aufbewahrt. Zusätzlich bleiben pro Panel bis zu fünf der neuesten vor Updates erstellten Momentaufnahmen erhalten.

Erstelle vor einer Änderung, bei der du unsicher bist, selbst eine Sicherung. Öffne in der Weboberfläche des Panels **Installation**, wähle **Sicherung herunterladen** und bewahre die heruntergeladene Datei auf. Mit einer Passphrase wird eine verschlüsselte `.hpb`-Datei erstellt. Wenn du ausdrücklich eine unverschlüsselte Sicherung wählst, erhältst du eine `.zip`-Datei.

In Panel Assistant 1.1 wird **REST API** auf dem Panel aktiviert, wenn eine Wiederherstellung nicht abgeschlossen wird. So bleibt das Panel über dein Netzwerk erreichbar, während du das Ergebnis prüfst und es erneut versuchst. Das gilt, wenn die Wiederherstellung fehlschlägt oder nur ein Teil der Sicherung übernommen wird. Bei einer Unterbrechung aktiviert die Panel-App die Einstellung beim nächsten Start. Auf der Einstellungsseite des Panels kannst du **REST API** unter **Konfiguration** → **System** wieder deaktivieren. Eine erfolgreiche Wiederherstellung behält die aktuelle REST-API-Einstellung bei. Kann das Panel die Änderung nicht speichern, steht das im Ergebnis der Wiederherstellung und die Panel-App versucht es beim nächsten Start erneut.

## Wiederherstellung

Wenn ein Dashboard nach einem Update nicht lädt, liegt das meist an der System-WebView oder am Dashboard selbst. Das Panel hat dafür sein eigenes Verhalten für [Start und Wiederherstellung](/de/manage/built-in-renderer/#start-und-wiederherstellung). [Fehlerbehebung](/de/manage/troubleshooting/) beschreibt die üblichen Ursachen.

Wenn ein Wandpanel ohne Tasten einen schwarzen Bildschirm zeigt, der Launcher festhängt oder das Panel in einer Startschleife steckt, beginne mit [Ein festhängendes Panel wiederherstellen](/de/hardware/guides/rescue-a-stuck-panel/). Dort findest du Sicherheitsprüfungen, Wiederherstellungsschritte ohne Datenverlust und das Verfahren des Herstellers für dein Panel.

Die Wiederherstellung unterhalb der App-Ebene ist eine andere Sache. Panel Assistant rührt die Firmware eines Panels niemals an. Bei manchen gerooteten Panels lassen sich jedoch die Firmwarepartitionen von Hand sichern und wiederherstellen. Das ist unter [Firmware sichern und wiederherstellen](/de/hardware/guides/firmware-backup-and-restore/) dokumentiert.

:::danger
Die Wiederherstellung der Firmware ist experimentell und wurde nicht an einem unbrauchbar gewordenen Gerät getestet. Betrachte Arbeiten an den Partitionen eines Panels als etwas, das es unbenutzbar machen kann, und lies das Dokument vollständig, bevor du beginnst.
:::
