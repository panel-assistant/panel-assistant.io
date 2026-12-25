---
title: Amazon Echo Show 5 (2. sukupolvi, vain LineageOS-raportti)
description: Yhden omistajan raportti vuoden 2021 Echo Show 5:stä, jossa on LineageOS 18.1. Panel Assistant ei ole varmistanut toimivuutta laitteella. Alkuperäistä Fire OS:ää ei tueta.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 tuumaa 960×480
android: '11'
support: Vain omistajan raportti
root: Alkuperäisessä Fire OS:ssä ei ole root-oikeuksia. Omistajan asentama LineageOS 18.1 userdebug tarjoaa virheenkorjauksen root-oikeuksin
webview_ships_with: 'AOSP System WebView LineageOS 18.1:ssä (Android 11)'
webview_can_reach: 'Ajantasainen Android 11 System WebView (com.android.webview tai com.google.android.webview, vain 32-bittinen armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. sukupolvi, cronos), 5,5 tuumaa 960×480, yksi omistajan raportti LineageOS 18.1:stä'
covers:
  - name: Echo Show 5 (1st generation)
    note: Koodinimi checkers, 5,5 tuuman 960×480-näyttö, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
  - name: Echo Show 8 (1st generation)
    note: Koodinimi crown, 8,0 tuuman 1280×800-näyttö, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
  - name: Echo Spot (1st generation)
    note: Koodinimi rook, pyöreä 2,5 tuuman 480×480-näyttö, vain ympäristön valoa mittaava TI OPT3001 -anturi (ei läheisyysanturia), ei kameran suljinpalvelua, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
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
        notes: Omistajan mukaan sovellus toimi hyvin Generic-profiililla. Raportissa ei kuvata kojelaudan, kosketusohjauksen tai Home Assistant -yhteyden testausta.
    limitations:
      - Raportti koskee yhtä yhteisön LineageOS 18.1 -näköistiedostoa. Panel Assistantille ei ole tuettua asennustapaa alkuperäiseen Fire OS:ään.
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
        notes: Omistajan ilmoittama Androidin taustavalon säätöalue oli 10–255. Home Assistantista tehtävää himmennystä ei raportoitu erikseen.
      - behavior: light
        outcome: untested
        notes: Android ilmoittaa ympäristön valon mittaustulon. Ei ole varmistettu, reagoiko se todellisiin valaistuksen muutoksiin.
      - behavior: proximity
        outcome: untested
        notes: Raportissa ei mainita läheisyysanturia.
      - behavior: leds
        outcome: untested
        notes: Raportissa ei mainita LED-valoja.
      - behavior: relays
        outcome: untested
        notes: Raportissa ei mainita releitä.
    limitations:
      - Omistajan 12. heinäkuuta päivätyt diagnostiikkatiedot osoittivat, että alustava profiili tunnisti laitteen, kun profiili vielä toimitettiin sovelluksen mukana. Versiosta v0.9.5 alkaen luonnoksen on voinut tuoda käsin. Tämä raportti on luonnosta vanhempi.
      - Molemmat raportit ovat samalta omistajalta ja koskevat samaa vuoden 2021 toisen sukupolven laitetta ja samaa LineageOS-näköistiedostoa.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Oletko ostamassa paneelia Home Assistantille? Valitse [paneelioppaasta](/fi/install/supported-panels/) jokin toinen malli.

