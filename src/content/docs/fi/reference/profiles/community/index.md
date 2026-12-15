---
title: Yhteisön paneeliprofiilit
description: Yhteisöprofiilit paneeleille, joiden profiileja ei toimiteta paneelisovelluksessa, turvallinen profiilin tuonti ja profiilista puuttuvan kameran käyttöönotto.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Luettelossa ovat yhteisön toimittamat profiilit, joita ei toimiteta ha-paneldin mukana. Listaus ei tarkoita, että ha-paneld toimii mainitun laitteen myyntikokoonpanossa. Profiili saattaa koskea tiettyä uudelleenasennettua tai muokattua laiteohjelmistoa tai yksittäistä raportoitua asennusta.

Yhteisöprofiileja ei käytetä paneelisovelluksen automaattisessa tunnistuksessa. Lataa yksittäinen YAML-tiedosto ja tarkista sen lähde, testattu laiteohjelmisto ja rajoitukset. Noudata oman versiosi ohjeita.

Ennen tallennusta varmista, että tarkistus tai esikatselu näyttää paneelin muuttumattomien laitetietojen täyttävän yhden kokonaisen tunnistusryhmän kaikki ehdot. Pelkkä nimi ei riitä. Paneelin oma käyttöönotto tarkistaa tunnisteen ja hylkää turvattomat kosketusnäytön yksinoikeusvaraukset. Se ei kuitenkaan tarkista ennalta kaikkia ajonaikaisia käyttöoikeusreittejä. Hallitun uudelleenkäynnistyksen jälkeen ominaisuuskohtaiset ajurit tarkistavat rajapintansa ja käyttöoikeutensa alustuksen tai käytön yhteydessä. Ominaisuus jää pois käytöstä, jos se ei ole käytettävissä. Käynnistyksen kuntotarkistus ratkaisee, jääkö ehdokas käyttöön vai palautetaanko aiempi versio. Onnistunut tarkistus, tuonti tai käyttöönotto ei osoita kaikkien määritettyjen ominaisuuksien toimivuutta.

<a id="trying-a-community-profile-safely"></a>

## Yhteisöprofiilin turvallinen kokeileminen

**Julkaistu paneelisovellus 1.0**

1. Avaa paneelin laitesivu Home Assistantissa, valitse **Vieraile** ja avaa sitten <span lang="en">**Profile**</span>. Vie käytössä oleva versio ja tee ajantasainen täysi varmuuskopio. Jos muodostat suoran yhteyden, käytä paneelin ilmoittamaa HTTP-porttia (oletusportilla `http://<panel-ip>:8888/profiles`).
2. Lataa ja tarkasta YAML. Varmista, että sen oletukset laiteohjelmistosta ja siihen tehdyistä muutoksista vastaavat juuri tätä paneelia.
3. Valitse <span lang="en">**Profile**</span>-sivulla <span lang="en">**Import**</span> ja <span lang="en">**Validate YAML**</span>. Älä jatka, jos tunnistus ei täsmää kokonaan, vaadittu käännetty ajuri puuttuu tai tarkistus ilmoittaa turvattomasta syötemäärityksestä. Validointi ei osoita ajonaikaisten laiteoikeuksien saatavuutta.
4. Tallenna passiivinen paikallinen versio valitsemalla <span lang="en">**Save revision**</span>. Tallennus ei muuta käytössä olevaa profiilia.
5. Testaa ja valitse <span lang="en">**Activate**</span> vain, kun joku voi nähdä paneelin ja koskea siihen. Noudata [profiilin testauksen tarkistuslistaa](/fi/reference/profiles/testing/). Käyttöönotto sidotaan tarkkaan profiilitunnukseen, versioon ja sisällön tiivisteeseen.
6. Tarkasta uudelleenkäynnistyksen jälkeen havaitut ominaisuudet ja varmista käytössä oleva versio, odotetut ohjaimet ja Home Assistant -entiteetit. Reitin puuttumisen pitää näkyä puuttuvana ominaisuutena. Kokeile <span lang="en">**Rollback**</span>-palautusta ennen kuin käytät profiilia ilman paikalla olevaa henkilöä. Jos käynnistyksen kuntotarkistus epäonnistuu, paneeli voi palata automaattisesti viimeksi toimivaksi todettuun versioon.

