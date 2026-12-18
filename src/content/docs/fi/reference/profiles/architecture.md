---
title: Laiteprofiilien arkkitehtuuri
description: Miten paneelisovellus valitsee muuttumattoman profiilin palvelun käynnistyessä, tunnistaa paneelit ja pitää laitetiedot erillään sovellukseen käännetyistä ajureista.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Kullakin tuetulla paneelilla on yksi ensisijainen profiili, joka määrittää kaikki ha-paneldin laitekohtaiset toiminnot. Yleiskäyttöiset moduulit lukevat valitun profiilin, joten yksittäisiä laitepolkuja ja erityispiirteitä ei tarvitse kovakoodata eri puolille sovellusta.

Profiilit ovat ajon aikana ladattavia versioituja YAML-dokumentteja. ha-paneld toimittaa projektin ylläpitämille laitteille muuttumattomat profiilit. Ylläpitäjät voivat tarkastaa, kopioida, tuoda ja ottaa käyttöön paikallisia versioita ilman Android-sovelluksen uudelleenkääntämistä. Molemmat lähteet käyttävät samaa jäsennintä, validoijaa, tunnistuslogiikkaa ja sovellukseen käännettyjen ajurien luetteloa. Ajonaikainen YAML pitää paneelin laitetiedot yhdessä paikassa erillään sovelluksen julkaisusyklistä. Käännetyt ajurit toteuttavat yksittäiset ominaisuudet.

