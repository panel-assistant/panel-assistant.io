---
title: Amazon Echo Show 5 (andra generationen, endast ägarrapport om LineageOS)
description: En ägarrapport om LineageOS 18.1 på Echo Show 5 från 2021. Panel Assistant har inte bekräftat uppgifterna på någon enhet, och Fire OS i originalutförande stöds inte.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 tum 960×480
android: '11'
support: Endast ägarrapport
root: Ingen på Fire OS i originalutförande; LineageOS 18.1 userdebug installerat av ägaren ger rootåtkomst för felsökning
webview_ships_with: 'AOSP System WebView på LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktuell System WebView för Android 11 (com.android.webview eller com.google.android.webview, endast 32-bitars armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (andra generationen, cronos), 5,5 tum 960×480, en ägarrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (första generationen)
    note: Kodnamn checkers, skärm på 5,5 tum 960×480, MT8163, endast firmwareanalys av LineageOS 18.1 (inte testad på fysisk hårdvara)
  - name: Echo Show 8 (första generationen)
    note: Kodnamn crown, skärm på 8,0 tum 1280×800, MT8163, endast firmwareanalys av LineageOS 18.1 (inte testad på fysisk hårdvara)
  - name: Echo Spot (första generationen)
    note: Kodnamn rook, rund 2,5-tumsskärm med 480×480, TI OPT3001 enbart för omgivningsljus (ingen närhetssensor), ingen tjänst för kameraluckan, MT8163, enbart granskning av LineageOS 18.1 (oprövat på fysisk hårdvara)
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
        notes: Ägaren uppgav att appen fungerade bra med Generic. Rapporten beskriver inget test av kontrollpanelen, pekstyrningen eller anslutningen till Home Assistant.
    limitations:
      - Rapporten gäller en LineageOS 18.1-avbild från gemenskapen. Panel Assistant har ingen installationsmetod som stöds för Fire OS i originalutförande.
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
        notes: Ägaren rapporterade att Androids intervall för bakgrundsbelysningen var 10 till 255. Ingen separat uppgift lämnades om dimning från Home Assistant.
      - behavior: light
        outcome: untested
        notes: Android rapporterar en ingång för omgivningsljus. Det är inte fastställt om den reagerar på faktiska ljusförändringar.
      - behavior: proximity
        outcome: untested
        notes: Ingen närhetssensor rapporterades.
      - behavior: leds
        outcome: untested
        notes: Inga lysdioder rapporterades.
      - behavior: relays
        outcome: untested
        notes: Inga reläer rapporterades.
    limitations:
      - Ägarens diagnostik från 12 juli visade att den preliminära profilen kände igen enheten medan profilen ingick i appen. Sedan v0.9.5 finns utkastet tillgängligt för manuell import. Rapporten är äldre än det utkastet.
      - Båda rapporterna kom från samma ägare och gällde samma enhet av andra generationen från 2021 och samma LineageOS-avbild.
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

En ägare rapporterade att ha-paneld kördes på en Echo Show 5 (andra generationen, 2021, `cronos`) med LineageOS 18.1. Projektet har ännu inte bekräftat detta på någon enhet. Fire OS i originalutförande stöds inte. Statisk analys av gemenskapens LineageOS 18.1-avbilder dokumenterar också syskonmodellerna med MediaTek MT8163 (`checkers`, `crown` och `rook`, som listas ovan), men dessa har inte testats på fysisk hårdvara. Kids-utgåvor och nyare generationer (som Echo Show 8 Gen 2 eller Echo Show 5 Gen 3) omfattas inte.

Vi rekommenderar en annan panel för en Home Assistant-kontrollpanel. Om du redan äger någon av dessa MT8163 Echo-modeller med LineageOS 18.1 beskriver [gemenskapsprofilen och köpguiden](/sv/reference/profiles/community/echo-show-5-gen2/) vad ägaren rapporterade, profilutkastens begränsningar och alternativ med bättre stöd.

## Begränsningar i originalfirmware

Fire OS i originalutförande på Amazon Echo Show och Echo Spot saknar ett användbart utvecklarläge eller en normal väg för installation av Android-appar från tredje part. Därför stöds inte originalfirmware. Panel Assistant tillhandahåller inga anvisningar för upplåsning av starthanteraren, flashning eller installation av ett anpassat operativsystem. I Panel Assistant 1.1 kräver gemenskapsprofilerna, som endast kan importeras, LineageOS 18.1 installerat av ägaren (`ro.product.system.device` i `checkers`, `cronos`, `crown` eller `rook`, tillsammans med en LineageOS-byggidentitet), så Fire OS i originalutförande matchar dem aldrig (det tidigare 1.0-utkastet för `cronos` på `main` är äldre än dessa LineageOS-villkor).

