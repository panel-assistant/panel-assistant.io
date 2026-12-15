---
title: Lenovo ThinkSmart View
description: Omistajan ilmoittama kojelautayhteensopivuus ja rajatut testitulokset Lenovo ThinkSmart View -paneelista, jossa on LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tuumaa 1280×800
root: Ei Lenovon alkuperäisessä laiteohjelmistossa (Teams- tai Zoom-versio); omistajan asentama LineageOS 15.1 userdebug tarjoaa root-oikeudet ja verkko-ADB:n
webview_ships_with: 'Vanhentunut AOSP System WebView LineageOS 15.1:ssä (Android 8.1)'
webview_can_reach: 'Chromium 138 on yläraja Android 8.1:ssä (com.android.webview, vain 32-bittinen armeabi-v7a)'
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
requires_custom_os: true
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
        notes: Omistajan mukaan kaikki toimi näytön sammuttamista lukuun ottamatta. Kosketusohjauksen toimivuutta ei varmistettu erikseen.
      - behavior: brightness
        outcome: works
        notes: Himmennys toimi, kun järjestelmäasetusten muokkausoikeus oli myönnetty.
      - behavior: sleep-wake
        outcome: fails
        notes: Generic-profiililla kojelauta näkyi valaistuna vielä kirkkauden nolla-arvolla. Tässä laiteohjelmistossa ei ole taustavalon ohjausta, jolla näytön voisi sammuttaa.
    limitations:
      - Paneelissa on Lenovon oman laiteohjelmiston tilalla yhteisön LineageOS 15.1 (Android 8.1) -laiteohjelmisto ja root-oikeudet. Lukituksen avaaminen ja toisen laiteohjelmiston asentaminen eivät kuulu Panel Assistantin tukeen.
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
        notes: Yhteisöprofiililla paneelia pystyi himmentämään, sen näytön pystyi sammuttamaan kokonaan ja paneelin pystyi herättämään Home Assistantista. Kosketus ei herätä paneelia. Kumpikin äänenvoimakkuuspainike herättää sen.
      - behavior: light
        outcome: untested
        notes: Android ilmoittaa ympäristön valoanturista. Reaktiota todellisiin valaistuksen muutoksiin ei raportoitu.
      - behavior: proximity
        outcome: untested
        notes: Android ilmoittaa lähestymisanturista. Anturin reagoinnista ei raportoitu.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonin toimivuutta tällä laiteohjelmistolla ei ole osoitettu. Profiilissa mikrofoni on poissa käytöstä.
    limitations:
      - Raportti koskee yhden omistajan paneelia ja laiteohjelmiston koontiversiota. Profiili on tuotava itse, eikä sitä valita automaattisesti.
      - Älä aseta paneelille PIN-koodia, kuviota tai salasanaa. Jos jokin näistä on käytössä, näytön sammutustoiminto himmentää näytön ja jättää paneelin hereille.
---

ThinkSmart View -laitteesta myytiin Microsoft Teams- ja Zoom-versioina. Niissä on sama laitteisto ja eri kokousohjelmisto, joten tämä sivu kattaa molemmat. Yksi omistaja ilmoitti, että kojelauta toimi perustasolla ThinkSmart View -laitteessa, johon Lenovon oman laiteohjelmiston tilalle oli asennettu LineageOS 15.1 (Android 8.1). Näytön sammuttamiseen ja paneelin herättämiseen tarvitaan [yhteisöprofiili](/fi/reference/profiles/community/lenovo-thinksmart-view/), joka on tuotava itse. Profiilin sivulla ovat käyttöönoton vaiheet ja kaikki tulosten taustatiedot. Omistajaraporteissa eritellään ohjaustoimintojen ja anturien tulokset. Tulokset perustuvat omistajan testeihin. Paneelia ei tutkittu testipenkissä, eivätkä tulokset osoita, miten Lenovon oma laiteohjelmisto toimii.

## Alkuperäisen laiteohjelmiston rajoitukset

