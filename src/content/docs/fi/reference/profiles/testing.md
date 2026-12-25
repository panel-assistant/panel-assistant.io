---
title: Profiilien testaus ja vianmääritys
description: Näin testaat paneeliprofiilia oikealla laitteella, kirjaat tulokset ja palautat paneelin toimintakuntoon ongelmatilanteissa.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Testaa profiilia vaiheittain paneelilla, jonka näet ja johon voit koskea. Validointi tarkistaa vain, että tiedosto on turvallista lukea. Se ei varmista, että profiili kuvaa paneeliasi oikein.

<a id="before-activation"></a>

## Ennen käyttöönottoa

Älä käynnistä etäpaneelia uudelleen, poista paneelisovellusta tai asenna laiteohjelmistoa etänä profiilin testauksen yhteydessä. Uudelleenkäynnistyksen jälkeen ha-paneld ei välttämättä käynnisty PIN-koodilla lukitussa paneelissa ennen kuin joku avaa lukituksen.

1. Avaa käyttämäsi version profiiliasetukset:
   - **Paneelisovellus 1.0:** paneelin **Profiili**-sivu.
   - **Panel Assistant 1.1 ja paneelisovellus 1.1:** **Kaikki paneelit** → **Profiilit**. Valitse paneeli kohdassa **Paneelin työkalut** ja avaa **Palautus**.
