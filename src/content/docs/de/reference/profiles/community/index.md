---
title: Panel-Profile aus der Community
description: Importiere ein Community-Profil, vor allem für Panels ohne mitgeliefertes Profil, oder aktiviere eine Kamera, die das Profil nicht deklariert.
sidebar:
  label: Übersicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Suche dein Panel im [Katalog](#catalogue), lade die zugehörige YAML-Datei herunter und folge dann der Anleitung für deine Version. Ist dein Panel nicht aufgeführt, kannst du [ein Profil schreiben](/de/reference/profiles/).

Die Panel-App wählt diese Profile nie automatisch aus. Ein Profil kann ein modifiziertes Panel oder eine einzelne gemeldete Installation beschreiben. Ein Eintrag im Katalog bedeutet nicht, dass die Panel-App ha-paneld auf dem Panel im Auslieferungszustand läuft.

<a id="trying-a-community-profile-safely"></a>

## Ein Community-Profil sicher ausprobieren

Probiere ein Profil nur aus, wenn jemand das Panel sehen und berühren kann. Folge der [Checkliste für Profiltests](/de/reference/profiles/testing/).

Lies die YAML-Datei vor dem Import. Die angegebene Firmware, die beschriebenen Änderungen und alle Regeln einer vollständigen [Match-Gruppe](/de/reference/profiles/format/#match) müssen zu deinem Panel passen.

Öffne `http://<panel-ip>:8888/diag`, um die Werte deines Panels anzuzeigen. Am Ende von `Device` stehen das Modell und dahinter die Gerätekennung in Klammern. `Firmware` entspricht `build_display` und `ha-paneld` der App-Version. Für einen im Katalog mit `ro.…` bezeichneten Wert führe `adb shell getprop` gefolgt von diesem Namen aus.

<a id="released-panel-app-10"></a>

### Veröffentlichte Panel-App 1.0

1. Öffne die Geräteseite des Panels in Home Assistant, wähle **Besuchen** und öffne **Profil**. Oder öffne `http://<panel-ip>:8888/profiles` (Standardport).
2. Exportiere die aktive Revision und [erstelle eine vollständige Panelsicherung](/de/manage/updates-and-recovery/#make-a-backup).
3. Wähle **Importieren** und dann **YAML validieren**. Fahre nicht fort, wenn die Geräteidentität nicht vollständig übereinstimmt, ein erforderlicher Treiber fehlt oder eine unsichere Eingabebelegung gemeldet wird.
4. Wähle **Revision speichern**.
5. Wähle **Aktivieren**. Die Panel-App startet neu.
6. Prüfe die aktive Revision und teste dann die Bedienelemente und die Home-Assistant-Entitäten. Eine erfolgreiche Aktivierung belegt nicht, dass alle funktionieren.
7. Teste **Zur vorherigen Revision zurückkehren**, bevor du das Panel unbeaufsichtigt lässt. Wenn die App nicht richtig startet, kann sie selbstständig zum letzten funktionierenden Profil zurückkehren.

Mit **Automatik verwenden** kehrt das Panel zum mitgelieferten Profil zurück oder zu Generic, wenn keines passt.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 mit der Panel-App 1.1

1. [Erstelle eine vollständige Panelsicherung](/de/manage/updates-and-recovery/#make-a-backup).

   Öffne in Home Assistant **Alle Panels** → **Profile** und dann das aktive Profil. Kopiere den gesamten Text und bewahre ihn zusammen mit der neuen YAML-Datei auf.

2. Wähle **Neues Profil** und ersetze den Text im Editor durch den Inhalt der neuen YAML-Datei.
3. Wähle unter **Prüfen auf** das Panel und dann **Prüfen**. Fahre nicht fort, wenn ein erforderlicher Treiber fehlt oder eine unsichere Eingabebelegung gemeldet wird.

   **Prüfen** warnt dich nicht, wenn das Profil für andere Hardware gedacht ist. Vergleiche die Match-Regeln daher selbst mit deinem Panel.

4. Wähle **Profil speichern**. Wenn du stattdessen ein gemeinsam genutztes Profil bearbeitest, kann das alle ihm zugewiesenen Panels aktualisieren.
5. Wähle die Schaltfläche **Auf … ausprobieren** mit dem Namen deines Panels. Die Panel-App startet neu.
6. Prüfe die laufende Revision und teste dann die Bedienelemente und die Home-Assistant-Entitäten. Eine erfolgreiche Aktivierung belegt nicht, dass alle funktionieren.
7. Teste die Rückkehr zum vorherigen Profil, bevor du das Panel unbeaufsichtigt lässt. Wähle unter **Deine Panels** die Option **Automatisch** oder das vorherige Profil des Panels.

Wenn der Bildschirm dunkel wird oder nicht mehr reagiert, folge bei beiden Versionen [dieser Anleitung zur Wiederherstellung](/de/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Kamera aktivieren, wenn das Panel-Profil keine Kamera deklariert

Bei den meisten Panels mit funktionierender Kamera musst du das Profil nicht ändern. Wenn die Kamera nicht angeboten wird, öffne die Geräteseite des Panels in Home Assistant, wähle **Besuchen** und dann **Konfigurieren**. Die Karte „Kamera“ nennt einen dieser Gründe:

- **Das Profil unterdrückt sie.** `hardware.camera: false` kennzeichnet ein Gerät, das sich nicht als Raumkamera nutzen lässt, etwa einen HDMI-Aufnahmeeingang. Entferne die Zeile oder setze den Wert auf `true`, um die Kamera anzubieten.
- **Android hat keine Kamera gefunden.** Wenn das Panel eine hat, setze `hardware.camera: true` in seinem Profil.
- **Android hat noch nicht geantwortet.** Warte einige Sekunden und lade **Konfigurieren** neu.

Um das Profil zu ändern, bearbeite eine Kopie und verwende sie auf dem Panel. Folge der [Anleitung für 1.1](/de/reference/profiles/#panel-assistant-11) oder der [Anleitung für 1.0](/de/reference/profiles/#panel-app-10). Die [Formatreferenz](/de/reference/profiles/format/#platform-and-hardware) erklärt `hardware.camera`.

Wenn du eine Kamera deklarierst, die das Panel nicht hat, schlägt das Öffnen mit `no_camera_id` fehl. Bei ausgeschaltetem Bildschirm funktioniert die Kamera nur, wenn das Panel eine funktionierende LED-Anzeige hat.

Die Kamera bleibt aus, bis du sie aktivierst. Wenn du sie über ihre Home-Assistant-Entität einschaltest, wirst du auf dem Bildschirm des Panels um Bestätigung gebeten.

<a id="catalogue"></a>

## Katalog

Alle hier aufgeführten Profile sind Entwürfe. Dateien ohne eigenen Link findest du unter [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Sie erfordern Panel Assistant 1.1 mit der Panel-App 1.1.

Entsperren, Flashen und ROM-Pflege werden hier nicht behandelt.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 und Echo Spot

Für Geräte mit MT8163 und vom Eigentümer installiertem LineageOS 18.1. Das vorinstallierte Fire OS wird nicht unterstützt. Suche den Codenamen deines Geräts in der [Modelltabelle](/de/hardware/panels/amazon/echo-show-5-gen2/#models) und lies dann die [Belege zum Profil](/de/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` und `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Der verlinkte `cronos`-Entwurf erfordert die Panel-App 1.1. Verwende unter 1.0 die [1.0-Version des `cronos`-Entwurfs](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), die den Bildschirm mit `brightness-zero` ausschaltet.

Die 1.0-Version prüft nicht auf LineageOS und setzt Root-Zugriff für Apps voraus. Sie passt nur zum exakten Android-Modellnamen `AMZN Echo Show 5 (2nd Generation)`.

In Panel Assistant 1.1 gilt für alle drei Entwürfe:

- Sie erfordern `ro.product.system.device` und eine LineageOS-Buildidentität.
- Sie laufen vollständig ohne Root und nutzen Androids `AccessibilityService` ohne `su` auf App-Ebene.
- Sie schalten den Bildschirm standardmäßig mit `brightness-zero` aus.
- Sie gehen davon aus, dass `rook` keinen Näherungssensor hat. Sein `OPT3001` erfasst nur Umgebungslicht.
- Der Schalter für den Kamera-Sichtschutz beim Show 5/8 bleibt schreibgeschützt.

Der verlinkte `cronos`-Entwurf setzt außerdem `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 und S1 Pro

Für vom Eigentümer vorbereitete Geräte. Im Auslieferungszustand gibt es keine für den Eigentümer zugängliche ADB-Einstellung. Die Vorbereitung erfordert FEL (S1) oder MediaTek BROM/fastboot (S1 Pro).

|                 | MagicPad S1                            | MagicPad S1 Pro                                   |
| --------------- | -------------------------------------- | ------------------------------------------------- |
| Datei           | `community-aqara-magicpad-s1.yaml`     | `community-aqara-magicpad-s1-pro.yaml`            |
| Modell          | `lumi.controller.a4acn1`               | `lumi.controller.acn002` / `AIP10A`               |
| Prozessor       | Allwinner R311                         | MediaTek MT8788                                   |
| Android         | 8.1                                    | 9                                                 |
| ABI             | nur `armeabi-v7a`                      | `arm64-v8a` + `armeabi-v7a`                       |
| Näherungssensor | Invertierter `Si1151` `TYPE_PROXIMITY` | Invertierter `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Funk            | UART `EFR32MG21` auf `/dev/ttyS2`      | Kein Zigbee-Funk                                  |
| Relais          | Keine                                  | Keine                                             |

### JBL Link View

- `community-jbl-link-view.yaml`: vom Eigentümer vorbereitete `opal`-Geräte mit Android Things 8.1 (`OIMK.211005.001`).
- Das Profil erfordert für `ro.oem.product.brand` den Wert `jbl`, unabhängig von der Groß- und Kleinschreibung. Daher passt es nie zu einem Lenovo Smart Display 8/10.
- Es schaltet den Bildschirm mit `brightness-zero` aus.
- Lass `com.google.android.things.sparrow.oem` aktiviert. Siehe die [Belege zum Profil](/de/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: vom Eigentümer vorbereitete `CD-24502F`-Geräte (`Helios`) mit vorinstalliertem Android 10 Go.
- Das Profil ist für den 32-Bit-Launcher- oder Kioskbetrieb mit `armeabi-v7a` ohne Root gedacht. Siehe die [Belege zum Profil](/de/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 und 10

- `community-lenovo-smart-display-8-10.yaml`: vom Eigentümer vorbereitete Geräte der Modelle 8 (`amber`) und 10 (`blueberry`) mit Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: vom Eigentümer vorbereitete Geräte des Modells 7 (`ivy`) ausschließlich mit `OIMC`. Das Profil passt nicht zum Community-System `ivy-aosp81`.
- Vergleiche deine Modellnummer und Firmware mit den [Belegen zu den Profilen](/de/reference/profiles/community/lenovo-smart-display/).
- Beide Profile unterstützen nur 32-Bit-`armeabi-v7a` und schalten den Bildschirm mit `brightness-zero` aus.
- Lass `com.google.android.things.sparrow.oem` aktiviert.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) ist für Geräte mit vom Eigentümer installiertem LineageOS 15.1 (Android 8.1) gedacht. Das Profil passt zu `lenovo starview` / `starfire`.

- Es schaltet den Bildschirm mit `KEYCODE_SLEEP` aus.
- Eine Berührung weckt das Panel nicht auf, eine Lautstärketaste dagegen schon.
- Der Mitwirkende hat bestätigt, dass du über Home Assistant den Bildschirm dimmen und ausschalten sowie das Panel wieder aufwecken kannst. Siehe die [Anleitung zur Einrichtung](/de/reference/profiles/community/lenovo-thinksmart-view/).

Der verlinkte Entwurf (`0.4.1`) erfordert die Panel-App 1.1 und `ro.lineage.device=starfire`. Verwende unter 1.0 den [Entwurf `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) ist für die Variante des [Portworld YC-SM10P](/de/hardware/panels/portworld/yc-sm10p/) mit RK3566 und Android 11 gedacht. Das Profil setzt Root-Zugriff für Apps voraus. Verwende für 1.0 und 1.1 dieselbe Datei.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) ist für KonstaKANG LineageOS (Android 16) mit einem separat gekauften Touchscreen gedacht. Eine Berührung weckt den Bildschirm erst auf, wenn du für den Touchscreen eine Android-Konfigurationsdatei für die Eingabe hinzugefügt hast. Verwende für 1.0 und 1.1 dieselbe Datei.

### Sunworld YC-SM55P

Probiere zuerst das mitgelieferte Profil `sunworld-p76s01` aus. Seit Version 1.0.10 der Panel-App erkennt es sowohl beim YC-SM55P als auch beim YC-SM08P das Präfix `P76S01-` im Build-Anzeigenamen. In 1.1 liest es auch den Bewegungssensor aus, sofern einer verbaut ist.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) basiert auf dem 5,5-Zoll-Modell YC-SM55P mit RK3576S eines Mitwirkenden.

- Das Gerät nutzt die Portworld-P76S01-Platine. Sie steckt auch im 8-Zoll-YC-SM08P und dessen Varianten von Wiren Board, ALLNET und herry-24.
- Optionale Sensoren und die Kamera bleiben deaktiviert, bis sie an einem echten Panel getestet wurden. Siehe die [Belege zum Profil](/de/reference/profiles/community/sunworld-yc-sm55p/).
- Der verlinkte Entwurf erfordert die Panel-App 1.1. Verwende unter 1.0 die [Revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
