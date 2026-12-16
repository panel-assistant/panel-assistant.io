---
title: Amazon Echo Show 5 (2e generatie, alleen eigenaarsrapport over LineageOS)
description: Eén eigenaarsrapport over LineageOS 18.1 op de Echo Show 5 uit 2021. Panel Assistant heeft dit niet op een apparaat geverifieerd en de standaardversie van Fire OS wordt niet ondersteund.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 inch 960×480
android: '11'
support: Alleen eigenaarsrapport
root: Geen op standaard-Fire OS; door de eigenaar geïnstalleerde LineageOS 18.1 userdebug biedt foutopsporing met root
webview_ships_with: AOSP System WebView op LineageOS 18.1 (Android 11)
webview_can_reach: Huidige Android 11 System WebView (com.android.webview of com.google.android.webview, alleen 32-bits armeabi-v7a)
requires_custom_os: true
sold_as_note: Echo Show 5 (2e generatie, cronos), 5,5 inch 960×480, één eigenaarsrapport over LineageOS 18.1
covers:
  - name: Echo Show 5 (1e generatie)
    note: Codenaam checkers, scherm van 5,5 inch 960×480, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
  - name: Echo Show 8 (1e generatie)
    note: Codenaam crown, scherm van 8,0 inch 1280×800, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
  - name: Echo Spot (1e generatie)
    note: Codenaam rook, rond scherm van 2,5 inch 480×480, TI OPT3001-sensor voor alleen omgevingslicht (geen nabijheidssensor), geen camera-afdekkingsservice, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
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
        notes: 'De eigenaar meldde dat de app goed werkte met Generic. Het rapport beschrijft geen test van het dashboard, aanraking of de verbinding met Home Assistant.'
    limitations:
      - 'Het rapport betreft één LineageOS 18.1-image van de community. Panel Assistant biedt geen ondersteunde installatieroute voor standaard-Fire OS.'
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
        notes: 'De eigenaar meldde voor de achtergrondverlichting in Android een bereik van 10 tot 255. Of dimmen vanuit Home Assistant werkte, is niet afzonderlijk gemeld.'
      - behavior: light
        outcome: untested
        notes: 'Android meldt een ingang voor omgevingslicht. Er is niet vastgesteld of deze op werkelijke veranderingen in het licht reageert.'
      - behavior: proximity
        outcome: untested
        notes: 'Er is geen nabijheidssensor gemeld.'
      - behavior: leds
        outcome: untested
        notes: 'Er zijn geen leds gemeld.'
      - behavior: relays
        outcome: untested
        notes: 'Er zijn geen relais gemeld.'
    limitations:
      - 'De diagnostiek van de eigenaar van 12 juli liet zien dat het voorlopige profiel overeenkwam toen het nog werd meegeleverd. Sinds v0.9.5 is het concept beschikbaar voor handmatige import. Dit rapport dateert van vóór dat concept.'
      - 'Beide rapporten kwamen van dezelfde eigenaar, hetzelfde exemplaar van de tweede generatie uit 2021 en dezelfde LineageOS-image.'
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

Eén eigenaar meldde dat ha-paneld draaide op een Echo Show 5 (2e generatie, 2021, `cronos`) met LineageOS 18.1. Het project heeft dit nog niet op een apparaat bevestigd. De standaardversie van Fire OS wordt niet ondersteund. Statische analyse van de LineageOS 18.1-images van de community documenteert ook de verwante MediaTek MT8163-modellen (`checkers`, `crown` en `rook`, hierboven vermeld), die nog niet op echte hardware zijn getest. Kids-uitvoeringen en nieuwere generaties (zoals Echo Show 8 Gen 2 of Echo Show 5 Gen 3) vallen hier niet onder.

We raden aan een ander paneel te kiezen voor een Home Assistant-dashboard. Als je al een van deze MT8163 Echo-modellen met LineageOS 18.1 bezit, zie dan het [communityprofiel en de aankoopgids](/nl/reference/profiles/community/echo-show-5-gen2/) voor de eigenaarsbevindingen, de beperkingen van de conceptprofielen en beter ondersteunde opties.

## Beperkingen van de standaardfirmware

De standaardversie van Amazon Fire OS op Echo Show- en Echo Spot-apparaten biedt geen bruikbare ontwikkelaarsmodus of normale installatieroute voor Android-apps van derden. Daarom wordt de standaardfirmware niet ondersteund. Panel Assistant biedt geen instructies voor het ontgrendelen van de bootloader, flashen of installeren van een aangepast besturingssysteem. In Panel Assistant 1.1 vereisen de communityprofielen die alleen via import beschikbaar zijn een door de eigenaar geïnstalleerde LineageOS 18.1-build (`ro.product.system.device` in `checkers`, `cronos`, `crown` of `rook`, gecombineerd met een LineageOS-buildidentiteit), zodat standaard-Fire OS nooit overeenkomt (het eerdere `cronos`-concept voor 1.0 op `main` dateert van vóór die LineageOS-voorwaarden).

