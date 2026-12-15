---
title: Amazon Echo Show 5 (2. sukupolvi, vain LineageOS-raportti)
description: Yhden omistajan raportti vuoden 2021 Echo Show 5:stä, jossa on LineageOS 18.1. Panel Assistant ei ole varmistanut toimivuutta laitteella. Alkuperäistä Fire OS:ää ei tueta.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 tuumaa 960×480
android: '11'
support: Vain omistajan raportti
root: Ei alkuperäisessä Fire OS:ssä; omistajan asentama LineageOS 18.1 userdebug tarjoaa virheenkorjauksen root-oikeuksin
webview_ships_with: 'AOSP System WebView LineageOS 18.1:ssä (Android 11)'
webview_can_reach: 'Ajantasainen Android 11 System WebView (com.android.webview tai com.google.android.webview, vain 32-bittinen armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. sukupolvi, cronos), 5,5 tuumaa 960×480, yksi omistajan raportti LineageOS 18.1:stä'
covers:
  - name: Echo Show 5 (1. sukupolvi)
    note: Koodinimi checkers, 5,5 tuuman 960×480-näyttö, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
  - name: Echo Show 8 (1. sukupolvi)
    note: Koodinimi crown, 8,0 tuuman 1280×800-näyttö, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
  - name: Echo Spot (1. sukupolvi)
    note: Koodinimi rook, pyöreä 2,5 tuuman 480×480-näyttö, ei kameran suljinpalvelua, MT8163, vain LineageOS 18.1 -laiteohjelmiston analyysi (ei testattu oikealla laitteella)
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
        notes: Android ilmoittaa ympäristön valoanturin tulon. Ei ole varmistettu, reagoiko se todellisiin valaistuksen muutoksiin.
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
      - Omistajan 12. heinäkuuta lähettämät diagnostiikkatiedot osoittivat, että alustava profiili tunnisti laitteen, kun profiili vielä toimitettiin sovelluksen mukana. Versiosta v0.9.5 alkaen luonnoksen on voinut tuoda käsin. Tämä raportti on luonnosta vanhempi.
      - Molemmat raportit ovat samalta omistajalta ja koskevat samaa vuoden 2021 toisen sukupolven laitetta ja samaa LineageOS-näköistiedostoa.
---

Yksi omistaja kertoi ha-paneldin toimivan Echo Show 5:ssä (2. sukupolvi, 2021, `cronos`), jossa on LineageOS 18.1. Projekti ei ole vielä varmistanut tätä laitteella. Alkuperäistä Fire OS:ää ei tueta. Yhteisön LineageOS 18.1 -näköistiedostojen staattinen analyysi dokumentoi myös samaan MediaTek MT8163 -perheeseen kuuluvat mallit (`checkers`, `crown` ja `rook`, lueteltu yllä), joita ei ole testattu oikeilla laitteilla; Kids-versiot ja uudemmat sukupolvet (kuten Echo Show 8 Gen 2 tai Echo Show 5 Gen 3) eivät kuulu tuen piiriin.

Suosittelemme valitsemaan toisen paneelin Home Assistant -kojelaudaksi. Jos sinulla on jo jokin näistä MT8163 Echo -malleista, jossa on LineageOS 18.1, [yhteisöprofiili ja osto-opas](/fi/reference/profiles/community/echo-show-5-gen2/) kertovat omistajan havainnoista, profiililuonnosten rajoituksista ja paremmin tuetuista vaihtoehdoista.

## Alkuperäisen laiteohjelmiston rajoitukset

Echo Show- ja Echo Spot -laitteiden alkuperäinen Amazon Fire OS ei tarjoa käyttökelpoista kehittäjätilaa eikä tavallista kolmansien osapuolten Android-sovellusten asennusreittiä, joten alkuperäistä laiteohjelmistoa ei tueta. Panel Assistant ei tarjoa ohjeita käynnistyslataimen lukituksen avaamiseen, laiteohjelmiston kirjoittamiseen tai vaihtoehtoisen käyttöjärjestelmän asentamiseen. Versiossa 1.1.0+ vain tuomalla saatavat yhteisöprofiilit edellyttävät omistajan asentamaa LineageOS 18.1 -versiota (`ro.product.system.device` on `checkers`, `cronos`, `crown` tai `rook`, ja sen rinnalla on LineageOS-koontitunniste), joten alkuperäinen Fire OS ei koskaan täsmää niihin (aiempi 1.0:n `cronos`-luonnos `main`-haarassa on ajalta ennen näitä LineageOS-tarkistuksia).

