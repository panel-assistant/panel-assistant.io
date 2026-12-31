---
title: Shelly Wall Display X2i
description: Richte das Shelly Wall Display X2i mit Panel Assistant ein und erfahre, was auf diesem 6,9-Zoll-Panel mit Android 11 funktioniert.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 Zoll, 1440 × 720
support: Vollständig
root: Für die Einrichtung ist USB-Debugging erforderlich. Ob es sich freischalten lässt, hängt von der Firmware ab. Root ist dafür nicht nötig.
webview_ships_with: 'Chromium 131.0.6778.200 mit Firmware 2.5.4'
webview_can_reach: 'Chromium 131. Bei den Tests mit Firmware vor 2.8.5 war nur Shellys WebView verfügbar. Einen neueren von Shelly signierten Anbieter gab es nicht. Mit 2.8.5 kannst du den WebView-Anbieter selbst wählen. Die Anbieter wurden auf diesem X2i nicht verifiziert. Chromium 131 erhält keine Sicherheitskorrekturen aus dem Chromium-Upstream mehr.'
released: '2025-12 (geschätzt)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere dein X2i vorerst nicht auf Firmware 2.8.6 oder neuer.** In den Versionen 2.8.6 und 2.8.7 ersetzt Shellys Launcher, die eigene Startbildschirm-App von Shelly, Panel Assistant als Startbildschirm. Du kannst diese Updates in den Einstellungen nicht rückgängig machen, und das X2i lässt keine Downgrades zu.

