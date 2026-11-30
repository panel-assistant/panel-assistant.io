---
title: Lenovo ThinkSmart View
description: Door een eigenaar gemelde dashboardcompatibiliteit en afgebakende testresultaten voor de Lenovo ThinkSmart View met LineageOS 8.1.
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
        notes: De eigenaar meldde dat alles werkte, behalve het uitschakelen van het scherm. Bediening via aanraking is niet afzonderlijk vastgesteld.
      - behavior: brightness
        outcome: works
        notes: Dimmen werkte nadat de machtiging Systeeminstellingen wijzigen was verleend.
      - behavior: sleep-wake
        outcome: fails
        notes: Met het profiel Generic bleef het dashboard zichtbaar verlicht bij helderheid nul. Deze firmware heeft geen regeling voor de achtergrondverlichting waarmee het scherm kan worden uitgeschakeld.
    limitations:
      - Het paneel draait een communityversie van LineageOS 8.1 met roottoegang in plaats van de Lenovo-firmware. Ontgrendelen en opnieuw flashen vallen buiten de ondersteuning van Panel Assistant.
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
        notes: Met het communityprofiel kon Home Assistant het paneel dimmen, het scherm volledig uitschakelen en het daarna weer wekken. Aanraken wekt het paneel niet. Met elk van de twee volumeknoppen kan het paneel worden gewekt.
      - behavior: light
        outcome: untested
        notes: Android meldt een omgevingslichtsensor. De eigenaar heeft niet gemeld of de sensor op echte lichtveranderingen reageerde.
      - behavior: proximity
        outcome: untested
        notes: Android meldt een nabijheidssensor. Er is geen respons gemeld.
      - behavior: microphone
        outcome: untested
        notes: De werking is op deze firmware niet aangetoond. Het profiel laat de microfoon uitgeschakeld.
    limitations:
      - De resultaten gelden voor het paneel en de firmwarebuild van één eigenaar. Het profiel moet worden geïmporteerd en wordt niet automatisch geselecteerd.
      - Stel geen pincode, patroon of wachtwoord in op het paneel. Als het paneel is beveiligd, dimt de functie voor het uitschakelen van het scherm het paneel en gaat het niet in slaapstand.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

De ThinkSmart View werd verkocht in Microsoft Teams- en Zoom-uitvoeringen. Beide hebben dezelfde hardware met verschillende vergadersoftware en vallen onder deze pagina. Eén eigenaar meldde dat het dashboard in de basis werkt op een ThinkSmart View waarop LineageOS 8.1 is geflasht. Om het scherm uit te schakelen en het paneel weer te wekken, moet je het [communityprofiel](/nl/reference/profiles/community/lenovo-thinksmart-view/) importeren. Op die pagina staan de activeringsstappen en de volledige testgegevens. De eigenaarsrapporten vermelden afzonderlijke resultaten voor de bediening en sensoren. Deze resultaten zijn beperkt tot de gemelde tests, zonder onafhankelijke hardware-inspectie of conclusies over de firmware van Lenovo zelf.
