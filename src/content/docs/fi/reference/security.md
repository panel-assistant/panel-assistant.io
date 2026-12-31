---
title: Suojaus
description: Miten rajoitat pääsyä paneeliin, mitä paneelisovellus avaa verkossasi ja miten kukin osa on suojattu.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Pidä paneeli luotetussa verkossa ja [rajaa, mitkä laitteet voivat muodostaa siihen yhteyden](/fi/manage/panel-security/#put-the-panel-on-a-separate-network) reitittimellä tai palomuurilla.

Paneelin verkkopalvelu käyttää salaamatonta HTTP:tä. Verkkosi laitteet voivat käyttää sitä kirjautumatta sisään.

Tarkista sitten seuraavat asetukset:

- **[Vanha REST API](/fi/reference/api/#the-rest-api-is-deprecated)**: oletusarvoisesti pois käytöstä paneelisovelluksessa 1.1, kun Panel Assistant 1.1 hallitsee paneelia.
- **Salli APK-asennus tässä paneelissa**: oletusarvoisesti käytössä. Poista valinta, jos haluat poistaa **Asenna APK** -toiminnon käytöstä.
- **ADB verkon kautta**: asetus on oletusarvoisesti pois käytöstä, mutta uusi USB-asennus yrittää avata ADB:n porttiin 5555. Paneelin oman laiteohjelmiston avaama ADB pysyy avoinna.
- **[Puheavustaja](/fi/manage/voice-assistant/#turn-it-on)**: monissa mikrofonilla varustetuissa paneeleissa puheavustaja on aluksi käytössä ja kuuntelee herätesanaa.
- **Pidä ADB pois käytöstä**: oletusarvoisesti pois käytöstä. Saatavilla tuetuissa paneeleissa, joissa on root-oikeudet. Sulkee ADB:n, kun paneeli on yhteydessä Home Assistantiin. ADB voi avautua uudelleen, jos yhteys katkeaa.

<a id="who-the-panel-trusts"></a>

## Kehen paneeli luottaa

- **Panel Assistant**: pyynnöt kulkevat paneelin todennetun Home Assistant -yhteyden kautta ja edellyttävät ylläpitäjän oikeuksia Home Assistantissa.
- **Lähiverkkosi**: verkkopalvelulla ei ole API-tunnistetta eikä sallittujen laitteiden luetteloa. Home Assistantin sallittujen IP-osoitteiden luettelo ja `ip_ban` eivät koske sitä.
- **Paneelin ohjelmistot**: paneelissa jo oleviin sovelluksiin luotetaan. Suojaus ei kata hyökkääjiä, joilla on root-oikeudet tai pääsy tiedostoihin, eikä tallennettujen tunnusten salausta.

<a id="what-the-panel-opens"></a>

## Mitä paneeli avaa

| Kohde                                                           | Pääsy                                                                                                                                                                                                                                                                                                                                                                      | Rajoitukset                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Verkkopalvelu** (oletus `:8888`)                              | Kaikki verkkoliitännät (`::`, IPv4 ja IPv6), ei todennusta, salaamaton HTTP                                                                                                                                                                                                                                                                                                | Katso [selainpyyntöjen tarkistukset](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                   |
| **WebView-etävirheenkorjaus** (DevTools-välitys, CDP) `:9222`   | Pois käytöstä, kunnes käynnistät sen paneelin sivuilta. Sen jälkeen `0.0.0.0`, ei todennusta                                                                                                                                                                                                                                                                               | Antaa käynnissä ollessaan täyden pääsyn kojelautaistuntoon.                                                                                                                                                                                                                                                                                                                                                                                              |
| **Kameran RTSP** `:8554`                                        | Kaikissa verkkoliitännöissä ilman todennusta. Portti on avoinna kameran ollessa päällä. Kamera on oletuksena pois päältä. Versiosta 1.1.0-rc2 lähtien kaiuttimella varustettu paneeli avaa portin myös puheluita varten heti muodostettuaan yhteyden Panel Assistantiin. Portti pysyy avoinna Kamera-asetuksesta riippumatta, kunnes poistat paneelin Panel Assistantista. | H.264-video ja valinnainen huoneääni, jos mikrofonin käyttö on sallittu. Kuvaaminen edellyttää näkyvää kameran käytön ilmaisinta. Kun otat Home Assistantin kameraentiteetin käyttöön, paneeli pyytää hyväksyntää. Kameran voi ottaa käyttöön myös erikseen valitsemalla **Määritä**. Kun kamera on pois päältä, kuvaa ei näy. Puheluissa paneeli toistaa sille lähetetyn puheen ja lähettää huoneen ääntä vasta, kun joku painaa paneelissa **Vastaa**. |
| **ADB verkon kautta** `5555`                                    | Asetus on oletusarvoisesti pois käytöstä, mutta uusi USB-asennus yrittää avata ADB:n. Käytössä ollessaan avoinna lähiverkolle                                                                                                                                                                                                                                              | Android voi myös avata laiteparin muodostamiseen perustuvan langattoman virheenkorjauksen vaihtuvassa TLS-portissa.                                                                                                                                                                                                                                                                                                                                      |
| **Root-apupalvelu** (abstrakti UNIX-pistoke `@hapaneld-helper`) | Vain ha-paneld-sovellus ja root                                                                                                                                                                                                                                                                                                                                            | Katso [root-apupalvelu](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Esteettömyyspalvelu**                                         | Sovellus ottaa palvelun käyttöön jokaisella käynnistyskerralla                                                                                                                                                                                                                                                                                                             | Lukee ikkunoiden sisältöä, sieppaa näppäinpainalluksia ja lähettää napautuksia. Ottaa kuvakaappauksia Android 11:ssä ja uudemmissa. Hoitaa rajatun HOME-valinnan ja sovelluksen oman päivityksen vahvistuksen.                                                                                                                                                                                                                                           |
| **`su`-kutsut**                                                 | Sovelluksen sisällä                                                                                                                                                                                                                                                                                                                                                        | Suorittimen taajuudensäätimen nimi tarkistetaan mallin avulla ja Zigbee-rooli sallittujen arvojen luettelosta.                                                                                                                                                                                                                                                                                                                                           |

<a id="what-the-web-service-can-do"></a>

## Mitä verkkopalvelulla voi tehdä

Kun **REST API** on pois käytöstä, verkkosivuja voi toiselta laitteelta vain lukea.

- **Vaihda Home Assistantin osoite**: osoitteen vaihtaminen poistaa tallennetun tunnuksen, ellet samalla tallenna uutta. Vaihto voi katkaista yhteyden.
- **Toista mediaa**: mistä tahansa HTTP- tai HTTPS-osoitteesta. HTTPS käyttää alustan luotettujen varmenteiden säilöä ja tavallista palvelinnimen tarkistusta. Kun käytössä ovat Panel Assistant 1.1 ja paneelisovellus 1.1, paneeli luottaa myös oman Home Assistantisi varmenteeseen.
- **Vaihda profiilia**: tallennus, käyttöönotto tai aiemman version palautus voi muuttaa laiteajureita ja käytettävissä olevia ominaisuuksia palvelun uudelleenkäynnistyksen jälkeen.
- **Näytä diagnostiikkatiedot**: `GET /diag` palauttaa laite- ja ominaisuustietoja.
- **Tarkastele ja ohjaa näyttöä**: root-oikeuksilla tai apupalvelun tai esteettömyyspalvelun kautta. Kuvakaappausten ottaminen esteettömyyspalvelulla edellyttää Android 11:tä tai uudempaa.
- **Asenna komponentteja**: ha-paneldin tai suppean Home Assistant -mobiilisovelluksen koontiversioita, joiden allekirjoittaja on ennalta määrätty.
- **Asenna APK**: muita sovelluksia paneeliin ladatusta tiedostosta tai `https`-linkistä. Asennus edellyttää root-oikeuksia tai apupalvelua. Näiden sovellusten allekirjoittajaa ei ole ennalta määrätty, joten tarkista näytetty allekirjoittaja ennen asennusta.
- **Varmuuskopioi ja palauta**: täydellinen varmuuskopio voi sisältää salaisia määritystietoja. Jos käytössä on root-oikeudet tai apupalvelu, voit halutessasi sisällyttää siihen myös Home Assistant -mobiilisovelluksen kirjautumistiedot. Käytä salattua `.hpb`-muotoa.

<a id="browser-checks"></a>

## Selainpyyntöjen tarkistukset

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) suojaa sivustojen välisiltä pyynnöiltä (CSRF) ja DNS-uudelleensidonnalta.

- **Muutokset** (`POST`, `PUT`, `PATCH`, `DELETE`): `Origin`-otsakkeen arvon on vastattava pyynnön `Host`-otsaketta. Jos `Origin` puuttuu tai on tyhjä, tarkistetaan sen sijaan `Referer`-otsake. Jos jompikumpi lähetetään, pyyntö hylätään, jos `Host` puuttuu tai alkuperää ei voi lukea. Pyynnöt, joissa ei ole kumpaakaan otsaketta, läpäisevät tarkistuksen. Tällaisia ovat esimerkiksi curlin ja Home Assistantin `rest_command`-toiminnon pyynnöt.
- **Host-tarkistus**: koskee kaikkia HTTP-menetelmiä. Pyynnöt, joista puuttuu `Host`-otsake, läpäisevät tarkistuksen samoin kuin alla luetellut osoitteet ja nimet. Muut nimet hylätään, joten käytä niiden sijaan paneelin IP-osoitetta.
  - IP-osoitteet, `localhost` ja `*.local` (mDNS).
  - Paneelin oma palvelinnimi ja laitenimi sellaisenaan tai verkkosi hakuverkkotunnuksen kanssa.
  - Luettelossa `http_allowed_hosts` olevat nimet.
- **Aktiiviset `GET`-pyynnöt** (kaappaus, aliprosessi, näytteenotto tai verkkotietojen päivitys): pyyntö hylätään, jos `Sec-Fetch-Site`-otsakkeen arvo on `cross-site` tai `same-site`.
  - Muussa tapauksessa mukana olevan `Origin`- tai `Referer`-otsakkeen on vastattava pyynnön kohdetta.
  - Selainpyynnöiltä näyttävät pyynnöt hylätään, jos niissä ei ole yhtäkään näistä otsakkeista. Otsakkeettomat automaatiopyynnöt läpäisevät tarkistuksen.
- **Tavalliset `GET`-pyynnöt**: vain Host-tarkistus tehdään.

<a id="root-helper"></a>

## Root-apupalvelu

- **Kutsujat**: molemmat osapuolet tarkistavat käyttäjätunnisteet (`SO_PEERCRED`). Palvelimen on oltava root ja asiakkaan ha-paneld tai root. Tavallista ADB-komentotulkkia ei hyväksytä.
- **Komennot**: tavalliset komennot tarkistetaan sallittujen komentojen luettelosta, ja niistä poistetaan kielletyt merkit. Yksi vain näiden kutsujien käytettävissä oleva hallintakomento voi suorittaa minkä tahansa ohjelman root-oikeuksilla. Suoritusaikaa ja tulosteen määrää rajoitetaan.
- **Home Assistant -mobiilisovelluksen kirjautumistiedot**: varmuuskopiointi ja palautus on rajattu sallittujen luettelossa olevaan pakettiin ja ennalta määrättyihin tiedostoihin.

<a id="downloads"></a>

## Lataukset

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) lataa APK-asennuspaketit vain HTTPS:llä. Tämä koskee myös jokaista uudelleenohjausta. Latauksen jälkeen allekirjoittajan ja paketin tarkistus estää vaihdetun APK:n asennuksen, paitsi käytettäessä **Asenna APK** -toimintoa.

WebView-päivitysten HTTPS-osoite, versio, tarkistussumma ja allekirjoittajan tiiviste on käännetty sovellukseen. Käynnistämäsi päivitys suoritetaan vain, jos asennettu WebView-toteutus, allekirjoittaja, Android-versio, ABI ja asennusreitti ovat yhteensopivia.

<a id="profiles"></a>

## Profiilit

Profiilitiedostoja käsitellään epäluotettavana tietona. Niillä voi valita vain ha-paneldiin käännettyjä ajureita. Ne eivät voi myöntää oikeuksia eivätkä sisältää komentotulkin tai apupalvelun komentoja, natiivikoodia tai komentosarjoja.

- **Panel Assistant 1.1**: **Tarkista**-toiminto tarkistaa tiedoston kelvollisuuden, mutta ei varoita riskialttiista asetuksista. [Tarkista ne itse](/fi/reference/profiles/architecture/#before-you-save-or-activate) ennen tallennusta, sillä tallennus voi päivittää kaikki profiilia seuraavat paneelit.
- **Version 1.0 Profiili-sivu**: esikatselu korostaa riskialttiit määritykset. Tallennettavan YAML-sisällön on vastattava täsmälleen esikatseltua sisältöä. Se tallennetaan muuttumattomana versiona. Sen jälkeen otat käyttöön juuri kyseisen version ja tiivisteen.
- **Käynnistys**: sovellus palaa tarvittaessa viimeksi toimivaksi todettuun versioon.
- **Laitteisto**: kukin ajuri tarkistaa suojauksen kannalta olennaiset parametrinsa. Määritykset eivät koskaan korvaa root-oikeuksien, apupalvelun tai laitteiston ajonaikaisia tarkistuksia.

Katso [profiilien arkkitehtuuri](/fi/reference/profiles/architecture/).
