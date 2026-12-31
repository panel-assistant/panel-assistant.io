---
title: Sicherheitslage
description: Wie du den Zugriff auf ein Panel einschränkst, welche Dienste die Panel-App in deinem Netzwerk öffnet und wie die einzelnen Bereiche geschützt sind.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Betreibe das Panel in einem vertrauenswürdigen Netzwerk und [begrenze über deinen Router oder deine Firewall, welche Geräte es erreichen können](/de/manage/panel-security/#put-the-panel-on-a-separate-network).

Der Webdienst des Panels verwendet unverschlüsseltes HTTP. Ein Gerät in deinem Netzwerk kann ihn ohne Anmeldung erreichen.

Prüfe anschließend Folgendes:

- **[Alte REST-API](/de/reference/api/#the-rest-api-is-deprecated)**: Mit der Panel-App 1.1 ist sie standardmäßig ausgeschaltet, wenn Panel Assistant 1.1 das Panel verwaltet.
- **APK-Installation auf diesem Panel erlauben**: Standardmäßig eingeschaltet. Entferne das Häkchen, um **APK installieren** auszuschalten.
- **Netzwerk-ADB**: Diese Einstellung ist standardmäßig ausgeschaltet, aber eine Neuinstallation über USB versucht, ADB auf Port 5555 zu öffnen. Wenn die Firmware des Panels selbst ADB öffnet, bleibt es offen.
- **[Sprachassistent](/de/manage/voice-assistant/#turn-it-on)**: Auf vielen Panels mit Mikrofon ist er von Anfang an eingeschaltet und wartet auf ein Aktivierungswort.
- **ADB ausgeschaltet lassen**: Auf unterstützten gerooteten Panels standardmäßig ausgeschaltet. Die Funktion schließt ADB, solange das Panel mit Home Assistant verbunden ist. Wenn die Verbindung abbricht, kann sich ADB wieder öffnen.

<a id="who-the-panel-trusts"></a>

## Wem das Panel vertraut

- **Panel Assistant**: Anfragen nutzen die authentifizierte Home Assistant-Verbindung des Panels und erfordern dort Administratorrechte.
- **Dein lokales Netzwerk**: Der Webdienst hat weder ein API-Token noch eine Liste zugelassener Geräte. Die IP-Positivliste von Home Assistant und `ip_ban` gelten für ihn nicht.
- **Software auf dem Panel**: Bereits installierte Apps gelten als vertrauenswürdig. Angreifer mit Root- oder Dateizugriff und die Verschlüsselung gespeicherter Zugangsdaten werden hier nicht berücksichtigt.

<a id="what-the-panel-opens"></a>

## Welche Zugänge das Panel öffnet

| Schnittstelle                                               | Erreichbarkeit                                                                                                                                                                                                                                                                                                                                                                | Einschränkungen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Webdienst** (standardmäßig `:8888`)                       | Alle Schnittstellen (`::`, IPv4 und IPv6), ohne Authentifizierung, unverschlüsseltes HTTP                                                                                                                                                                                                                                                                                     | Siehe [Browserprüfungen](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **WebView-Remotedebugging** (DevTools-Relay, CDP) `:9222`   | Aus, bis es über die Seiten des Panels gestartet wird. Danach `0.0.0.0`, ohne Authentifizierung                                                                                                                                                                                                                                                                               | Solange es läuft, besteht vollständiger Zugriff auf die Dashboard-Sitzung.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Kamera-RTSP** `:8554`                                     | Auf allen Schnittstellen ohne Authentifizierung erreichbar. Offen, solange die Kamera eingeschaltet ist. Sie ist standardmäßig ausgeschaltet. Ab 1.1.0-rc2 öffnet ein Panel mit Lautsprecher den Port auch für Anrufe, sobald es sich mit Panel Assistant verbunden hat. Unabhängig von der Kameraeinstellung bleibt er offen, bis du das Panel aus Panel Assistant entfernst | H.264-Video mit optionalem Raumton, sofern der Mikrofonzugriff erlaubt ist. Für die Aufnahme muss sichtbar sein, dass die Kamera in Betrieb ist. Beim Aktivieren der Kameraentität in Home Assistant wirst du am Panel um Zustimmung gebeten. Über **Konfiguration** lässt sich die Kamera auch separat aktivieren. Bei ausgeschalteter Kamera gibt es kein Bild. Bei Anrufen gibt das Panel die empfangene Sprache wieder und überträgt den Raumton erst, wenn jemand auf dem Panel **Annehmen** drückt. |
| **Netzwerk-ADB** `5555`                                     | Einstellung standardmäßig aus, aber eine Neuinstallation über USB versucht, ADB zu öffnen. Wenn eingeschaltet, im lokalen Netzwerk erreichbar                                                                                                                                                                                                                                 | Android kann zusätzlich gekoppeltes drahtloses Debugging auf einem dynamischen TLS-Port öffnen.                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Root-Helper** (abstrakter UNIX-Socket `@hapaneld-helper`) | Nur die App ha-paneld und Root                                                                                                                                                                                                                                                                                                                                                | Siehe [Root-Helper](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Bedienungshilfedienst**                                   | Die App schaltet ihn bei jedem Start ein                                                                                                                                                                                                                                                                                                                                      | Liest Fensterinhalte, erfasst Tastendrücke und simuliert Tippgesten. Erstellt unter Android 11 oder neuer Bildschirmfotos. Übernimmt die eingeschränkte HOME-Auswahl und die Bestätigung von Updates der App selbst.                                                                                                                                                                                                                                                                                      |
| **`su`-Aufrufe**                                            | Innerhalb der App                                                                                                                                                                                                                                                                                                                                                             | Der CPU-Governor wird anhand eines Musters geprüft, die Zigbee-Rolle anhand einer Positivliste.                                                                                                                                                                                                                                                                                                                                                                                                           |

<a id="what-the-web-service-can-do"></a>

## Was der Webdienst kann

Solange die **REST-API** ausgeschaltet ist, hast du von einem anderen Gerät aus nur Lesezugriff auf die Webseiten.

- **Home Assistant-Adresse ändern**: Dabei werden die gespeicherten Zugangsdaten gelöscht, sofern du nicht beim selben Speichervorgang neue angibst. Die Verbindung kann dadurch unterbrochen werden.
- **Medien abspielen**: Jede HTTP- oder HTTPS-URL ist möglich. HTTPS nutzt den Vertrauensspeicher der Plattform und die übliche Hostnamenprüfung. Mit Panel Assistant 1.1 und der Panel-App 1.1 vertraut das Panel auch dem Zertifikat deiner eigenen Home Assistant-Instanz.
- **Profil ändern**: Das Speichern, Aktivieren oder Zurücksetzen eines Profils kann nach einem Dienstneustart die Hardwaretreiber und verfügbaren Funktionen ändern.
- **Diagnosedaten abrufen**: `GET /diag` liefert Informationen zum Gerät und seinen Funktionen.
- **Bildschirm anzeigen und steuern**: Über Root, den Helper oder den Bedienungshilfedienst. Bildschirmfotos über den Bedienungshilfedienst erfordern Android 11 oder neuer.
- **Komponenten installieren**: Builds von ha-paneld oder der Minimalversion der mobilen Home Assistant-App mit fest vorgegebenem Signierer.
- **APK installieren**: Andere Apps aus einer hochgeladenen Datei oder über einen `https`-Link installieren. Dafür ist Root oder der Helper erforderlich. Für diese Apps ist kein Signierer fest vorgegeben. Prüfe daher vor der Installation den angezeigten Signierer.
- **Sichern und wiederherstellen**: Eine vollständige Sicherung kann vertrauliche Konfigurationsdaten enthalten. Mit Root oder dem Helper kann sie auch die Anmeldedaten der mobilen Home Assistant-App enthalten, wenn du diese Option auswählst. Verwende das verschlüsselte `.hpb`-Format.

<a id="browser-checks"></a>

## Browserprüfungen

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) schützt vor websiteübergreifenden Anfragen (CSRF) und DNS-Rebinding.

- **Änderungen** (`POST`, `PUT`, `PATCH`, `DELETE`): Ein nicht leerer `Origin`-Header oder ersatzweise `Referer` muss zum `Host` der Anfrage passen. Wird einer der beiden Header gesendet, wird die Anfrage abgelehnt, wenn `Host` fehlt oder sich der Ursprung nicht auslesen lässt. Anfragen, die keinen der beiden Header enthalten, bestehen diese Prüfung, etwa Anfragen von curl oder `rest_command` in Home Assistant.
- **Host-Prüfung**: Gilt für jede HTTP-Methode. Anfragen ohne `Host`-Header und solche mit den folgenden Namen bestehen die Prüfung. Andere Namen werden abgelehnt. Verwende in diesem Fall die IP-Adresse des Panels.
  - IP-Adressen, `localhost` und `*.local` (mDNS).
  - Der Hostname und der Gerätename des Panels, jeweils allein oder mit der Suchdomäne deines Netzwerks.
  - In `http_allowed_hosts` aufgeführte Namen.
- **Aktive `GET`-Anfragen** (Aufnahme, Unterprozess, Messungen oder Netzwerkaktualisierung): Anfragen mit dem Wert `cross-site` oder `same-site` in `Sec-Fetch-Site` werden abgelehnt.
  - Andernfalls muss ein mitgesendeter `Origin`- oder `Referer`-Header zum Host passen.
  - Browserähnliche Anfragen, die keinen dieser Header enthalten, werden abgelehnt. Automatisierte Anfragen ohne Header bestehen die Prüfung.
- **Gewöhnliche `GET`-Anfragen**: Es gilt nur die Host-Prüfung.

## Root-Helper

- **Aufrufer**: Beide Seiten prüfen die Benutzer-IDs (`SO_PEERCRED`). Der Server muss als Root laufen, der Client als ha-paneld oder Root. Eine gewöhnliche ADB-Shell wird abgelehnt.
- **Befehle**: Gewöhnliche Befehle werden anhand einer Positivliste geprüft und von unzulässigen Zeichen bereinigt. Ein Verwaltungsbefehl, der nur diesen Aufrufern zur Verfügung steht, kann beliebige Programme als Root ausführen. Laufzeit und Ausgabemenge sind begrenzt.
- **Anmeldedaten der mobilen Home Assistant-App**: Sicherung und Wiederherstellung sind auf ein Paket aus der Positivliste und festgelegte Dateien beschränkt.

## Downloads

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) lädt APKs ausschließlich über HTTPS herunter. Das gilt auch für jede Weiterleitung. Eine anschließende Prüfung von Signierer und Paket blockiert ausgetauschte APKs, außer bei **APK installieren**.

Für WebView-Updates sind HTTPS-URL, Version, Prüfsumme und Signiererhash in die App einkompiliert. Ein von dir gestartetes Update wird nur ausgeführt, wenn der installierte WebView-Anbieter, der Signierer, die Android-Version, die ABI und der Installationsweg kompatibel sind.

<a id="profiles"></a>

## Profile

Profildateien gelten als nicht vertrauenswürdige Daten. Sie können nur Treiber auswählen, die in ha-paneld einkompiliert sind. Sie können keine Berechtigungen erteilen und weder Shell-Befehle noch Helper-Befehle, nativen Code oder Skripte enthalten.

- **Panel Assistant 1.1**: **Prüfen** validiert die Datei, warnt aber nicht vor riskanten Einstellungen. [Suche vor dem Speichern danach](/de/reference/profiles/architecture/#before-you-save-or-activate), da das Speichern alle Panels aktualisieren kann, die dem Profil folgen.
- **Profilseite in 1.0**: Die Vorschau hebt riskante Deklarationen hervor. Beim Speichern muss das YAML exakt mit der Vorschau übereinstimmen. Es wird als unveränderliche Revision gespeichert. Anschließend aktivierst du genau diese Revision mit dem zugehörigen Hash.
- **Start**: Die App greift auf die letzte bekanntermaßen funktionierende Revision zurück.
- **Hardware**: Jeder Treiber prüft seine sicherheitsrelevanten Parameter. Deklarationen ersetzen niemals die tatsächlichen Root-, Helper- oder Hardwareprüfungen.

Siehe [Profilarchitektur](/de/reference/profiles/architecture/).
