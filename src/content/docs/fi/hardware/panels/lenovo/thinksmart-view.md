---
title: Lenovo ThinkSmart View
description: Lenovo ThinkSmart View -paneelin laitteistotiedot ja yhden omistajan kokemukset sen toiminnasta LineageOS 15.1:ssä (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 tuumaa 1280×800
android: '8.1'
support: Yhteisön testaama
root: Ei Lenovon alkuperäisessä laiteohjelmistossa (Teams- tai Zoom-versio). Omistajan asentama LineageOS 15.1 userdebug tarjoaa root-oikeudet ja verkko-ADB:n.
webview_ships_with: 'Vanhentunut AOSP System WebView LineageOS 15.1:ssä (Android 8.1)'
webview_can_reach: 'Chromium 138 on yläraja Android 8.1:ssä (com.android.webview, vain 32-bittinen armeabi-v7a)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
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
        notes: Generic-profiililla kojelauta jäi valaistuksi, vaikka kirkkaus säädettiin nollaan. Tässä laiteohjelmistossa ei ole taustavalon ohjausta, jolla näytön voisi sammuttaa.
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
        notes: Yhteisöprofiilin avulla Home Assistantista pystyi himmentämään paneelia, sammuttamaan näytön kokonaan ja herättämään paneelin uudelleen. Kosketus ei herätä paneelia. Kumpikin äänenvoimakkuuspainike herättää sen.
      - behavior: light
        outcome: untested
        notes: Android ilmoittaa ympäristön valoa mittaavasta anturista. Reaktiota todellisiin valaistuksen muutoksiin ei raportoitu.
      - behavior: proximity
        outcome: untested
        notes: Android ilmoittaa lähestymisanturista. Anturin reagoinnista ei raportoitu.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonin toimivuutta tällä laiteohjelmistolla ei ole osoitettu. Profiilissa ei ole määritetty mikrofonia, joten paneelisovelluksen versio 1.0 ja sitä uudemmat versiot tarjoavat ääniavustajan vain, jos Android ilmoittaa sisäänrakennetusta mikrofonista. Sovellus tarkistaa ennen kuuntelua, että mikrofoni vastaanottaa ääntä.
    limitations:
      - Raportti koskee yhden omistajan paneelia ja laiteohjelmiston koontiversiota. Profiili on tuotava itse, eikä sitä valita automaattisesti.
      - Älä aseta paneelille PIN-koodia, kuviota tai salasanaa. Jos jokin näistä on käytössä, näytön sammutustoiminto himmentää näytön ja jättää paneelin hereille.
---

Ennen kuin voit käyttää Panel Assistantia, Lenovon ohjelmisto on korvattava LineageOS 15.1:llä (Android 8.1). Alkuperäistä laiteohjelmistoa ei tueta Teams- eikä Zoom-versiossa. Panel Assistant ei tarjoa ohjeita lukituksen avaamiseen tai laiteohjelmiston uudelleenasennukseen.

[Yhden omistajan mukaan](https://github.com/panel-assistant/android/issues/130) kojelaudan peruskäyttö toimii LineageOS 15.1:ssä.

1. Älä aseta PIN-koodia, kuviota tai salasanaa. Jos jokin näistä on käytössä, paneeli vain himmenee, kun sen pitäisi sammua.
2. Myönnä paneelisovellukselle [**Muokkaa järjestelmäasetuksia** -oikeus](/fi/home-assistant/repairs/#panel-permissions), jotta se voi himmentää näyttöä.
3. [Tuo yhteisöprofiili ja ota se käyttöön](/fi/reference/profiles/community/lenovo-thinksmart-view/#first-activation), jotta näyttö voi sammua kokonaan. Pelkkä kirkkauden säätäminen nollaan jättää näytön valaistuksi.
4. Kytke **Näyttö** pois päältä tai päälle Home Assistantista. Kosketus ei herätä paneelia, mutta kumpikin äänenvoimakkuuspainike herättää sen.

<a id="community-profile-version"></a>

## Yhteisöprofiilin versio

Yhteisöprofiilin versio on `0.4.1`. Se vaatii paneelisovelluksen version 1.1.0-rc1 tai uudemman. Se sopii vain LineageOS-koontiversioihin, jotka ilmoittavat `ro.lineage.device=starfire`.

Tarkista oman laitteesi arvo suorittamalla `adb shell getprop ro.lineage.device`.

Aiempi versio `0.3.0` ei tarkista LineageOS:ää. Jos olet tuonut tämän version, se pysyy käytössä sovelluspäivityksen jälkeen, kunnes tuot uudemman tiedoston ja otat sen käyttöön.

<a id="stock-firmware-limits"></a>

## Alkuperäisen laiteohjelmiston rajoitukset

Alkuperäinen laiteohjelmisto on lukittu kokoussovellukseensa (Teams-versiossa Microsoft Teamsiin ja Zoom-versiossa Zoomiin). Android-sovelluksia ei voi asentaa tavalliseen tapaan.

<a id="hardware-details"></a>

## Laitteistotiedot

Nämä tiedot perustuvat yllä oleviin omistajaraportteihin ja LineageOS-näköistiedoston `lenovo-thinksmart-view-lineage-15.1-20240531` tarkasteluun. Kaikki, mitä raporteissa ei ole merkitty toimivaksi, on varmistamatta.

- **Malli:** `CD-18781Y`. Teams- ja Zoom-versioissa on sama laitteisto.
- **Suoritin:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Se suorittaa vain 32-bittisiä `armeabi-v7a`-sovelluksia.
- **WebView:** Android 8.1 (API 27) hyväksyy vain `com.android.webview`-paketin Chromium 138:aan asti.
- **Näyttö:** 8,0 tuuman kapasitiivinen 1280×800-kosketusnäyttö. Profiili sammuttaa näytön `KEYCODE_SLEEP`-komennolla.
- **Anturit:** Ympäristön valo, läheisyys ja itse paneelin liike. Yksikään omistajaraportti ei vahvista reaaliaikaisia mittausarvoja.
- **Kamera:** 5 MP:n etukamera liukusulkimella.
- **Ääni:** Kaksi mikrofonia fyysisellä mykistyskytkimellä ja 10 W:n kaiutin. Yksikään omistajaraportti ei vahvista kameran tai mikrofonien toimivuutta.
- **Ei käytettävissä:** Sisäänrakennetut releet, Zigbee-radiot ja Thread-radiot.
