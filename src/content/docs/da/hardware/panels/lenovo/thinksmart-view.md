---
title: Lenovo ThinkSmart View
description: En ejers erfaringer med betjeningspanelet i Home Assistant og resultater fra afgrænsede test af Lenovo ThinkSmart View med LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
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
        notes: Ejeren rapporterede, at alt virkede bortset fra at slukke skærmen. Betjening med tryk på skærmen blev ikke verificeret særskilt.
      - behavior: brightness
        outcome: works
        notes: Dæmpning virkede, efter at ejeren gav tilladelse til at ændre systemindstillinger.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic lyste betjeningspanelet stadig synligt ved lysstyrke nul. Denne firmware har ingen styring af bagbelysningen til at slukke skærmen.
    limitations:
      - Enheden kører et LineageOS 8.1-systemimage fra fællesskabet med rootadgang, ikke Lenovos egen firmware. Panel Assistant dækker ikke oplåsning eller installation af ny firmware.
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
        notes: Med fællesskabets profil kunne Home Assistant dæmpe panelet, slukke skærmen helt og vække panelet igen. Et tryk på skærmen vækker ikke panelet. Hver af de to lydstyrkeknapper kan vække panelet.
      - behavior: light
        outcome: untested
        notes: Android rapporterer en sensor til omgivelseslys. Der er ingen rapport om, hvorvidt den reagerer på faktiske ændringer i lyset.
      - behavior: proximity
        outcome: untested
        notes: Android rapporterer en nærhedssensor. Der er ingen rapport om, hvorvidt den reagerer.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonen er ikke verificeret på denne firmware og er slået fra i profilen.
    limitations:
      - Rapporten dækker én ejers panel og firmwarebuild. Profilen kan kun tilføjes ved import og vælges ikke automatisk.
      - Angiv ingen PIN-kode, intet mønster og ingen adgangskode til skærmlås på panelet. Hvis panelet er sikret med PIN-kode, mønster eller adgangskode, sænker funktionen til at slukke skærmen lysstyrken i stedet for at sætte panelet i dvale.
---

ThinkSmart View blev solgt i udgaver til Microsoft Teams og Zoom. De har samme hardware, men forskellig mødesoftware, så denne side dækker begge. Én ejer rapporterer, at de grundlæggende funktioner i Home Assistants betjeningspanel virker på en ThinkSmart View, hvor den oprindelige firmware er erstattet med LineageOS 8.1. For at slukke skærmen og vække panelet igen skal du importere [fællesskabets profil](/da/reference/profiles/community/lenovo-thinksmart-view/). På profilens side kan du se, hvordan du aktiverer den, og læse hele dokumentationen for resultaterne. Ejerrapporterne angiver resultater for hver enkelt betjeningsfunktion og sensor. Det er ikke en undersøgelse på testbænk, og rapporterne siger ikke noget om Lenovos egen firmware.
