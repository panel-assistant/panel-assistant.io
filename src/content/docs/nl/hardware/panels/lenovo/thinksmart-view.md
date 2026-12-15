---
title: Lenovo ThinkSmart View
description: Door een eigenaar gemelde dashboardcompatibiliteit en afgebakende testresultaten voor de Lenovo ThinkSmart View met LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 inch 1280×800
android: '8.1'
support: Community-tested
root: Geen op Lenovo-standaardfirmware (Teams- of Zoom-uitvoering); door de eigenaar geïnstalleerde LineageOS 15.1 userdebug biedt root en netwerk-ADB
webview_ships_with: Verouderde AOSP System WebView op LineageOS 15.1 (Android 8.1)
webview_can_reach: Chromium 138 als bovengrens op Android 8.1 (com.android.webview, alleen 32-bits armeabi-v7a)
requires_custom_os: true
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
        notes: De werking is op deze firmware niet aangetoond. Het profiel laat de microfoon uitgeschakeld.
    limitations:
      - De resultaten gelden voor het paneel en de firmwarebuild van één eigenaar. Het profiel moet worden geïmporteerd en wordt niet automatisch geselecteerd.
      - Stel geen pincode, patroon of wachtwoord in op het paneel. Als het paneel is beveiligd, dimt de functie voor het uitschakelen van het scherm het paneel en gaat het niet in slaapstand.
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

De ThinkSmart View werd verkocht in Microsoft Teams- en Zoom-uitvoeringen. Beide hebben dezelfde hardware met verschillende vergadersoftware en vallen onder deze pagina. Eén eigenaar meldde dat het dashboard in de basis werkt op een ThinkSmart View waarop LineageOS 15.1 (Android 8.1) is geflasht. Om het scherm uit te schakelen en het paneel weer te wekken, moet je het [communityprofiel](/nl/reference/profiles/community/lenovo-thinksmart-view/) importeren. Op die pagina staan de activeringsstappen en de volledige testgegevens. De eigenaarsrapporten vermelden afzonderlijke resultaten voor de bediening en sensoren. Deze resultaten zijn beperkt tot de gemelde tests, zonder onafhankelijke hardware-inspectie of conclusies over de firmware van Lenovo zelf.

## Beperkingen van de standaardfirmware

De standaardfirmware van de Lenovo ThinkSmart View is vergrendeld op de eigen vergaderclient (Microsoft Teams op de Teams-uitvoering of Zoom op de Zoom-uitvoering) en biedt geen normale Android-installatieroute. De standaardfirmware wordt op beide uitvoeringen niet ondersteund. Panel Assistant biedt geen instructies voor het ontgrendelen van de bootloader, flashen of installeren van een aangepast besturingssysteem. Profielrevisie `0.4.0` (voor paneelapp 1.1.0+) voegt de voorwaarde `ro.lineage.device=starfire` toe, zodat Lenovo-standaardfirmware nooit overeenkomt (het gekoppelde concept `0.3.0` op `main` vergelijkt model en apparaat zonder die LineageOS-voorwaarde).

## Modellen en bordidentiteit

- **Verkoopnamen en model-ID:** Lenovo ThinkSmart View (`CD-18781Y`, verkocht in Microsoft Teams- en Zoom-uitvoeringen).
- **LineageOS-bordidentiteit:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Geanalyseerde communityfirmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Hardwarereferentie voor door de eigenaar ingerichte apparaten

De onderstaande hardwaregegevens komen uit statische analyse van de LineageOS 15.1-image van de community, naast het bovenstaande rapport van één eigenaar. Onderdelen die in de eigenaarsrapporten niet als werkend zijn aangemerkt, zijn niet op echte hardware geverifieerd.

- **SoC en ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, permissieve SELinux-modus), **uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` is leeg). 64-bits uitvoerbare bestanden (`arm64-v8a`) kunnen niet draaien.
- **Bovengrens van WebView:** De frameworkconfiguratie van Android 8.1 staat alleen `com.android.webview` toe (`com.google.android.webview` wordt door de systeemlijst geweigerd), met Chromium 138 als bovengrens op API 27.
- **Scherm, achtergrondverlichting en uitschakelen:** 8,0-inch 1280×800 (`ro.sf.lcd_density=260`) capacitief aanraakscherm van Goodix (`gt9xx-i2c@14`). Helderheid gebruikt de standaardinstelling `Settings.System.screen_brightness` (`0`–`255`) met **Systeeminstellingen wijzigen**. Omdat Android-helderheid nul zichtbaar verlicht blijft, gebruikt echt uitschakelen `KEYCODE_SLEEP` via de `keyevent`-route van het communityprofiel. Aanraken wekt het paneel niet lokaal; een fysieke volumeknop wel. Stel geen pincode, patroon of wachtwoord voor schermvergrendeling in.
- **Sensoren:** Omgevingslicht-, nabijheids- en IMU-sensoren worden aangeboden via Android `SensorManager` (`sensors.qcom` en `/sys/devices/iio:device*`), maar de eigenaarsrapporten beschrijven geen metingen in gebruik.
- **Knoppen, camera en audio:** Fysieke knoppen gebruiken standaardtoetstoewijzingen (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP-frontcamera met fysieke schuifafdekking via Android `Camera2`; twee microfoons met hardwarematige dempschakelaar en een luidspreker van 10 W via standaard-Android-audio-API's (camera- en microfoonopnamen zijn nog niet geverifieerd op de communityversie).
- **Temperatuur en foutopsporing:** Standaard-Linux-temperatuurzones op `/sys/class/thermal/thermal_zone*/temp` (milligraden Celsius); LineageOS 15.1 bevat netwerk-ADB (`service.adb.tcp.port=5555`) wanneer de eigenaar dit inschakelt in Ontwikkelaarsopties.
- **Niet beschikbaar:** Installatie op het standaardbesturingssysteem, 64-bits uitvoering (`arm64-v8a`), ingebouwde relais en Zigbee- of Thread-radiohardware.
