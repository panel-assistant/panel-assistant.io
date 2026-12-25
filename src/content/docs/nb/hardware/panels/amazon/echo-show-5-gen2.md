---
title: Amazon Echo Show 5 (2. generasjon, kun eierrapport om LineageOS)
description: Én eierrapport om LineageOS 18.1 på Echo Show 5 fra 2021. Panel Assistant har ikke bekreftet dette på en enhet, og Fire OS slik det leveres fra fabrikken, støttes ikke.
vendor: Amazon
model: Echo Show 5 (2. generasjon)
soc: MediaTek MT8163
screen: 5,5 tommer, 960×480
android: '11'
support: Kun eierrapport
root: Ingen root-tilgang i fabrikkversjonen av Fire OS. LineageOS 18.1 userdebug installert av eieren gir root-tilgang ved feilsøking
webview_ships_with: 'AOSP System WebView på LineageOS 18.1 (Android 11)'
webview_can_reach: 'Gjeldende Android 11 System WebView (com.android.webview eller com.google.android.webview, kun 32-biters armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generasjon, cronos), 5,5 tommer, 960×480, én eierrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Kodenavn checkers, 5,5-tommers 960×480-skjerm, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
  - name: Echo Show 8 (1st generation)
    note: Kodenavn crown, 8,0-tommers 1280×800-skjerm, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
  - name: Echo Spot (1st generation)
    note: Kodenavn rook, 2,5-tommers rund skjerm på 480×480, TI OPT3001-sensor kun for omgivelseslys (ingen nærhetssensor), ingen tjeneste for kameradekselet, MT8163, kun analyse av LineageOS 18.1-fastvare (ikke testet på fysisk maskinvare)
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
      - Begge rapportene gjelder samme eier, samme enhet av 2. generasjon fra 2021 og samme LineageOS-systembilde.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Skal du kjøpe et panel til Home Assistant? Velg et annet i [panelveiledningen](/nb/install/supported-panels/).

Hvis Echo-enheten din er [oppført nedenfor](#models) og allerede kjører LineageOS 18.1, finner du innstillingsfilen i [veiledningen for fellesskapsprofilen](/nb/reference/profiles/community/echo-show-5-gen2/). Fremgangsmåten i veiledningen gjelder bare Echo Show 5 (2. generasjon).

De tre andre modellene krever Panel Assistant 1.1. Last ned [filen for `checkers` og `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) eller [filen for `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), og [importer den](/nb/reference/profiles/community/).

Fire OS, som følger med Echo-enheten, støttes ikke. Det har ingen brukbar utviklermodus eller vanlig måte å installere Android-apper fra tredjeparter på. Panel Assistant gir ingen instruksjoner for å låse opp oppstartslasteren eller erstatte Fire OS med LineageOS.

<a id="what-has-been-tested"></a>

## Hva er testet?

[Én eier rapporterte](https://github.com/panel-assistant/android/issues/28) at panelappen (ha-paneld) kjørte på en Echo Show 5 (2. generasjon, `cronos`) med LineageOS 18.1. Prosjektet har ennå ikke bekreftet dette på en enhet.

De tre andre modellene er ikke testet på fysisk maskinvare. Kids-utgavene er ikke dekket. Nyere generasjoner, som Echo Show 8 (2. generasjon) eller Echo Show 5 (3. generasjon), er heller ikke dekket.

<a id="models"></a>

## Modeller

I Panel Assistant 1.1 kontrollerer fellesskapsprofilene `ro.product.system.device` og byggidentiteten til LineageOS. Det tidligere `cronos`-utkastet for panelappen i versjon 1.0 kontrollerer ikke om enheten kjører LineageOS.

| Modell                      | `ro.product.system.device` | Skjerm                    | Analysert LineageOS-systembilde              |
| --------------------------- | -------------------------- | ------------------------- | -------------------------------------------- |
| Echo Show 5 (1. generasjon) | `checkers`                 | 5,5 tommer, 960×480       | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. generasjon) | `cronos`                   | 5,5 tommer, 960×480       | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. generasjon) | `crown`                    | 8,0 tommer, 1280×800      | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. generasjon)   | `rook`                     | 2,5 tommer, 480×480, rund | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Maskinvaredetaljer

Disse opplysningene kommer fra en analyse av de fire LineageOS-systembildene. De er ikke bekreftet på en fysisk enhet.

- **Prosessor:** MediaTek MT8163, Android 11. Bare 32-biters `armeabi-v7a`-apper kan kjøres.
- **WebView:** `com.android.webview` eller `com.google.android.webview`.
- **Skjerm av:** Profilene i versjon 1.1 bruker som standard `brightness-zero` for å beholde muligheten for vekking ved berøring i påvente av tester på fysisk maskinvare. Det er ikke bekreftet at vekking ved berøring fungerer. Det er heller ikke avklart om du kan vekke skjermen ved berøring med `accessibility-lock`, eller om du må bruke en volumknapp.
- **Berøring:** `goodix-ts.idc` angir ikke `touch.wake = 1` på `checkers`, `cronos` og `rook`. Det er ikke bekreftet hvilken berøringskontroller `crown` bruker.
- **Root:** Profilene i versjon 1.1 kjører uten root, så appen har ingen root-tilgang. Aktiver Androids `AccessibilityService` for fjernstyrte trykk, skjermbilder og styring av navigasjonsfeltet. `/system/bin/adb_root` er kun til ADB-feilsøking.
- **Dashbordstørrelse:** `community-cronos-lineageos18.yaml` angir `dashboard_zoom: 85`. Vanlige dashbord får plass på Echo Show 8 ved 100 % zoom. Echo Spot trenger et oppsett med oversiktskort eller klokkekort.
- **Kameradeksel:** På `checkers`, `cronos` og `crown` kan Panel Assistant bare lese av den fysiske bryteren. Echo Spot har ingen tjeneste for kameradekselet.
- **Kamera og mikrofon:** Funksjonen er ikke bekreftet på noen av de fire modellene.
- **Sensorer på Echo Show 5 og 8 (målinger på fysisk maskinvare er ikke bekreftet):** Systembildene gir tilgang til målinger av omgivelseslys og nærhet (`JSA1214`). Eierrapporten oppgir ingen nærhetssensor på Echo Show 5 (2. generasjon).
- **Sensorer på Echo Spot (målinger på fysisk maskinvare er ikke bekreftet):** En `OPT3001`-lyssensor og ingen optisk nærhetssensor.
- **Knapper og lyd:** Volumknapper, knapp for å slå av mikrofonen og standard Android-lyd.
- **Ikke innebygd:** Releer, Ethernet, PoE, Zigbee og Thread.
