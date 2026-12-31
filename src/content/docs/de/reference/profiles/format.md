---
title: Profilformat und Kompatibilität
description: Überblick über die Felder, Werte und Grenzen von Schema-2-Panelprofilen sowie die Abgleich- und Kompatibilitätsregeln der Panel-App.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Verwende das [minimale Community-Beispiel](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) als Vorlage und bearbeite die unten beschriebenen Felder. Prüfe die Datei anschließend auf dem Panel, das sie verwenden soll.

- **Panel Assistant 1.1 mit der Panel-App 1.1:** Öffne **Alle Panels** → **Profile**. Wähle unter **Prüfen auf** das Panel und dann **Prüfen**.
- **Panel-App 1.0:** Öffne auf dem Panel die Seite **Profil** und wähle **YAML validieren**.

Prüfe die Datei mit der App-Version, die das Profil aktivieren wird. Diese Seite bietet einen Überblick. Das Schema und der Treiberkatalog dieser Version legen alle Felder und zulässigen Werte fest. Die vollständige Anleitung findest du unter [Panelprofile zur Laufzeit](/de/reference/profiles/).

Schlägt die Prüfung fehl, gehe zum Feldpfad und zur Zeile aus der Fehlermeldung. Siehe [Die YAML-Datei lässt sich nicht importieren](/de/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Schreibregeln

- Feldnamen stehen in kleingeschriebenem `snake_case`. Bei Werten wird zwischen Groß- und Kleinschreibung unterschieden, sofern das Feld nichts anderes vorgibt.
- Unbekannte Felder, doppelte Schlüssel, Aliase und rekursive Schlüssel wertet die Panel-App als Fehler.
- YAML-Tags können keine Objekte erstellen. Reguläre Ausdrücke werden nicht unterstützt.
- Erforderliche Felder dürfen nicht den Wert null haben. Lass optionale Felder aus, deren Wert du nicht kennst.
- Leere Zeichenfolgen, Listen oder Zuordnungen, die Zahl null und `false` können eine andere Wirkung haben als das Auslassen des Felds.

<a id="syntax-and-storage-quotas"></a>

### Syntax- und Speichergrenzen

| Bereich                                        | Grenze                                                    |
| ---------------------------------------------- | --------------------------------------------------------- |
| Eine rohe YAML-Revision                        | 128 KiB in UTF-8-Kodierung.                               |
| Anzahl der YAML-Dokumente                      | Genau eines. Eine leere Eingabe ist ungültig.             |
| YAML-Aliase                                    | Keine.                                                    |
| Verschachtelung                                | Höchstens 20 Sammlungsebenen.                             |
| Parseraufwand                                  | Höchstens 20.000 Parserereignisse.                        |
| Einzelne Zuordnung oder Liste                  | Höchstens 512 Einträge. Manche Felder erlauben weniger.   |
| Einzelne Zeichenfolge                          | Höchstens 16.384 Zeichen. Manche Felder erlauben weniger. |
| Importierte Profile auf einem Panel            | Höchstens 128 Revisionen.                                 |
| Eine importierte Profil-ID auf einem Panel     | Höchstens 16 Revisionen.                                  |
| Speicher für importiertes YAML auf einem Panel | Insgesamt höchstens 4 MiB.                                |

Die letzten drei Grenzen gelten nicht für die Bibliothek von Home Assistant. Wie du Speicherplatz auf einem Panel freigibst, erfährst du unter [Der lokale Profilkatalog ist voll](/de/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identität und Versionen

Wähle eine `id`, die sich nicht ändert. Wenn ein Modellname mehrfach vorkommen könnte, füge ein Präfix hinzu, etwa `org.example.wallpanel-x1`.

Erhöhe `version`, wenn sich das Profil ändert. Lass `schema` auf `2`. Verwende semantische Versionierung, wenn du das Profil teilst.

- Patch: keine Änderung am Abgleich oder Verhalten.
- Minor: zusätzliche Fähigkeiten, eine neue kompatible Firmwarevariante oder eine sicherere Empfehlung.
- Major: geänderte Identitätsmerkmale für den Abgleich, andere Treiber oder Berechtigungsanforderungen oder sonstige Änderungen, die eine Migration erfordern.

<a id="fields"></a>

## Felder

„Erforderlich“ bedeutet, dass der Schlüssel vorhanden sein muss, bei einem `[]`-Feld in jedem Eintrag. „Optional“ allein bedeutet, dass es keinen Standardwert gibt. Bei den meisten optionalen Feldern hat der Wert null dieselbe Wirkung wie das Auslassen des Schlüssels.

„Klartext“ bezeichnet eine nicht leere Zeichenfolge, die nicht ausschließlich aus Leerraum besteht und keine C0- oder DEL-Steuerzeichen enthält.

Die folgenden optionalen Felder dürfen nicht den Wert null haben.

- `metadata.maturity`
- `field` und `op` eines Prädikats
- `desired_state` und `importance` eines Pakets

Ganzzahlen müssen in einen vorzeichenbehafteten 32-Bit-Wert passen. Andere Zahlen müssen sich als endliche 32-Bit-Fließkommazahlen darstellen lassen, wenn das Feld diesen Typ verwendet.

<a id="root-fields"></a>

### Wurzelfelder

| Feld           | Vorkommen                   | Typ und Validierung                                                                                                                                                                                                          |
| -------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Erforderlich                | Ganzzahl, genau `2`.                                                                                                                                                                                                         |
| `id`           | Erforderlich                | Zeichenfolge mit 1 bis 128 Zeichen aus ASCII-Kleinbuchstaben und Ziffern. `.` oder `-` sind nur im Inneren erlaubt. `..` ist verboten.                                                                                       |
| `version`      | Erforderlich                | Genau drei durch Punkte getrennte Komponenten, jeweils `0` oder 1 bis 9 Ziffern ohne führende Null. Optionale, durch Punkte getrennte Vorabkennungen aus ASCII-Buchstaben, Ziffern und `-`. Kein Suffix für Build-Metadaten. |
| `display_name` | Erforderlich                | Zeichenfolge mit 1 bis 100 Zeichen, die nicht ausschließlich aus Leerraum besteht.                                                                                                                                           |
| `soc_class`    | Erforderlich                | Allgemeine Bezeichnung der Chipfamilie. Zeichenfolge mit 1 bis 100 Zeichen, die nicht ausschließlich aus Leerraum besteht.                                                                                                   |
| `soc`          | Optional                    | Zuordnung.                                                                                                                                                                                                                   |
| `metadata`     | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |
| `requires`     | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |
| `match`        | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |
| `platform`     | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |
| `hardware`     | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |
| `sensors`      | Optional, Standardwert `{}` | Zuordnung.                                                                                                                                                                                                                   |
| `identity`     | Optional, Standardwert `{}` | Zuordnung.                                                                                                                                                                                                                   |
| `input`        | Optional, Standardwert `{}` | Zuordnung.                                                                                                                                                                                                                   |
| `cpu`          | Optional, Standardwert `{}` | Zuordnung.                                                                                                                                                                                                                   |
| `display`      | Optional, Standardwert `{}` | Zuordnung.                                                                                                                                                                                                                   |
| `provisioning` | Erforderlich                | Zuordnung.                                                                                                                                                                                                                   |

<a id="metadata-and-requires"></a>

### `metadata` und `requires`

| Feld                        | Vorkommen                      | Typ und Validierung                                                                                                                                                                                                                                                                                                                |
| --------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Erforderlich                   | Zeichenfolge mit 1 bis 100 Zeichen, die nicht ausschließlich aus Leerraum besteht.                                                                                                                                                                                                                                                 |
| `metadata.source`           | Optional                       | Absolute HTTPS-URL mit höchstens 500 Zeichen, nicht leerem Host und ohne Benutzerinformationen.                                                                                                                                                                                                                                    |
| `metadata.links`            | Optional, Standardwert `[]`    | Liste mit höchstens acht Links nur zur Anzeige. URLs und Beschriftungen müssen eindeutig sein. Kein Link darf `metadata.source` wiederholen.                                                                                                                                                                                       |
| `metadata.links[].label`    | Erforderlich                   | Zeichenfolge mit 1 bis 48 Zeichen, die nicht ausschließlich aus Leerraum besteht und keine Steuerzeichen oder Unicode-Formatzeichen enthält.                                                                                                                                                                                       |
| `metadata.links[].url`      | Erforderlich                   | Dieselben Regeln wie für `metadata.source`.                                                                                                                                                                                                                                                                                        |
| `metadata.license`          | Erforderlich                   | Eine oder mehrere Kennungen im SPDX-Stil mit jeweils 1 bis 64 Zeichen gemäß `[A-Za-z0-9][A-Za-z0-9.+-]*`, nur durch `AND` oder `OR` getrennt. Keine Klammern, kein `WITH` und kein Fließtext.                                                                                                                                      |
| `metadata.maturity`         | Optional, Standardwert `draft` | `draft`, `experimental` oder `verified`.                                                                                                                                                                                                                                                                                           |
| `metadata.tested_firmware`  | Optional, Standardwert `[]`    | Liste mit höchstens 32 nicht leeren Zeichenfolgen mit jeweils höchstens 120 Zeichen. Keine darf ausschließlich aus Leerraum bestehen.                                                                                                                                                                                              |
| `metadata.limitations`      | Optional, Standardwert `[]`    | Liste mit höchstens 32 nicht leeren Zeichenfolgen mit jeweils höchstens 500 Zeichen. Keine darf ausschließlich aus Leerraum bestehen.                                                                                                                                                                                              |
| `requires.min_core_version` | Optional                       | Durch Punkte getrennte Versionsnummer mit höchstens 64 Zeichen. 1 bis 4 numerische Komponenten mit jeweils 1 bis 6 Ziffern und optionalem, durch Punkte getrenntem Vorab-Suffix aus ASCII-Buchstaben, Ziffern und `-`. Die Version der Panel-App muss gleich oder neuer sein. Dabei zählt auch die Reihenfolge der Vorabversionen. |
| `requires.drivers`          | Erforderlich                   | Liste von Core-Treiber-IDs. Unbekannte IDs sind Fehler. Ein ungenutzter Treiber erzeugt eine Warnung. Siehe [Treibertabelle](#conditional-driver-requirements).                                                                                                                                                                    |

Metadaten können weder den Abgleich noch die Treiber, den Zugriff oder das Verhalten beeinflussen.

### `soc`

Ergänze nur Fakten, die durch eine öffentliche Quelle oder Hardwarebelege gestützt sind.

| Feld                           | Vorkommen                              | Typ und Validierung                                                                                                         |
| ------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Erforderlich, wenn `soc` vorhanden ist | Klartext, 1 bis 100 Zeichen.                                                                                                |
| `soc.introduced_year`          | Optional                               | Ganzzahl von 1970 bis 2100. Maßgeblich ist das Einführungsjahr des SoC, nicht das des Panels.                               |
| `soc.cpu_cores`                | Optional, Standardwert `[]`            | Höchstens acht Architekturcluster und insgesamt 256 Kerne. Eine leere Liste bedeutet, dass die CPU-Topologie unbekannt ist. |
| `soc.cpu_cores[].architecture` | Erforderlich                           | Klartext, 1 bis 64 Zeichen. Muss unabhängig von Groß- und Kleinschreibung eindeutig sein.                                   |
| `soc.cpu_cores[].count`        | Erforderlich                           | Ganzzahl von 1 bis 128.                                                                                                     |

### `match`

Ein Profil passt, wenn mindestens eine Gruppe in `match.any` passt. Alle Prädikate (jeweils eine Feldprüfung) in der `all`-Liste einer Gruppe müssen zutreffen. Bei den `values` eines Prädikats genügt ein einziger passender Wert.

Schreibe die Werte klein, da die Panel-App die Build-Daten des Panels zuerst in Kleinbuchstaben umwandelt.

Auf einem Panel mit Version 1.0 und Generic erfasst [Geräteentwurf erstellen](/de/reference/profiles/#starting-from-generic) die eigenen Werte des Panels. Öffne in Panel Assistant 1.1 **Alle Panels** → **Profile** und wähle unter **Panel-Werkzeuge** das Panel. Dort siehst du Produktversion, Modell und Gerät.

| Feld                       | Vorkommen                       | Typ und Validierung                                                                                                                                                                                                                                                                                                            |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `match.priority`           | Erforderlich                    | Ganzzahl von 0 bis 1000. Entscheidet bei gleicher Gruppenpriorität.                                                                                                                                                                                                                                                            |
| `match.fallback`           | Erforderlich                    | Boolesch. `true` ist nur für das mitgelieferte Profil `generic` gültig.                                                                                                                                                                                                                                                        |
| `match.any`                | Erforderlich                    | Liste mit höchstens 64 Gruppenobjekten. Nur das mitgelieferte Profil Generic darf eine leere Liste verwenden.                                                                                                                                                                                                                  |
| `match.any[].priority`     | Erforderlich                    | Ganzzahl von 0 bis 1000. Wird vor der Profilpriorität verglichen.                                                                                                                                                                                                                                                              |
| `match.any[].all`          | Erforderlich                    | Liste mit 1 bis 8 Prädikatobjekten.                                                                                                                                                                                                                                                                                            |
| `match.any[].all[].field`  | Optional, Standardwert `model`  | `model`, `device`, `product_version` oder `build_display`. Ab Version 1.0.10 akzeptiert die Panel-App auch `smatek_show_navigationbar`. Die Panel-App 1.1 akzeptiert außerdem `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` und `product`. |
| `match.any[].all[].op`     | Optional, Standardwert `equals` | `equals`, `starts_with` oder `contains`. Die Panel-App 1.1 akzeptiert außerdem `not_equals`. In 1.1 braucht eine Gruppe mindestens ein Prädikat, das nicht `not_equals` verwendet.                                                                                                                                             |
| `match.any[].all[].values` | Erforderlich                    | Liste mit 1 bis 32 kleingeschriebenen Klartextwerten mit jeweils höchstens 100 Zeichen.                                                                                                                                                                                                                                        |

Gib einer exakten Produktübereinstimmung eine höhere Gruppenpriorität als einer allgemeinen Ausweichregel. Ein mehrfach verwendeter Name wie `px30`, `rk3326`, `rk3566` oder `rk3576` allein ist kein ausreichender Beleg für hardwarespezifische Steuerungen.

<a id="platform-and-hardware"></a>

### `platform` und `hardware`

Viele Einstellungen hier, darunter das Ausschalten des Bildschirms und die Relaissteuerung, erfordern auch einen Eintrag in `requires.drivers`. Siehe [Treibertabelle](#conditional-driver-requirements).

| Feld                                     | Vorkommen                         | Typ und Validierung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Erforderlich                      | `none`, `android` oder `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `platform.app_can_su`                    | Erforderlich                      | Boolesch. Wenn `su_form` auf `none` steht, muss der Wert `false` sein. Bei `android` oder `toolbox` darf er `false` sein.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `platform.has_recents`                   | Optional, Standardwert `true`     | Boolesch.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `platform.has_native_navbar`             | Optional                          | Boolesch. Überschreibt die eigene Prüfung der Panel-App. Lass das Feld aus, um die Prüfung beizubehalten.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `platform.launcher.vendor_home_packages` | Optional, standardmäßig leer      | Liste mit höchstens 8 Android-Paketnamen ohne Duplikate. Enthält Startbildschirm-Apps des Herstellers, die keine App-Übersichten sind. Die Launcher-Schaltfläche der Navigationsleiste überspringt sie und öffnet den Panel-Launcher, wenn keine andere App infrage kommt.                                                                                                                                                                                                                                                       |
| `hardware.led`                           | Erforderlich                      | Zuordnung.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.led.mechanism`                 | Erforderlich                      | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` oder `sysfs-daemon`. Ab 1.1.0-rc2 auch `sysfs` mit den LED-Pfaden in `hardware.led.sysfs`. Nur über einen Daemon verfügbare Mechanismen werden abgelehnt, wenn `platform.app_can_su` auf `true` steht.                                                                                                                                                                                                                                                               |
| `hardware.led.transfer`                  | Optional, Standardwert `identity` | Übertragungskurve, etwa `identity`, `rk3576-four-bit`, `perceptual`, `gamma` oder gemessene `points`. Die Parameter stehen im bereitgestellten Schema.                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.screen_off`                    | Erforderlich                      | Treiber zum Ausschalten des Bildschirms, etwa `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` oder `accessibility-lock` (ab 1.0.9). `vendor-rpc` benötigt außerdem `platform.launcher.vendor_service`, eine Zuordnung mit der `activity` der Hersteller-App (etwa `com.example.app/.MainActivity`) und dem lokalen TCP-`port`. Die Anforderungen für Zugriff und Aufwecken hängen vom Treiber ab. Sieh im bereitgestellten Schema nach und teste auf der Hardware. |
| `hardware.has_button_backlight`          | Optional, Standardwert `false`    | Boolesch. `true` aktiviert die Tastenbeleuchtung über den Helfer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.local_wake`                    | Optional                          | Eindeutige Werte aus `touch`, `proximity` (Winken nach der Kalibrierung) und `button` (Hardwaretaste). Sie geben an, was ein vollständig dunkles Panel aufweckt. Lass das Feld aus, wenn du das nicht weißt. Eine leere Liste oder der Wert null bedeutet, dass nur Home Assistant das Panel aufweckt.                                                                                                                                                                                                                           |
| `hardware.zigbee_gateway_dir`            | Optional                          | Nur `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `hardware.relay_base`                    | Optional                          | Einer der Pfade `/sys/class/relay`, `/sys/class/st_relay` oder `/sys/class/strelay`. Ab Version 1.0.7 akzeptiert die Panel-App auch `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.relay_base_fallbacks`          | Optional, Standardwert `[]`       | Liste mit höchstens drei eindeutigen Pfaden aus derselben Auswahl, ohne `relay_base` zu wiederholen.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.relay_polarity`                | Optional, Standardwert `normal`   | Ab Panel-App 1.1. `normal` (1 bedeutet ein) oder `inverted` (0 bedeutet ein). Ein falscher Wert kehrt die Schaltlogik aller Relais um.                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.button_led_gpio_base`          | Optional                          | Ganzzahl von 0 bis 4092 für den ersten von vier GPIOs.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.camera`                        | Optional                          | Boolesch. Lass das Feld aus, um die von Android aufgelisteten Kameras zu verwenden. `true` schlägt auch dann eine Kamera vor, wenn Android keine auflistet. `false` blendet sie aus. Aufnahmen erfordern immer eine Bildschirmanzeige. Bei ausgeschaltetem Display muss zusätzlich eine LED leuchten, sonst stoppt die Aufnahme.                                                                                                                                                                                                 |
| `hardware.microphone`                    | Optional                          | `true` deklariert ein nachgewiesenes Mikrofon, `false` blendet es aus. Lass das Feld aus, um das von Android aufgelistete Mikrofon nach einer Aufnahmeprüfung zu verwenden.                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.camera_lens_offset_px`         | Optional                          | Ganzzahl. Abstand in Bildschirmpixeln von der Oberkante der aktiven Displayfläche nach oben bis zum Mittelpunkt der Kameralinse. Bestimmt die Position der Kameraaktivitätsanzeige. Lass das Feld aus, wenn du den Abstand nicht gemessen hast. Die Anzeige verwendet dann einen Standardwert.                                                                                                                                                                                                                                   |
| `hardware.touch_click_gain`              | Optional, Standardwert `0.2`      | Zahl von 0,05 bis 1,0. Passt die Lautstärke des Klicktons bei Berührung an.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

<a id="sensors-and-identity"></a>

### `sensors` und `identity`

| Feld                            | Vorkommen                             | Typ und Validierung                                                                         |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Optional                              | Klartext, 1 bis 100 Zeichen. Deklariert einen Android-Näherungssensor.                      |
| `sensors.proximity_gpio`        | Optional                              | Ganzzahl von 0 bis 4095. Erfordert Root.                                                    |
| `sensors.light_technology`      | Optional                              | Klartext, 1 bis 100 Zeichen. Deklariert einen Android-Lichtsensor.                          |
| `sensors.vi530x`                | Optional, Standardwert `false`        | Boolesch. VI530x-Abstandssensor mit Laufzeitmessung. Benötigt den authentifizierten Helfer. |
| `sensors.cht8305`               | Optional, Standardwert `false`        | Boolesch. CHT8305-kompatibler Raumklimasensor. Benötigt den authentifizierten Helfer.       |
| `sensors.room_temp_offset_c`    | Optional, Standardwert `0.0`          | Endliche Zahl von -30 bis 30 °C.                                                            |
| `identity.manufacturer`         | Optional                              | Klartext, 1 bis 100 Zeichen. Wird bei fehlender Angabe automatisch erkannt.                 |
| `identity.model`                | Optional                              | Klartext, 1 bis 100 Zeichen. Wird bei fehlender Angabe automatisch erkannt.                 |
| `identity.model_label_strategy` | Optional, Standardwert `display-name` | `display-name` oder `nspanel-product-version`.                                              |

`nspanel-product-version` liest die NSPanel-Variante und die Firmwarebezeichnung aus der Produktversion des Panels.

`sensors.proximity_calibration` kann gemessene Kalibrierungswerte als Standard für geeignete aktive Sensorquellen vorgeben.

Vier stillgelegte Schlüssel werden weiterhin akzeptiert, aber ignoriert. Das sind `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` und `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` und `display`

| Feld                                | Vorkommen                                            | Typ und Validierung                                                                                                                                                                                               |
| ----------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Optional, Standardwert `[]`                          | Liste mit höchstens 32 evdev-Zuordnungsobjekten. Doppelte `(sw, code)`-Paare sind auch bei unterschiedlichen Knoten unzulässig. Unterschiedliche `device_name`-Werte dürfen dasselbe Paar verwenden.              |
| `input.evdev_buttons[].node`        | Erforderlich, sofern `device_name` nicht gesetzt ist | Zeichenfolge gemäß `/dev/input/eventN`, wobei `N` aus 1 bis 3 Ziffern besteht.                                                                                                                                    |
| `input.evdev_buttons[].device_name` | Erforderlich, sofern `node` nicht gesetzt ist        | Exakter Name des Android-Eingabegeräts, höchstens 128 Zeichen. Tastenereignisse kommen über den `AccessibilityService` von Android, ohne den Helfer. Nicht mit `node`, `grab: true` oder `sw: true` kombinierbar. |
| `input.evdev_buttons[].code`        | Erforderlich                                         | Ganzzahliger Linux-Eingabe- oder Schaltercode von 1 bis 767.                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Erforderlich                                         | Boolesch. true fordert exklusives `EVIOCGRAB` an.                                                                                                                                                                 |
| `input.evdev_buttons[].event_type`  | Erforderlich                                         | Zeichenfolge mit höchstens 64 Zeichen gemäß `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                 |
| `input.evdev_buttons[].sw`          | Optional, Standardwert `false`                       | Boolesch. false wählt `EV_KEY`, true wählt `EV_SW`.                                                                                                                                                               |
| `input.evdev_buttons[].release`     | Optional, Standardwert `false`                       | Boolesch. true meldet auch das Loslassen der Taste als `event_type` gefolgt von `_RELEASED`.                                                                                                                      |
| `cpu.governors`                     | Optional                                             | Zuordnung, deren einzige erlaubte Schlüssel `Performance`, `Efficiency` und `Auto` sind. Jeder Wert ist ein Governor-Name mit 1 bis 32 Zeichen gemäß `[a-z][a-z0-9_-]*`.                                          |
| `display.physical_ppi`              | Optional                                             | Ganzzahl von 50 bis 1000.                                                                                                                                                                                         |

### `provisioning`

| Feld                                          | Vorkommen                                                          | Typ und Validierung                                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Stillgelegt                                                        | Wird akzeptiert und ignoriert.                                                                                                                                            |
| `provisioning.software`                       | Optional, Standardwert `{}`                                        | Zuordnung.                                                                                                                                                                |
| `provisioning.software.webview.artifact`      | Erforderlich, wenn `provisioning.software.webview` vorhanden ist   | Eine ID aus der folgenden Tabelle.                                                                                                                                        |
| `provisioning.software.companion.max_version` | Erforderlich, wenn `provisioning.software.companion` vorhanden ist | Dieselbe Syntax und Längenbegrenzung wie bei `requires.min_core_version`.                                                                                                 |
| `provisioning.display.density`                | Optional                                                           | Ganzzahl von 80 bis 640 dpi oder `nspanel-variant`.                                                                                                                       |
| `provisioning.display.font_scale`             | Optional                                                           | Endliche Zahl von 0,5 bis 1,5.                                                                                                                                            |
| `provisioning.packages`                       | Optional, Standardwert `[]`                                        | Liste mit höchstens 128 Paketobjekten.                                                                                                                                    |
| `provisioning.packages[].package`             | Erforderlich                                                       | Eindeutiger Android-Paketname gemäß `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                            |
| `provisioning.packages[].desired_state`       | Optional, Standardwert `disabled`                                  | `disabled`. Gibt den Zielzustand an und erteilt keine Zustimmung zur Umsetzung.                                                                                           |
| `provisioning.packages[].importance`          | Optional, Standardwert `optional`                                  | `recommended` oder `optional`. Ändert nur die Darstellung. Der Zielzustand wird nie standardmäßig angewendet.                                                             |
| `provisioning.packages[].tags`                | Optional, Standardwert `[]`                                        | Liste mit höchstens acht Tags. Jedes besteht aus 1 bis 24 ASCII-Kleinbuchstaben, Ziffern oder `-` und beginnt mit einem Buchstaben.                                       |
| `provisioning.packages[].note`                | Optional, standardmäßig leere Zeichenfolge                         | Zeichenfolge mit höchstens 500 Zeichen.                                                                                                                                   |
| `provisioning.recipes`                        | Optional, Standardwert `[]`                                        | Liste mit höchstens 32 Rezepten.                                                                                                                                          |
| `provisioning.recipes[].id`                   | Erforderlich                                                       | Eindeutige registrierte ID. Schema 2 kennt `nspanel-pro.watchdog-e2big-repair` und `tpa10.vendor-stack-minimize`. Keine Argumente, Befehle, URLs oder Ablaufdefinitionen. |

`nspanel-variant` wählt anhand der Produktversion des Panels die dokumentierte Displaydichte für 86P oder 120P.

`provisioning.software.webview.artifact` akzeptiert die folgenden IDs.

| Artefakt-ID           | Build                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ARM-ABIs `armeabi-v7a` und `arm64-v8a`, Android 8–9.           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ARM-ABI `armeabi-v7a`, Android 10 oder neuer.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ARM-ABIs `armeabi-v7a` und `arm64-v8a`, Android 10 oder neuer. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ARM-ABI `armeabi-v7a`, Android 10 oder neuer.                  |

Das Importieren oder Aktivieren eines Profils startet kein Update. Siehe [WebView aktualisieren](/de/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Bedingte Treiberanforderungen

Die Treiber sind in die Panel-App integriert. Führe jeden Treiber, den deine Felder auswählen, in `requires.drivers` auf. Mehrere Treiber funktionieren ohne Root.

| Profilbedingung                                                                | Erforderlicher Treiber      |
| ------------------------------------------------------------------------------ | --------------------------- |
| `platform.su_form: android` und `platform.app_can_su: true`                    | `access.android-su`         |
| `platform.su_form: toolbox` und `platform.app_can_su: true`                    | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                           | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                         | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                                  | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                         | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (ab 1.1.0-rc2)                                 | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                         | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                              | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                          | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                                | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                          | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                            | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                              | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (ab 1.0.9)                           | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` ist vorhanden                                    | `radio.siliconlabs-host`    |
| `hardware.relay_base` ist vorhanden oder `relay_base_fallbacks` ist nicht leer | `relay.sysfs`               |
| `hardware.button_led_gpio_base` ist vorhanden                                  | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                          | `input.button-backlight`    |
| `sensors.proximity_technology` oder `sensors.light_technology` ist vorhanden   | `sensor.android`            |
| `sensors.proximity_gpio` ist vorhanden                                         | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                        | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                         | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` ist vorhanden                                     | `input.evdev`               |
| `input.evdev_buttons[].device_name` ist vorhanden                              | `input.android-keys`        |
| `provisioning.software.webview` ist vorhanden                                  | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Fähigkeiten und einkompilierte Treiber

Ein Profil kann Folgendes nicht bereitstellen.

- Shellbefehle oder Argumentarrays
- Befehlsnamen des Hilfsdaemons
- beliebige Lese- oder Schreiboperationen im Dateisystem
- native Bibliotheken, ioctl-Nummern oder Byte-Nutzdaten
- APK-URLs, Signierer-Hashes oder neue Update-Artefakte
- ausführbare Ausdrücke mit Zugriff auf Netzwerk, Dateisystem, Prozesse, Reflection oder Systemuhr
- Zugangsdaten, Tokens für Home Assistant oder MQTT-Konfiguration

Die Deklaration einer Fähigkeit belegt nicht, dass sie funktioniert.

<a id="match-rules"></a>

## Abgleichregeln

Das Panel verwendet den ersten zutreffenden Eintrag dieser Liste.

1. ein von dir gewähltes gültiges Profil, das auf eine bestimmte Revision festgelegt ist
2. ein mitgeliefertes (in die App integriertes) Profil, das genau zum Produkt passt
3. ein mitgeliefertes Ausweichprofil für kompatible Geräte
4. Generic.

Unter den passenden mitgelieferten Profilen gewinnt das Profil mit der höchsten Priorität einer passenden Gruppe. Bei Gleichstand entscheidet `match.priority`. Bleibt der Gleichstand bestehen, verwendet das Panel Generic.

Das Panel wählt ein importiertes Profil unabhängig von dessen Priorität niemals automatisch aus. Du musst es selbst auswählen und seine Regeln müssen zum Panel passen.

Speichere in der Panel-App 1.0 das Profil und wähle dann auf der Seite **Profil** die Option **Aktivieren**. Jemand muss vor Ort am Panel sein. Siehe [Panel-App 1.0](/de/reference/profiles/#panel-app-10).

Öffne in Panel Assistant 1.1 **Alle Panels** → **Profile**, um ein Profil für ein einzelnes Panel oder einen Paneltyp auszuwählen. Wenn du dort Änderungen an einem gemeinsam genutzten Profil speicherst, werden alle Panels, die es verwenden, automatisch aktualisiert.

<a id="compatibility-behaviour"></a>

## Kompatibilitätsverhalten

Ein inkompatibles Profil verhindert den Start der Panel-App nicht.

- Schema-1-Revisionen lassen sich auflisten, exportieren und löschen, aber nicht aktivieren.
- Ist ein erforderlicher Treiber oder eine erforderliche Transformation unbekannt, lässt sich das Profil nicht aktivieren.
- Nach einem App-Update prüft das Panel seine lokalen Revisionen erneut.
- Ist die ausgewählte Revision inkompatibel, verwendet das Panel die zuletzt funktionierende Revision, ein passendes mitgeliefertes Profil oder Generic.
- Schlägt die Aktivierung fehl, kehrt das Panel zur zuletzt funktionierenden Revision zurück.
- Wenn kein panelspezifisches Profil ausgeführt werden kann, verwendet das Panel die mitgelieferte Datei `generic.yaml`.
- Fehlt diese Datei oder ist sie beschädigt, bleiben die lokalen Verwaltungsseiten ohne Hardwarefunktionen verfügbar.

<a id="compatibility-checklist-for-authors"></a>

## Kompatibilitätscheckliste für Autoren

Prüfe vor dem Teilen einer neuen Revision, ob alle folgenden Punkte erfüllt sind.

- Alle Felder und erforderlichen Treiber funktionieren mit der ältesten laut Datei unterstützten Version der Panel-App.
- Für jedes angegebene Modell und jede angegebene Firmwarefamilie gibt es einen Test auf exakte Übereinstimmung.
- Die Datei passt zu keinem anderen Produkt mit demselben SoC.
- Jede benannte Strategie wie `nspanel-variant` wurde unmittelbar unterhalb, genau an und unmittelbar oberhalb ihrer Umschaltgrenze getestet.
- Jede Gruppe für exakte Übereinstimmungen hat eine höhere Priorität als ihre allgemeine Ausweichregel. Mögliche Konflikte mit anderen Profilen wurden getestet.
- Das Panel startet auch dann, wenn optionale Hardware oder optionaler Zugriff fehlt.
- Du kannst weiterhin zur vorherigen Revision zurückkehren.