Lenovo ThinkSmart View'n alkuperäinen laiteohjelmisto on lukittu erilliseen kokoussovellukseensa (Teams-versiossa Microsoft Teamsiin ja Zoom-versiossa Zoomiin), eikä se tarjoa tavallista Android-asennusreittiä. Kummankaan version alkuperäistä laiteohjelmistoa ei tueta. Panel Assistant ei tarjoa ohjeita käynnistyslataimen lukituksen avaamiseen, laiteohjelmiston kirjoittamiseen tai vaihtoehtoisen käyttöjärjestelmän asentamiseen. Profiilirevisio `0.4.0` (paneelisovellukselle 1.1.0+) lisää tarkistuksen `ro.lineage.device=starfire`, joten Lenovon alkuperäinen laiteohjelmisto ei koskaan täsmää siihen (linkitetty `0.3.0`-luonnos `main`-haarassa tarkistaa mallin ja laitteen ilman tätä LineageOS-ehtoa).

## Mallit ja piirilevyn tunnisteet

- **Myyntinimet ja mallitunnus:** Lenovo ThinkSmart View (`CD-18781Y`, myyty Microsoft Teams- ja Zoom-versioina).
- **LineageOS:n piirilevytunnisteet:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Analysoitu yhteisön laiteohjelmisto:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Laitteistoviite omistajan valmistelemille laitteille

Seuraavat laitteistotiedot perustuvat yhteisön LineageOS 15.1 -näköistiedoston staattiseen analyysiin ja edellä olevaan yhden omistajan raporttiin. Kohtia, joita omistajaraporteissa ei ole merkitty toimiviksi, ei ole varmennettu oikealla laitteella.

- **Järjestelmäpiiri ja ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux permissive-tilassa), **vain 32-bittinen `armeabi-v7a`-käyttäjätila** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` on tyhjä). 64-bittisiä (`arm64-v8a`) ohjelmatiedostoja ei voi suorittaa.
- **WebView'n ajonaikainen yläraja:** Android 8.1:n järjestelmäkehys sallii vain `com.android.webview`-paketin (`com.google.android.webview` hylätään järjestelmän sallittujen pakettien luettelossa), ja Chromium 138 on yläraja API-tasolla 27.
- **Näyttö, taustavalo ja sammutus:** 8,0 tuuman 1280×800 (`ro.sf.lcd_density=260`) kapasitiivinen Goodix-kosketusnäyttö (`gt9xx-i2c@14`). Kirkkaus käyttää tavallista `Settings.System.screen_brightness` -asetusta (`0`–`255`), kun <span lang="en">**Modify system settings**</span> (järjestelmäasetusten muokkaaminen) on sallittu. Koska Androidin nollakirkkaus jää näkyvästi valaistuksi, todellinen sammutus käyttää `KEYCODE_SLEEP`-näppäintä yhteisöprofiilin `keyevent`-reitin kautta. Kosketus ei herätä laitetta paikallisesti, mutta fyysinen äänenvoimakkuuspainike herättää. Älä määritä lukitusnäytön PIN-koodia, kuviota tai salasanaa.
- **Anturit:** Ympäristön valo-, läheisyys- ja IMU-anturit ovat käytettävissä Androidin `SensorManager`-rajapinnan kautta (`sensors.qcom` ja `/sys/devices/iio:device*`), mutta todellisia mittausarvoja ei ole karakterisoitu omistajaraporteissa.
- **Painikkeet, kamera ja ääni:** Fyysiset painikkeet käyttävät tavallisia näppäinasetteluja (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP:n etukamera fyysisellä liukusulkimella Androidin `Camera2`-rajapinnan kautta; kahden mikrofonin ryhmä fyysisellä mykistyskytkimellä ja 10 W:n kaiutin Androidin tavallisten äänirajapintojen kautta (kameran ja mikrofonin tallennusta ei ole varmennettu yhteisön koontiversiossa).
- **Lämpötila ja virheenkorjaus:** Tavalliset Linuxin lämpötilavyöhykkeet polussa `/sys/class/thermal/thermal_zone*/temp` (celsiusasteen tuhannesosina); LineageOS 15.1 sisältää verkko-ADB:n (`service.adb.tcp.port=5555`), kun omistaja ottaa sen käyttöön kehittäjäasetuksista.
- **Ei käytettävissä:** Asennus alkuperäiseen käyttöjärjestelmään, 64-bittinen (`arm64-v8a`) suoritus, sisäänrakennetut releet sekä Zigbee- tai Thread-radiolaitteisto.
