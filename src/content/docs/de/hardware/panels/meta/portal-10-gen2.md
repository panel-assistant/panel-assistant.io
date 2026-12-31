---
title: Meta Portal 10" (2. Generation)
description: Hardwaredaten und Kaufhinweise zum Meta Portal 10 Zoll (2. Generation), Modell WD50JM, einem Smart-Display mit Qualcomm QCS605 und Android 10. Die Messungen stammen von einem physischen Gerät mit Panel Assistant ohne Root.
vendor: Meta
model: Portal 10" (2. Generation), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 Zoll, 1280 × 800
support: Vorläufig
root: Kein Root erforderlich. Metas ADB-Schalter reicht für die Einrichtung
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 mit Firmware 3051355900018050'
webview_can_reach: 'Chromium 138, nur vom Hersteller. Meta aktualisierte seine WebView im November 2026 auf 16.0.1. Das Gerät akzeptiert keinen anderen Anbieter. Diese Hauptversion erhält keine Chromium-Sicherheitsupdates mehr.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. Generation)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Das Portal 10" (2. Generation), Modell **WD50JM**, funktioniert ohne Root als Home Assistant-Panel. Melde dich mit Facebook an und [aktiviere ADB](#enabling-adb), damit dein Computer die App installieren kann. [Installiere die App dann über USB](#installing-panel-assistant).

Für die Unterstützung des Portals brauchst du die Panel-App ab Version 1.0.

