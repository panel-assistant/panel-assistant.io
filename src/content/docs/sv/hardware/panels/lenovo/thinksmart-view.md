---
title: Lenovo ThinkSmart View
description: Ägarrapporter om kompatibilitet med kontrollpanelen och avgränsade testresultat för Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tum 1280×800
android: '8.1'
support: Community-tested
root: Ingen på Lenovos originalfirmware (Teams- eller Zoom-utgåvan); LineageOS 15.1 userdebug installerat av ägaren ger rootåtkomst och nätverks-ADB
webview_ships_with: 'Föråldrad AOSP System WebView på LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Högst Chromium 138 på Android 8.1 (com.android.webview, endast 32-bitars armeabi-v7a)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Ägaren uppgav att allt fungerade utom att stänga av skärmen. Det fastställdes inte separat om pekstyrningen fungerade.
      - behavior: brightness
        outcome: works
        notes: Det gick att dimma skärmen efter att behörigheten att ändra systeminställningar hade beviljats.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic lyste skärmen fortfarande och visade kontrollpanelen när ljusstyrkan var noll. Den här firmwaren saknar styrning av bakgrundsbelysningen för att stänga av skärmen.
    limitations:
      - Panelen kör en LineageOS 15.1 (Android 8.1)-avbild från gemenskapen med rootåtkomst i stället för Lenovos egen firmware. Panel Assistant omfattar inte upplåsning av enheten eller installation av annan firmware.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Med profilen från gemenskapen kunde Home Assistant dimma panelen, stänga av skärmen helt och väcka panelen igen. Beröring väcker inte panelen. Båda volymknapparna kan väcka den var för sig.
      - behavior: light
        outcome: untested
        notes: Android rapporterar en sensor för omgivningsljus. Ingen reaktion på faktiska ljusförändringar rapporterades.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterar en närhetssensor. Ingen reaktion från sensorn rapporterades.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen har inte verifierats med den här firmwaren. Den är inaktiverad i profilen.
    limitations:
      - Rapporten gäller en ägares panel och firmwarebygge. Profilen måste importeras manuellt och väljs inte automatiskt.
      - Ställ inte in någon PIN-kod, något mönster eller något lösenord på panelen. Om något av dessa skärmlås har ställts in dimmas skärmen när du försöker stänga av den, och panelen försätts inte i viloläge.
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

ThinkSmart View såldes i versioner för Microsoft Teams och Zoom. Båda har samma hårdvara men olika mötesprogram och omfattas därför av den här sidan. En ägare rapporterade grundläggande kompatibilitet med kontrollpanelen på en ThinkSmart View där Lenovos egen firmware hade ersatts med LineageOS 15.1 (Android 8.1). För att stänga av skärmen och väcka panelen behövs [profilen från gemenskapen](/sv/reference/profiles/community/lenovo-thinksmart-view/), som måste importeras manuellt. Profilsidan innehåller aktiveringsstegen och det fullständiga underlaget. Ägarrapporterna redovisar separata resultat för styrfunktioner och sensorer. De bygger på ägarens tester. Panelen undersöktes inte på provbänk, och resultaten visar inte hur Lenovos egen firmware fungerar.

## Begränsningar i originalfirmware

Lenovo ThinkSmart Views originalfirmware är låst till sin mötesklient (Microsoft Teams på Teams-utgåvan eller Zoom på Zoom-utgåvan) och har ingen normal väg för installation av Android-appar. Originalfirmware stöds inte på någon av utgåvorna. Panel Assistant tillhandahåller inga anvisningar för upplåsning av starthanteraren, flashning eller installation av ett anpassat operativsystem. Profilrevision `0.4.0` (för panelappen 1.1.0+) lägger till villkoret `ro.lineage.device=starfire`, så Lenovos originalfirmware matchar aldrig (det länkade `0.3.0`-utkastet på `main` matchar modell och enhet utan detta LineageOS-villkor).

## Modeller och kortidentitet

- **Marknadsnamn och modell-ID:** Lenovo ThinkSmart View (`CD-18781Y`, såld i Microsoft Teams- och Zoom-utgåvor).
- **Kortidentitet i LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Analyserad gemenskapsfirmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Hårdvarureferens för enheter som ägaren själv har förberett

Hårdvaruuppgifterna nedan kommer från statisk analys av gemenskapens LineageOS 15.1-avbild tillsammans med den enda ägarrapporten ovan. Uppgifter som inte markerats som fungerande i ägarrapporterna har inte verifierats på fysisk hårdvara.

- **SoC och ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux i permissive-läge), **endast 32-bitars `armeabi-v7a` i användarutrymmet** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` är tom). 64-bitarsbinärer (`arm64-v8a`) kan inte köras.
- **Övre gräns för WebView:** Ramverkskonfigurationen i Android 8.1 tillåter endast `com.android.webview` (`com.google.android.webview` avvisas av systemets tillåtelselista), med Chromium 138 som högsta version på API 27.
- **Skärm, bakgrundsbelysning och skärmavstängning:** Kapacitiv pekskärm från Goodix (`gt9xx-i2c@14`) på 8,0 tum, 1280×800 (`ro.sf.lcd_density=260`). Ljusstyrkan använder standardinställningen `Settings.System.screen_brightness` (`0`–`255`) med behörigheten <span lang="en">**Modify system settings**</span>. Eftersom Androids ljusstyrka noll fortfarande lämnar skärmen synligt belyst används `KEYCODE_SLEEP` via gemenskapsprofilens `keyevent`-väg för att stänga av den helt. Beröring väcker den inte lokalt, men en fysisk volymknapp gör det. Ställ inte in PIN-kod, mönster eller lösenord för skärmlåset.
- **Sensorer:** Sensorer för omgivningsljus, närhet och IMU exponeras via Androids `SensorManager` (`sensors.qcom` och `/sys/devices/iio:device*`), men faktiska avläsningar har inte karakteriserats i ägarrapporterna.
- **Knappar, kamera och ljud:** Fysiska knappar använder vanliga tangentmappningar (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); frontkamera på 5 MP med fysisk skjutlucka via Androids `Camera2`; dubbla mikrofoner med fysisk avstängningsbrytare och högtalare på 10 W via Androids vanliga ljud-API:er (kamera- och mikrofoninspelning är fortfarande overifierade på gemenskapsbygget).
- **Temperatur och felsökning:** Vanliga Linux-temperaturzoner på `/sys/class/thermal/thermal_zone*/temp` (tusendels grader C). LineageOS 15.1 har nätverks-ADB (`service.adb.tcp.port=5555`) när ägaren aktiverar det i utvecklaralternativen.
- **Saknas:** Installation på originaloperativsystemet, körning av 64-bitarsbinärer (`arm64-v8a`), inbyggda reläer och radiohårdvara för Zigbee eller Thread.