Erillisessä 1.0-työnkulussa <span lang="en">**Use automatic**</span> palauttaa paneelin mukana toimitettujen profiilien tunnistukseen tai Genericiin.

**Panel Assistantin 1.1-kehitysversio ja yhteensopiva paneelisovellus**

1. Tee ajantasainen täysi varmuuskopio ja säilytä käytössä olevan version ja ehdokkaan tarkka YAML. Avaa Home Assistantissa **Kaikki paneelit** → **Profiilit**. Valitse kohde kohdassa **Tarkistuspaneeli**, liitä tarkastettu YAML editoriin ja valitse **Tarkista**. Tee samat tunnistus-, yhteensopivuus- ja syötetarkistukset ennen tallennusta.
2. Tallenna itsenäinen profiili kirjastoon valitsemalla **Tallenna profiili**. Jos sen sijaan muokkaat jaettua profiilia, tallennus voi päivittää sille määritetyt paneelit.
3. Kun joku on fyysisesti paneelin luona, käytä testipaneelin nimen sisältävää **Kokeile paneelissa** -painiketta. Kun sovellus palaa käyttöön, varmista käytössä oleva versio, ominaisuudet ja entiteetit.
4. Valitse paneeli kohdassa **Paneelin työkalut** ja avaa **Palautus**. Keskitetty määritys tai oletuskäytäntö voi ohittaa palautuksen tai estää sen. Kun joku on vielä paneelin luona, varmista palautusreitin saatavuus ja testaa sitä ennen profiilin käyttöä ilman paikalla olevaa henkilöä.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Kameran käyttöönotto, kun profiilissa ei ole kameramääritystä

Sovellus tarjoaa kameran, jos profiili määrittää sen kentällä `hardware.camera` tai Android löytää kameran eikä paneelin profiili ota siihen kantaa. Toimiva kameralaitteisto ei yleensä tarvitse lainkaan profiilimerkintää. **Kamera**-ryhmä näkyy kohdassa **Määritä** (<span lang="en">**Configure**</span> versiossa 1.0) ilman YAMLin muokkausta.

Jos kameraa ei tarjota, paneelin määrityssivun kamerakortti pysyy näkyvissä ja kertoo syyn:

- **Profiili estää kameran käytön.** `hardware.camera: false` on erikseen määritetty kolmas tila. Avain voisi myös puuttua kokonaan. Arvo ilmoittaa, ettei löydetty laite ole käyttökelpoinen huonekamera. Kyseessä voi olla esimerkiksi HDMI-kaappaustulo. Jos haluat tarjota kameran, poista rivi tai aseta arvoksi `true`.
- **Android ei löytänyt kameraa.** Jos paneelissa on kamera, määritä profiiliin `hardware.camera: true`. Määritys menee tyhjän laiteluettelon edelle. Tämä auttaa myös silloin, kun kamerapalvelu toimii mutta laiteluettelo on epäluotettava.
- **Laiteluetteloon ei ole vielä saatu vastausta.** Se ei kerro laitteistosta. Odota muutama sekunti ja lataa määrityssivu uudelleen. Muutoksia ei tarvita.

Kameran ilmoittaminen on turvallista myös silloin, kun piirilevy ei tarjoa sitä. Kevyt ajonaikainen tarkistus lukee Androidin kameratunnukset ominaisuuksien raportointia varten. Profiilissa määritetty kamera tarjotaan silti. Jos laitteessa ei ole kameraa, avaus torjutaan luokitellulla `no_camera_id`-virheellä, jonka toimintaohje kertoo profiilin olevan virheellinen. Tämä ei horjuta paneelin toimintaa.

