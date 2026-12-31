---
title: Referenz zu Steuerung und Home Assistant
description: Home Assistant-Entitäten und -Dienste zur Panelautomatisierung, die eigenen Seiten des Panels und die Abkündigung der REST-API.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatisiere und überwache ein Panel mit seinen Home Assistant-Entitäten und -Diensten. [Die REST-API ist abgekündigt](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Ein Panel über Home Assistant automatisieren

- **Audio abspielen oder eine Ansage machen.** Rufe `media_player.play_media` für die Mediaplayer-Entität mit einer URL oder Medienquelle auf. Setze `announce: true`, um während der laufenden Wiedergabe eine Ansage zu machen.
- **Wiedergabe steuern.** Verwende `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` und `media_player.volume_mute`.
- **Lautstärke einstellen.** Verwende auf einem Panel mit Lautsprecher `media_player.volume_set`. Verwende auf einem Panel ohne Lautsprecher `number.set_value` für die Zahlenentität „Lautstärke“.
- **Bildschirm und Dashboard steuern.** Verwende die Lichtentität „Bildschirm“, die Textentitäten „Navigieren“ und „Start-Dashboard“ sowie die Schaltfläche „Dashboard neu laden“. Um ein Dashboard zu öffnen, rufe `text.set_value` für „Navigieren“ mit dem Dashboardpfad auf, etwa `/lovelace/cameras`.
- **Ein Panel überwachen.** Beobachte den Statussensor und die [Diagnosesensoren](#diagnostic-sensors), statt das Panel regelmäßig per Skript abzufragen.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Für die Wiedergabe auf mehreren Panels liste alle Mediaplayer-Entitäten unter `entity_id` auf.

Eine HTTPS-Audioadresse benötigt ein Zertifikat, das zur Adresse passt und dem Android auf dem Panel vertraut. Ein selbst signiertes Zertifikat wird abgelehnt, sofern seine Zertifizierungsstelle (CA) nicht auf dem Panel installiert ist. Einfaches HTTP funktioniert für vertrauenswürdige Quellen im eigenen Netzwerk.

Mit Panel Assistant 1.1 und der Panel-App 1.1 vertraut das Panel auch dem Zertifikat deiner eigenen Home Assistant-Instanz.

<a id="home-assistant-entities"></a>

## Home Assistant-Entitäten

Für Hardware, die laut Geräteprofil fehlt, hat das Panel keine Entitäten.

Die meisten Einstellungsentitäten sind beim Anlegen deaktiviert. Aktiviere die gewünschten Entitäten auf der Geräteseite des Panels in Home Assistant. Auf der Seite Konfiguration des Panels kannst du viele Sensormesswerte freigeben oder ausblenden.

Die folgenden IDs gelten für Home Assistant auf Englisch. `<panel>` steht für den Namen des Panels in Home Assistant. Ist es einem Bereich zugeordnet, steht der Bereichsname voran. Bereits hinzugefügte Entitäten behalten ihre IDs. Prüfe daher jede ID vor der Verwendung.

| Entität                                                            | Funktion                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Bildschirm ein/aus und Helligkeit (`0` bis `255`) über das JSON-Lichtschema von Home Assistant. Je nach Profil wird beim Ausschalten die Hintergrundbeleuchtung ausgeschaltet, Android in den Ruhezustand versetzt (wie beim Meta Portal) oder der Bildschirm gedimmt. Ein Panel mit PIN, Muster oder Passwort muss nach dem Aufwachen möglicherweise entsperrt werden. Ein Profil, das `keyevent` verwendet, dimmt ein solches Panel stattdessen. |
| `light.<panel>_led`                                                | Panel-LED mit RGB-Steuerung oder reiner Helligkeitsregelung, auf manchen Panels auch mit Effekten.                                                                                                                                                                                                                                                                                                                                                 |
| `light.<panel>_button_backlight`                                   | Dimmbare Tastenbeleuchtung, wenn im Profil angegeben.                                                                                                                                                                                                                                                                                                                                                                                              |
| `light.<panel>_button_led_1` bis `button_led_4`                    | Tasten-LEDs, wenn im Profil angegeben.                                                                                                                                                                                                                                                                                                                                                                                                             |
| `switch.<panel>_relay_1` bis `relay_4`                             | Relais, wenn im Profil angegeben.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `text.<panel>_navigate`                                            | Sendet einen Dashboardpfad an den aktiven Renderer. Das ist entweder der integrierte Renderer oder eine separate Dashboard-App, die den Pfad als Deep Link erhält.                                                                                                                                                                                                                                                                                 |
| `text.<panel>_home_dashboard`                                      | Der Pfad für Aktionen zur Rückkehr zum Dashboard.                                                                                                                                                                                                                                                                                                                                                                                                  |
| `number.<panel>_volume`                                            | Ansagelautstärke von `0` bis `100` Prozent auf Androids Musikstream, nur auf einem Panel ohne Lautsprecher.                                                                                                                                                                                                                                                                                                                                        |
| `event.<panel>_button`                                             | Ereignisse von Hardwaretasten, wenn die Erfassung über die Android-Bedienungshilfen aktiviert ist oder das Profil einen verifizierten Zugangsweg für Tasten angibt.                                                                                                                                                                                                                                                                                |
| `sensor.<panel>_illuminance`                                       | Umgebungshelligkeit in Lux von einem standardmäßigen Android-Lichtsensor.                                                                                                                                                                                                                                                                                                                                                                          |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Klimamesswerte von einem Sensor, den Android bereitstellt.                                                                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Ersetzen die beiden obigen Entitäten, wenn das Profil einen integrierten Klimasensor angibt.                                                                                                                                                                                                                                                                                                                                                       |
| `binary_sensor.<panel>_proximity`                                  | Kalibrierte Anwesenheitserkennung (nah/fern). Der Zustand bleibt unbekannt, bis die Kalibrierung des Panels zuverlässig ist.                                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_proximity_level`                                   | Nähe von `0` (kalibrierter Fernwert) bis `100` (kalibrierter Nahwert).                                                                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_zigbee_gateway_health`                             | Gateway-Zustand und bereinigte Diagnoseattribute auf Zigbee-fähigen Panels.                                                                                                                                                                                                                                                                                                                                                                        |
| `sensor.<panel>_storage_health`                                    | Zustand von Speicher und SQLite mit Attributen zu freiem Speicherplatz, Datenbankwachstum und Integrität.                                                                                                                                                                                                                                                                                                                                          |
| `camera.<panel>_camera`                                            | Livebild und Standbilder über RTSP. Standardmäßig aus. Das Einschalten über Home Assistant erfordert eine Bestätigung auf dem Panel, das Ausschalten nicht. Erfordert die Android-Kameraberechtigung und eine funktionierende Anzeige der Kameranutzung.                                                                                                                                                                                           |
| `button.<panel>_reload_dashboard`                                  | Lädt den integrierten Renderer neu oder startet die ausgewählte Dashboard-App neu.                                                                                                                                                                                                                                                                                                                                                                 |
| `button.<panel>_reboot`                                            | Startet das Panel neu, wenn die App über einen privilegierten Zugangsweg verfügt. Bei Panels mit PIN, Muster oder Passwort verweigert die App den Neustart, da sie erst wieder starten könnte, wenn jemand das Panel entsperrt.                                                                                                                                                                                                                    |
| `media_player.<panel>_media_player`                                | Über den Lautsprecher des Panels kannst du Medien abspielen, Ansagen machen, die Wiedergabe pausieren, fortsetzen oder stoppen sowie die Lautstärke einstellen oder den Ton stummschalten.                                                                                                                                                                                                                                                         |
| `sensor.<panel>_status`                                            | Der unten aufgeführte Zustand mit den Attributen `reachable`, `connected`, `build`, `config_hash` und `home_assistant_state`.                                                                                                                                                                                                                                                                                                                      |
| `assist_satellite.<panel>`                                         | Der [Sprachassistent](/de/manage/voice-assistant/) auf einem Panel mit Mikrofon. Die Entität ist deaktiviert, solange der Sprachassistent ausgeschaltet ist. Aktivierst du sie bei verbundenem Panel, schaltet sich der Sprachassistent ein. Wenn du die Entität selbst deaktivierst, bleibt sie deaktiviert, bis du sie wieder aktivierst.                                                                                                        |

<a id="status-values"></a>

### Statuswerte

- `online`
- `connected`: Die Sitzung ist aktiv, aber die gespeicherte Adresse des Panels antwortet nicht.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: Das Panel ist bei einer anderen Home Assistant-Instanz angemeldet.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: Ab Panel Assistant 1.1 bedeutet dieser Wert, dass das Panel dem Zertifikat von Home Assistant nicht vertraut.

<a id="diagnostic-sensors"></a>

### Diagnosesensoren

Diese Sensoren sind beim Anlegen deaktiviert. Aktiviere den gewünschten Sensor auf der Geräteseite des Panels in Home Assistant. Wähle dann auf der Seite Konfiguration des Panels das Symbol neben dem Sensor, um seine Messwerte freizugeben.

Dazu gehören:

- Zeitpunkt des letzten Starts
- CPU-Auslastung, Arbeitsspeicherauslastung und SoC-Temperatur
- IP-Adresse, WLAN-Netzwerk, WLAN-Signalstärke und WLAN-Ausfälle (24 h)

Panel Assistant 1.1 fügt zusammen mit der Panel-App 1.1 zwei weitere hinzu. Ihre Symbole findest du auf der Seite Konfiguration unter **Diagnose**, wenn die erweiterten Einstellungen eingeblendet sind.

- **Startzeit der App** ändert sich bei jedem Start der Panel-App. Bleibt **Zeitpunkt des letzten Systemstarts** unverändert, lief Android durchgehend weiter.
- **Grund für das letzte Beenden der App** erfordert Android 11 oder neuer. Mögliche Anzeigen sind **Absturz**, **Zu wenig Arbeitsspeicher** oder **Reagiert nicht** und ab Android 14 auch **App-Update**. **Unbekannt** bedeutet, dass der Eintrag fehlt, mehrdeutig ist oder sich nicht zuordnen lässt.

<a id="added-in-panel-assistant-11"></a>

### Neu in Panel Assistant 1.1

Diese Entitäten erfordern auch die Panel-App 1.1.

| Entität                                                            | Funktion                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mikrofon stummschalten**                                         | Ein standardmäßig veröffentlichter Schalter auf Panels mit Mikrofon. Siehe [Sprachassistent](/de/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                                                          |
| **Raumgeräuschpegel**                                              | Ein standardmäßig veröffentlichter Sensor. Er meldet nur Werte, wenn **Raumgeräuschsensor** eingeschaltet ist.                                                                                                                                                                                                                                                                                                                                                               |
| **Raumgeräuschsensor**, **Adaptive Sprachlautstärke**              | Schalter, die beim Anlegen deaktiviert sind.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Adaptive Lautstärke in einem ruhigen Raum**                      | Eine Zahlenentität, die beim Anlegen deaktiviert ist.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Akkustand**, **Akkustatus**, **Akkutemperatur**, **Akkuzustand** | Sensoren, nur bei einem echten Akku.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Externe Stromversorgung angeschlossen**                          | Ein Binärsensor, nur bei einem echten Akku.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Freier Speicherplatz des Panels**                                | Ein Diagnosesensor für den freien Platz im Datenspeicher. Seine Attribute zeigen, wofür der Speicherplatz verwendet wird.                                                                                                                                                                                                                                                                                                                                                    |
| **Pro Tag auf den Speicher geschrieben**                           | Ein Diagnosesensor, der in MiB angibt, wie viele Daten das Panel in den letzten 24 Stunden in seinen Speicher geschrieben hat. Er erscheint nach einem Tag und nur auf Panels, die diesen Wert melden können. Siehe [Schreibzugriffe auf den Panel-Speicher](/de/home-assistant/repairs/#panel-storage-writes).                                                                                                                                                              |
| **Identifizieren**                                                 | Eine Schaltfläche, die kurz den Namen des Panels im Vollbild anzeigt und die LED blinken lässt. Eine Berührung beendet die Anzeige und das Blinken.                                                                                                                                                                                                                                                                                                                          |
| **Geste**                                                          | Eine Ereignisentität für Gesten, deren Aktion in Home Assistant läuft. Siehe [Integrierter Renderer](/de/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                                                                         |
| **Bluetooth-Proxy**                                                | Ein beim Anlegen deaktivierter und standardmäßig ausgeschalteter Schalter, auch auf der Seite Konfiguration. Er leitet die vom Panel empfangenen Bluetooth-Werbepakete an die Bluetooth-Integration von Home Assistant weiter. Ab 1.1.0-rc2 kann Home Assistant auch Verbindungen zu Geräten in der Nähe des Panels herstellen, außer zu Geräten, die zuerst gekoppelt werden müssen. Wenn du den Schalter ausschaltest oder das Panel entfernst, wird der Scanner entfernt. |
| **Android-Systemleisten ausblenden**                               | Ein Konfigurationsschalter, der beim Anlegen deaktiviert ist.                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Verzögerung nach der letzten Berührung**                         | Eine Zahlenentität zur Konfiguration der Verzögerung in Sekunden, die beim Anlegen deaktiviert ist.                                                                                                                                                                                                                                                                                                                                                                          |
| **Screenshot**, **Aktuelle Seite**                                 | Ab 1.1.0-rc2 eine Kamera mit einem Bild des Panel-Bildschirms und ein Sensor, der die geöffnete Dashboard-Seite anzeigt. Beide sind beim Anlegen deaktiviert. Wer Screenshot sehen kann, kann auch den Bildschirm des Panels sehen.                                                                                                                                                                                                                                          |
| **Dashboard-Zoom**, **Maximale automatische Helligkeit**           | Ab 1.1.0-rc2 Zahlenwerte in Prozent für die Konfiguration, beim Anlegen deaktiviert. Damit die automatische Helligkeitsregelung den Helligkeitswert berücksichtigt, ist ein Lichtsensor erforderlich.                                                                                                                                                                                                                                                                        |
| **Dashboard-App neu starten**                                      | Ab 1.1.0-rc2 eine Schaltfläche, die beim Anlegen deaktiviert ist. Siehe [Voraussetzungen](/de/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                                                   |

<a id="the-panels-own-pages-and-endpoints"></a>

## Eigene Seiten und Endpunkte des Panels

Wähle **Besuchen** auf der Geräteseite des Panels in Home Assistant, um das Panel in der Seitenleiste zu öffnen. Kann Home Assistant das Panel nicht erreichen, führt **Besuchen** zur eigenen Adresse des Panels.

Du kannst die Adresse des Panels auch in einem Browser eingeben, etwa `http://<panel>:8888/`. Der Standardport ist `8888`.

| Pfad                           | Zweck                                                                                                                                                                                                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | Status, Fähigkeiten, Diagnose und Dashboardvorschau. Die `configuration_url` des Geräts verweist nur dann hierher, wenn Home Assistant das Panel nicht erreichen kann.                                                                                                 |
| `/setup`                       | Schritte beim ersten Start und beim Zurücksetzen für Identität, Verbindung, Renderer, Start-Dashboard und Entitätsfilter.                                                                                                                                              |
| `/configure`                   | Einstellungen für Renderer und Panelverhalten.                                                                                                                                                                                                                         |
| `/profiles`                    | In der Panel-App 1.0 kannst du Geräteprofile auswählen, prüfen und in YAML erstellen. In der Panel-App 1.1 erhält eine direkte Anfrage, die diese Seite erreicht, die Antwort `404`. Verwende mit Panel Assistant 1.1 in Home Assistant **Alle Panels** → **Profile**. |
| `/entities`                    | Entitätslernen, Richtlinien und Überschreibungen des integrierten Renderers. Gibt `410` zurück, wenn Panel Assistant 1.1 den Filter verwaltet. Verwende dann in Home Assistant **Alle Panels** → **Entitätsfilter**.                                                   |
| `/install`                     | Software-, Sicherungs-, Wiederherstellungs- und Wartungsaktionen.                                                                                                                                                                                                      |
| `/logs`                        | In der Panel-App 1.0 bereinigte Live-Anwendungsprotokolle. Verwende mit Panel Assistant 1.1 in Home Assistant **Alle Panels** → **Protokolle**.                                                                                                                        |
| `/health` und `/api/v1/health` | Der einzeilige [Zustandsbericht](#the-health-line).                                                                                                                                                                                                                    |
| `/diag` und `/api/v1/diag`     | Der Diagnosebericht als Klartext. Prüfe ihn vor der Weitergabe.                                                                                                                                                                                                        |
| `/ui`                          | Der von den eigenen Panelseiten verwendete Socket. Er ist keine Skriptschnittstelle und kann sich zwischen Versionen ändern.                                                                                                                                           |

Betreibe den HTTP-Dienst des Panels in einem vertrauenswürdigen Netzwerk und gib ihn nicht direkt im Internet frei. Siehe [Sicherheitsreferenz](/de/reference/security/).

Öffne den Anmeldelink auf der Seite Konfiguration in einem privaten Browserfenster, damit du deine Home Assistant-Zugangsdaten nicht auf dem Panel eingeben musst. Die Anmeldung muss innerhalb von zehn Minuten zur selben Paneladresse zurückführen.

<a id="the-health-line"></a>

### Die Zustandszeile

| Feld                                 | Bedeutung                                                                                                                                                                                                                                                                     |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` oder `connection_lost`. `connection_lost` bedeutet, dass die Verbindung ohne Abschaltmeldung abgebrochen ist.                                                                                                            |
| `ha_reason=<reason>`                 | Wird immer zusammen mit `ha` gesendet und hat den Wert `restart`, `host_reboot`, `core_update` oder `unknown`.                                                                                                                                                                |
| `ha_net=<verdict>`                   | Bewertung der gemessenen Verbindung zu Home Assistant: normal, Warnung oder schwerwiegend. In den ersten drei Minuten nach dem App-Start wird nur `ha_net=settling` gemeldet.                                                                                                 |
| `ha_resp=<healthy\|warning\|severe>` | Wie schnell Home Assistant antwortet. Eine Warnung bedeutet, dass mehr als 5 % der Antworten und mindestens zwei Antworten länger als 250 ms gedauert haben. Für die Bewertung als schwerwiegend gilt dieselbe Regel bei 1.000 ms. Dieser Wert löst nie die Panelwarnung aus. |
| `ha_net_p95=<ms>`                    | 95. Perzentil der Umlaufzeit der WebSocket-Prüfungen oder `-1`, wenn keine beantwortet wurde.                                                                                                                                                                                 |
| `ha_net_n=<count>`                   | Anzahl der Prüfungen im Zeitfenster.                                                                                                                                                                                                                                          |
| `ha_net_miss=<count>`                | Anzahl der unbeantworteten Prüfungen.                                                                                                                                                                                                                                         |
| `ha_net_age=<ms>`                    | Zeit seit der letzten beantworteten Prüfung oder `-1`, wenn keine beantwortet wurde.                                                                                                                                                                                          |

Die Felder `ha_net` und `ha_resp` erscheinen, sobald sich das Panel bei Home Assistant angemeldet hat, und bleiben beim Wiederverbinden erhalten. Sie fehlen, wenn auf dem Panel nichts die Verbindung benötigt oder das Panel die Verbindungsversuche aufgegeben hat.

`ha_net` wertet die sechs jüngsten Serien von ICMP-Echo-Anfragen (Ping) einschließlich Verzögerung und Paketverlust aus. Wird Ping nicht unterstützt oder wurde noch nie ein Ping beantwortet, werden stattdessen die WebSocket-Prüfungen der letzten fünf Minuten ausgewertet:

- **Warnung:** Mehr als 5 % der Prüfungen und mindestens zwei Prüfungen bleiben unbeantwortet.
- **Schwerwiegend:** Zwei aufeinanderfolgende Prüfungen bleiben unbeantwortet.

Von Home Assistant verursachte Ausfälle, etwa durch einen Neustart oder einen ausgelasteten Server, zählen nicht als Verlust.

<a id="network-lines-in-the-diagnostics-report"></a>

### Netzwerkzeilen im Diagnosebericht

| Zeile                                           | Bedeutung                                                                                                                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                  | Die Bewertungen `ha_net` und `ha_resp` ohne Home Assistant-Adresse, Netzwerknamen oder Einzelmessungen.                                                                                   |
| `[ha-path-probe]`                               | Das Ping-Ergebnis. `state=unsupported` bedeutet, dass Android der App keine Pings erlaubt. `state=unproven` bedeutet, dass noch kein Ping beantwortet wurde. Das zählt nicht als Verlust. |
| `family=ipv4`, `family=ipv6` oder `family=none` | Teil von `[ha-path-probe]`. Gibt die Adressfamilie der Verbindung zu Home Assistant an. `none` bedeutet unbekannt.                                                                        |

<a id="the-rest-api-is-deprecated"></a>

## Die REST-API ist abgekündigt

Die REST-API unter `/api/v1` ist abgekündigt. Wenn ein Skript das Panel über diese Adressen aufruft, verwende stattdessen seine [Home Assistant-Entitäten und -Dienste](#automating-a-panel-from-home-assistant).

| Antwort | JSON-Feld `error` | Wann                                            |
| ------- | ----------------- | ----------------------------------------------- |
| `410`   | `gone`            | Der Pfad wurde stillgelegt.                     |
| `403`   | `rest_api_off`    | Die Einstellung **REST-API** ist ausgeschaltet. |

Mit der Panel-App 1.1 ist **REST-API** standardmäßig ausgeschaltet, sobald Panel Assistant 1.1 das Panel verwaltet. Zustandsprüfung und Diagnose bleiben gemäß ihren eigenen Zugriffsprüfungen verfügbar. Das gilt auch für Anfragen vom Panel selbst und für die Lesezugriffe, die Panel Assistant erlaubt sind.

Solange **REST-API** ausgeschaltet ist, kannst du von einem anderen Gerät aus auf die integrierten Seiten nur lesend zugreifen. Nimm Änderungen direkt am Panel oder in der Seitenleiste von Panel Assistant vor.

Wird die Wiederherstellung einer Sicherung nicht abgeschlossen, wird **REST-API** eingeschaltet. Bei abgeschlossener Wiederherstellung bleibt die Einstellung unverändert. Siehe [Wenn eine Wiederherstellung nicht abgeschlossen wird](/de/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Kopplung und Erkennung

Das Panel kündigt `_ha-paneld._tcp.local.` mit seiner Version, seinen Fähigkeiten, seinem Zugangsweg und seinem Anzeigenamen in deinem Netzwerk an. Die Diagnose warnt, wenn die Ankündigung verschwindet und erneute Versuche fehlschlagen.