2. Varmista, että nykyinen profiili toimii, ja tarkista, mihin profiiliin voit palata.
3. Säilytä tarkat YAML-kopiot käytössä olevasta ja uudesta revisiosta.
4. Varmista, että saat auki [paneelin paikallisen sivun](/fi/home-assistant/connect-a-panel/#open-the-status-page) ja että tavallinen kojelauta on määritetty.

<a id="staged-test-sequence"></a>

## Testausvaiheet

<a id="stage-1-identity-and-matching-only"></a>

### Vaihe 1: vain tunnistetiedot ja tunnistus

1. Aloita metatiedoista, vaatimuksista ja tarkoista [tunnistussäännöistä](/fi/reference/profiles/format/#match-rules). Jätä valinnainen laitteisto pois.
2. Tarkista YAML ottamatta profiilia käyttöön.
   - **1.0:** tuo ja validoi YAML.
   - **1.1:** valitse paneeli kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**.
3. Varmista, että oma paneelisi täsmää sääntöihin, mutta samankaltaiset paneelit eivät. Tarkista erityisesti samaa Rockchip-referenssimallia käyttävät paneelit. Aseta laajojen varasääntöryhmien haarojen prioriteetti alemmaksi ja testaa, että toisen tuotteen tarkka sääntö menee niiden edelle.
4. Tallenna profiili ja ota se sitten käyttöön.
   - **1.0:** tallenna paikallinen revisio ensin passiivisena ja ota se sitten käyttöön.
   - **1.1:** tallenna itsenäinen profiili ja määritä se sitten testipaneelille. Jaetun profiilin muutosten tallentaminen voi päivittää kaikki sitä seuraavat paneelit.
5. Varmista, että haluttu revisio on käytössä ja perustoiminnot toimivat edelleen.
6. Varmista kokeilemalla, että voit palata edelliseen profiiliin.
   - **1.0:** valitse **Palauta edellinen versio**.
   - **1.1:** etsi paneeli kohdasta **Omat paneelit** ja valitse sen aiempi profiili tai **Automaattinen**.

Versiossa 1.1 **Palauta viimeksi toiminut profiili** ei ole käytettävissä, kun paneelille tai paneelityypille on määritetty profiili. Noudata silloin kohdan 6 ohjeita.

<a id="stage-2-standard-android-capabilities"></a>

### Vaihe 2: Androidin vakiotoiminnot

Lisää näyttöä ja antureita kuvaavat tiedot sekä Androidin tavalliset toiminnot. Tarkista kirkkaus, ääni, navigointi, kojelauta, valo- ja läheisyysanturit sekä ominaisuusraportti.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Vaihe 3: passiivisesti tunnistetut ehdokkaat ja pelkästään lukemalla saadut havainnot

Lisää mahdollisia laitepolkuja tai laiteohjelmistoversioita, joita passiivisen diagnostiikan havainnot tukevat. Vertaa ilmoitettuja ja ajon aikana havaittuja tuloksia. Pelkkä laiteohjelmistosta löytynyt nimi ei riitä todisteeksi. Paneelin on tarjottava kyseinen kohde ja sallittava sen käyttö.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Vaihe 4: yksi käyttäjälle näkyvä laiteohjaus kerrallaan

Testaa yhtä lediä, painiketta, relettä tai näytön ohjaustoimintoa revisiota kohden. Varmista, että palautus onnistuu ilman uutta ohjaustoimintoa.

- **Näytön sammutus:** varmista ensin kokeilemalla, että kosketus tai fyysinen painike herättää paneelin. Herätys Home Assistantista tai läheisyysanturilla ei riitä.
- **Painikkeet ja muut syötteet:** varmista tapahtumasolmu, tapahtuman tyyppi ja koodi sekä toiminta painettaessa ja vapautettaessa. Tarkista, estääkö syötteen varaaminen yksinomaiseen käyttöön jonkin olennaisen Android-toiminnon. Älä koskaan varaa virta- tai navigointisyötettä pelkän tapahtumanumeron perusteella.
- **Releet ja verkkovirtaan kytketyt laitteet:** pysy paneelin luona ja käytä sähköisesti turvallista testikuormaa. Tarkista sekä katkaisu että kytkentä. Älä koskaan päättele releen olemassaoloa pelkkien sysfs-solmujen perusteella.

<a id="stage-5-authority-dependent-behaviour"></a>

### Vaihe 5: käyttöoikeuksista riippuva toiminta

Testaa root- tai apupalvelureittiä vasta, kun kaikki edellä kuvattu toimii. Tarkista, että reitti on käytettävissä. Testaa sitten tilanteet, joissa apupalvelu puuttuu, `su` on estetty, solmuun ei pääse tai paluulukema on virheellisessä muodossa. Jokaisessa tilanteessa toiminnon pitäisi epäonnistua turvallisesti.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Vaihe 6: uudelleenkäynnistys, päivitys ja palautus

1. Käynnistä ha-paneld uudelleen vaihtamalla edelliseen profiiliin ja takaisin. Käynnistä paneeli uudelleen vain, jos olet sen vieressä ja uudelleenkäynnistys on muuten turvallista.
2. Varmista, että valittu revisio palaa käyttöön, käyttöoikeuden menetyksestä ilmoitetaan ja paneelin paikallinen sivu toimii edelleen ajurin tarkistuksen epäonnistuttua.
3. Varmista, että ominaisuuksien muutokset lisäävät uudet Home Assistant -entiteetit ja poistavat vanhat.

<a id="what-to-record"></a>

## Mitä kirjataan

Osoitteessa `http://<panel-ip>:8888/diag` näkyvät paneelin tunnistetiedot, versiot ja ominaisuudet.

- Paneelin valmistaja, malli ja tarkka Androidin tuoteversiomerkkijono.
- Profiilin tunniste, versio, revisio ja sisällön tiiviste.
- ha-paneld-versio.
- Android-versio ja ABI.
- Tosiasiallisesti käytettävissä oleva käyttöoikeusreitti: Androidin vakio-oikeudet, apupalvelu, valmistajan `su` tai erikseen määritelty vaihtoehto.
- Ajurin valintaa tukevat diagnostiikan havainnot.
- Havaittu fyysinen tulos ja palautuksen tulos.
- Testatut laiteohjelmistoversiot ja tärkeät testaamattomat versiot.
- Puuttuvat, estetyt tai rajoitetusti toimivat ominaisuudet.

Älä julkaise paneelien osoitteita tai tunnisteita, Wi-Fi-tietoja tai MQTT-tunnuksia. Jätä pois Home Assistantin URL-osoitteet, käyttöoikeustunnukset, kojelaudan sisältö ja sovellusten yksityiset tiedot.

<a id="troubleshooting"></a>

## Vianmääritys

<a id="the-panel-is-dark-or-unresponsive"></a>

### Paneeli on pimeä tai ei reagoi

Lopeta testaus. Palauta toisella laitteella viimeksi toimivaksi todettu profiili [vaiheen 1](#stage-1-identity-and-matching-only) kohdan 6 ohjeiden mukaan. Jos palautus ei onnistu tai näyttö pysyy pimeänä, palauta kirkkaus tai taustavalo ohjeen [Jumiutuneen paneelin palautus](/fi/hardware/guides/rescue-a-stuck-panel/) avulla.

Älä jätä käyttöön profiilia, joka voi jättää näytön pimeäksi ilman mahdollisuutta herättää sitä paneelista.

<a id="the-yaml-will-not-import"></a>

### YAMLin tuonti epäonnistuu

Siirry virheilmoituksessa mainittuun kenttäpolkuun sekä ilmoitetulle riville ja sarakkeeseen. Tarkista, onko tiedostossa päällekkäisiä avaimia, sisennysvirheitä, tuntemattomia kenttiä, vääräntyyppisiä arvoja, tukemattomia ajureita tai asetuksia tai uudempi skeema. Vertaa kenttiä [muodon kuvaukseen](/fi/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Validoinnin mukaan profiili tarvitsee uudemman ytimen tai puuttuvan ajurin

Päivitä ha-paneld yhteensopivaan julkaisuun tai poista profiilista tarpeettomat osat. Apupalvelun asentaminen tai root-käyttöoikeuksien myöntäminen ei lisää puuttuvaa ajuria.

<a id="the-profile-does-not-match"></a>

### Profiili ei täsmää

Vertaa [luonnoksen sormenjälkeä](/fi/reference/profiles/#starting-from-generic) tarkasti sääntöön. Tarkista myös valmistajan nimen välimerkit ja tuoteversion muoto. Korjaa rajattu sääntö sen sijaan, että lisäisit piirille laajasti täsmäävän aliaksen. Jos kaksi mukana toimitettua profiilia saa saman tuloksen, paneeli käyttää Generic-profiilia. Korjaa järjestys niin, että tarkat säännöt käsitellään ennen varasääntöjä.

Paneeli ei koskaan valitse paikallista tai yhteisön profiilia tunnistusprioriteetin perusteella. Ota profiili itse käyttöön itsenäisessä paneelissa. Hallittu paneeli käyttää sille määritettyä profiilia tai sitä koskevaa jaettua oletusprofiilia.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profiili validoituu, mutta ominaisuus ei ole käytettävissä

Tarkista [tilasivun](/fi/home-assistant/connect-a-panel/#open-the-status-page) **Ominaisuudet**-kortti. Solmu saattaa puuttua laiteohjelmistosta, Androidin suojaus (SELinux) voi estää sovelluksen pääsyn siihen tai korotettujen oikeuksien reitti ei ehkä ole käytettävissä. Mallistasi saattaa puuttua tarvittava laitteisto.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Käyttöönotto jää odottamaan ja sivun yhteys katkeaa

Lyhyt yhteyskatkos on normaali sovelluksen käynnistyessä uudelleen. Muodosta yhteys uudelleen ja tarkista, onko uusi profiili käytössä, odottaako se käyttöönottoa vai palautuiko edellinen profiili automaattisesti. Tarkista versiossa 1.1, minkä version paneeli ilmoittaa olevan käytössä. Pelkkä tallennettu määritys ei vahvista käyttöönottoa.

<a id="the-candidate-auto-rolled-back"></a>

### Edellinen versio palautui automaattisesti

1. Pidä viimeksi toimivaksi todettu revisio käytössä. Tarkista versiossa 1.1, voiko määritys tai jaettu oletus ohittaa tai estää palautuksen.
2. Vie tai säilytä profiili, jonka käyttöönotto epäonnistui, ja lue käyttöönoton diagnostiikkatiedot. Älä yritä ottaa samaa tiedostoa käyttöön toistuvasti.
3. Rajaa muutos yhteen ominaisuuteen, varmista sen vaatimukset ja käyttöoikeudet ja testaa se sitten uutena revisiona.

<a id="a-save-preview-or-activation-is-stale"></a>

### Tallennuksen esikatselu tai käyttöönotto on vanhentunut

- **1.0, tallennus:** validoi YAML uudelleen muuttamatta sitä ja kokeile sitten uudelleen toimintoa **Tallenna revisio**.
- **1.0, käyttöönotto:** päivitä luettelo, vertaa uudelleen ja ota sitten käyttöön juuri se revisio, jonka tarkistit.
- **1.1:** jos joku muu on muuttanut jaettua profiilia, lataa se uudelleen ja vertaa vielä kerran. Jos haluat säilyttää oman luonnoksesi, valitse **Muokkaa kopiota**.

<a id="the-local-profile-catalogue-is-full"></a>

### Paikallinen profiililuettelo on täynnä

Vie versiossa 1.0 kaikki vielä tarvitsemasi revisiot ja poista sitten vanhat passiiviset paikalliset revisiot **Profiili**-sivulla. Käytössä olevaa, odottavaa tai viimeksi toimivaksi todettua revisiota ei voi poistaa.

Paneelisovellus 1.1 poistaa profiilin aiemmin tuodut revisiot, kun Panel Assistantista saatu uudempi revisio on käytössä. Se säilyttää palautukseen tarvittavat revisiot. **Poista tämä versio…** poistaa vain Home Assistantin kopion.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant näyttää edelleen poistetun entiteetin

Odota, että paneeli muodostaa yhteyden uudelleen, ennen kuin poistat entiteettejä käsin.
