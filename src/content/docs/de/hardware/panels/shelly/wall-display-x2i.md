---
title: Shelly Wall Display X2i
description: Hardwaredaten zum Shelly Wall Display X2i, einem 6,9-Zoll-Panel mit RK3326-S und Android 11, Codename Jenna, gemessen an einem realen Gerät.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 Zoll, 1440 × 720
support: Vollständig
root: Für die Einrichtung ist USB-Debugging erforderlich. Ob es sich freischalten lässt, hängt von der Firmware ab. Root ist dafür nicht nötig.
webview_ships_with: 'Chromium 131.0.6778.200 mit Firmware 2.5.4'
webview_can_reach: 'Chromium 131. Bei den Tests mit Firmware vor 2.8.5 war nur Shellys WebView verfügbar. Einen neueren von Shelly signierten Anbieter gab es nicht. Mit 2.8.5 kannst du den WebView-Anbieter selbst wählen; die Anbieter wurden auf diesem X2i nicht verifiziert. Chromium 131 erhält keine Sicherheitskorrekturen aus dem Chromium-Upstream mehr.'
released: '2025-12 (geschätzt)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Bei Firmware 2.8.5 oder älter bleiben]
**Aktualisiere dein Shelly Wall Display X2i bis zur Qualifizierung nicht auf Firmware 2.8.6 oder 2.8.7.** Firmware 2.8.6 entfernt die modellspezifische Ausnahmeregel der Gerätebesitzer-Sperre und fügt einen Watchdog für `ACTION_PREFERRED_ACTIVITY_CHANGED` hinzu. Sobald die Hauptaktivität von Stargate ausgeführt wird oder die HOME-App wechselt, erzwingt der Watchdog erneut Shellys Stargate-Launcher als dauerhaft bevorzugte HOME-App über den Gerätebesitzer. Das gilt auch für Firmware 2.8.7. In 2.8.6 entfällt außerdem **Alle Updates deinstallieren**, sodass du ein Update in den Einstellungen nicht rückgängig machen kannst. Siehe [Firmwarehinweis zur Shelly Wall Display-Familie](/de/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Das X2i ist das einzige Shelly Wall Display, das hier an echter Hardware untersucht wurde.** Die früheren Messungen stammen von einem einzelnen Gerät aus dem Handel, erst mit Werksfirmware 2.5.4 und dann mit 2.7.4. Während der Entwicklung von Panel Assistant 1.0 wurden ausgewählte Abläufe mit 2.8.2, 2.8.3, 2.8.4 und 2.8.5 geprüft. Was diese Prüfungen abdecken, steht im [Abschnitt zur Firmware](#firmware-and-why-the-shipped-version-matters). Die technischen Daten in der Tabelle stammen teils aus diesen Messungen und teils von Shelly. Die Erkenntnisse über Shellys Firmware fließen auch in die Unterstützung des [X1i](/de/hardware/panels/shelly/wall-display-x1i/) und des [XL](/de/hardware/panels/shelly/wall-display-xl/) ein. Das erklärt die [Seite zur Modellreihe](/de/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line). Die Hardwaredaten hier gelten ausschließlich für das X2i.
:::

Das Wall Display X2i mit dem Firmware-Codenamen **Jenna** ist ein 6,9-Zoll-Panel mit 1440×720 Pixeln, einem Rockchip RK3326 (vier Cortex-A35-Kerne), Android 11 und arm64-v8a. Shelly nennt in den technischen Daten die Variante RK3326-S. Der Chip selbst meldet die RK3326-Familie, was damit vereinbar ist. Das X2i gehört zusammen mit X1i, XL, Maverick und Dayna zum modernen OTA-Zweig **WallDisplayV2** und hat Zugriff auf den integrierten AppStore.

Panel Assistant läuft darauf als gewöhnliche Android-App. **Die getestete Einrichtung und die Alltagsfunktionen kommen ohne Root aus.** Dazu zählen Installation, Erteilen der App-Berechtigungen, Sensoren, Helligkeit, die Auswahl als Start-App sowie das vollständige Ausschalten und Aufwecken des Bildschirms. Die [Entwicklungstests mit 2.8.2](#firmware-and-why-the-shipped-version-matters) decken nur die dort genannten Abläufe ab. Mit Root wären einige zusätzliche Funktionen verfügbar. Sie stehen unter [Was dieser Firmware fehlt](#what-this-firmware-does-not-have). Unter den hier dokumentierten Shelly Wall Displays hat das X2i damit die wenigsten Einschränkungen. Nur für dieses Modell ist ein Installationsweg bestätigt.

<a id="also-sold-as"></a>

## Auch bekannt als

Shelly Wall Display X2i, Firmware-Codename Jenna.

|            |                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S laut Shellys Spezifikation. Der Chip meldet die RK3326-Familie mit vier Cortex-A35-Kernen.                                                                                                                                                                                                                                                                                                 |
| Display    | **1440×720**, 6,9 Zoll, 240 dpi                                                                                                                                                                                                                                                                                                                                                                     |
| Android    | 11 (API 30), arm64-v8a, `user`-Build                                                                                                                                                                                                                                                                                                                                                                |
| WebView    | Die Werksfirmware enthält Chromium **131.0.6778.200**, über der Mindestanforderung von Panel Assistant. Vor Version 2.8.5 gab es nur Shellys WebView und keinen neueren von Shelly signierten Anbieter. Die mit 2.8.5 eingeführten auswählbaren WebView-Implementierungen wurden auf diesem X2i nicht verifiziert. Chromium 131 erhält keine Sicherheitskorrekturen aus dem Chromium-Upstream mehr. |
| Sensoren   | Näherung und Umgebungslicht sind gewöhnliche Android-Sensoren und benötigen keine Berechtigung. **Kein Temperatur- oder Luftfeuchtigkeitssensor.**                                                                                                                                                                                                                                                  |
| Mikrofon   | Integriert. In der Nähe funktionieren Aktivierungswort und Sprachbefehle, aus größerer Entfernung im selben Raum ist die Erfassung schwach.                                                                                                                                                                                                                                                         |
| Relais     | Austauschbare Basis, standardmäßig ein Ausgang, optional zwei. Schalten ohne Root ist bestätigt. Direkte Steuerung durch Panel Assistant ab Panel-App 1.0.1. Siehe [Relais](#relays).                                                                                                                                                                                                               |
| Root       | Nicht erforderlich. Die Einrichtung nutzt USB-Debugging. Siehe die firmwareabhängige [Freischaltung des Entwicklermodus](#unlocking-developer-mode).                                                                                                                                                                                                                                                |
| Marktstart | Etwa Dezember 2025 (geschätzt). Shelly brachte das X2i um den 22. Dezember 2025 in Europa ohne große Ankündigung auf den Markt. [Bericht zum Marktstart, Notebookcheck, Dezember 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html)                                                                                                     |

<a id="unlocking-developer-mode"></a>

## Entwicklermodus freischalten

Die folgende versteckte Freischaltung wurde auf einem X2i mit älterer Firmware, darunter 2.5.4, bestätigt. Ob sie verfügbar ist, hängt von der Firmware ab. Laut einem [Besitzerbericht zu 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) öffnet die Tippfolge unter „<span lang="en">About Device</span>“ den Entwicklermodus nicht mehr. Der Bericht belegt weder eine dauerhafte Entfernung noch dasselbe Verhalten auf allen Modellen. Falls die Freischaltung nicht verfügbar ist, frage Shelly vor einem Installationsversuch nach dem unterstützten Verfahren für dein genaues Modell und deine Firmware.

Öffne mit einer Firmware, auf der das Verfahren bestätigt ist, **Settings → General → About Device** (Einstellungen → Allgemein → Geräteinformationen) und tippe in dieser Reihenfolge auf die **Werte** rechts in diesen beiden Zeilen:

> **FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**

![Geräteinformationen des X2i. Unter „Hardware Information“ stehen Seriennummer, Geräte-ID, numerische Geräte-ID und Hardwarerevision. Die ersten drei Werte sind im Bild unkenntlich gemacht. Darunter stehen unter „Software Information“ FW Version, FW Date, WebView und WebView Version. In der Zeile „Hardware Revision“ oben und der Zeile „FW Version“ unten ist der Wert rechts mit einer durchgezogenen Linie umrahmt und die Bezeichnung links mit einer gestrichelten Linie. Unter den beiden Bereichen stehen der Schalter für Absturzberichte und die Schaltfläche zur Updatesuche.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tippe auf die beiden Werte mit durchgezogenem Rahmen. Wenn sich nichts öffnet, wiederhole dieselbe Folge auf den beiden Bezeichnungen mit gestricheltem Rahmen.** Wir haben zwei X2i freigeschaltet. Das eine reagierte nur auf die Werte, das andere nur auf die Bezeichnungen. Beide liefen mit Firmware 2.5.4. Warum sie unterschiedlich reagieren, wissen wir nicht.

Ein Tipp auf die Überschriften „Hardware Information“ und „Software Information“ hat keine Wirkung. Auch mit den richtigen Tippzielen hängt die Freischaltung weiterhin von der Firmware ab.

Der Bildschirm kehrt nach wenigen Sekunden ohne Eingabe zur Startansicht zurück. Tippe daher gleichmäßig weiter, ohne nach jedem Tipp zu warten.

Auf der getesteten älteren Firmware erschienen anschließend die Entwickleroptionen und USB-Debugging in den Einstellungen. Über ein USB-A-auf-USB-C-Kabel konnte adb eine Verbindung zum Panel herstellen. **Auf dem Bildschirm musste keine Autorisierungsabfrage bestätigt werden.** Ob die Einrichtung mit neuerer Firmware genauso funktioniert, ist damit nicht belegt.

Für das X2i ist kein Weg bekannt, Netzwerk-ADB ohne Computer einzuschalten. Erst wenn USB-Debugging verfügbar ist, verwende das [Browser-Installationsprogramm](/de/install/install-over-usb/) über USB.

:::caution
Ein USB-C-auf-USB-C-Kabel **versorgt das Panel nicht mit Strom. Der Computer erkennt darüber auch kein Gerät**. Der Anschluss ist für die Stromversorgung durch einen herkömmlichen USB-Host verdrahtet. Eine USB-C-Quelle schaltet ihre Versorgung daher nicht ein. Verwende ein USB-A-auf-USB-C-Kabel, wie von Shelly angegeben.

**Auch ein Kabel des richtigen Typs kann nur Strom übertragen.** Der Bildschirm leuchtet auch mit einem Kabel ohne Datenleitungen. Beim Test waren fünf Kabel nötig, bis eines funktionierte. Siehe [Ein Panel mit einem Computer verbinden](/de/hardware/panels/shelly/#connecting-a-panel-to-a-computer) auf der Seite zur Modellreihe.

**Bei USB-Stromversorgung bleiben die Relaisanschlüsse inaktiv.** Das Relaisverhalten lässt sich nur mit Netzspannung über die Basis prüfen.
:::

<a id="installing-panel-assistant"></a>

## Panel Assistant installieren

Das [Browser-Installationsprogramm](/de/install/install-over-usb/) installierte die App auf einem Gerät im Werkszustand über USB ohne Root. Es erteilte die nötigen Berechtigungen, darunter den Zugriff auf Bedienungshilfen, das Ändern der Systemeinstellungen und das Einblenden über anderen Apps. Panel Assistant 1.0 schließt anschließend die Einrichtung auf dem X2i ab:

- **Es erteilt die zusätzliche Berechtigung zum vollständigen Ausschalten des Bildschirms.** Shellys Firmware hält den Bildschirm an, solange das Panel mit Strom versorgt wird. Mit der Berechtigung setzt die App diese Vorgabe bei ausgeschaltetem Bildschirm vorübergehend aus und stellt sie danach wieder her. Panel Assistant erteilt sie bei der Einrichtung und nach jedem Update.
- **Es stellt Anzeigegröße und Schriftgröße passend zum Bildschirm ein.** So haben das Dashboard und die eigenen Seiten des Panels von Anfang an einen passenden Maßstab.
- **Es blendet Shellys Bedienelement in der Bildschirmecke aus.** Shellys Firmware würde es sonst über jede App zeichnen; so bleibt das Dashboard frei davon. Wenn die Navigationsleiste angezeigt wird und ihr Launcher auf **<span lang="en">Auto</span>** eingestellt ist, öffne **<span lang="en">Launcher</span>** und wähle Shellys App, sofern sie in der App-Auswahl erscheint, wie auf dem gemessenen X2i.
- **Es führt durch die Einrichtung des Näherungssensors.** Ein paar Handbewegungen vor dem Panel zeigen dem Sensor, welches Signal Nähe und welches freie Sicht bedeutet. Dadurch kann das Panel beim Winken vor dem Sensor aufwachen.

Beachte vor der Einrichtung folgende Punkte:

- **WLAN wird während der Installation am Panel verbunden.** Ein fabrikneues Panel hat noch kein Netzwerk. Sobald die App installiert ist, öffnet der USB-Installer über das Kabel die WLAN-Einstellungen auf dem X2i, wartet, bis du es dort verbunden hast, und geht dann im selben Browser-Tab direkt zur Einrichtung über. Wenn du diesen Schritt überspringst, kannst du das WLAN später über **Netzwerkeinstellungen** auf dem Bildschirm des Panels verbinden.
- **Die Einrichtung versucht, Panel Assistant als Start-App auszuwählen, und überprüft das Ergebnis.** Folge bei Bedarf den verbleibenden Anweisungen in der App-Auswahl. Die Auswahl als Start-App funktioniert ohne Root und bleibt anschließend erhalten. Auch Shellys Überwachung, die normalerweise zur Start-App zurückkehrt, nimmt diese Auswahl nicht zurück.

<a id="screen-off-and-waking"></a>

## Bildschirm ausschalten und aufwecken

Ab Panel Assistant **1.0** schaltet die Panel-App die Hintergrundbeleuchtung des X2i über Shellys lokale Stargate-API vollständig aus. Android bleibt dabei wach, und Root ist nicht erforderlich. Die erste Geste weckt nur das Panel und löst keine Aktion im Dashboard aus. Frühere Versionen konnten nur dimmen.

**Wenn Shellys Passwortschutz aktiv ist**, verlangt die Bildschirm-API Digest-Authentifizierung. Kann die lokale API den Bildschirm nicht ausschalten, versucht die Panel-App Androids Bildschirmzeitlimit und anschließend, sofern verfügbar, die Bildschirmsperre über die Geräteverwaltung. Funktioniert beides nicht, kann sie den Bildschirm stattdessen dimmen. Home Assistant kann nach dem Android-Ruhezustand das Einschalten des Bildschirms anfordern. Beim [Firmwaretest](#firmware-and-why-the-shipped-version-matters) kam der Bildschirm zurück, nachdem Shellys Passwortschutz entfernt worden war.

Zum Aufwecken stehen folgende Möglichkeiten zur Verfügung:

- **Berührung.** Eine einzelne Berührung reicht. Zweimaliges Tippen ist nicht nötig.
- **Winken oder Annähern.** Panel Assistant überwacht den Näherungssensor und weckt das Panel, wenn sich jemand nähert. Dafür muss der Näherungssensor bei der Einrichtung kalibriert werden.
- **Home Assistant.** Schalte den Bildschirm manuell oder über eine Automation ein.

Bei kalibriertem Näherungssensor kann das Panel wach bleiben, solange jemand in der Nähe ist. Diese Möglichkeiten wurden bei früheren Messungen festgestellt. Die [Entwicklungstests mit 2.8.2](#firmware-and-why-the-shipped-version-matters) decken softwareseitig ausgelöstes Aufwecken und das Wiedereinschalten über Home Assistant ab. Tests mit echter Berührung und Annäherung stehen für diese Firmware noch aus. Das X2i hat weder eine physische Taste noch einen Sperrbildschirm, die nach dem Aufwecken einen weiteren Schritt erfordern.

<a id="sensors"></a>

## Sensoren

Näherung und Umgebungslicht stehen über die normale Android-Sensor-API ohne zusätzliche Berechtigung zur Verfügung. Laut seiner Diagnose las Panel Assistant den Näherungssensor über den Sensortek-Rohdatenpfad `driver_raw16` statt über den Android-Sensor aus. Der Treiber liefert Messwerte auf einer Skala mit mehr als den beiden Zuständen „nah“ und „fern“. Beide Varianten lassen sich als gewöhnliche App ohne besondere Rechte auslesen. Der Näherungssensor ist als Aufwecksensor registriert und liefert auch bei vollständig ausgeschaltetem Bildschirm Werte. So kann eine Handbewegung das Panel aufwecken. Beide Sensoren sind Bauteile der Reihe Sensortek STK3A5x mit derselben I²C-Adresse.

Das X2i hat **keine physischen Tasten**. Die Zuordnung F1–F4 für die Fronttasten des XL gilt bei diesem Modell nicht.

Das X2i hat **keinen Temperatur- oder Luftfeuchtigkeitssensor**. Es liefert daher keine eigenen Raumklimawerte.

<a id="relays"></a>

## Relais

Die Basis des X2i stellt `/sys/class/strelay/relay1` und `relay2` bereit. Beide Dateien sind für alle Benutzer les- und schreibbar. Schreibzugriffe ohne erhöhte Rechte schalteten am getesteten Gerät die Kontakte hörbar. **Direkte Relaissteuerung durch Panel Assistant ist ab Panel-App 1.0.1 verfügbar.** Dazu muss das ausgewählte Profil den Steuerpfad vorgeben, und die laufende App muss die Dateien als gewöhnliche App lesen und schreiben können. Für andere Shelly-Modelle ist die Relaissteuerung damit nicht generell belegt.

Für diesen am X2i gemessenen Steuerpfad gelten zwei Bedingungen:

- Bei Stromversorgung über USB bleiben die Relais inaktiv. Sie brauchen Netzspannung über die Basis.
- Die gemessene Firmware läuft im Modus „permissive“. Ein Firmwareupdate, das eine den Zugriff verweigernde Richtlinie durchsetzt, kann die App auch dann blockieren, wenn die Dateiberechtigungen unverändert aussehen.

Die Relaissteuerung erscheint in Home Assistant, wenn das Profil und die laufende Firmware des Panels sie unterstützen.

<a id="what-this-firmware-does-not-have"></a>

## Was dieser Firmware fehlt

- **Keine Übersicht der letzten Apps.** Die Firmware ignoriert die entsprechende Android-Taste, und die Aktion der Bedienungshilfen zum Anzeigen der letzten Apps bleibt ebenfalls wirkungslos. Beide Aktionen wurden jeweils mit einer gewöhnlichen App und mit den Einstellungen im Vordergrund getestet. Das System meldet, dass das Verzeichnis für die zuletzt verwendeten Aufgaben fehlt. Daher lässt sich die App-Übersicht auf keinem dieser Wege öffnen. Panel Assistant bietet auf diesem Panel „Zurück“ und „Startbildschirm“ an.
- **Keine Kamera.** Die Firmware deklariert Kamerafunktionen, obwohl keine Kamera verbaut ist. Android listet keine Kamera auf. Auch das Profil deklariert keine, deshalb zeigt Panel Assistant hier keine Kamera an.
- **Kein Root.** Es gibt kein `su` und keinen unterstützten Weg, über die Original-Shell Root-Rechte zu erhalten. Einrichtung und Alltagsbetrieb benötigen kein Root, und Panel Assistant installiert und aktualisiert die App auf diesem Panel ohne Root. Ein Neustart aus der Panel-App benötigt weiterhin Root. Die Navigationsleiste kann Shellys Oberfläche auf der gemessenen Firmware öffnen, wie unter [Panel Assistant installieren](#installing-panel-assistant) beschrieben. Ab Android 11 kann der aktivierte Bedienungshilfedienst auch ohne Root Bildschirmfotos erstellen und Berührungen auslösen. Ferngesteuerte Berührungen bleiben von den Sicherheitseinstellungen abhängig. Die integrierten Relais sind oben beschrieben.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware und Bedeutung der ausgelieferten Version

Das untersuchte Gerät wurde mit Firmware **2.5.4** ausgeliefert und später auf **2.7.4**, **2.8.2** und **2.8.3** aktualisiert. Die folgenden Prüfungen stammen von diesen Firmwareversionen. Die [Seite zur Modellreihe](/de/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps) dokumentiert die späteren Prüfungen mit 2.8.4 und 2.8.5. Das Update auf 2.7.4 änderte die Geräteverwaltung. Panel Assistant lief dabei weiter.

- Auf 2.5.4 gibt es **weder einen Geräteinhaber noch einen Geräteadministrator**.
- **2.7.4 richtet Shellys Launcher als Geräteinhaber ein.** Auf dem untersuchten Gerät blieb Panel Assistant als Start-App ausgewählt, lief weiter und blieb in Home Assistant online. Der Geräteinhaber schränkt andere Apps nicht ein. Ab Firmware 2.7.4 ist Shellys Launcher als Paket geschützt und lässt sich nicht deaktivieren. Mit der Werksfirmware 2.5.4 verhielt sich der Launcher anders. Verlass dich daher nicht auf das Verhalten unter 2.5.4.
- **2.8.3 behält denselben Geräteinhaber ohne Einschränkungen bei.** Die Dateien zur Geräteverwaltung sind gegenüber 2.7.4 unverändert. Shellys Launcher verhindert weder die Installation anderer Apps noch adb oder die Nutzung eines Bedienungshilfedienstes. Am **2026-10-15** gelang mit 2.8.3 eine Neuinstallation einer Vorabversion von Panel Assistant 1.0 über den Netzwerk-Installationsweg in Home Assistant. Danach zeigte das Panel sein Home-Assistant-Dashboard an.
- **Das Sicherheitspaket für 2.8.5** ist ein separater Download neben dem regulären Update auf 2.8.5. Auf dem getesteten X2i aktivierte es die Autorisierung per ADB-Schlüssel. Danach forderte ADB dazu auf, den Schlüssel auf dem Bildschirm zu bestätigen. Diese Beobachtung gilt für das getestete X2i mit diesem Sicherheitspaket. Sie lässt sich nicht auf das Standardpaket, ältere Firmware oder andere Modelle übertragen.

Beim Abruf am **2026-10-12** boten beide Firmwarezweige die **stabile Version 2.8.3** mit Build `20261012-141904/2.8.3-48174502c` an. Eine Betaversion wurde nicht angeboten. Am **2026-10-13** wurde ein X2i mit **2.8.3**, Build `20261012-141904/2.8.3-48174502c`, mit einem signierten Build während der Entwicklung von Panel Assistant **1.0** geprüft. Das Firmwareupdate des Herstellers ließ die App-Einstellungen, die Auswahl der Start-App und die Verbindung zu Home Assistant intakt. Die folgenden Abläufe wurden auch mit 2.8.2, Build `20261008-101206/2.8.2-7bb488885`, geprüft:

- **Einstellungen wiederherstellen.** 84 unterstützte Einstellungen wurden wiederhergestellt. Das Unterdrücken des Starttons und Netzwerk-ADB waren ausdrücklich unverfügbar und wurden übersprungen. Die Wiederherstellung meldete weder einen Fehler beim Einspielen noch beim Zurücksetzen. Nach dem Herstellerupdate wurde die Wiederherstellung auf 2.8.3 tatsächlich ausgeführt und geprüft.
- **Aktualisierung über Panel Assistant, nur auf 2.8.2.** Ein normales Update der vorhandenen Installation über Home Assistant gelang nach Bestätigung der Android-Abfrage „Installieren“. Die App behielt ihre Einstellungen und blieb die Start-App. Home Assistant meldete danach einen fehlerfreien Zustand. Neustart, Zurücksetzen und Deinstallation waren dafür nicht erforderlich. Dieser Weg ist für 2.8.3 noch nicht geprüft.
- **Helligkeit beim Starten und nach einem Neustart.** Die eingestellte Helligkeit blieb beim Start und beim Neustart erhalten. Nach Ausschalten per API und softwareseitig ausgelöstem Aufwecken stimmte die Helligkeit nach 5 und 30 Sekunden. Überschnitten sich Helligkeitsbefehle, galt der neueste. Die erste softwareseitig ausgelöste Geste wurde abgefangen und öffnete somit nicht das darunterliegende Dashboard-Menü.
- **Bildschirmsteuerung.** Ohne Shelly-Authentifizierung ließ sich der Bildschirm per API ausschalten. Bei aktivem Passwortschutz diente der Android-Ruhezustand als Ausweichweg. Home Assistant schaltete den Bildschirm wieder ein, nachdem der Passwortschutz entfernt worden war. Ein softwareseitig ausgelöster Tipp weckte das schlafende Panel in diesem Test nicht. Das Aufwecken durch echte Berührung bei aktivem Passwortschutz ist noch ungeprüft.

Diese Tests decken nur die genannten Abläufe ab. Die Korrekturen für die Bildschirmsteuerung wurden mit 1.0 veröffentlicht. Eine vollständige Kompatibilität mit einer der beiden Firmwareversionen ist damit nicht belegt. Tests mit tatsächlicher Fingerberührung sowie Messpaare für nah und fern und Messungen des Umgebungslichts stehen noch aus. Der Näherungssensortreiber funktionierte, der Sensor musste aber noch kalibriert werden. Gib bei einer Problemmeldung nach einem Update deine Firmwareversion an.

Von **2.8.0** bis einschließlich **2.8.5** boten moderne Modelle **Uninstall all updates** (Alle Updates deinstallieren) an, um zur ausgelieferten Version der Hersteller-App zurückzukehren. **Firmware 2.8.6 entfernt diese Option** und führt auf allen WallDisplayV2-Modellen (`X2i`, `X1i`, `U1`, `D1` und `XL`) eine bedingungslose HOME-Sperre durch den Gerätebesitzer ein, die auch in 2.8.7 gilt. Die 1. Generation (`WallDisplay`) verwendet einen funktionslosen `DeviceAdminBridge`-Stub. Belasse dein X2i auf **2.8.5 oder älter**, bis die Qualifizierung für 2.8.6 und spätere Versionen abgeschlossen ist. Dieses Gerät wurde mit Version 2.5.4 ausgeliefert, also vor 2.6.2. Laut Shelly wird es bei diesem Vorgang daher auch auf die Werkseinstellungen zurückgesetzt. Sichere vorher die Einstellungen von Panel Assistant und Shelly getrennt. Keine dieser Sicherungen ist ein vollständiges Android-Wiederherstellungsabbild. Ob Panel Assistant den Vorgang unverändert übersteht, ist ungeprüft. Die [Wiederherstellungshinweise zur Modellreihe](/de/hardware/panels/shelly/#returning-to-the-shipped-version) erläutern die genauen Grenzen.

Auf der [Seite zur Wall Display-Modellreihe](/de/hardware/panels/shelly/) stehen die OTA-Endpunkte für den Zweig `WallDisplayV2` und der Verlauf der Firmwareversionen.

<a id="lower-level-access"></a>

## Systemnaher Zugriff

Die folgenden Zugriffswege dienen der technischen Einordnung. Panel Assistant benötigt sie nicht.

- `adb reboot loader` versetzt das Panel in den Rockchip-Loader-Modus. Die Partitionstabelle lässt sich dort vollständig auslesen. **Fehler beim Auslesen ab 32 MiB:** Ab der absoluten LBA `65536` (`32.0 MiB`) liefert der Loader unbemerkt `0xCC`-Fülldaten und meldet dennoch den Exit-Code 0. Dadurch bricht das Abbild von `boot` nach 7 MiB ab und die Abbilder von `recovery`, `super`, `stback` und `userdata` sind beschädigt. Auf diesem Weg lassen sich keine verlässlichen vollständigen Partitionsabbilder erstellen. Prüfe die Formatkennungen (Magic Bytes), statt dich auf den Exit-Status zu verlassen. Übertrage niemals `security` oder `trust` von einem Gerät auf ein anderes.
- Der Maskrom-Modus weist einen unsignierten Loader ab. Das Boot-ROM erzwingt eine Signatur.
- Der Bootloader meldet, dass er sicher und gesperrt ist. Der Root-Ansatz aus der Community verändert die laufende Boot-Partition; für die Wiederherstellung dieser Partition auf dem hier untersuchten Gerät liegt kein verifiziertes Wiederherstellungsabbild vor. Panel Assistant verwendet keine solche Änderung.

<a id="source"></a>

## Quelle

[Shelly-Wissensdatenbank zum Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