:::caution
**Lass das Meta-Konto angemeldet und deaktiviere Metas Einrichtungs-App (`com.facebook.alohaapps.devicesetup`) nicht.** Ohne beide verlor das getestete Portal sowohl den ADB-Schalter als auch die Möglichkeit, es über Metas Bildschirmmenü auf die Werkseinstellungen zurückzusetzen. Nur der [Hardware-Reset](#recovery-factory-reset) stellte es wieder her. Dabei wird alles gelöscht.
:::

<a id="enabling-adb"></a>

## ADB aktivieren

Du brauchst einen Computer mit Chrome, Edge oder einem anderen Chromium-basierten Browser und ein USB-C-Datenkabel.

1. Melde dich während der Einrichtung durch Meta mit Facebook an. Lehne den Firmware-Download nach Möglichkeit ab. Meta bietet keinen öffentlichen Weg zurück zur vorherigen Version an.
2. Öffne auf dem Portal **Einstellungen › Debugging**.
3. Tippe einmal auf **ADB aktiviert**. Gib auf Nachfrage die PIN des Meta-Kontos ein, mit dem du dich angemeldet hast.
4. Verbinde das Portal über USB-C mit dem Computer.
5. Tippe beim ersten Mal auf dem Portal auf **Zulassen**. Beim USB-Installationsprogramm erscheint die Meldung, nachdem du auf **Mein Panel suchen** geklickt hast.

**Der Eintrag „ADB aktiviert“ sieht in beiden Zuständen gleich aus. Jedes Tippen schaltet ADB ein oder aus.** Starte zur Kontrolle das [USB-Installationsprogramm](/de/install/install-over-usb/) und klicke auf **Mein Panel suchen**. Falls das Portal nicht in der Liste erscheint, tippe noch einmal auf **ADB aktiviert** und prüfe erneut.

Wenn die Panel-App bereits installiert ist, gehe anstelle der Schritte 2 und 3 so vor. Tippe in der Navigation der App auf **Launcher**, öffne die **Entwickleroptionen** und aktiviere **USB-Debugging**.

Es gibt keinen verifizierten Weg, Netzwerk-Debugging (ADB über dein Netzwerk) ohne Computer zu aktivieren.

<a id="installing-panel-assistant"></a>

## Panel Assistant installieren

1. Starte das [USB-Installationsprogramm](/de/install/install-over-usb/) aus Home Assistant.
2. Sobald auf dem Portal die Dashboard-Einrichtung erscheint, [füge das Panel](/de/install/installing-ha-paneld/) in Panel Assistant hinzu.

Das Installationsprogramm legt die Panel-App als Startbildschirm fest und erteilt ihr die Berechtigungen für Mikrofon und Kamera. Außerdem schaltet es Metas Bildschirmschoner und die Hochwischleiste aus.

Es versucht auch, die Paketprüfung von Android zu deaktivieren. Gelingt das, prüft das Portal nicht mehr, ob Meta neue Apps signiert hat.

Falls das Dashboard zu groß oder zu klein erscheint, ändere **Zoom (%)** in den Einstellungen des [integrierten Renderers](/de/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Vor dem Kauf

- **Du brauchst ein Facebook-Konto.** Ein neues Konto für das Panel reicht aus. Die Anmeldung mit WhatsApp funktionierte bei uns nicht.
- **Das Konto muss angemeldet bleiben.** Ohne angemeldetes Konto fanden wir keinen Weg, ADB wieder einzuschalten.
- **ADB bleibt nicht eingeschaltet.** Berichten zufolge schaltet es sich bei jedem Neustart aus. Bei unseren Tests ging das Netzwerk-Debugging bei jedem Neustart verloren. Für normale [Updates](#updates) brauchst du beides nicht.
- **Meta stellt Portal schrittweise ein.** Die Dienste und möglicherweise auch die Anmeldeverfahren könnten ausfallen.

Wenn sich USB-Debugging nach jedem Neustart wieder einschalten soll, aktiviere **USB-ADB eingeschaltet lassen**. Die Option findest du auf der Seite **Konfigurieren** des Panels unter **System** in den erweiterten Einstellungen.

<a id="what-works"></a>

## Was funktioniert

Wir haben ein im Handel gekauftes Portal ohne Root mit der Firmware `QKQ1.210213.001.3051355900018050` (Sicherheitspatch 2020-08-05) getestet. Es wurde inzwischen auf Firmware `3051392000021050` aktualisiert, und die App funktioniert darauf weiterhin.

- **Dashboard:** Läuft flüssig.
- **Kamera:** Standardmäßig ausgeschaltet. Schalte sie unter „Konfigurieren“ auf der Karte **Kamera** ein.
- **Sprache:** Mikrofone, Aktivierungswort und gesprochene Antworten funktionieren mit dem [Sprachassistenten](/de/manage/voice-assistant/).
- **Umgebungslicht:** Helligkeit und Farbe.
- **Bildschirm aus:** Die Hintergrundbeleuchtung erlischt vollständig.
- **Aufwecken:** Tippe doppelt auf den Bildschirm. Auch Bewegung in der Nähe weckt ihn auf.

<a id="current-limitations"></a>

## Aktuelle Einschränkungen

- **Lass den automatischen Ruhezustand wie voreingestellt ausgeschaltet.** Der Bildschirm kann sich immer wieder aus- und einschalten, während du dich davor befindest.
- **Die erste gesprochene Antwort kann stumm bleiben.** Die Medienlautstärke kann anfangs null sein. Stelle sie in Home Assistant über die Entität **Mediaplayer** des Panels ein.
- **Metas Einstellungs-App blendet die Android-Einstellungen aus.** Um die Android-Einstellungen zu öffnen, tippe in der Navigation der Panel-App auf **Launcher** und dann auf **Einstellungen**.
- **In Versionen der Panel-App vor 1.1.0-rc2 lässt sich die Kameraanzeige der App auf dem Bildschirm nicht ausschalten.**

## Updates

Starte das Update aus Home Assistant. Falls die Installationsaufforderung von Android auf dem Portal stehen bleibt, tippe auf **Installieren**. Ab Version 1.0 funktionieren Updates nach einem Neustart ohne Root oder Netzwerk-Debugging.

Wenn die Panel-App keine Updates installieren darf, zeigt Home Assistant nach dem Neustart des Portals eine Reparatur an. Ab 1.1.0-rc2 erscheint auch dann eine Reparatur, wenn die Android-Paketprüfung ein Update ablehnt. In beiden Fällen:

1. Aktiviere [ADB](#enabling-adb) und verbinde das Portal per USB mit deinem Computer.
2. Starte das USB-Installationsprogramm aus Home Assistant, wie unter [Ein Panel, das sich nicht aktualisieren lässt](/de/manage/updates-and-recovery/#a-panel-that-cannot-be-updated) beschrieben. Es schaltet das Netzwerk-Debugging wieder ein, damit das Update ausgeführt werden kann.
3. Starte das Update erneut und prüfe anschließend, ob das Portal das Dashboard weiterhin als Startbildschirm öffnet.

<a id="privacy"></a>

## Privatsphäre

Auf dem Portal läuft weiterhin Metas Software. Wir haben keine vollständige Prüfung durchgeführt.

- **Metas Kameraanalyse läuft auch bei ausgeschalteter grüner Kontrollleuchte.** Die Bewegungs- und Anwesenheitserkennung von Meta überwacht den Raum ständig über einen separaten, reduzierten Kamerastream.
- **Die grüne Kontrollleuchte ist immer an, wenn die Panel-App die Kamera nutzt.** Die App kann Metas Stream nicht öffnen.
- **Metas Apps nehmen Kontakt zu Meta auf.** In etwa 25 Minuten nach dem Zurücksetzen auf die Werkseinstellungen luden sie etwa 3 MB hoch. Wir beobachteten keinen Videoupload, aber der Test war zu kurz, um ihn auszuschließen.
- **Meta protokolliert Aktivitäten,** darunter die Nutzung des Privatsphäreschiebers und den Zustand der Kameraleuchte.
- **Der Privatsphäreschieber funktioniert für die Panel-App.** Bei abgedeckter Kamera erhält die App keine Bilder. In der Stellung mit ausgeschalteten Mikrofonen hörte der Sprachassistent nichts.
- **Ab Version 1.0 meldet die App das Mikrofon in dieser Stellung als stummgeschaltet.** Wir haben das in Home Assistant nicht überprüft.
- **Der Kamerastream der Panel-App ist bei eingeschalteter Kamera in deinem lokalen Netzwerk verfügbar.** Er enthält auch den Raumton, sofern der Mikrofonzugriff erlaubt ist.

<a id="recovery-factory-reset"></a>

## Wiederherstellung: Zurücksetzen auf Werkseinstellungen

Dabei wird alles gelöscht, einschließlich der Panel-App und ihrer Einstellungen. Das Zurücksetzen funktioniert ohne Meta-Apps, funktionierenden Bildschirm oder ADB. Für die erneute Einrichtung musst du dich bei Meta anmelden. Setze daher ein funktionierendes Portal nicht zurück.

1. Trenne die Stromversorgung und **ziehe alle USB-Kabel ab, die das Portal mit einem Computer verbinden**.
2. Halte **beide Lautstärketasten** gedrückt und schließe die Stromversorgung wieder an. Halte die Tasten gedrückt, bis das Portal den Löschvorgang anzeigt.
3. Durchlaufe Metas Einrichtung erneut, [aktiviere ADB](#enabling-adb) und [installiere Panel Assistant](#installing-panel-assistant).

Falls das Portal am Computer als Qualcomm-USB-Gerät erscheint, hat das Zurücksetzen nicht begonnen. Es wurde nichts geändert. Beginne erneut mit Schritt 1.

<a id="specifications"></a>

## Technische Daten

Auch erhältlich als Meta Portal, Facebook Portal, Portal (2. Generation) und Portal 10". Android meldet das Modell `Portal` und das Gerät `omni`.

|              |                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| SoC          | Qualcomm **QCS605**, 8 Kerne                                                                          |
| RAM          | Etwa **3 GB**                                                                                         |
| Speicher     | 6,7 GB für Apps und Daten, etwa 3,9 GB nach der Einrichtung frei, kein Speicherkartensteckplatz       |
| Bildschirm   | **1280×800** im Querformat, 10,1 Zoll                                                                 |
| Android      | 10 (API 29), arm64-v8a                                                                                |
| Sensoren     | Beschleunigungs- und Neigungssensor, Umgebungslichtsensor mit Farberkennung. **Kein Näherungssensor** |
| Kamera       | **13 MP**. Apps stehen 1280×720 zur Verfügung                                                         |
| Audio        | Zwei Mikrofone, ein Lautsprecher                                                                      |
| Privatsphäre | Schieber mit drei Positionen: alles an, Kamera abgedeckt, Kamera abgedeckt und Mikrofone aus          |
| Tasten       | Nur Lautstärketasten. Kein Ein-/Ausschalter                                                           |
| Funk         | WLAN, Bluetooth mit Bluetooth Low Energy                                                              |
| Root         | Keiner. Keine bekannte Möglichkeit, den Bootloader zu entsperren                                      |

## Firmware

Der [Firmwarekatalog](/de/hardware/firmware/builds/meta-portal-10-gen2/) listet Builds und Downloads auf. Der Bootloader ist gesperrt, daher kannst du kein Image flashen. Informationen zu den Untersuchungen der Community an dieser Firmware findest du unter [CVE-2026-43499](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant hat die Ergebnisse nicht überprüft.
