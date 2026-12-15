---
title: Amazon Echo Show 5 (2. generasjon, kun eierrapport om LineageOS)
description: Én eierrapport om LineageOS 18.1 på Echo Show 5 fra 2021. Panel Assistant har ikke bekreftet dette på en enhet, og Fire OS slik det leveres fra fabrikken, støttes ikke.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Kun eierrapport
evidence: []
soc: MediaTek MT8163
screen: 5,5 tommer, 960×480
root: Ingen på original Fire OS; eierinstallert LineageOS 18.1 userdebug gir feilsøking med root
webview_ships_with: 'AOSP System WebView på LineageOS 18.1 (Android 11)'
webview_can_reach: 'Gjeldende Android 11 System WebView (com.android.webview eller com.google.android.webview, kun 32-biters armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generasjon, cronos), 5,5 tommer, 960×480, én eierrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (1. generasjon)
    note: Kodenavn checkers, 5,5-tommers 960×480-skjerm, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
  - name: Echo Show 8 (1. generasjon)
    note: Kodenavn crown, 8,0-tommers 1280×800-skjerm, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
  - name: Echo Spot (1. generasjon)
    note: Kodenavn rook, 2,5-tommers 480×480 rund skjerm, ingen tjeneste for kameradeksel, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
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
        notes: Eieren oppga at appen fungerte godt med Generic-profilen. Rapporten beskriver ingen test av dashbordet, berøringsstyringen eller tilkoblingen til Home Assistant.
    limitations:
      - Rapporten gjelder ett LineageOS 18.1-systembilde fra fellesskapet. Panel Assistant har ingen støttet installasjonsmåte for Fire OS slik det leveres fra fabrikken.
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
        notes: Eieren oppga at bakgrunnsbelysningen i Android har et verdiområde fra 10 til 255. Rapporten sier ikke særskilt om dimming fra Home Assistant fungerte.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en inngang for omgivelseslys. Det er ikke fastslått om den reagerer på faktiske lysendringer.
      - behavior: proximity
        outcome: untested
        notes: Rapporten nevner ingen nærhetssensor.
      - behavior: leds
        outcome: untested
        notes: Rapporten nevner ingen lysdioder.
      - behavior: relays
        outcome: untested
        notes: Rapporten nevner ingen releer.
    limitations:
      - Eierens diagnostikkrapport fra 12. juli viste at den foreløpige profilen gjenkjente enheten mens profilen fulgte med appen. Siden v0.9.5 har utkastet vært tilgjengelig for manuell import. Rapporten ble skrevet før det utkastet forelå.
      - Begge rapportene gjelder samme eier, samme enhet fra 2021 av 2. generasjon og samme LineageOS-systembilde.
---

Én eier rapporterte at ha-paneld kjørte på en Echo Show 5 (2. generasjon, 2021, `cronos`) med LineageOS 18.1. Prosjektet har ennå ikke bekreftet dette på en enhet. Fire OS slik det leveres fra fabrikken, støttes ikke. Statisk analyse av fellesskapets LineageOS 18.1-systembilder dokumenterer også de beslektede MediaTek MT8163-modellene (`checkers`, `crown` og `rook`, oppført ovenfor), som fortsatt ikke er testet på fysisk maskinvare. Kids-utgavene og nyere generasjoner (som Echo Show 8 Gen 2 eller Echo Show 5 Gen 3) er ikke dekket.

Vi anbefaler å velge et annet panel til Home Assistant-dashbordet. Har du allerede en av disse MT8163 Echo-modellene med LineageOS 18.1, kan du lese [fellesskapsprofilen og kjøpsveiledningen](/nb/reference/profiles/community/echo-show-5-gen2/) for å se hva eieren rapporterte, hvilke begrensninger profilutkastene har, og hvilke alternativer som har bedre støtte.

## Begrensninger i original fastvare

