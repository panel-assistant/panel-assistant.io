---
title: Amazon Echo Show 5 (2. Generation, nur LineageOS-Besitzerbericht)
description: Ein Besitzerbericht zu LineageOS 18.1 auf dem Echo Show 5 von 2021. Panel Assistant hat dies nicht an einem Gerät überprüft; Fire OS ab Werk wird nicht unterstützt.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 Zoll 960×480
android: '11'
support: Nur Besitzerbericht
root: Kein Root auf Fire OS ab Werk; vom Besitzer installiertes LineageOS 18.1 userdebug bietet Debugging mit Root-Zugriff
webview_ships_with: 'AOSP System WebView auf LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktuelles Android 11 System WebView (com.android.webview oder com.google.android.webview, nur 32-Bit armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. Generation, cronos), 5,5 Zoll 960×480, ein Besitzerbericht zu LineageOS 18.1'
covers:
  - name: Echo Show 5 (1. Generation)
    note: Codename checkers, 5,5 Zoll 960×480, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
  - name: Echo Show 8 (1. Generation)
    note: Codename crown, 8,0 Zoll 1280×800, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
  - name: Echo Spot (1. Generation)
    note: Codename rook, rundes 2,5-Zoll-Display mit 480×480, TI OPT3001 nur für Umgebungslicht (kein Näherungssensor), kein Dienst für die Kameraabdeckung, MT8163, nur Firmwareanalyse von LineageOS 18.1 (nicht auf realer Hardware getestet)
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: Der Besitzer schrieb, dass die App mit dem Profil Generic gut lief. Der Bericht beschreibt keine Tests von Dashboard, Touchbedienung oder Verbindung zu Home Assistant.
    limitations:
      - Der Bericht betrifft ein einzelnes LineageOS-18.1-Image aus der Community. Panel Assistant bietet keinen unterstützten Installationsweg für Fire OS ab Werk.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Der Besitzer gab für die Hintergrundbeleuchtung unter Android einen Wertebereich von 10 bis 255 an. Ob sich die Helligkeit über Home Assistant dimmen ließ, wurde nicht gesondert berichtet.'
      - behavior: light
        outcome: untested
        notes: 'Android meldet einen Eingang für das Umgebungslicht. Eine Reaktion auf tatsächliche Änderungen der Lichtverhältnisse wurde nicht bestätigt.'
      - behavior: proximity
        outcome: untested
        notes: 'Es wurde kein Näherungssensor gemeldet.'
      - behavior: leds
        outcome: untested
        notes: 'Es wurden keine LEDs gemeldet.'
      - behavior: relays
        outcome: untested
        notes: 'Es wurden keine Relais gemeldet.'
    limitations:
      - Die Diagnose des Besitzers vom 12. Juli zeigte, dass das Panel zum vorläufigen Profil passte, als dieses noch mitgeliefert wurde. Seit v0.9.5 ist der Profilentwurf nur per manuellem Import verfügbar; der Bericht stammt aus der Zeit vor diesem Entwurf.
      - Beide Berichte stammen vom selben Besitzer und betreffen dasselbe Gerät der zweiten Generation von 2021 und dasselbe LineageOS-Image.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Ein Besitzer berichtete, dass ha-paneld auf einem Echo Show 5 (2. Generation, 2021, `cronos`) mit LineageOS 18.1 lief. Das Projekt hat dies noch nicht an einem Gerät bestätigt. Fire OS ab Werk wird nicht unterstützt. Die statische Analyse der LineageOS-18.1-Images aus der Community dokumentiert auch die verwandten MediaTek-MT8163-Modelle (`checkers`, `crown` und `rook`, oben aufgeführt), die auf realer Hardware ungetestet bleiben. Kids-Editionen und neuere Generationen (etwa Echo Show 8 Gen 2 oder Echo Show 5 Gen 3) sind nicht abgedeckt.

Wir empfehlen, für ein Home-Assistant-Dashboard ein anderes Panel zu wählen. Wenn du bereits eines dieser MT8163-Echo-Modelle mit LineageOS 18.1 besitzt, findest du im [Community-Profil und Kaufratgeber](/de/reference/profiles/community/echo-show-5-gen2/) den Besitzerbericht, die Grenzen der Profilentwürfe und besser unterstützte Alternativen.

## Grenzen der Firmware ab Werk

Amazon Fire OS ab Werk bietet auf Echo-Show- und Echo-Spot-Geräten weder einen nutzbaren Entwicklermodus noch einen normalen Installationsweg für Android-Software von Drittanbietern. Die Firmware ab Werk wird daher nicht unterstützt. Panel Assistant stellt keine Anleitungen zum Entsperren des Bootloaders, Flashen oder Installieren eines anderen Betriebssystems bereit. In Panel Assistant 1.1 benötigen die nur per Import verfügbaren Community-Profile ein vom Besitzer installiertes LineageOS-18.1-Build (`ro.product.system.device` in `checkers`, `cronos`, `crown` oder `rook`, kombiniert mit einer LineageOS-Buildidentität), sodass Fire OS ab Werk niemals passt (der ältere 1.0-Entwurf für `cronos` auf `main` stammt aus der Zeit vor diesen LineageOS-Prüfungen).

