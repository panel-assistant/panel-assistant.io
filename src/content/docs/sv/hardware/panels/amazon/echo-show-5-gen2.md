---
title: Amazon Echo Show 5 (andra generationen, endast ägarrapport om LineageOS)
description: En ägarrapport om LineageOS 18.1 på Echo Show 5 från 2021. Panel Assistant har inte bekräftat uppgifterna på någon enhet, och Fire OS i originalutförande stöds inte.
vendor: Amazon
model: Echo Show 5 (andra generationen)
soc: MediaTek MT8163
screen: 5,5 tum 960×480
android: '11'
support: Endast ägarrapport
root: Ingen rootåtkomst i Fire OS i originalutförande. Ägarens installation av LineageOS 18.1 userdebug ger rootåtkomst för felsökning
webview_ships_with: 'AOSP System WebView på LineageOS 18.1 (Android 11)'
webview_can_reach: 'Aktuell System WebView för Android 11 (com.android.webview eller com.google.android.webview, endast 32-bitars armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (andra generationen, cronos), 5,5 tum 960×480, en ägarrapport om LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Kodnamn checkers, skärm på 5,5 tum 960×480, MT8163, endast firmwareanalys av LineageOS 18.1 (inte testad på fysisk hårdvara)
  - name: Echo Show 8 (1st generation)
    note: Kodnamn crown, skärm på 8,0 tum 1280×800, MT8163, endast firmwareanalys av LineageOS 18.1 (inte testad på fysisk hårdvara)
  - name: Echo Spot (1st generation)
    note: Kodnamn rook, rund 2,5-tumsskärm med 480×480, TI OPT3001 enbart för omgivningsljus (ingen närhetssensor), ingen tjänst för kameraluckan, MT8163, endast firmwareanalys av LineageOS 18.1 (inte testad på fysisk hårdvara)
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ska du köpa en panel för Home Assistant? Välj en annan i [panelguiden](/sv/install/supported-panels/).

Om din Echo [finns med nedan](#models) och redan kör LineageOS 18.1 hittar du inställningsfilen i [guiden till gemenskapsprofilen](/sv/reference/profiles/community/echo-show-5-gen2/). Stegen i guiden gäller bara Echo Show 5 (andra generationen).

De övriga tre modellerna kräver Panel Assistant 1.1. Ladda ned [filen för `checkers` och `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) eller [filen för `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) och [importera den](/sv/reference/profiles/community/).

Fire OS, som följer med en Echo, stöds inte. Det saknar ett användbart utvecklarläge och ett normalt sätt att installera Android-appar från tredje part. Panel Assistant har inga anvisningar för att låsa upp starthanteraren eller ersätta Fire OS med LineageOS.

<a id="what-has-been-tested"></a>

## Vad har testats?

[En ägare rapporterade](https://github.com/panel-assistant/android/issues/28) att panelappen (ha-paneld) kördes på en Echo Show 5 (andra generationen, `cronos`) med LineageOS 18.1. Projektet har ännu inte bekräftat detta på någon enhet.

De övriga tre modellerna har inte testats på fysisk hårdvara. Kids-utgåvor omfattas inte. Nyare generationer, som Echo Show 8 (andra generationen) eller Echo Show 5 (tredje generationen), omfattas inte heller.

<a id="models"></a>

## Modeller

I Panel Assistant 1.1 kontrollerar gemenskapsprofilerna `ro.product.system.device` och LineageOS-byggets identitet. Det tidigare `cronos`-utkastet för version 1.0 av panelappen kontrollerar inte om enheten kör LineageOS.

| Modell                            | `ro.product.system.device` | Skärm                 | Analyserad LineageOS-avbild                  |
| --------------------------------- | -------------------------- | --------------------- | -------------------------------------------- |
| Echo Show 5 (första generationen) | `checkers`                 | 5,5 tum 960×480       | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (andra generationen)  | `cronos`                   | 5,5 tum 960×480       | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (första generationen) | `crown`                    | 8,0 tum 1280×800      | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (första generationen)   | `rook`                     | 2,5 tum 480×480, rund | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Hårdvarudetaljer

Uppgifterna kommer från en granskning av de fyra LineageOS-avbilderna. De har inte verifierats på någon fysisk enhet.

- **Processor:** MediaTek MT8163, Android 11. Endast 32-bitarsappar för `armeabi-v7a` kan köras.
- **WebView:** `com.android.webview` eller `com.google.android.webview`.
- **Släckt skärm:** I väntan på tester på en fysisk enhet använder profilerna i 1.1 `brightness-zero` som standard. Syftet är att skärmen fortfarande ska kunna väckas med ett tryck. Det är ännu inte bekräftat att skärmen kan väckas med ett tryck. Det är också oklart om `accessibility-lock` låter dig väcka skärmen med ett tryck eller kräver en volymknapp.
- **Pekstyrning:** `goodix-ts.idc` anger inte `touch.wake = 1` på `checkers`, `cronos` och `rook`. Det är inte bekräftat vilken styrenhet för pekskärmen som används i `crown`.
- **Root:** Profilerna i 1.1 körs utan root, så appen har ingen rootåtkomst. Aktivera Androids `AccessibilityService` för fjärrstyrda tryck, skärmbilder och styrning av navigeringsfältet. `/system/bin/adb_root` är endast till för ADB-felsökning.
- **Kontrollpanelens storlek:** `community-cronos-lineageos18.yaml` anger `dashboard_zoom: 85`. Echo Show 8 rymmer vanliga kontrollpaneler vid 100 %. Echo Spot kräver en layout med översikts- eller klockkort.
- **Kameralucka:** På `checkers`, `cronos` och `crown` kan Panel Assistant bara läsa av den fysiska brytaren. Echo Spot saknar tjänst för kameraluckan.
- **Kamera och mikrofon:** Funktionen är obekräftad på alla fyra modellerna.
- **Sensorer på Echo Show 5 och 8 (mätvärden på fysisk hårdvara ej verifierade):** Avbilderna ger tillgång till sensorer för omgivningsljus och närhet (`JSA1214`). I ägarrapporten anges ingen närhetssensor för Echo Show 5 (andra generationen).
- **Sensorer på Echo Spot (mätvärden på fysisk hårdvara ej verifierade):** En ljussensor av typen `OPT3001` och ingen optisk närhetssensor.
- **Knappar och ljud:** Volymknappar, knapp för att stänga av mikrofonen och Androids standardljud.
- **Saknas:** Reläer, Ethernet, PoE, Zigbee och Thread.