Kameran käyttö estetään, ellei paneeli pysty näyttämään huoneessa olijoille kameran olevan auki. Näytön ollessa pois päältä ilmaisin tarvitsee näytöstä riippumattoman reitin. Jos haluat kuvata näytön ollessa pois päältä, varmista toimiva ledin ohjausreitti. Kun näyttö on päällä, näytössä näkyvä ilmaisin voi täyttää vaatimuksen ilman lediä. Säädä `hardware.camera_lens_offset_px`, jotta ilmaisin näkyy linssin alla eikä sen vieressä.

Kameran muut toiminnot säilyvät ennallaan. Kamera on pois päältä, kunnes se otetaan käyttöön, eikä kytkintä koskaan ehdoteta oletusvalinnaksi. Kameran käyttöönotto Home Assistantin kameraentiteetistä pyytää hyväksynnän paneelin omalla näytöllä. Määrityssivun kamera-asetus on omistajalle erillinen määritysreitti.

<a id="catalogue"></a>

## Luettelo

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (ja `community-amazon-echo-show-lineageos18.yaml` versiossa 1.1.0+ malleille `checkers`, `cronos`, `crown` ja `rook`): luonnokset omistajan asentamalle LineageOS 18.1:lle MT8163 Echo Show 5 / 8- ja Echo Spot -laitteissa. Alkuperäistä Fire OS:ää ei tueta. Linkitetty 1.0:n `cronos`-luonnos käyttää `brightness-zero`-sammutusta ja on ajalta ennen version 1.1.0 LineageOS-tarkistuksia. Versiossa 1.1.0+ molemmat luonnokset vaativat `ro.product.system.device`-arvon ja LineageOS-koontitunnisteen (joten alkuperäinen Fire OS ei koskaan täsmää), vaihtavat sammutuksen `KEYCODE_SLEEP`-näppäimeen, koska MediaTekin LED-luokan taustavalolla ei ole `bl_power`-solmua, ja pitävät kameran yksityisyyssulkimen kytkimen vain luettavana. Lukituksen avaaminen, laiteohjelmiston kirjoittaminen ja ROMin ylläpito eivät kuulu projektin piiriin. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): luonnos omistajan asentamalle LineageOS 15.1:lle (Android 8.1) Lenovo ThinkSmart View'ssa. Linkitetty `0.3.0`-luonnos tarkistaa tunnisteet `lenovo starview` / `starfire` ja valitsee Androidin lepotilan `KEYCODE_SLEEP`-näppäimellä, koska näyttö jää näkyvästi valaistuksi nollakirkkaudella. Profiilirevisio `0.4.0` (paneelisovellukselle 1.1.0+) lisää tarkistuksen `ro.lineage.device=starfire`, joten Lenovon alkuperäinen laiteohjelmisto ei koskaan täsmää. Luonnos kertoo, ettei kosketus herätä paneelia mutta äänenvoimakkuuspainike herättää, ja sisältää osallistujan vahvistuksen siitä, että Home Assistant voi himmentää paneelin, sammuttaa sen kokonaan ja herättää sen uudelleen. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): luonnos yhden osallistujan 5,5 tuuman Sunworld YC-SM55P -paneelille, joka käyttää Portworld P76S01 -piirilevyä. Profiili dokumentoi laiteohjelmistossa ilmoitetun RK3576S-tunnisteen ja varovaiset Android-ohjausreitit. Valinnaiset anturit ja kameralaitteisto jätetään pois käytöstä fyysiseen testaukseen asti. Yleinen Rockchip-koontitunnus ei sovellu turvalliseen automaattiseen valintaan. Katso [profiilikohtaiset havainnot](/fi/reference/profiles/community/sunworld-yc-sm55p/) (englanniksi).

Lisätietoja profiilimuodosta, luottamusrajoista ja osallistumisen vaatimuksista: [ajonaikaisten profiilien opas](/fi/reference/profiles/), [muotoviite](/fi/reference/profiles/format/), [testauksen tarkistuslista](/fi/reference/profiles/testing/) ja [jakamisohje](/fi/reference/profiles/sharing/).
