---
title: Sisäinen renderöintimoottori
description: Ota käyttöön paneelisovelluksen oma kojelautanäkymä, suodata sen entiteetit ja korjaa toimintahäiriöt.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Paneelisovellus näyttää Home Assistant -kojelaudan itse, joten et tarvitse erillistä kojelautasovellusta. Ohjattu käyttöönotto valitsee sisäisen renderöintimoottorin puolestasi.

<a id="setting-it-up"></a>

## Käyttöönotto

Uudessa tai nollatussa paneelissa:

1. Valitse paneelissa **Ota käyttöön** tai avaa käyttöönottosivu kannettavalla tietokoneella tai puhelimella. Oletusporttia käytettäessä osoite on `http://<panel>:8888/setup`.
2. Kirjaudu Home Assistantiin paneelin näytöllä tai kannettavan tietokoneen tai puhelimen selaimessa.
3. Valitse tilin oletus, kojelauta tai tietty kojelaudan välilehti.
4. Jos käyttöönotto kysyy entiteettisuodatuksesta, valitse, haluatko käyttää [entiteettisuodatusta](#entity-filter).

Jos paneeli on jo otettu käyttöön:

1. Valitse Home Assistantissa paneelin laitesivulta **Vieraile** ja avaa sitten **Määritä**.
2. Anna **Home Assistant -yhteys** -kohdassa Home Assistantin URL-osoite ja valitse **Selaimessa kirjautuminen**. Tämä toimii ilman root-oikeuksia.
3. Tuo **Kojelauta**-kortin lisäasetukset näkyviin.
4. Valitse **Kojelautasovellus**-kohdassa **Sisäinen renderöintimoottori (Panel Assistant)**.

Jos kojelauta näkyy väärän kokoisena, muuta lisäasetusta **Zoomaus (%)**, jonka oletusarvo on 100 %, tai katso [Näytön mitoitus](/fi/manage/display-sizing/).

Jos haluat paneelin palaavan kotikojelaudalle, kun kukaan ei kosketa sitä, määritä **Sisäinen renderöintimoottori** -kortissa **Paluu kotikojelaudalle käyttötauon jälkeen (min)**. Arvo `0` poistaa toiminnon käytöstä. **Kojelauta**-kortin **Kotikojelauta** määrittää, mihin paneeli palaa.

<a id="show-a-page-you-built-yourself"></a>

## Näytä itse tekemäsi sivu

Paneeli voi näyttää oman verkkosivusi tavallisessa Home Assistant -koontinäytössä. Siihen riittää Home Assistantin oma **Verkkosivu**-kortti. Mitään ylimääräistä ei tarvitse asentaa.

1. Tallenna sivu Home Assistantin asetushakemiston `www`-kansioon esimerkiksi nimellä `www/hallway.html`. Jos jouduit luomaan kansion, käynnistä Home Assistant uudelleen.
2. Lisää Home Assistantissa koontinäyttöön näkymä ja valitse sen **Asettelu**-asetukseksi **Paneeli (yksi kortti)**.
3. Lisää näkymään **Verkkosivu**-kortti ja anna osoitteeksi `/local/hallway.html`.
4. Valitse paneelin määrityssivun kohdassa **Kotikojelauta** kyseinen kojelauta. Määritä tarvittaessa sen näkymä valitsemalla mukautetun polun vaihtoehto.

Sivu täyttää koontinäytön Home Assistantin yläpalkin alapuolella, ja [paneelin ilmoitukset](/fi/manage/notifications/) näkyvät edelleen sivun päällä.

Kuka tahansa, joka saa yhteyden Home Assistantiisi, voi avata `www`-kansion tiedostoja kirjautumatta sisään. Älä siksi sisällytä sivulle salasanoja tai käyttöoikeustunnuksia. Jos sivu lukee Home Assistantin entiteettejä koontinäytön kautta ja [entiteettisuodatin](#entity-filter) on käytössä, kiinnitä kyseiset entiteetit.

<a id="entity-filter"></a>

## Entiteettisuodatus

Suodatus saa Home Assistantin lähettämään paneelille vain sen kojelaudan käyttämät entiteetit. Tämä on yleensä [tehokkain tapa nopeuttaa hidasta paneelia](/fi/manage/performance/). Suodatus toimii vain sisäisen renderöintimoottorin kanssa.

Suodatin voi jättää pois mukautettujen korttien tai mallineiden tarvitsemia entiteettejä. Tällöin kortteja voi puuttua tai niiden tiedot voivat vanhentua. Jos haluat vastaanottaa taas kaikki entiteetit, poista **Entiteettisuodatus** käytöstä Määritä-sivulla, jos asetus näkyy, ja lataa kojelauta uudelleen. Jos Panel Assistant 1.1 hallitsee suodatinta, kiinnitä sen sijaan puuttuva entiteetti.

<a id="automatic-workflow"></a>

### Automaattinen työnkulku

1. Valitse paneelin laitesivulta **Vieraile** ja avaa sitten **Määritä**. Ota **Sisäinen renderöintimoottori** -kortissa käyttöön **Entiteettisuodatus**. Jos asetusta ei näy, noudata jäljempänä olevia Panel Assistant 1.1:n ohjeita.
2. Avaa **Entiteetit**-välilehti ja valitse **Tarkista kojelauta nyt**. Jos välilehteä ei ole, noudata samoja version 1.1 ohjeita.
3. Käy kojelaudan jokaisella välilehdellä ja käytä sen säätimiä, ponnahdusikkunoita ja ehdollista sisältöä.
4. Tarkista nykyisten, ehdotettujen sekä vanhentuneiden tai liikaa päivityksiä tuottavien entiteettien luettelot. Selvitä taulukoiden yläpuolella näkyvien suodatustarkistusten havaitsemat ongelmat.
5. Etsi jokainen entiteetti, jota mukautetut kortit tai mallineet käyttävät epäsuorasti, ja valitse sille **Kiinnitetty**.
6. Jos **Tarkista kojelauta nyt** -painikkeen vieressä lukee **Ota automaattiset päivitykset käyttöön** tai **Ota käytäntöjoukko käyttöön**, valitse kyseinen painike ja vahvista. **Tilaus on ajan tasalla** tarkoittaa, että suodatin on jo käytössä.
7. Testaa jokainen kojelaudan välilehti ja kiinnitä puuttuvien kohteiden entiteetit. Tarkista luettelot uudelleen aina, kun muutat kojelautaa.

![Paneelin verkkokäyttöliittymän Entiteetit-välilehdellä näkyvät entiteettitilauksen suodatin sekä tällä hetkellä tilatut ja ehdotetut entiteetit](/screenshots/ui-entities-dark.png)

Kun käytössä ovat Panel Assistant 1.1 ja paneelisovellus 1.1, Panel Assistant voi ottaa suodatuksen hallintaansa, kun **Entiteettisuodatus** on käytössä. Tällöin **Entiteetit**-välilehti ja **Entiteettisuodatus**-asetus poistuvat näkyvistä.

Avaa sivupalkista **Panel Assistant** ja sitten **Kaikki paneelit → Entiteettisuodatus**. Valitse kojelauta. Jos kortti katoaa tai lakkaa päivittymästä, [kiinnitä sen entiteetti siellä](/fi/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Mallineet ja manuaaliset kiinnitykset

Kiinnitä jokainen entiteetti, jonka malline palauttaa korttina. Paneeli ei löydä niitä itse, eikä entiteettisuodatuksen tarkistuksen ohittaminen lisää niitä. Entiteettejä, joita malline vain lukee, ei tarvitse kiinnittää.

<a id="when-the-panel-holds-the-dashboard"></a>

### Kun paneeli viivästyttää kojelaudan avaamista

Paneeli voi näyttää odotusnäkymän, kun suodatin ei ole vielä valmis. Noin 90 sekunnin kuluttua se voi avata kojelaudan ilman suodatusta ja jatkaa tarkistuksia taustalla.

Paneeli voi pyytää sinua valitsemaan, miten jatkat. Voit ohittaa sallitut säännöt ja jatkaa, poistaa suodatuksen käytöstä tai tarkistaa säännöt. Tarkista säännöt valitsemalla **Avaa entiteettiasetukset** tai avaamalla toisella laitteella `http://<panel>:8888/entities`.

Voit ottaa ohitetut säännöt uudelleen käyttöön Entiteetit-sivulla. Paneelisovelluksen päivityksen jälkeen paneeli voi ohittaa joitakin sääntöjä itse.

<a id="reset-learned-data"></a>

### Opittujen tietojen nollaaminen

Jos ehdotukset ovat harhaanjohtavia, valitse Entiteetit-sivulla **Nollaa opitut tiedot**. Tämä poistaa manuaaliset kiinnitykset ja poissulut, päätökset ohittaa turvallisuustarkistuksia sekä kaikki kojelaudasta opitut tiedot. Aktiivinen suodatin pysyy käytössä.

<a id="startup-and-recovery"></a>

## Käynnistys ja palautuminen

Lataa kojelauta uudelleen sipaisemalla alas näytön aivan yläreunasta. Paneelisovelluksen versiossa 1.0 kaksi nopeaa sipaisua lataa kojelaudan kokonaan uudelleen.

| Mitä näet                                                                                                                 | Mitä tehdä                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Muodostetaan uudelleen yhteyttä Home Assistantiin…** tai ilmoitus siitä, että Home Assistant sammuu tai ei ole verkossa | Odota. Paneeli jatkaa yhteyden muodostamista.                                                                                                                                 |
| Kirjautumisohjeet                                                                                                         | Home Assistant hylkäsi kirjautumisen. Noudata ohjeita.                                                                                                                        |
| **Home Assistant on päivitettävä**                                                                                        | Päivitä Home Assistant versioon 2026.4.2 tai uudempaan ja valitse sitten **Yritä uudelleen**.                                                                                 |
| **Tämän paneelin verkkokatselin on liian vanha**                                                                          | [Päivitä WebView](/fi/hardware/guides/update-the-webview/). Jos ilmoitus ei poistu, käynnistä paneeli uudelleen. Pelkkä **Yritä uudelleen** ei ota uutta WebView’ta käyttöön. |
| Ylläpitäjän aloitusnäkymä kojelaudan sijaan                                                                               | Kojelautasivu kaatui toistuvasti. Katso [vianmääritys](/fi/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                               |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Kojelaudan ulkoasu ja Androidin lukitus

Nämä asetukset ovat Määritä-sivun lisäasetuksissa:

| Asetus                                                                 | Mitä se tekee                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Piilota Home Assistantin oma navigointi** (oletuksena pois käytöstä) | Pyytää Home Assistantia piilottamaan navigointinsa. Vain sisäiselle renderöintimoottorille. Ei lukitse Androidia.                                                                                                                                                                                                                                                                                 |
| **Piilota Androidin järjestelmäpalkit** (oletuksena käytössä)          | Piilottaa Androidin tila- ja navigointipalkit. Tuo palkit näkyviin sipaisemalla reunasta. Vain sisäiselle renderöintimoottorille. Ei estä poistumasta sovelluksesta.                                                                                                                                                                                                                              |
| **Lukitse Android kojelautaan** (oletuksena pois käytöstä)             | Piilottaa Androidin järjestelmäpalkit ja palaa kojelaudalle noin kolmessa sekunnissa, jos joku avaa toisen sovelluksen tai viimeksi käytettyjen sovellusten näkymän. Vaatii [root-oikeudet ja verkkovirheenkorjauksen](/fi/hardware/guides/root-access/). Ei toimi ilman root-oikeuksia. Vaikeuttaa sovelluksesta poistumista kokeilumielessä, mutta ei suojaa tarkoitukselliselta ohittamiselta. |

Ota **Piilota Home Assistantin oma navigointi** käyttöön vasta, kun kukaan ei enää tarvitse kyseistä navigointia paneelissa.

Ennen kuin otat käyttöön asetuksen **Lukitse Android kojelautaan**, kokeile, miten pääset pois lukituksesta:

- Määritä-sivulta
- Home Assistantissa paneelin laitesivun **Androidin kojelautalukitus** -kytkimellä, joka luodaan pois käytöstä, joten ota se ensin käyttöön
- `adb`:llä
- napauttamalla vasenta yläkulmaa nopeasti seitsemän kertaa, jolloin lukitus poistuu käytöstä
- uudelleenkäynnistyksen jälkeisten 60 sekunnin aikana, ennen kuin lukitus tulee uudelleen voimaan.

Kun sekä paneelisovellus että integraatio ovat versiota 1.1, voit määrittää yhteiset asetukset kohdassa **Kaikki paneelit → Asetukset → Sisäinen renderöintimoottori**. Asetukset koskevat kojelaudan teemaa, paluuta käyttötauon jälkeen, Androidin järjestelmäpalkkeja ja Home Assistantin navigointia. Paneeli voi säilyttää oman arvonsa.

<a id="gestures"></a>

## Eleet

Kun käytössä ovat Panel Assistant 1.1 ja paneelisovellus 1.1, käytä kohdassa **Kaikki paneelit → Asetukset** olevaa **Eleet**-korttia. Siinä määrität, mitä kukin ele tekee kaikissa paneeleissa. Muuta yksittäisen paneelin asetuksia valitsemalla sen Määritä-sivun **Eleet**-kortissa **Määritä tälle paneelille**.

Oletuksena vain sipaisu alas yläreunasta on käytössä. Voit määrittää seuraavat eleet:

- sipaisu alas yläreunasta tai sisään vasemmasta tai oikeasta reunasta
- kahden sormen sipaisu mihin tahansa suuntaan tai kahden sormen kaksoisnapautus
- minkä tahansa kulman pitkä painallus
- käden heilautus.

Eleellä voi vaihtaa kojelaudan näkymää, avata kojelaudan tai ladata sen uudelleen, ohjata näyttöä tai säätää kirkkautta tai käynnistää Assistin. Eleellä voi myös sytyttää tai sammuttaa paneelin alueen valot, suorittaa Home Assistantin komentosarjan tai automaation tai lähettää Ele-tapahtuman.

Sipaisua ylös alareunasta, seitsemää napautusta vasempaan yläkulmaan ja koskettamalla herättämistä ei voi muuttaa.

<a id="theming"></a>

## Teema

Valitse **Kojelaudan teema** Määritä-sivun kohdassa **Sisäinen renderöintimoottori**:

- **Seuraa Home Assistantia** (oletus) antaa Home Assistantin valita vaalean tai tumman tilan.
- **Ympäristön valo** seuraa huoneen valaistusta ja edellyttää, että automaattinen kirkkaudensäätö on käytössä. Tila vaihtuu vasta, kun huoneessa on ollut yhtäjaksoisesti valoisaa tai pimeää kokonaisen minuutin.
- **Tumma** ja **Vaalea** pitävät ulkoasun samana.

Kun valittuna on **Seuraa Home Assistantia**, lähtötila riippuu Android-versiosta:

- **Android 13 ja uudemmat:** seuraa järjestelmäasetuksen muutoksia heti.
- **Android 10–12:** seuraa järjestelmäasetusta kojelaudan latautuessa.
- **Android 9 ja vanhemmat:** seuraa Määritä-sivun **Näyttö**-kohdan **Tumma tila** -kytkintä.

Home Assistant voi silti ohittaa paneelin valinnan esimerkiksi silloin, kun teemassa on vain yksi tila.

<a id="limits"></a>

## Rajoitukset

- Vaatii **Home Assistantin version 2026.4.2 tai uudemman**.
- Vaatii [ajan tasalla olevan Android System WebView’n](/fi/hardware/guides/update-the-webview/), joka tukee WebMessage-kuuntelijaa ja skriptejä dokumentin latauksen alussa.
- Näyttää yhden Home Assistant -palvelimen kojelautaa kohden.
- Ei vastaanota Companion-sovelluksen Android-push-ilmoituksia. Paneelisovelluksen ja integraation versiossa 1.1 se tukee [paneelin ilmoituskortteja](/fi/manage/notifications/).
- Ei tiedostonvalitsinta eikä casting-toistoa. Kojelaudan videon toisto koko näytöllä toimii.
- HTTPS toimii yksityisen varmentajan kanssa, kun olet asentanut varmentajan varmenteen paneeliin.

[Assist-puheohjaus](/fi/manage/voice-assistant/) toimii minkä tahansa kojelautasovelluksen kanssa, jos paneelissa on mikrofoni.

<a id="using-a-separate-dashboard-app-instead"></a>

## Erillisen kojelautasovelluksen käyttö

Käytä erillistä kojelautasovellusta, jos tarvitset useita Home Assistant -palvelimia tai Companionin push-ilmoituksia.

1. Avaa Määritä-sivu ja tuo **Kojelauta**-kortin lisäasetukset näkyviin.
2. Valitse **Kojelautasovellus**-kohdassa toinen asennettu sovellus. Muutos tulee heti voimaan. Älä valitse **Automaattinen**-asetusta, sillä se käyttää sisäistä renderöintimoottoria aina, kun se on valmis.