## Modeller och kortidentitet

- **Echo Show 5 (första generationen):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 tum 960×480 liggande (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (andra generationen):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 tum 960×480 liggande (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (första generationen):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 tum 1280×800 liggande (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (första generationen):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, rund skärm på 2,5 tum 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Kodnamnet `rook` avser första generationens Echo Spot och omfattar inte Echo Show 8 (andra generationen).

## Hårdvarureferens för enheter som ägaren själv har förberett

Hårdvaruuppgifterna nedan kommer från statisk analys av gemenskapens fyra LineageOS 18.1-avbilder och har inte verifierats på någon fysisk enhet på provbänk.

- **SoC och ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux i permissive-läge), **endast 32-bitars `armeabi-v7a` i användarutrymmet** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` är tom). 64-bitarsbinärer (`arm64-v8a`) kan inte köras. Ramverkskonfigurationen i Android 11 tillåter både `com.android.webview` och `com.google.android.webview` (`armeabi-v7a`).
- **Bakgrundsbelysning och släckt skärm:** Standardinställningen `Settings.System.screen_brightness` (`0`–`255`) styr ljusstyrkan via `mediatek,lcd-backlight`. Den använder MediaTeks lysdiodsklass och har ingen Linux-nod för `bl_power`. `goodix-ts.idc` saknar dessutom `touch.wake = 1` i avbildningarna där Goodix-styrenheten för pekskärmen har bekräftats (`checkers`, `cronos` och `rook`). Styrenheten i `crown` har inte bekräftats genom statisk analys. I Panel Assistant 1.1 använder profilerna från communityn därför som standard `brightness-zero` utan root för att försöka behålla möjligheten att väcka skärmen genom att trycka på den, i väntan på tester på fysisk hårdvara. Det återstår att testa på fysisk hårdvara om skärmlåsning med `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) på Android 11 låter dig väcka skärmen genom att trycka på den eller kräver en fysisk volymknapp.
- **Drift utan root:** Standardversionen av LineageOS 18.1 erbjuder bara `/system/bin/adb_root` för ADB-felsökning. Appar har ingen tillgång till `su`. I Panel Assistant 1.1 körs profilerna från communityn utan root (`platform.su_form: none`, `platform.app_can_su: false`) och använder Androids `AccessibilityService` för fjärrstyrda tryck, skärmbilder och styrning av navigeringsfältet när tjänsten är aktiverad på panelen.
- **Standardvisning:** `community-cronos-lineageos18.yaml` anger `setting_defaults.dashboard_zoom: 85` för den breda, låga skärmen på 5,5 tum med 960×480. Echo Show 8 (`1280×800`) rymmer vanliga översikter i 100 %. Den runda skärmen på Echo Spot (`480×480`) kräver en egen layout med översikts- eller klockkort.
- **Kamerans integritetslucka (endast läsning):** På `checkers`, `cronos` och `crown` hanterar `EchoParts` hårdvarubrytare `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant behandlar den fysiska luckans brytare som strikt skrivskyddad och tar aldrig exklusiv kontroll över den eller skriver till den. Echo Spot (`rook`) saknar `EchoParts`-tjänsten för kameraluckan.
- **Sensorer:** Echo Show 5/8 (`checkers`, `cronos`, `crown`) mäter omgivningsljus och närhet via Androids `SensorManager` (Solteam `JSA1214`, I2C `0x44`). Kretskortet i Echo Spot (`rook`) har en TI `OPT3001` (I2C `0x44`) som enbart mäter omgivningsljus. Enheten saknar optisk närhetssensor, så den egna profilen söker inte efter närhetssensorer. Mätvärdena har ännu inte kartlagts på fysisk hårdvara.
- **Knappar, ljud och temperatur:** Volymknappar och fysisk knapp för mikrofonavstängning via `gpio-keys` / `mute-gpio`; standardgränssnitten `AudioRecord` / `AudioTrack` i Android (`amazon_wrapper`, med högtalarförstärkaren TI TAS5805M på `cronos`); vanliga MediaTek-temperaturzoner på `/sys/class/thermal/thermal_zone*/temp` (tusendels grader C); standardfunktionen för felsökning med root i LineageOS 18.1 (`/system/bin/adb_root`) när ägaren aktiverar den i utvecklaralternativen.
- **Saknas:** Installation på fabrikens Fire OS, inbyggd `su`-åtkomst för appar på standardversionen av LineageOS 18.1, optisk närhetssensor på Echo Spot (`rook`), stöd för att köra 64-bitars binärfiler (`arm64-v8a`), inbyggda reläer, Ethernet/PoE och Zigbee- eller Thread-radio.