Siehe den [Firmwarehinweis](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Panel Assistant installieren

1. [Schalte den Entwicklermodus frei](#unlocking-developer-mode) und aktiviere USB-Debugging. Auf dem Schreibtisch kannst du das Panel über das USB-Kabel aus Schritt 2 mit Strom versorgen. Du brauchst dafür keinen Netzanschluss.
2. Verbinde das Panel über ein **USB-A-auf-USB-C**-Kabel mit deinem Computer. Das Kabel muss Daten übertragen können. Ein USB-C-auf-USB-C-Kabel funktioniert nicht.
3. Starte das [USB-Installationsprogramm](/de/install/install-over-usb/) in Home Assistant. Wenn das Panel dich auffordert, einen Schlüssel des Computers zu akzeptieren, bestätige die Anfrage.
4. Verbinde das Panel mit deinem WLAN, wenn das Installationsprogramm die WLAN-Einstellungen auf dem Panel öffnet. Falls es sie nicht öffnet oder du diesen Schritt überspringst, nutze später die **Netzwerkeinstellungen** auf dem Panel.
5. Wenn das Panel dich auffordert, eine Start-App auszuwählen, folge der Anweisung auf dem Bildschirm.
6. Führe die Handbewegungen aus, zu denen dich die Einrichtung auffordert. So lernt das Panel zu erkennen, wenn jemand in der Nähe ist.

Wenn das Installationsprogramm das Panel nicht findet, [probiere ein anderes Kabel aus](/de/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Ab Version 1.0 stellt Panel Assistant die Anzeige- und Schriftgröße ein. Außerdem deaktiviert Panel Assistant das kleine Shelly-Bedienelement, das über jeder App liegt.

Um Shellys eigene App zu öffnen, blende die Navigationsleiste ein und lass unter **Konfigurieren** die **Launcher-App** auf der automatischen Auswahl stehen. Öffne dann **Launcher** und wähle Shellys App aus, sofern sie aufgeführt ist.

<a id="unlocking-developer-mode"></a>

## Entwicklermodus freischalten

Diese versteckte Freischaltung funktionierte mit älteren Firmwareversionen, darunter 2.5.4. Ein [Besitzer berichtet, dass sie mit 2.8.4 nicht mehr funktioniert](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Öffne **Einstellungen → Allgemein → Geräteinformationen**.
2. Tippe in der folgenden Reihenfolge auf die **Werte** rechts in diesen beiden Zeilen. Tippe gleichmäßig weiter, denn nach wenigen Sekunden ohne Eingabe kehrt der Bildschirm zur Startansicht zurück.

   > **FW-Version:**, **Hardwarerevision:**, **FW-Version:**, **FW-Version:**, **Hardwarerevision:**, **FW-Version:**, **Hardwarerevision:**, **Hardwarerevision:**

   ![Geräteinformationen des X2i. Unter „Hardwareinformationen“ stehen Seriennummer, Geräte-ID, numerische Geräte-ID und Hardwarerevision. Die ersten drei Werte sind im Bild unkenntlich gemacht. Im Bereich „Softwareinformationen“ darunter stehen FW-Version, FW-Datum, WebView und WebView-Version. In der Zeile „Hardwarerevision“ oben und der Zeile „FW-Version“ unten ist der Wert rechts mit einer durchgezogenen Linie umrahmt und die Bezeichnung links mit einer gestrichelten Linie. Unter den beiden Bereichen stehen der Schalter für Absturzberichte und die Schaltfläche zur Updatesuche.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Wenn sich nichts öffnet, wiederhole dieselbe Tippfolge auf den beiden **Bezeichnungen** mit gestricheltem Rahmen.
4. Aktiviere USB-Debugging in den **Entwickleroptionen**, die jetzt in den Einstellungen erscheinen.

Wenn die Freischaltung nicht funktioniert, frage Shelly, wie du den Entwicklermodus für dein genaues Modell und deine Firmware freischaltest. Uns ist kein Weg bekannt, Netzwerk-ADB ohne Computer einzuschalten. Für die erste Installation brauchst du daher USB.

<a id="screen-off-and-waking"></a>

## Bildschirm ausschalten und aufwecken

Ab Panel Assistant 1.0 kann die Panel-App die Hintergrundbeleuchtung ohne Root vollständig ausschalten. So weckst du das Panel auf:

- **Berührung:** Berühre den Bildschirm einmal.
- **Annäherung:** Winke oder geh auf das Panel zu. Dafür musst du bei der Einrichtung die Handbewegungen ausgeführt haben.
- **Home Assistant:** Schalte den Bildschirm manuell oder über eine Automation ein.

Wenn Shellys Passwortschutz aktiviert ist, verwendet das Panel ab 1.1.0-rc2 stattdessen das Bildschirm-Timeout oder die Bildschirmsperre von Android. Falls beides nicht funktioniert, kann es den Bildschirm nur dimmen.

Bei eingerichtetem Shelly-Passwort weckte ein simulierter Tipp unser Panel nicht auf. Eine echte Berührung haben wir nicht getestet. Nachdem wir das Passwort entfernt hatten, schaltete Home Assistant den Bildschirm wieder ein.

<a id="relays"></a>

## Relais

Ab Panel-App 1.0.1 kann Panel Assistant die Relais in der Basis ohne Root schalten. Auf dem getesteten X2i funktionierte das Schalten. Die Steuerelemente erscheinen in Home Assistant, wenn das Profil und die Firmware des Panels sie unterstützen.

- **Bei Stromversorgung über USB funktionieren die Relais nicht.** Sie brauchen Netzspannung über die Basis.
- Ein Firmwareupdate von Shelly kann die Relaissteuerung blockieren.
- Ab 1.1.0-rc2 schaltet ein Taster an der SW-Klemme Relais 1 ein oder aus, auch ohne Home Assistant. Ab Shelly-Firmware 2.8.6 funktioniert das nur bei eingeschaltetem Bildschirm. Diese Funktion lässt sich nicht deaktivieren.

<a id="what-this-panel-does-not-have"></a>

## Was diesem Panel fehlt

- **Zuletzt verwendete Apps:** Die Firmware bietet keine Übersicht zum Wechseln zwischen Apps.
- **Hardware:** Keine Kamera, kein Temperatur- oder Luftfeuchtigkeitssensor und keine physischen Tasten.
- **Root:** Die Originalfirmware bietet keinen unterstützten Weg, Root-Rechte zu erhalten. Ein Neustart aus der Panel-App benötigt Root.

Über den Bedienungshilfedienst können Bildschirmfotos und ferngesteuerte Berührungen auch ohne Root funktionieren. Ferngesteuerte Berührungen hängen außerdem von deinen Sicherheitseinstellungen ab.

Die Root-Methode aus der Community verändert die Boot-Partition. Uns liegt kein verifiziertes Abbild vor, um sie wiederherzustellen. Schreibe niemals die Partition `security` oder `trust` eines anderen Geräts auf dein Panel. Lies die [Hinweise zur Firmware-Sicherung bei Shelly](/de/hardware/guides/firmware-backup-and-restore/#per-panel-notes), bevor du eine Partition kopierst.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware und Bedeutung der ausgelieferten Version

Diese Ergebnisse stammen von einem einzelnen X2i, das mit 2.5.4 ausgeliefert wurde.

| Firmware                   | Ergebnisse auf diesem Panel                                                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                      | Weder Geräteinhaber noch Geräteadministrator                                                                                                                                                                                                                   |
| 2.7.4                      | Shellys Launcher übernimmt unter Android die Rolle „Geräteinhaber“ und lässt sich nicht mehr deaktivieren. Er schränkte andere Apps nicht ein. Panel Assistant blieb der Startbildschirm und lief weiter                                                       |
| 2.8.2                      | Bei einem App-Update über Home Assistant blieben die Einstellungen und der Startbildschirm erhalten                                                                                                                                                            |
| 2.8.3                      | Eine Neuinstallation über das Netzwerk gelang. App-Updates über Home Assistant haben wir mit dieser Version nicht getestet                                                                                                                                     |
| 2.8.2 und 2.8.3            | Das Wiederherstellen der Einstellungen, die Helligkeit nach einem Neustart und das Ausschalten des Bildschirms (ohne Shelly-Passwort) funktionierten. Die Wiederherstellung überspringt die Einstellungen zum Stummschalten des Starttons und für Netzwerk-ADB |
| 2.8.4 und 2.8.5            | Teilweise getestet. Siehe die [Seite zur Modellreihe](/de/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                                                          |
| Sicherheitspaket für 2.8.5 | Dieser separate Download führte dazu, dass das Panel zur Bestätigung des Computerschlüssels auf dem Bildschirm aufforderte. Beim regulären Update erschien diese Aufforderung nicht                                                                            |

Mit 2.8.2 und 2.8.3 haben wir weder das Aufwecken durch eine echte Fingerberührung getestet noch Messungen am Näherungs- und Lichtsensor vorgenommen.

Firmware 2.8.0 bis 2.8.5 bietet die Option **Alle Updates deinstallieren**. Damit kehrt Shellys App zur ausgelieferten Version zurück. **Wenn dein Panel mit einer älteren Firmware als 2.6.2 ausgeliefert wurde, wird es dabei auch auf die Werkseinstellungen zurückgesetzt.** Wir haben nicht geprüft, ob Panel Assistant dabei erhalten bleibt.

Sichere zuerst die Einstellungen von Panel Assistant und Shelly getrennt. Keine der beiden Sicherungen ist ein vollständiges Android-Backup. Lies dann die [Hinweise zur Wiederherstellung](/de/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Technische Daten

Die Firmware trägt den Codenamen **Jenna** und gehört zum Update-Zweig **WallDisplayV2**. Das Panel kann Shellys integrierten AppStore nutzen.

|              |                                                                                                                                                                                                                                                                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC          | RK3326-S laut Shellys Spezifikation. Der Chip meldet die RK3326-Familie mit vier Cortex-A35-Kernen.                                                                                                                                                                                                                                                                            |
| Display      | **1440×720**, 6,9 Zoll, 240 dpi                                                                                                                                                                                                                                                                                                                                                |
| Android      | 11 (API 30), arm64-v8a, `user`-Build                                                                                                                                                                                                                                                                                                                                           |
| WebView      | Bei Auslieferung mit 2.5.4 war Chromium **131.0.6778.200** installiert. Diese Version liegt über der von Panel Assistant geforderten Mindestversion. Vor 2.8.5 gab es nur Shellys WebView. Mit Firmware 2.8.5 kam die WebView-Auswahl hinzu, die auf diesem X2i noch nicht verifiziert wurde. Chromium 131 erhält keine Sicherheitskorrekturen aus dem Chromium-Upstream mehr. |
| Sensoren     | Näherung und Umgebungslicht (Sensortek STK3A5x). Keiner der beiden Sensoren benötigt eine Berechtigung.                                                                                                                                                                                                                                                                        |
| Mikrofon     | Integriert. In der Nähe des Panels funktioniert die Sprachsteuerung, am anderen Ende des Raums erfasst das Mikrofon die Stimme nur schwach.                                                                                                                                                                                                                                    |
| Lautsprecher | Integriert                                                                                                                                                                                                                                                                                                                                                                     |
| Relais       | Austauschbare Basis mit standardmäßig 1 Ausgang, optional mit 2 Ausgängen                                                                                                                                                                                                                                                                                                      |
| Marktstart   | Um den 22. Dezember 2025 in Europa (geschätzt, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                                                                       |

Quelle: [Shelly-Wissensdatenbank zum Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
