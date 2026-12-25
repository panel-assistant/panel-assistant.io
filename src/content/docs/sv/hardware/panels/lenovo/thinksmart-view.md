---
title: Lenovo ThinkSmart View
description: Vad som enligt en ägare fungerar på Lenovo ThinkSmart View med LineageOS 15.1 (Android 8.1) och uppgifter om hårdvaran.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tum 1280×800
android: '8.1'
support: Testad av gemenskapen
root: Ingen på Lenovos originalfirmware (Teams- eller Zoom-utgåvan). LineageOS 15.1 userdebug installerat av ägaren ger rootåtkomst och nätverks-ADB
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
      - Panelen kör en LineageOS 15.1 (Android 8.1)-avbild från gemenskapen med rootåtkomst i stället för Lenovos egen firmware. Panel Assistant omfattar inte upplåsning av enheten eller ominstallation av firmware.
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
        notes: Mikrofonen har inte verifierats med den här firmwaren. Profilen anger ingen mikrofon, så panelappen från och med version 1.0 erbjuder röstassistenten endast om Android rapporterar en inbyggd mikrofon. Appen kontrollerar att mikrofonen tar upp ljud innan den börjar lyssna.
    limitations:
      - Rapporten gäller en ägares panel och firmwarebygge. Profilen måste importeras manuellt och väljs inte automatiskt.
      - Ställ inte in någon PIN-kod, något mönster eller något lösenord på panelen. Om något av dessa skärmlås har ställts in dimmas skärmen när du försöker stänga av den, och panelen försätts inte i viloläge.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Innan du kan använda Panel Assistant måste du ersätta Lenovos programvara med LineageOS 15.1 (Android 8.1). Originalfirmware stöds varken på Teams- eller Zoom-utgåvan. Panel Assistant har inga anvisningar för hur du låser upp panelen eller installerar om dess firmware.

[En ägare rapporterar](https://github.com/panel-assistant/android/issues/130) att det går att använda kontrollpanelens grundläggande funktioner på LineageOS 15.1.

1. Ställ inte in någon PIN-kod, något mönster eller något lösenord. Med ett sådant skärmlås dimmas panelen bara när den ska stängas av.
2. Ge panelappen [behörigheten **Ändra systeminställningar**](/sv/home-assistant/repairs/#panel-permissions) så att den kan dimma skärmen.
3. [Importera och aktivera profilen från gemenskapen](/sv/reference/profiles/community/lenovo-thinksmart-view/#first-activation) så att skärmen kan stängas av helt. Om du bara sänker ljusstyrkan till noll lyser skärmen fortfarande.
4. Stäng av eller slå på **Skärm** från Home Assistant. Beröring väcker inte panelen, men du kan väcka den med valfri volymknapp.

<a id="community-profile-version"></a>

## Version av profilen från gemenskapen

Profilen från gemenskapen har revision `0.4.1`. Den kräver panelappen 1.1.0-rc1 eller senare. Den matchar endast LineageOS-byggen som rapporterar `ro.lineage.device=starfire`.

Kontrollera ditt bygge genom att köra `adb shell getprop ro.lineage.device`.

Den tidigare revisionen `0.3.0` saknar kontroll av LineageOS. Om du har importerat den förblir den aktiv efter en appuppdatering tills du importerar och aktiverar den nyare filen.

<a id="stock-firmware-limits"></a>

## Begränsningar i originalfirmware

Originalfirmwaren är låst till sin mötesapp (Microsoft Teams på Teams-utgåvan eller Zoom på Zoom-utgåvan). Det finns inget vanligt sätt att installera Android-appar.

<a id="hardware-details"></a>

## Hårdvaruuppgifter

Uppgifterna kommer från ägarrapporterna ovan och en granskning av LineageOS-avbilden `lenovo-thinksmart-view-lineage-15.1-20240531`. Allt som inte markerats som fungerande i rapporterna är overifierat.

- **Modell:** `CD-18781Y`. Teams- och Zoom-utgåvorna har samma hårdvara.
- **Processor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Den kan endast köra 32-bitarsappar för `armeabi-v7a`.
- **WebView:** Android 8.1 (API 27) tillåter endast `com.android.webview`, upp till Chromium 138.
- **Skärm:** Kapacitiv pekskärm på 8,0 tum med upplösningen 1280×800. Profilen stänger av den med `KEYCODE_SLEEP`.
- **Sensorer:** Omgivningsljus, närhet och rörelser hos själva panelen. Ingen ägarrapport bekräftar faktiska sensorvärden.
- **Kamera:** Frontkamera på 5 MP med skjutlucka.
- **Ljud:** Två mikrofoner med fysisk avstängningsbrytare och en högtalare på 10 W. Ingen ägarrapport bekräftar att kameran eller mikrofonerna fungerar.
- **Saknas:** Inbyggda reläer och radiohårdvara för Zigbee eller Thread.