## Modelle und Board-Identität

- **Echo Show 5 (1. Generation):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 Zoll 960×480 im Querformat (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. Generation):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 Zoll 960×480 im Querformat (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. Generation):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 Zoll 1280×800 im Querformat (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. Generation):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, rundes 2,5-Zoll-Display mit 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Codename `rook` bezeichnet den Echo Spot der 1. Generation und deckt den Echo Show 8 (2. Generation) nicht ab.

## Hardwarereferenz für vom Besitzer vorbereitete Geräte

Die folgenden Hardwareangaben stammen aus der statischen Analyse der vier LineageOS-18.1-Images aus der Community und wurden nicht an einem realen Testgerät überprüft.

- **SoC und ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux im Modus permissive), **ausschließlich 32-Bit-Userspace mit `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` ist leer). 64-Bit-Binärdateien (`arm64-v8a`) können nicht ausgeführt werden. Die Framework-Konfiguration von Android 11 erlaubt sowohl `com.android.webview` als auch `com.google.android.webview` (`armeabi-v7a`).
- **Display-Hintergrundbeleuchtung und Ausschalten:** Die Helligkeit nutzt den Android-Standardwert `Settings.System.screen_brightness` (`0`–`255`) über `mediatek,lcd-backlight`. Dieser Treiber nutzt die MediaTek-LED-Klasse anstelle eines Linux-Backlight-Knotens `bl_power`. In den Images mit bestätigtem Goodix-Touchcontroller (`checkers`, `cronos` und `rook`) deklariert `goodix-ts.idc` kein `touch.wake = 1`. Der Touchcontroller von `crown` ist durch die statische Analyse noch nicht bestätigt. Daher verwenden die Community-Profile in Panel Assistant 1.1 standardmäßig `brightness-zero` ohne Root, damit das Aufwecken per Berührung voraussichtlich möglich bleibt. Ein Test am Gerät muss noch zeigen, ob Android 11 nach `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) per Berührung aufwacht oder eine physische Lautstärketaste erfordert.
- **Betrieb ohne Root:** Das unveränderte LineageOS 18.1 stellt `/system/bin/adb_root` nur für das ADB-Debugging bereit. Apps können kein `su` aufrufen. In Panel Assistant 1.1 laufen die Community-Profile ohne Root (`platform.su_form: none`, `platform.app_can_su: false`). Sobald du auf dem Panel den Android-Dienst `AccessibilityService` aktiviert hast, ermöglicht er Tippen aus der Ferne, Screenshots und die Steuerung der Navigationsleiste ohne `su` für die App.
- **Standardwerte für die Anzeige:** `community-cronos-lineageos18.yaml` setzt `setting_defaults.dashboard_zoom: 85` für das breite, niedrige 5,5-Zoll-Display mit 960×480. Auf dem Echo Show 8 (`1280×800`) passen Standard-Dashboards bei 100 %. Der runde Echo Spot (`480×480`) benötigt ein eigenes Layout mit einer kompakten Übersicht oder einer Uhrkarte.
- **Kamera-Sichtschutzschieber (nur lesend):** Auf `checkers`, `cronos` und `crown` verwaltet `EchoParts` den Hardwareschalter `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant behandelt den physischen Abdeckungsschalter strikt nur lesend und greift niemals exklusiv darauf zu oder schreibt darauf. Der Echo Spot (`rook`) hat keinen `EchoParts`-Dienst für die Kameraabdeckung.
- **Sensoren:** Beim Echo Show 5/8 (`checkers`, `cronos`, `crown`) stellt Android Umgebungslicht und Näherung über den `SensorManager` bereit (Solteam `JSA1214`, I2C `0x44`). Der Echo Spot (`rook`) hat einen TI `OPT3001` (I2C `0x44`) ausschließlich für Umgebungslicht. Da ihm der optische Näherungssensor fehlt, unterbindet sein eigenes Profil das Prüfen auf Näherung. Reale Messwerte sind noch nicht charakterisiert.
- **Tasten, Audio und Temperatur:** Lautstärketasten und physische Mikrofon-Stummschalttaste über `gpio-keys` / `mute-gpio`; standardmäßiges Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, mit TI-TAS5805M-Lautsprecherverstärker auf `cronos`); standardmäßige MediaTek-Temperaturzonen unter `/sys/class/thermal/thermal_zone*/temp` (Milligrad Celsius); standardmäßiges LineageOS-18.1-Debugging mit Root-Zugriff (`/system/bin/adb_root`), wenn der Besitzer es in den Entwickleroptionen aktiviert.
- **Nicht verfügbar:** Installation auf Fire OS ab Werk, integriertes, von Apps aufrufbares `su` unter unverändertem LineageOS 18.1, optische Näherungserkennung beim Echo Spot (`rook`), Ausführung von 64-Bit-Code (`arm64-v8a`) sowie integrierte Relais, Ethernet/PoE oder Zigbee-/Thread-Funkhardware.
