---
title: Meta Portal (1. sukupolvi) ja Portal+ (1. sukupolvi)
description: Vuoden 2018 Facebook Portalin ja Portal+:n laitteistotiedot. Ensimmäisen sukupolven Portalin Android 9 -alusta, mallien erot ja tiedot Panel Assistantin käytöstä niissä.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: Ei julkaistu
android: '9'
screen: 10,1 tuumaa, 1280 × 800; Portal+ 15,6 tuumaa, 1920 × 1080
support: Ei testattu
root: Root-oikeuksia ei ole dokumentoitu; Meta dokumentoi ADB-kytkimen, eikä asennusta ole testattu
webview_ships_with: 'Ei selvitetty tälle mallille'
webview_can_reach: 'Ei selvitetty — alkuperäisen ohjelmiston Meta-rajoitus on vahvistettu Portal 10-inch -mallissa (2. sukupolvi), ei tässä mallissa'
released: '2018'
sold_as_note: '10,1 tuuman 1280×800-näyttö vaaka-asennossa; kaksi kokoäänialueen kaiutinta'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 tuuman 1920×1080-näyttö, joka kääntyy vaaka- ja pystyasentoon; kaksi diskanttikaiutinta ja 4 tuuman bassokaiutin'
evidence: [documented]
sidebar:
  label: Portal (1. sukupolvi)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Ei testattu.** Panel Assistantia ei ole vielä käytetty ensimmäisen sukupolven Portalilla. Omistajien mukaan molemmat mallit tunnistautuvat nimellä `aloha`, joka on Metan Android 9 -alusta. Panel Assistant 1.1:ssä kummallakin mallilla on oma profiili, jota ei ole vielä varmennettu laitteella. Paneelisovellus valitsee Portal (1. sukupolvi) -profiilin, kun Android ilmoittaa laitteistotunnisteen `ohana`, ja Portal+ (1. sukupolvi) -profiilin, kun sekä laite- että laitteistotunniste ovat `aloha`. Jos kumpikaan ehto ei täyty, ensimmäisen sukupolven Portal saa Meta Portal -malliston yhteisen profiilin. Asennus ja laitteisto-ohjaus on vielä testattava näillä malleilla. [Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/) käyttää eri alustaa.
:::

Facebook julkisti Portalin ja Portal+:n yhdessä lokakuussa 2018 ensimmäisinä videopuheluihin tarkoitettuina älynäyttöinään. Ne tulivat Yhdysvalloissa myyntiin marraskuussa hintaan $199 ja $349. Niissä on sama kamera, mikrofonit ja yksityisyystoiminnot, ja ne käyttävät samaa Android-pohjaista Meta-ohjelmistoa. Näytöt ja äänentoisto eroavat. Myyjät listaavat usein kaikki sukupolvet vain nimellä "Portal", joten tarkista julkaisuvuosi ja näyttö ennen ostamista.

<a id="how-the-two-differ"></a>

## Mallien erot

|               | Portal (1. sukupolvi)                                                        | Portal+ (1. sukupolvi)                                          |
| ------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Näyttö        | 10,1 tuumaa, 1280×800, vaaka-asento                                          | 15,6 tuumaa, 1920×1080 (1080p), kääntyy vaaka- ja pystyasentoon |
| Kaiuttimet    | Kaksi kokoäänialueen elementtiä, 10 W                                        | Kaksi diskanttikaiutinta ja 4 tuuman bassokaiutin               |
| Kamera        | 12 MP, 140° näkökenttä, automaattinen rajaus ja zoomaus                      | Sama                                                            |
| Mikrofonit    | Neljä                                                                        | Samat                                                           |
| Yksityisyys   | Kameran ja mikrofonit irrottava painike sekä kiinnitettävä objektiivinsuojus | Samat                                                           |
| Radiot        | Wi-Fi ja Bluetooth                                                           | Samat                                                           |
| Android       | 9                                                                            | 9                                                               |
| Suoritin      | Ei julkaistu                                                                 | Ei julkaistu                                                    |
| Julkaisuhinta | $199                                                                         | $349                                                            |

<a id="what-this-means-for-a-panel"></a>

## Merkitys paneelikäytölle

- **ADB.** Metan kehittäjädokumentaatio luettelee ensimmäisen sukupolven mallit myöhempien mallien rinnalla <span lang="en">**Settings › Debug › ADB Enabled**</span> -kytkimelle. Kytkin on dokumentoitu näille malleille, mutta paneelisovelluksen asennusta niihin ei ole testattu. Katso [ADB:n käyttöönotto](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb): vaiheet on mitattu toisen sukupolven laitteella.
- **Android 9** ylittää Panel Assistantin Android 8.0 -vähimmäisvaatimuksen.
- **Anturit.** Omistajat ilmoittavat ympäristön valoanturin mutta eivät liikeanturia, joten liikkeestä heräämistä Metan toisen sukupolven ohjelmiston tapaan ei odoteta.
- **Portal+:n jalusta.** Portal+:n näyttö kääntyy kiinteällä jalustalla, joten laite sopii pöydälle tai hyllylle seinän sijaan.
- **Meta-tili, ADB uudelleenkäynnistyksen jälkeen ja tehdasasetusten palautus.** [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy) -osion havainnot koskevat 10 tuuman toisen sukupolven laitetta. Tarkista nämä toimintatavat erikseen ensimmäisen sukupolven laitteella.

Jos omistat tällaisen laitteen, hyödyllisintä [lähetettävää tietoa](https://github.com/panel-assistant/android/issues) ovat paneelisovelluksen diagnostiikan ilmoittamat laitekoodi ja Android-versio.

<a id="firmware"></a>

## Laiteohjelmisto

Yhteisötutkimus ilmoittaa molemmat ensimmäisen sukupolven mallit alustalla `aloha`, laiteohjelmistolla `1041515800015050` ja ytimellä `4.4.153+` testatuiksi CVE-2026-43499-kohteiksi. Mahdolliset hyödyt, rajoitukset ja lähde ovat [tuoteperheen tietoturva- ja käyttöönottohuomautuksessa](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning); Panel Assistant ei ole testannut tätä hyväksikäyttöä itsenäisesti.

Kummallakin mallilla on laiteohjelmistoluettelo, jossa ovat luetteloidut koontiversiot, alkuperäiset Metan latausosoitteet ja Internet Archiven kopiot:

- [Portal (1. sukupolvi) -laiteohjelmistot](/fi/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. sukupolvi) -laiteohjelmistot](/fi/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Lähteet

- [TechCrunch, lokakuu 2018](https://techcrunch.com/2018/10/08/facebook-portal/): julkistus, hinnat, kamera, mikrofonit, Portal+:n kääntyvä näyttö ja bassokaiutin, yksityisyyspainike ja suojus sekä Android-pohja.
- [GearBrain-arvostelu](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): näyttöjen koot ja tarkkuudet, kamera, kaiuttimet ja Bluetooth.
- [Meta for Developers: Portalin käyttöönotto Android-sovelluksille](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): ADB-menettely ja kunkin mallin Android-taso.