Katso profiilin kirjoittamisesta [Ajonaikaiset paneeliprofiilit](/fi/reference/profiles/) ja dokumentin rakenteesta [Profiilin muoto ja yhteensopivuus](/fi/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Profiili ja ajuri

Profiili kuvaa laitteen ja valitsee käytettävät mekanismit. Ajuri toteuttaa mekanismin.

- **Profiili:** paneelin tunnistetiedot, tunnistussäännöt, nimetyt laiteohjelmisto- tai mallistrategiat, mahdolliset ominaisuudet, tyypitetyt ajuriparametrit, näyttö-, anturi- ja SoC-metatiedot, pelkkinä viitteinä käytettävät linkit, päivityssuositukset ja käyttöoikeusohjeet.
- **Ajuri:** käännetty koodi, joka tarkistaa tai käyttää Android-rajapintaa, laitesolmua, sysfs-luokkaa, apupalvelun komentoa tai muuta rajattua mekanismia.

Jako rajaa oikeuksia ja helpottaa ylläpitoa. Tuotu profiili voi vain valita käynnissä olevan ytimen tuntemia ajureita. Se ei voi sisältää suoritettavaa koodia, komentotulkin komentoja, apupalvelun komentoja, natiivikirjastoja, ioctl-hyötykuormia eikä uutta protokollaa. HTTPS-tuote- ja viitelinkit näytetään käyttöliittymässä. Niitä ei noudeta eikä tulkita laitteen valmistelun syötteeksi. Uusi mekanismi pitää toteuttaa ja julkaista ha-paneldissa tavalliseen tapaan. Kun mekanismi on ajuriluettelossa, myöhemmät paneeliprofiilit voivat valita sen YAMLissa.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Yksi valittu profiili palvelun käynnistyskertaa kohti

Etualan palvelu valitsee profiilin kerran käynnistyessään ja antaa saman muuttumattoman tuloksen antureille, laiteohjaimille, HTTP-käyttöliittymälle ja Panel Assistant -entiteeteille. Profiilin käyttöönotto edellyttää siksi uudelleenkäynnistystä. Kenttien vaihtaminen lennossa voisi jättää pitkäikäiset ohjaimet, evdev-kuuntelijat ja Home Assistant -entiteetit eri käsityksiin paneelista.

Julkaistun 1.0-version erillisellä <span lang="en">**Profile**</span>-sivulla paneelin oma käyttöönotto etenee näin:

1. Jäsennä ja validoi epäluotettu YAML muuttamatta käynnissä olevan palvelun tilaa.
2. Näytä ehdokkaan tarkka tiiviste, yhteensopivuus, tunnistustulos, riskit ja erot käytössä olevaan versioon.
3. Tallenna muuttumaton, passiivinen versio. Pelkkä tallennus tai tuonti ei vaihda valintaa.
4. Tallenna erillisessä käyttöönotossa haluttu tarkka versio ja profiililuettelon sukupolvi, palauta HTTP-vastaus ja käynnistä sitten palvelu uudelleen.
5. Valitse kyseinen versio ja luo kaikki ohjaimet sen perusteella.
6. Merkitse käyttöönotto onnistuneeksi vasta, kun käynnistys läpäisee vaaditun kuntotarkistuksen.
7. Jos valinta tai käynnistys epäonnistuu tai palvelu ei käynnisty, valitse viimeksi toimivaksi todettu versio ja käynnistä palvelu uudelleen varovaisin asetuksin.

Vaiheessa 4 HTTP-vastaus palautetaan _ennen_ uudelleenkäynnistystä, jotta kutsuja saa tuloksen ennen yhteyden katkeamista.

Paneelisovellus pitää paikallisen hallinnan käytettävissä profiilivirheen aikana. Jos asennettua paneelikohtaista profiilia ei voi käyttää, ha-paneld valitsee tavallisesti mukana toimitetun `generic.yaml`-varaprofiilin. Jos varaprofiili puuttuu tai on vioittunut, suppea hätäkokoonpano pitää paikallisen hallinnan käytettävissä ilman oletuksia laitetuesta.

Panel Assistant 1.1:ssä paneelisovelluksen versiolla 1.1 Home Assistant ylläpitää hallittua profiilikirjastoa. **Tarkista** esikatselee tallentamatonta YAMLia valitussa paneelissa. **Tallenna profiili** tallentaa kirjastoversion ja voi siirtää profiilille määritetyt paneelit seuraamaan uutta versiota. Paneelikohtainen määritys ohittaa tyypin jaetun oletuksen. Paneeli validoi toimitetun version ja ottaa sen käyttöön uudelleenkäynnistyksen yhteydessä. **Palautus** toimii kirjastosta erillään. Keskitetty määritys tai oletuskäytäntö voi ohittaa palautustoiminnon tai estää sen.

<a id="sources-and-immutability"></a>

## Lähteet ja muuttumattomuus

Mukana toimitetut versiot sisältyvät APK:hon. Niitä ei voi muokata eikä poistaa. Muokkausta varten luodaan täydellinen paikallinen kopio, joten paikallinen tiedosto ei riipu alkuperäisen profiilin piilotetusta muuttuvasta tilasta. Mukana toimitettavat tiedostot ovat ha-paneldin repositoriossa hakemistossa [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Tuotu versio tallennetaan paneelissa pysyvän profiilitunnuksen ja tarkasta YAML-sisällöstä lasketun pienikirjaimisen SHA-256-tiivisteen perusteella. Esikatselutunniste sitoo paneelissa tehtävän tuonnin tarkastettuihin tavuihin. Paneelin profiililuettelon sukupolvitarkistus estää vanhentunutta toimintoa valitsemasta eri versiota sen jälkeen, kun toinen ylläpitäjä on muuttanut luetteloa.

Paneeli valitsee joko erikseen kiinnitetyn version tai automaattisen tunnistuksen tuloksen. Passiivisen version tallentaminen paneeliin ei muuta valintaa.

<a id="matching"></a>

## Tunnistaminen

Automaattinen tunnistus on sivuvaikutukseton ja käyttää vain muuttumattomia koontitietoja: Androidin koontimallia, koontilaitetta, valmistajan tuoteversio-ominaisuutta ja Androidin koontiversion näyttötunnusta (`ro.build.display.id`, profiilin YAMLissa `build_display`). Se ei tutki sysfs:ää eikä aja korotettujen oikeuksien komentoja.

Mukana toimitetut tarkat tuotetunnisteet arvioidaan ennen referenssialustojen varasääntöjä, kuten `px30`, `rk3326`, `rk3566` ja `rk3576`, koska eri valmistajat voivat käyttää samaa SoC:ta. Valitsin vertaa ensin täsmäävien ryhmien suurinta prioriteettia ja sitten profiilien prioriteettia. Tasatilanteessa se käyttää mukana toimitettua Generic-profiilia (tai suppeaa hätäkokoonpanoa, jos profiili ei ole käytettävissä). Kaksitasoinen järjestys antaa yhdelle profiilille sekä tarkan tunnisteen että pienemmän prioriteetin varasäännön, joka ei syrjäytä toisen tuotteen tarkkaa sääntöä. Paikallisten ja yhteisöprofiilien tunnistussääntöjä käytetään vain esikatselussa. Ne eivät osallistu automaattiseen valintaan. Paikallinen versio voi ohittaa mukana toimitetun tunnistuksen vain erillisellä käyttöönotolla. Kiinnityksen jälkeen paneeli säilyttää tarkan version, eikä myöhempi tuonti tulkitse valintaa uudelleen.

Valitsin toimii tässä järjestyksessä:

1. Käytä erikseen kiinnitettyä versiota, jos sellainen on.
2. Muussa tapauksessa lue muuttumattomat koontitiedot ja kerää mukana toimitetut profiilit, joiden tarkka tuotetunniste tai referenssialustan varasääntö täsmää.
3. Järjestä ehdokkaat ensin täsmäävän ryhmän suurimman prioriteetin ja sitten profiilin prioriteetin mukaan.
4. Käytä mukana toimitettua `generic.yaml`-varaprofiilia, jos mikään ei täsmää tai parhaat ehdokkaat ovat tasoissa.
5. Käytä suppeaa hätäkokoonpanoa, jos mukana toimitettu Generic puuttuu tai on virheellinen.

Epävarmoissa tilanteissa valinta siirtyy siis ensin Genericiin ja sitten hätäkokoonpanoon. Laitteistoa ei arvata.

Ytimen määrittämät nimetyt strategiat voivat johtaa samoista tiedoista pienen joukon rajattuja arvoja. Esimerkiksi tuotevariantti voi muuttaa paikallista mallinimeä tai suositeltua näyttötiheyttä. Skeemassa ei ole yleisiä komentosarjoja, vapaita lausekkeita eikä ehdollista korjausosiota. Profiili voi sisältää mitatun läheisyyskalibroinnin, mukaan lukien esteettömän alueen ja lähietäisyyden havainnot sekä validoidun heilautuskuvion. Käytön aikana lähde tarkistetaan vielä ennen kalibroinnin käyttöä.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Miten profiili kestää laite-eroja

Profiili ilmoittaa **mahdolliset ominaisuudet ja erityispiirteet**. Ajuri tarkistaa ne ajon aikana, jos alusta tarjoaa luotettavan tarkistuksen. Profiili kertoo, mistä tai miten etsitään. Tarkistus osoittaa, onko rajapinta todella olemassa ja käytettävissä.

Joitakin tietoja ei voi löytää yleisellä tarkistuksella. Profiilissa pitää siksi ilmoittaa erikseen esimerkiksi SoC-malli ja CPU-ydinluokka, painikkeiden erillinen taustavalosolmu, evdev-painikkeiden määritys, laiteohjelmistokohtainen anturin toiminta, näytön fyysinen PPI tai toimivaksi todetun, ytimen määrittämän päivityspaketin tunnus. Paketin URL-osoite, versio ja allekirjoittajan tiiviste on käännetty ytimeen. Niitä ei lueta YAMLista. Profiilin jakajan on pystyttävä perustelemaan nämä tiedot ja niiden yhteensopivuus.

Tästä seuraa neljä käytännön sääntöä:

- **Generic on varovainen.** Androidin vakioantureita, käytettävissä olevia suorittimen säätötiloja ja muita turvallisia reittejä voi havainnoida. Releet, evdev-painikkeet, valmistajakohtaiset radiot, lämpötila- ja kosteuspiirit, päivityspaketit ja korotettujen oikeuksien reitit jätetään pois, kunnes tarkastettu profiili määrittää ne.
- **Määritys ei myönnä oikeuksia.** Root-ajuri ei ole käytettävissä, kun ajonaikainen `su`- tai apupalvelutarkistus epäonnistuu.
- **Ominaisuus jää pois, jos sitä ei voi käyttää.** Käyttöliittymä ja diagnostiikka erottavat ilmoitetun määrityksen, todellisen saatavuuden ja puuttuvan käyttöoikeusreitin.
- **Profiili ei laajenna apupalvelun protokollaa.** Root- ja apupalvelukomennot ovat YAMLista riippumatta käännettyjä, todennettuja, sallittujen komentojen luettelossa ja rajattuja.

<a id="generic-passive-draft"></a>

## Generic-profiilin passiivinen luonnos

Tunnistamaton paneeli voi viedä pelkästään passiivisiin havaintoihin perustuvan luonnoksen. Luonnoksen luonti lukee muuttumattomat tunnistetiedot ja rajatut Android-havainnot. Se ei saa kirjoittaa laitteistoon, muuttaa asetuksia, suorittaa `su`-komentoa, kutsua apupalvelua eikä tehdä kokeilevia aktiivisia tarkistuksia.

Luonnos sisältää tarkoituksella tuntemattomia tai keskeneräisiä arvoja. Se tarjoaa yhteisöprofiilin kirjoittajalle turvallisen ja toistettavan lähtökohdan. Tiedostonimistä tai tuotemainoksista ei päätellä ominaisuuksia. Katso [Aloittaminen Generic-profiilista](/fi/reference/profiles/#starting-from-generic).

<a id="schema-and-compatibility"></a>

## Skeema ja yhteensopivuus

Profiiliskeeman kuvaus ja ajuriluettelo ovat sovelluksen ajonaikaisia, tyypitettyjä validointisopimuksia. Erillinen 1.0-version <span lang="en">**Profile**</span>-sivu näyttää nämä tiedot. Panel Assistant 1.1:n editorissa valittu paneeli toimittaa skeemansa ja validoi YAMLin. Tavalliset tuntemattomat kentät hylätään, ja vaadittujen ajuri- ja reseptitunnusten on löydyttävä käynnissä olevasta ytimestä. Skeema 2 on ainoa hyväksytty dokumenttimuoto. Paneeliin tallennetut skeeman 1 versiot voi edelleen tunnistaa, viedä ja poistaa, mutta niitä ei voi ottaa käyttöön tai käyttää palautuskohteena.

Profiilin sisältöversio ei riipu dokumentin skeemaversiosta. Asennetut profiilit validoidaan uudelleen sovelluksen päivityksen jälkeen. Yhteensopimaton paikallinen versio ei voi korvata toimivaa käytössä olevaa profiilia.

<a id="risks-highlighted-before-import"></a>

## Ennen tuontia korostettavat riskit

Validointi erottaa tavalliset metatiedot tavanomaista suurempia seurauksia aiheuttavista toiminnoista. Esikatselu tuo esiin root-ohjatut reitit, rele- tai GPIO-kirjoitukset, evdev-lukemisen ja yksinoikeusvaraukset, pakettien käytöstäpoistosuositukset, vanhat WebView-pakettien metatiedot sekä paikallisen profiilin, joka ohittaa mukana toimitetun tunnistuksen. Nämä ovat tarkistuskehotuksia. Käyttöönotto vaatii edelleen tarkan version vahvistamisen, ja jokainen ajuri tarkistaa omat parametrinsa ja ajonaikaiset edellytyksensä.

:::note
Katso [Suojaus](/fi/reference/security/) saadaksesi lisätietoja profiilin tuonnin, root-apupalvelun, `su`-komennon ja lähiverkon HTTP-palvelun luottamusrajoista.
:::
