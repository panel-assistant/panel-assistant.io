---
title: Amazon Echo Show 5 (2e generatie, alleen eigenaarsrapport over LineageOS)
description: Eén eigenaarsrapport over LineageOS 18.1 op de Echo Show 5 uit 2021. Panel Assistant heeft dit niet op een apparaat geverifieerd en de standaardversie van Fire OS wordt niet ondersteund.
vendor: Amazon
model: Echo Show 5 (2e generatie)
soc: MediaTek MT8163
screen: 5,5 inch 960×480
android: '11'
support: Alleen eigenaarsrapport
root: Geen root op de standaardversie van Fire OS. De door de eigenaar geïnstalleerde LineageOS 18.1 userdebug biedt foutopsporing met root
webview_ships_with: 'AOSP System WebView op LineageOS 18.1 (Android 11)'
webview_can_reach: 'Huidige Android 11 System WebView (com.android.webview of com.google.android.webview, alleen 32-bits armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2e generatie, cronos), 5,5 inch 960×480, één eigenaarsrapport over LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Codenaam checkers, scherm van 5,5 inch 960×480, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
  - name: Echo Show 8 (1st generation)
    note: Codenaam crown, scherm van 8,0 inch 1280×800, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
  - name: Echo Spot (1st generation)
    note: Codenaam rook, rond scherm van 2,5 inch 480×480, TI OPT3001-sensor voor alleen omgevingslicht (geen nabijheidssensor), geen camera-afdekkingsservice, MT8163, alleen firmwareanalyse van LineageOS 18.1 (niet op echte hardware getest)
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
        notes: 'De eigenaar meldde dat de app goed werkte met Generic. Het rapport beschrijft geen test van het dashboard, de aanraakbediening of de verbinding met Home Assistant.'
    limitations:
      - 'Het rapport betreft één LineageOS 18.1-image van de community. Panel Assistant biedt geen ondersteunde installatiemethode voor de standaardversie van Fire OS.'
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
        notes: 'De eigenaar meldde voor de achtergrondverlichting in Android een bereik van 10 tot 255. Of dimmen vanuit Home Assistant werkte, is niet afzonderlijk gemeld.'
      - behavior: light
        outcome: untested
        notes: 'Android meldt een ingang voor omgevingslicht. Er is niet vastgesteld of deze op werkelijke veranderingen in het licht reageert.'
      - behavior: proximity
        outcome: untested
        notes: 'Er is geen nabijheidssensor gemeld.'
      - behavior: leds
        outcome: untested
        notes: 'Er zijn geen leds gemeld.'
      - behavior: relays
        outcome: untested
        notes: 'Er zijn geen relais gemeld.'
    limitations:
      - 'De diagnostiek van de eigenaar van 12 juli liet zien dat het voorlopige profiel overeenkwam toen het nog werd meegeleverd. Sinds v0.9.5 is het concept beschikbaar voor handmatige import. Dit rapport dateert van vóór dat concept.'
      - 'Beide rapporten kwamen van dezelfde eigenaar, hetzelfde exemplaar van de tweede generatie uit 2021 en dezelfde LineageOS-image.'
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wil je een paneel kopen voor Home Assistant? Kies dan een ander paneel uit de [panelengids](/nl/install/supported-panels/).