## Modellen en bordidentiteit

- **Echo Show 5 (1e generatie):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 inch 960×480 liggend (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2e generatie):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 inch 960×480 liggend (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1e generatie):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 inch 1280×800 liggend (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1e generatie):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, rond scherm van 2,5 inch 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Codenaam `rook` is de 1e generatie Echo Spot en omvat niet de Echo Show 8 (2e generatie).

## Hardwarereferentie voor door de eigenaar ingerichte apparaten

De onderstaande hardwaregegevens komen uit statische analyse van de vier LineageOS 18.1-images van de community en zijn niet op een echt testexemplaar geverifieerd.

- **SoC en ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, permissieve SELinux-modus), **uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is leeg). 64-bits uitvoerbare bestanden (`arm64-v8a`) kunnen niet draaien. De frameworkconfiguratie van Android 11 staat zowel `com.android.webview` als `com.google.android.webview` toe (`armeabi-v7a`).
- **Achtergrondverlichting en scherm uitschakelen:** De helderheid gebruikt de standaardinstelling `Settings.System.screen_brightness` (`0`–`255`) via `mediatek,lcd-backlight`. Deze gebruikt de MediaTek-ledklasse in plaats van een Linux-backlightknooppunt `bl_power`. Op images met een bevestigde Goodix-aanraakcontroller (`checkers`, `cronos` en `rook`) stelt `goodix-ts.idc` bovendien geen `touch.wake = 1` in. Voor `crown` is de aanraakcontroller bij statische analyse niet bevestigd. Daarom gebruiken de communityprofielen in Panel Assistant 1.1 standaard `brightness-zero` zonder root. Dit is bedoeld om wekken door aanraking beschikbaar te houden totdat een test op echte hardware bevestigt of Android 11 met `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) op aanraking ontwaakt of een fysieke volumeknop vereist.
- **Werking zonder root:** Standaard-LineageOS 18.1 biedt `/system/bin/adb_root` alleen voor ADB-foutopsporing. Apps hebben geen toegang tot `su`. In Panel Assistant 1.1 werken de communityprofielen zonder root (`platform.su_form: none`, `platform.app_can_su: false`). Zodra je Android `AccessibilityService` op het paneel inschakelt, verzorgt deze tikken op afstand, schermafbeeldingen en bediening van de navigatiebalk zonder `su` op appniveau.
- **Standaardinstellingen voor de schermindeling:** `community-cronos-lineageos18.yaml` stelt `setting_defaults.dashboard_zoom: 85` in voor het brede, lage scherm van 5,5 inch (960×480). Standaarddashboards passen op 100% op de Echo Show 8 (`1280×800`). De ronde Echo Spot (`480×480`) vereist een eigen indeling met een overzichts- of klokkaart.
- **Camera-afdekkingsschakelaar (alleen lezen):** Op `checkers`, `cronos` en `crown` beheert `EchoParts` hardwareschakelaar `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant behandelt de fysieke afdekkingsschakelaar strikt als alleen-lezen en neemt deze nooit exclusief over of schrijft ernaar. De Echo Spot (`rook`) heeft geen `EchoParts`-camera-afdekkingsservice.
- **Sensoren:** De Echo Show 5/8 (`checkers`, `cronos`, `crown`) biedt omgevingslicht en nabijheid via Android `SensorManager` (Solteam `JSA1214`, I2C `0x44`). Op de printplaat van de Echo Spot (`rook`) zit een TI `OPT3001` uitsluitend voor omgevingslicht (I2C `0x44`), zonder optische nabijheidssensor. Het eigen profiel voor dit model zoekt daarom niet naar een nabijheidssensor. Metingen in gebruik zijn nog niet in kaart gebracht.
- **Knoppen, audio en temperatuur:** Volumetoetsen en fysieke microfoondempknop via `gpio-keys` / `mute-gpio`; standaard-Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, met TI TAS5805M-luidsprekerversterker op `cronos`); standaard-MediaTek-temperatuurzones op `/sys/class/thermal/thermal_zone*/temp` (milligraden Celsius); standaard-LineageOS 18.1-foutopsporing met root (`/system/bin/adb_root`) wanneer de eigenaar dit inschakelt in Ontwikkelaarsopties.
- **Niet beschikbaar:** Installatie op standaard-Fire OS, ingebouwde `su` voor apps op standaard-LineageOS 18.1, een optische nabijheidssensor op de Echo Spot (`rook`), 64-bits uitvoering (`arm64-v8a`) en ingebouwde relais, Ethernet/PoE of Zigbee-/Thread-radiohardware.
