---
title: Yhteisön paneeliprofiilit
description: Tuo yhteisöprofiili etenkin paneelille, jolle ei ole sisäänrakennettua profiilia, tai ota käyttöön kamera, jota profiilissa ei ole määritetty.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Etsi paneelisi [luettelosta](#catalogue), lataa sen YAML-tiedosto ja noudata oman versiosi ohjeita. Jos paneeliasi ei ole luettelossa, voit [kirjoittaa profiilin](/fi/reference/profiles/).

Paneelisovellus ei koskaan valitse näitä profiileja automaattisesti. Profiili voi kuvata muokattua paneelia tai yksittäistä raportoitua asennusta. Luetteloon kuuluminen ei tarkoita, että paneelisovellus ha-paneld toimisi paneelissa sellaisena kuin se myydään.

<a id="trying-a-community-profile-safely"></a>

## Yhteisöprofiilin turvallinen kokeileminen

Kokeile profiilia vain, kun joku voi nähdä paneelin ja koskea siihen. Noudata [profiilin testauksen tarkistuslistaa](/fi/reference/profiles/testing/).

Lue YAML ennen tuontia. Siinä kuvatun laiteohjelmiston, muutosten ja yhden kokonaisen [tunnistusryhmän](/fi/reference/profiles/format/#match) kaikkien sääntöjen on vastattava paneeliasi.

Näet paneelisi arvot avaamalla osoitteen `http://<panel-ip>:8888/diag`. Kentän `Device` lopussa näkyy ensin malli ja sitten laite hakasulkeissa. `Firmware` on `build_display` ja `ha-paneld` on sovelluksen versio. Jos arvon nimi on luettelossa muotoa `ro.…`, lisää komennon `adb shell getprop` perään kyseinen nimi ja suorita komento.

<a id="released-panel-app-10"></a>

### Julkaistu paneelisovellus 1.0

1. Avaa paneelin laitesivu Home Assistantissa, valitse **Vieraile** ja avaa sitten **Profiili**. Voit myös avata osoitteen `http://<panel-ip>:8888/profiles` (oletusportti).
2. Vie käytössä oleva versio ja [tee paneelista täysi varmuuskopio](/fi/manage/updates-and-recovery/#make-a-backup).
3. Valitse **Tuo** ja sitten **Validoi YAML**. Älä jatka, jos tunnistetiedot eivät täsmää kokonaan, vaadittu ajuri puuttuu tai tarkistus ilmoittaa turvattomasta syötemäärityksestä.
4. Valitse **Tallenna versio**.
5. Valitse **Ota käyttöön**. Paneelisovellus käynnistyy uudelleen.
6. Tarkista käytössä oleva versio ja testaa sitten ohjaimet ja Home Assistant -entiteetit. Onnistunut käyttöönotto ei osoita, että ne kaikki toimivat.
7. Testaa **Palauta edellinen versio** -toimintoa ennen kuin jätät paneelin ilman valvontaa. Jos sovellus ei käynnisty oikein, se voi palata automaattisesti viimeksi toimineeseen profiiliin.

**Käytä automaattista valintaa** palauttaa paneelin sisäänrakennettuun profiiliin tai Generic-profiiliin, jos mikään ei täsmää.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 ja paneelisovellus 1.1

1. [Tee paneelista täysi varmuuskopio](/fi/manage/updates-and-recovery/#make-a-backup).

   Avaa Home Assistantissa **Kaikki paneelit** → **Profiilit** ja sitten käytössä oleva profiili. Kopioi sen koko teksti ja säilytä se uuden YAML-tiedoston kanssa.

2. Valitse **Uusi profiili** ja korvaa editorin teksti uudella YAML-sisällöllä.
3. Valitse paneeli kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**. Älä jatka, jos vaadittu ajuri puuttuu tai tarkistus ilmoittaa turvattomasta syötemäärityksestä.

   **Tarkista** ei varoita, jos profiili on tarkoitettu eri laitteistolle, joten vertaa tunnistussääntöjä itse paneelisi tietoihin.

4. Valitse **Tallenna profiili**. Jos muokkaat sen sijaan jaettua profiilia, muutos voi päivittyä kaikkiin sitä käyttäviin paneeleihin.
5. Käytä paneelisi nimen sisältävää **Kokeile paneelissa** -painiketta. Paneelisovellus käynnistyy uudelleen.
6. Tarkista käynnissä oleva versio ja testaa sitten ohjaimet ja Home Assistant -entiteetit. Onnistunut käyttöönotto ei osoita, että ne kaikki toimivat.
7. Testaa palautusta ennen kuin jätät paneelin ilman valvontaa. Valitse kohdassa **Omat paneelit** joko **Automaattinen** tai paneelin edellinen profiili.

Jos näyttö pimenee tai lakkaa vastaamasta, noudata kummassakin versiossa [näitä palautusohjeita](/fi/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Kameran käyttöönotto, kun profiilissa ei ole kameramääritystä

Useimmissa paneeleissa, joissa on toimiva kamera, profiilia ei tarvitse muuttaa. Jos kameraa ei tarjota, avaa paneelin laitesivu Home Assistantissa, valitse **Vieraile** ja sitten **Määritä**. Kamera-kortti ilmoittaa jonkin seuraavista syistä:

- **Profiili estää kameran käytön.** `hardware.camera: false` tarkoittaa, ettei laite sovellu huonekameraksi. Kyseessä voi olla esimerkiksi HDMI-kaappaustulo. Jos haluat tarjota kameran käyttöön, poista rivi tai aseta arvoksi `true`.
- **Android ei löytänyt kameraa.** Jos paneelissa on kamera, määritä profiiliin `hardware.camera: true`.
- **Android ei ole vielä vastannut.** Odota muutama sekunti ja lataa **Määritä**-sivu uudelleen.

Jos haluat muuttaa profiilia, tee siitä muokattu kopio ja ota se käyttöön paneelissa [version 1.1 ohjeiden](/fi/reference/profiles/#panel-assistant-11) tai [version 1.0 ohjeiden](/fi/reference/profiles/#panel-app-10) mukaan. [Profiilimuodon ohjeessa](/fi/reference/profiles/format/#platform-and-hardware) kuvataan `hardware.camera`-asetus.

Jos määrität profiiliin kameran, jota paneelissa ei ole, kameran avaaminen epäonnistuu ja saat virheen `no_camera_id`. Näytön ollessa pois päältä kamera toimii vain, jos paneelissa on toimiva LED-merkkivalo.

Kamera on pois päältä, kunnes otat sen käyttöön. Jos kytket kameran päälle sen Home Assistant -entiteetistä, paneelin näytölle tulee hyväksymispyyntö.

<a id="catalogue"></a>

## Luettelo

Kaikki nämä profiilit ovat luonnoksia. Tiedostot, joihin ei ole erillistä linkkiä, ovat hakemistossa [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Ne vaativat Panel Assistant 1.1:n ja paneelisovelluksen 1.1.

Tässä ohjeessa ei käsitellä lukituksen avaamista, laiteohjelmiston kirjoittamista eikä ROMin ylläpitoa.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 ja Echo Spot

MT8163-pohjaisille laitteille, joihin omistaja on asentanut LineageOS 18.1:n. Fire OS:n tehdasversiota ei tueta. Etsi laitteesi koodinimi [mallitaulukosta](/fi/hardware/panels/amazon/echo-show-5-gen2/#models) ja lue sitten [profiilikohtaiset havainnot](/fi/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` ja `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Linkitetty `cronos`-luonnos vaatii paneelisovelluksen 1.1. Käytä versiossa 1.0 [`cronos`-luonnoksen 1.0-versiota](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), joka sammuttaa näytön `brightness-zero`-menetelmällä.

Versio 1.0 ei tarkista, onko laitteessa LineageOS, ja olettaa, että sovellukset voivat käyttää root-oikeuksia. Se täsmää vain, jos Androidin mallinimi on täsmälleen `AMZN Echo Show 5 (2nd Generation)`.

Panel Assistant 1.1:ssä kaikki kolme luonnosta:

- vaativat `ro.product.system.device`-arvon ja LineageOS-koontitunnisteen;
- toimivat ilman root-oikeuksia ja käyttävät Androidin `AccessibilityService`-palvelua ilman sovellustason `su`-komentoa;
- sammuttavat näytön oletuksena `brightness-zero`-menetelmällä;
- olettavat, ettei `rook`-mallissa ole läheisyysanturia, sillä sen `OPT3001` mittaa vain ympäristön valoa;
- sallivat Show 5/8:n kameran yksityisyyssulkimen kytkimen tilan lukemisen mutta eivät sen muuttamista.

Linkitetty `cronos`-luonnos määrittää lisäksi asetuksen `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 ja S1 Pro

Omistajan valmistelemille laitteille. Tehdasversioissa ei ole omistajan käytettävissä olevaa ADB-asetusta. Valmisteluun tarvitaan FEL (S1) tai MediaTek BROM/fastboot (S1 Pro).

|                 | MagicPad S1                               | MagicPad S1 Pro                                 |
| --------------- | ----------------------------------------- | ----------------------------------------------- |
| Tiedosto        | `community-aqara-magicpad-s1.yaml`        | `community-aqara-magicpad-s1-pro.yaml`          |
| Malli           | `lumi.controller.a4acn1`                  | `lumi.controller.acn002` / `AIP10A`             |
| Suoritin        | Allwinner R311                            | MediaTek MT8788                                 |
| Android         | 8.1                                       | 9                                               |
| ABI             | Vain `armeabi-v7a`                        | `arm64-v8a` + `armeabi-v7a`                     |
| Läheisyysanturi | Käänteinen `Si1151` `TYPE_PROXIMITY`      | Käänteinen `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Radio           | UART `EFR32MG21` liitännässä `/dev/ttyS2` | Ei Zigbee-radiota                               |
| Releet          | Ei releitä                                | Ei releitä                                      |

### JBL Link View

- `community-jbl-link-view.yaml`: omistajan valmistelemille `opal`-laitteille, joissa on Android Things 8.1 (`OIMK.211005.001`).
- Profiili vaatii, että `ro.oem.product.brand` on `jbl` kirjainkoosta riippumatta, joten se ei koskaan täsmää Lenovo Smart Display 8/10:een.
- Se sammuttaa näytön `brightness-zero`-menetelmällä.
- Pidä `com.google.android.things.sparrow.oem` käytössä. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: omistajan valmistelemille `CD-24502F`-laitteille (`Helios`), joissa on Android 10 Go -tehdasohjelmisto.
- Profiili on tarkoitettu 32-bittiselle `armeabi-v7a`-käynnistyssovellukselle tai kioskikäyttöön ilman root-oikeuksia. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 ja 10

- `community-lenovo-smart-display-8-10.yaml`: omistajan valmistelemille malleille 8 (`amber`) ja 10 (`blueberry`), joissa on Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: omistajan valmistelemille mallin 7 (`ivy`) laitteille, joissa on nimenomaan `OIMC`. Profiili ei täsmää yhteisön `ivy-aosp81`-järjestelmään.
- Vertaa mallinumeroasi ja laiteohjelmistoasi [profiilikohtaisiin havaintoihin](/fi/reference/profiles/community/lenovo-smart-display/).
- Molemmat profiilit tukevat vain 32-bittistä `armeabi-v7a`-arkkitehtuuria ja sammuttavat näytön `brightness-zero`-menetelmällä.
- Pidä `com.google.android.things.sparrow.oem` käytössä.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) on tarkoitettu laitteille, joihin omistaja on asentanut LineageOS 15.1:n (Android 8.1). Se täsmää tunnisteisiin `lenovo starview` / `starfire`.

- Profiili sammuttaa näytön `KEYCODE_SLEEP`-komennolla.
- Kosketus ei herätä paneelia, mutta äänenvoimakkuuspainike herättää.
- Osallistuja vahvisti, että näytön voi himmentää, sammuttaa ja herättää Home Assistantista. Katso [käyttöönotto-ohjeet](/fi/reference/profiles/community/lenovo-thinksmart-view/).

Linkitetty luonnos (`0.4.1`) vaatii paneelisovelluksen 1.1 ja arvon `ro.lineage.device=starfire`. Käytä versiossa 1.0 [luonnosta `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) on tarkoitettu [Portworld YC-SM10P:n](/fi/hardware/panels/portworld/yc-sm10p/) versiolle, jossa on RK3566 ja Android 11. Se vaatii sovellusten käytettävissä olevat root-oikeudet. Käytä samaa tiedostoa versioissa 1.0 ja 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) on tarkoitettu KonstaKANG LineageOS:lle (Android 16) ja erikseen hankitulle kosketusnäytölle. Kosketus herättää näytön vasta, kun olet lisännyt sille Androidin syöteasetustiedoston. Käytä samaa tiedostoa versioissa 1.0 ja 1.1.

### Sunworld YC-SM55P

Kokeile ensin mukana toimitettavaa `sunworld-p76s01`-profiilia. Paneelisovelluksen versiosta 1.0.10 alkaen se tunnistaa koontinimen etuliitteen `P76S01-` sekä YC-SM55P:ssä että YC-SM08P:ssä. Versiossa 1.1 se lukee myös liiketunnistinta, jos laitteessa on sellainen.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) perustuu yhden osallistujan 5,5 tuuman YC-SM55P-paneeliin, jossa on RK3576S.

- Paneelissa on Portworld P76S01 -piirilevy. Samaa levyä käyttävät 8 tuuman YC-SM08P sekä sen Wiren Board-, ALLNET- ja herry-24-merkeillä myytävät versiot.
- Valinnaiset anturit ja kamera pysyvät poissa käytöstä, kunnes ne on testattu oikealla paneelilla. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/sunworld-yc-sm55p/).
- Linkitetty luonnos vaatii paneelisovelluksen 1.1. Käytä versiossa 1.0 [profiiliversiota `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
