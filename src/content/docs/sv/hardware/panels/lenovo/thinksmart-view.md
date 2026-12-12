---
title: Lenovo ThinkSmart View
description: Ägarrapporter om kompatibilitet med kontrollpanelen och avgränsade testresultat för Lenovo ThinkSmart View med LineageOS 8.1.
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
        notes: Ägaren uppgav att allt fungerade utom att stänga av skärmen. Det fastställdes inte separat om pekstyrningen fungerade.
      - behavior: brightness
        outcome: works
        notes: Det gick att dimma skärmen efter att behörigheten att ändra systeminställningar hade beviljats.
      - behavior: sleep-wake
        outcome: fails
        notes: Med Generic lyste skärmen fortfarande och visade kontrollpanelen när ljusstyrkan var noll. Den här firmwaren saknar styrning av bakgrundsbelysningen för att stänga av skärmen.
    limitations:
      - Panelen kör en LineageOS 8.1-avbild från gemenskapen med rootåtkomst i stället för Lenovos egen firmware. Panel Assistant omfattar inte upplåsning av enheten eller installation av annan firmware.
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
---

ThinkSmart View såldes i versioner för Microsoft Teams och Zoom. Båda har samma hårdvara men olika mötesprogram och omfattas därför av den här sidan. En ägare rapporterade grundläggande kompatibilitet med kontrollpanelen på en ThinkSmart View där Lenovos egen firmware hade ersatts med LineageOS 8.1. För att stänga av skärmen och väcka panelen behövs [profilen från gemenskapen](/sv/reference/profiles/community/lenovo-thinksmart-view/), som måste importeras manuellt. Profilsidan innehåller aktiveringsstegen och det fullständiga underlaget. Ägarrapporterna redovisar separata resultat för styrfunktioner och sensorer. De bygger på ägarens tester. Panelen undersöktes inte på provbänk, och resultaten visar inte hur Lenovos egen firmware fungerar.