Jos Echo-laitteesi on [alla olevassa luettelossa](#models) ja siinä on jo LineageOS 18.1, löydät sen asetustiedoston [yhteisöprofiilin oppaasta](/fi/reference/profiles/community/echo-show-5-gen2/). Oppaan ohjeet koskevat vain Echo Show 5:tä (2. sukupolvi).

Kolme muuta mallia edellyttää Panel Assistantin versiota 1.1. Lataa [mallien `checkers` ja `crown` tiedosto](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) tai [mallin `rook` tiedosto](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) ja [tuo se](/fi/reference/profiles/community/).

Echo-laitteen mukana toimitettavaa Fire OS:ää ei tueta. Siinä ei ole käyttökelpoista kehittäjätilaa eikä tavallista tapaa asentaa kolmansien osapuolten Android-sovelluksia. Panel Assistant ei tarjoa ohjeita käynnistyslataimen lukituksen avaamiseen tai Fire OS:n korvaamiseen LineageOS:llä.

<a id="what-has-been-tested"></a>

## Mitä on testattu

[Yksi omistaja kertoi](https://github.com/panel-assistant/android/issues/28) käyttävänsä paneelisovellusta (ha-paneld) Echo Show 5:ssä (2. sukupolvi, `cronos`), jossa on LineageOS 18.1. Projekti ei ole vielä varmistanut tätä laitteella.

Kolmea muuta mallia ei ole testattu oikeilla laitteilla. Kids-versiot eivät kuulu tämän oppaan piiriin. Opas ei myöskään kata uudempia sukupolvia, kuten Echo Show 8:aa (2. sukupolvi) tai Echo Show 5:tä (3. sukupolvi).

<a id="models"></a>

## Mallit

Panel Assistant 1.1:ssä yhteisöprofiilit tarkistavat `ro.product.system.device`-arvon ja LineageOS-koontitunnisteen. Paneelisovelluksen version 1.0 aiemmassa `cronos`-luonnoksessa ei ole LineageOS-tarkistusta.

| Malli                      | `ro.product.system.device` | Näyttö                    | Analysoitu LineageOS-näköistiedosto          |
| -------------------------- | -------------------------- | ------------------------- | -------------------------------------------- |
| Echo Show 5 (1. sukupolvi) | `checkers`                 | 5,5 tuumaa 960×480        | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. sukupolvi) | `cronos`                   | 5,5 tuumaa 960×480        | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. sukupolvi) | `crown`                    | 8,0 tuumaa 1280×800       | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. sukupolvi)   | `rook`                     | Pyöreä 2,5 tuumaa 480×480 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Laitteistotiedot

Nämä tiedot perustuvat neljän LineageOS-näköistiedoston analyysiin. Niitä ei ole tarkistettu oikealla laitteella.

- **Suoritin:** MediaTek MT8163, Android 11. Vain 32-bittiset `armeabi-v7a`-sovellukset toimivat.
- **WebView:** `com.android.webview` tai `com.google.android.webview`.
- **Näytön sammutus:** Version 1.1 profiilit käyttävät oletuksena `brightness-zero`-menetelmää, jotta herätys kosketuksella säilyisi käytettävissä, kunnes laitetesteistä saadaan tuloksia. Herätystä kosketuksella ei ole varmistettu. Ei myöskään tiedetä, herääkö näyttö `accessibility-lock`-lukituksen jälkeen kosketuksella vai tarvitaanko äänenvoimakkuuspainiketta.
- **Kosketus:** Malleissa `checkers`, `cronos` ja `rook` tiedosto `goodix-ts.idc` ei määritä asetusta `touch.wake = 1`. Mallin `crown` kosketusohjainta ei ole vahvistettu.
- **Root-oikeudet:** Version 1.1 profiilit toimivat ilman root-oikeuksia, joten sovelluksella ei ole niitä. Ota Androidin `AccessibilityService` käyttöön etäkosketuksia, kuvakaappauksia ja navigointipalkin ohjausta varten. `/system/bin/adb_root` on tarkoitettu vain ADB-virheenkorjaukseen.
- **Kojelaudan koko:** `community-cronos-lineageos18.yaml` määrittää asetuksen `dashboard_zoom: 85`. Echo Show 8:n näytölle mahtuvat tavalliset kojelaudat 100 prosentin zoomauksella. Echo Spot tarvitsee asettelun, jossa on yhteenveto- tai kellokortti.
- **Kameran suljin:** Malleissa `checkers`, `cronos` ja `crown` Panel Assistant voi vain lukea fyysisen kytkimen tilan. Echo Spotissa ei ole kameran suljinpalvelua.
- **Kamera ja mikrofoni:** Toimivuutta ei ole varmistettu millään neljästä mallista.
- **Echo Show 5:n ja 8:n anturit (lukemia ei ole varmistettu laitteilla):** Näköistiedostojen perusteella käytettävissä ovat ympäristön valo- ja läheisyysanturit (`JSA1214`). Omistajan raportin mukaan Echo Show 5:ssä (2. sukupolvi) ei ole läheisyysanturia.
- **Echo Spotin anturit (lukemia ei ole varmistettu laitteella):** `OPT3001`-valoanturi, ei optista läheisyysanturia.
- **Painikkeet ja ääni:** Äänenvoimakkuuspainikkeet, mikrofonin mykistyspainike ja Androidin tavalliset äänitoiminnot.
- **Laitteista puuttuvat:** Releet, Ethernet, PoE, Zigbee ja Thread.