Original Amazon Fire OS på Echo Show- og Echo Spot-enheter tilbyr ingen brukbar utviklermodus eller vanlig installasjonsmåte for Android-programvare fra tredjeparter. Original fastvare støttes derfor ikke. Panel Assistant gir ingen instruksjoner for opplåsing av oppstartslasteren, flashing eller installasjon av et tilpasset operativsystem. I 1.1.0+ krever fellesskapsprofilene som bare kan importeres, eierinstallerte LineageOS 18.1-bygg (`ro.product.system.device` blant `checkers`, `cronos`, `crown` eller `rook`, sammen med en LineageOS-byggidentitet). Original Fire OS samsvarer derfor aldri med dem (det eldre 1.0-utkastet for `cronos` på `main` kom før disse LineageOS-kontrollene).

## Modeller og kortidentitet

- **Echo Show 5 (1. generasjon):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 tommer, 960×480 i liggende format (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. generasjon):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 tommer, 960×480 i liggende format (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. generasjon):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 tommer, 1280×800 i liggende format (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. generasjon):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, 2,5-tommers rund 480×480-skjerm (`amazon-rook-lineage-18.1-rook-v0.3`). Kodenavnet `rook` gjelder Echo Spot av 1. generasjon og dekker ikke Echo Show 8 (2. generasjon).

## Maskinvarereferanse for enheter klargjort av eieren

Maskinvareopplysningene nedenfor kommer fra statisk analyse av de fire LineageOS 18.1-systembildene fra fellesskapet. De er ikke bekreftet på en fysisk benkenhet.

- **SoC og ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, permissiv SELinux), **kun 32-biters `armeabi-v7a`-brukermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` er tom). 64-biters (`arm64-v8a`) binærfiler kan ikke kjøres. Android 11-rammeverket tillater både `com.android.webview` og `com.google.android.webview` (`armeabi-v7a`).
- **Baklys og skjerm av:** Lysstyrken styres med standard `Settings.System.screen_brightness` (`0`–`255`) via `mediatek,lcd-backlight`. Fordi `mediatek,lcd-backlight` bruker MediaTeks LED-klasse i stedet for en Linux-baklysnode med `bl_power`, bruker fellesskapsprofilene i 1.1.0+ `KEYCODE_SLEEP` via skjermavslåing med navngitt tast i `keyevent`, i stedet for `bl_power` (det eldre 1.0-utkastet for `cronos` på `main` bruker fortsatt `brightness-zero`). Ikke angi PIN-kode, mønster eller passord for skjermlåsen. Ellers nekter keyevent-metoden å sette enheten i hvilemodus og dimmer bare til et synlig minimum.
- **Fysisk kameradeksel (kun lesing):** På `checkers`, `cronos` og `crown` styrer `EchoParts` maskinvarebryter `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant behandler bryteren for det fysiske dekselet som strengt skrivebeskyttet og tar aldri eksklusiv kontroll over den eller skriver til den. Echo Spot (`rook`) har ingen `EchoParts`-tjeneste for kameradeksel.
- **Sensorer:** Omgivelseslys- og nærhetssensorene er tilgjengelige via Android `SensorManager` (`mediatek,als_ps`, I2C `0x44`). Faktiske måleverdier er ikke karakterisert.
- **Knapper, lyd og temperatur:** Volumknapper og fysisk mikrofonbryter via `gpio-keys` / `mute-gpio`; standard Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, med TI TAS5805M-høyttalerforsterker på `cronos`); standard MediaTek-temperatursoner på `/sys/class/thermal/thermal_zone*/temp` (tusendels grader C); standard LineageOS 18.1-feilsøking med root (`/system/bin/adb_root`) når eieren har aktivert dette i utvikleralternativene.
- **Ikke tilgjengelig:** Installasjon på original Fire OS, kjøring av 64-biters (`arm64-v8a`) kode samt innebygde releer, Ethernet/PoE eller Zigbee/Thread-radio.
