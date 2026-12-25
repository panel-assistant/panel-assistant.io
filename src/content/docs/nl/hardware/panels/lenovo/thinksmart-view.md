---
title: Lenovo ThinkSmart View
description: Wat volgens één eigenaar werkt op een Lenovo ThinkSmart View met LineageOS 15.1 (Android 8.1) en wat de hardwarekenmerken zijn.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 inch 1280×800
android: '8.1'
support: Getest door de community
root: Geen roottoegang met de standaardfirmware van Lenovo (Teams- of Zoom-uitvoering). LineageOS 15.1 userdebug, geïnstalleerd door de eigenaar, biedt roottoegang en ADB via het netwerk
webview_ships_with: 'Verouderde AOSP System WebView op LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Chromium 138 als bovengrens op Android 8.1 (com.android.webview, alleen 32-bits armeabi-v7a)'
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
        notes: De eigenaar meldde dat alles werkte, behalve het uitschakelen van het scherm. Bediening via aanraking is niet afzonderlijk vastgesteld.
      - behavior: brightness
        outcome: works
        notes: Dimmen werkte nadat de machtiging Systeeminstellingen wijzigen was verleend.
      - behavior: sleep-wake
        outcome: fails
        notes: Met het profiel Generic bleef het dashboard zichtbaar verlicht bij helderheid nul. Deze firmware heeft geen regeling voor de achtergrondverlichting waarmee het scherm kan worden uitgeschakeld.
    limitations:
      - Het paneel draait een communityversie van LineageOS 15.1 (Android 8.1) met roottoegang in plaats van de Lenovo-firmware. Ontgrendelen en opnieuw flashen vallen buiten de ondersteuning van Panel Assistant.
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
        notes: De werking is op deze firmware niet aangetoond. Het profiel vermeldt geen microfoon. Daarom biedt de paneelapp vanaf versie 1.0 de spraakassistent alleen aan als Android een ingebouwde microfoon meldt. Voordat de app gaat luisteren, controleert hij of de microfoon geluid opvangt.
    limitations:
      - De resultaten gelden voor het paneel en de firmwarebuild van één eigenaar. Het profiel moet worden geïmporteerd en wordt niet automatisch geselecteerd.
      - Stel geen pincode, patroon of wachtwoord in op het paneel. Als het paneel is beveiligd, dimt het scherm bij het uitschakelen en gaat het paneel niet in de slaapstand.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Voordat je Panel Assistant kunt gebruiken, moet je de software van Lenovo vervangen door LineageOS 15.1 (Android 8.1). De standaardfirmware wordt op zowel de Teams- als de Zoom-uitvoering niet ondersteund. Panel Assistant biedt geen instructies voor het ontgrendelen of opnieuw flashen van het paneel.

[Eén eigenaar meldt](https://github.com/panel-assistant/android/issues/130) dat de basisfuncties van het dashboard werken op LineageOS 15.1.

1. Stel geen pincode, patroon of wachtwoord in. Anders dimt het paneel alleen wanneer het scherm uit zou moeten gaan.
2. Geef de paneelapp de [machtiging **Systeeminstellingen wijzigen**](/nl/home-assistant/repairs/#panel-permissions) zodat de app het scherm kan dimmen.
3. [Importeer en activeer het communityprofiel](/nl/reference/profiles/community/lenovo-thinksmart-view/#first-activation) zodat het scherm volledig uit kan. Als je alleen de helderheid op nul zet, blijft het scherm verlicht.
4. Zet **Scherm** uit of aan vanuit Home Assistant. Aanraken wekt het paneel niet. Je kunt het wel wekken met een van de twee volumeknoppen.

<a id="community-profile-version"></a>

## Versie van het communityprofiel

Het communityprofiel heeft revisie `0.4.1`. Hiervoor heb je paneelapp 1.1.0-rc1 of nieuwer nodig. Het profiel komt alleen overeen met LineageOS-builds die `ro.lineage.device=starfire` melden.

Voer `adb shell getprop ro.lineage.device` uit om je eigen build te controleren.

De eerdere revisie `0.3.0` controleert niet op LineageOS. Als je die hebt geïmporteerd, blijft die na een app-update actief totdat je het nieuwere bestand importeert en activeert.

<a id="stock-firmware-limits"></a>

## Beperkingen van de standaardfirmware

Met de standaardfirmware kun je alleen de bijbehorende vergaderapp gebruiken (Microsoft Teams op de Teams-uitvoering of Zoom op de Zoom-uitvoering). Je kunt Android-apps niet op de gebruikelijke manier installeren.

<a id="hardware-details"></a>

## Hardwaregegevens

Deze gegevens komen uit de bovenstaande meldingen van de eigenaar en uit onderzoek van de LineageOS-image `lenovo-thinksmart-view-lineage-15.1-20240531`. Alles wat in die meldingen niet als werkend is aangemerkt, is ongeverifieerd.

- **Model:** `CD-18781Y`. De Teams- en Zoom-uitvoeringen hebben dezelfde hardware.
- **Processor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Alleen 32-bits `armeabi-v7a`-apps kunnen erop draaien.
- **WebView:** Android 8.1 (API 27) accepteert alleen `com.android.webview`, tot en met Chromium 138.
- **Scherm:** Capacitief aanraakscherm van 8,0 inch met een resolutie van 1280×800. Het profiel schakelt het uit met `KEYCODE_SLEEP`.
- **Sensoren:** Omgevingslicht, nabijheid en beweging van het paneel zelf. Geen enkele melding van een eigenaar bevestigt actuele meetwaarden.
- **Camera:** Frontcamera van 5 MP met een schuifje om de lens af te dekken.
- **Audio:** Twee microfoons met een fysieke dempschakelaar en een luidspreker van 10 W. Geen enkele melding van een eigenaar bevestigt dat de camera of de microfoons werken.
- **Niet beschikbaar:** Ingebouwde relais en Zigbee- of Thread-radio's.