## Mallit ja piirilevyn tunnisteet

- **Echo Show 5 (1. sukupolvi):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 tuumaa 960×480 vaakasuunnassa (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. sukupolvi):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 tuumaa 960×480 vaakasuunnassa (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. sukupolvi):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 tuumaa 1280×800 vaakasuunnassa (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. sukupolvi):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, pyöreä 2,5 tuuman 480×480-näyttö (`amazon-rook-lineage-18.1-rook-v0.3`). Koodinimi `rook` tarkoittaa 1. sukupolven Echo Spotia eikä kata Echo Show 8:aa (2. sukupolvi).

## Laitteistoviite omistajan valmistelemille laitteille

Seuraavat laitteistotiedot perustuvat neljän yhteisön LineageOS 18.1 -näköistiedoston staattiseen analyysiin, eikä niitä ole varmennettu fyysisellä testilaitteella.

- **Järjestelmäpiiri ja ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux permissive-tilassa), **vain 32-bittinen `armeabi-v7a`-käyttäjätila** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` on tyhjä). 64-bittisiä (`arm64-v8a`) ohjelmatiedostoja ei voi suorittaa. Android 11:n järjestelmäkehys sallii sekä `com.android.webview`- että `com.google.android.webview`-paketin (`armeabi-v7a`).
- **Näytön taustavalo ja sammutus:** Kirkkaus käyttää tavallista `Settings.System.screen_brightness` -asetusta (`0`–`255`) liitännän `mediatek,lcd-backlight` kautta. Koska `mediatek,lcd-backlight` käyttää MediaTekin LED-luokkaa Linuxin taustavalon `bl_power`-solmun sijaan, version 1.1.0+ yhteisöprofiilit käyttävät `KEYCODE_SLEEP`-näppäintä nimetyn näppäimen `keyevent`-sammutusreitin kautta eivätkä `bl_power`-solmua (aiempi 1.0:n `cronos`-luonnos `main`-haarassa käyttää yhä `brightness-zero`-reittiä). Älä määritä lukitusnäytön PIN-koodia, kuviota tai salasanaa. Muutoin keyevent-reitti kieltäytyy lepotilasta ja himmentää näkyvään vähimmäiskirkkauteen.
- **Kameran yksityisyyssuljin (vain luku):** Malleissa `checkers`, `cronos` ja `crown` `EchoParts` hallitsee fyysistä kytkintä `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant vain lukee fyysisen sulkimen kytkintä eikä koskaan varaa sitä yksinoikeudella tai kirjoita siihen. Echo Spotissa (`rook`) ei ole `EchoParts`-kamerasuljinpalvelua.
- **Anturit:** Ympäristön valo- ja läheisyysanturit ovat käytettävissä Androidin `SensorManager`-rajapinnan kautta (`mediatek,als_ps`, I2C `0x44`); todellisia mittausarvoja ei ole vielä karakterisoitu.
- **Painikkeet, ääni ja lämpötila:** Äänenvoimakkuuspainikkeet ja fyysinen mikrofonin mykistyspainike liitäntöjen `gpio-keys` / `mute-gpio` kautta; tavalliset Androidin `AudioRecord` / `AudioTrack` (`amazon_wrapper`, `cronos`-mallissa TI TAS5805M -kaiutinvahvistin); tavalliset MediaTekin lämpötilavyöhykkeet polussa `/sys/class/thermal/thermal_zone*/temp` (celsiusasteen tuhannesosina); tavallinen LineageOS 18.1:n virheenkorjaus root-oikeuksin (`/system/bin/adb_root`), kun omistaja ottaa sen käyttöön kehittäjäasetuksista.
- **Ei käytettävissä:** Asennus alkuperäiseen Fire OS:ään, 64-bittinen (`arm64-v8a`) suoritus, sisäänrakennetut releet, Ethernet/PoE tai Zigbee/Thread-radiolaitteisto.