Staat je Echo [hieronder vermeld](#models) en draait hij al op LineageOS 18.1? Ga dan naar de [handleiding voor het communityprofiel](/nl/reference/profiles/community/echo-show-5-gen2/) voor het instellingenbestand. De stappen in de handleiding gelden alleen voor de Echo Show 5 (2e generatie).

Voor de andere drie modellen heb je Panel Assistant 1.1 nodig. Download het [bestand voor `checkers` en `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) of het [bestand voor `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) en [importeer het](/nl/reference/profiles/community/).

Fire OS, de software die standaard op een Echo staat, wordt niet ondersteund. Het heeft geen bruikbare ontwikkelaarsmodus en biedt geen normale manier om Android-apps van derden te installeren. Panel Assistant biedt geen instructies om de bootloader te ontgrendelen of Fire OS te vervangen door LineageOS.

<a id="what-has-been-tested"></a>

## Wat is er getest?

[Eén eigenaar meldde](https://github.com/panel-assistant/android/issues/28) dat de paneelapp (ha-paneld) draaide op een Echo Show 5 (2e generatie, `cronos`) met LineageOS 18.1. Het project heeft dit nog niet op een apparaat bevestigd.

De andere drie modellen zijn niet op echte hardware getest. Kids-uitvoeringen vallen hier niet onder. Dat geldt ook voor nieuwere generaties, zoals de Echo Show 8 (2e generatie) of de Echo Show 5 (3e generatie).

<a id="models"></a>

## Modellen

In Panel Assistant 1.1 controleren de communityprofielen `ro.product.system.device` en de identiteit van de LineageOS-build. Het eerdere conceptprofiel voor `cronos` voor versie 1.0 van de paneelapp controleert niet op LineageOS.

| Model                      | `ro.product.system.device` | Scherm                 | Geanalyseerde LineageOS-image                |
| -------------------------- | -------------------------- | ---------------------- | -------------------------------------------- |
| Echo Show 5 (1e generatie) | `checkers`                 | 5,5 inch 960×480       | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2e generatie) | `cronos`                   | 5,5 inch 960×480       | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1e generatie) | `crown`                    | 8,0 inch 1280×800      | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1e generatie)   | `rook`                     | 2,5 inch 480×480, rond | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Hardwaregegevens

Deze gegevens komen uit de analyse van de vier LineageOS-images. Ze zijn niet op een echt apparaat gecontroleerd.

- **Processor:** MediaTek MT8163, Android 11. Alleen 32-bits `armeabi-v7a`-apps werken.
- **WebView:** `com.android.webview` of `com.google.android.webview`.
- **Scherm uitschakelen:** De profielen in 1.1 gebruiken standaard `brightness-zero` om wekken door aanraking mogelijk te houden in afwachting van tests op echte hardware. Het is nog niet aangetoond dat wekken door aanraking werkt. Ook is nog niet duidelijk of je bij `accessibility-lock` het apparaat met een aanraking kunt wekken of daarvoor een volumeknop nodig hebt.
- **Aanraakbediening:** Op `checkers`, `cronos` en `rook` bevat `goodix-ts.idc` geen instelling `touch.wake = 1`. De aanraakcontroller van `crown` is niet bevestigd.
- **Root:** De profielen in 1.1 werken zonder root, dus de app heeft geen roottoegang. Schakel `AccessibilityService` van Android in om op afstand te tikken, schermafbeeldingen te maken en de navigatiebalk te bedienen. `/system/bin/adb_root` is alleen bedoeld voor ADB-foutopsporing.
- **Dashboardgrootte:** `community-cronos-lineageos18.yaml` stelt `dashboard_zoom: 85` in. Standaarddashboards passen op 100% op de Echo Show 8. De Echo Spot vereist een indeling met een overzichts- of klokkaart.
- **Camera-afdekking:** Op `checkers`, `cronos` en `crown` kan Panel Assistant de fysieke schakelaar alleen uitlezen. De Echo Spot heeft geen camera-afdekkingsservice.
- **Camera en microfoon:** De werking is op geen van de vier modellen aangetoond.
- **Sensoren van de Echo Show 5 en 8 (metingen op echte apparaten niet geverifieerd):** De images bieden toegang tot omgevingslicht en nabijheid (`JSA1214`). Het eigenaarsrapport vermeldt geen nabijheidssensor op de Echo Show 5 (2e generatie).
- **Sensoren van de Echo Spot (metingen op een echt apparaat niet geverifieerd):** Een `OPT3001`-lichtsensor en geen optische nabijheidssensor.
- **Knoppen en audio:** Volumetoetsen, een knop om de microfoon te dempen en standaardaudio van Android.
- **Niet aanwezig:** Relais, Ethernet, PoE, Zigbee en Thread.
