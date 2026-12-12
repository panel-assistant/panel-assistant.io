---
title: Amazon Echo Show 5 (andra generationen, endast ägarrapport om LineageOS)
description: En ägarrapport om LineageOS 18.1 på Echo Show 5 från 2021. Panel Assistant har inte bekräftat uppgifterna på någon enhet, och Fire OS i originalutförande stöds inte.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Endast ägarrapport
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
---

En ägare rapporterade att ha-paneld kördes på en Echo Show 5 (andra generationen, 2021, `cronos`) med LineageOS 18.1. Projektet har ännu inte bekräftat detta på någon enhet. Fire OS i originalutförande stöds inte, och rapporten ger inget underlag för Kids-utgåvan eller någon annan Echo Show-modell.

Vi rekommenderar en annan panel för en Home Assistant-kontrollpanel. Om du redan äger den här Echo-modellen beskriver [gemenskapsprofilen och köpguiden](/sv/reference/profiles/community/echo-show-5-gen2/) vad ägaren rapporterade, profilutkastets begränsningar och alternativ med bättre stöd.
