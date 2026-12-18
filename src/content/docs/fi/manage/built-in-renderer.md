---
title: Sisäinen renderöintimoottori
description: Miten paneelisovellus näyttää Home Assistant -kojelaudan itse, palautuu virheistä ja suodattaa vastaanottamansa entiteetit.
---

Paneelisovellus näyttää Home Assistant -kojelaudan omassa WebView’ssa ilman erillistä kojelautasovellusta. Näin se voi palata kojelautaan nopeasti sovelluksen uudelleenkäynnistyksen jälkeen. Se voi avata kojelaudan, jonka Home Assistant viimeksi vahvisti samalle palvelimelle, tilille ja aloituskojelaudan asetukselle, samalla kun se tarkistaa nykyisen kojelautaluettelon taustalla. Jos Home Assistant ilmoittaa, että kojelauta on poistettu tai tilin oletus on muuttunut, paneeli siirtyy nykyiseen valintaan.

Kun kojelauta on käynnissä, paneelisovellus voi havaita jumiutuneen yhteyden, vapauttaa WebView’n varaamaa muistia ja rajoittaa renderöintimoottorin kaatumisten vaikutuksia. Sisäisen yhteyden ansiosta sovellus voi myös suodattaa kojelaudan entiteetit. Paneelissa on edelleen vain yksi asennettava ja päivitettävä sovellus.

Sisäinen renderöintimoottori on ensisijainen tapa näyttää kojelauta, ja ohjattu käyttöönotto valitsee sen. Erillistä kojelautasovellusta voi edelleen käyttää esimerkiksi silloin, kun paneeli tarvitsee useamman Home Assistant -palvelimen tai Companion-sovelluksen Android-push-ilmoitukset (katso [Rajoitukset](#limits)). Mikrofonilla varustetussa paneelissa paneelin oma [puheavustaja](/fi/manage/voice-assistant/) hoitaa Assist-puheohjauksen riippumatta siitä, mikä sovellus näyttää kojelaudan.

<a id="startup-and-recovery"></a>

## Käynnistys ja palautuminen

Renderöintimoottori käyttää Home Assistantin dokumentoitua `?external_auth=1`-rajapintaa. Siksi paneelisovellus voi havaita, milloin kojelauta on muodostanut yhteyden. Sovellus:

- Avaa viimeksi vahvistetun kojelaudan sovelluksen uudelleenkäynnistyksen jälkeen ja päivittää Home Assistantin kojelautaluettelon taustalla. Ensin tehdään silti lyhyt yhteensopivuustarkistus. Muistissa oleva valinta on sidottu Home Assistant -palvelimeen, tiliin ja asetettuun kojelautaan. Erikseen valittua kojelautaa tai välilehteä käytetään, jos se on käytettävissä.
- Keskeyttää kojelaudan, kun näyttö sammuu, ja jatkaa, kun näyttö herää. Jos sivu latautuu vielä näytön sammuessa, se saa jatkaa hetken ennen keskeytystä.
- Lataa kojelaudan uudelleen, jos se avautui mutta ei muodostanut yhteyttä. Toistuvien virheiden jälkeen yritysten väli pitenee. Paneeli näyttää selaimen virhesivun sijaan tekstin **Muodostetaan uudelleen yhteyttä Home Assistantiin…**.
- Toistaa tarkistukset tilapäisten virheiden jälkeen yhä pidemmin välein. Pysyvästi hylätty kirjautuminen lopettaa yritykset ja tuo näkyviin ohjeet selaimessa kirjautumiseen. Jos Home Assistant -versiota ei tueta tai WebView on yhteensopimaton, paneeli kertoo tarvittavan päivityksen ja jää odottamaan sitä.
- Vapauttaa kertynyttä muistia lataamalla kojelaudan uudelleen huomaamattomasti näytön ollessa sammutettuna.
- Rajoittaa renderöintimoottorin kaatumisten vaikutuksia ja uusien yritysten tiheyttä. Jos sivu kaatuu jatkuvasti, paneeli palaa ylläpitäjän aloitusnäkymään jatkuvan uudelleenkäynnistyksen sijaan.
- Näyttää ilmoituksen suoraan paneelissa, kun Home Assistant ilmoittaa sammuvansa tai lakkaa vastaamasta. Ilmoitus poistuu vasta, kun Home Assistantin toiminta on varmistettu.

Oletuseleenä sipaisu alas näytön aivan yläreunasta päivittää näkymän. Kaksi nopeaa sipaisua lataa sen kokonaan uudelleen. Renderöintimoottori tukee myös valinnaista paluuta aloituskojelaudalle käyttötauon jälkeen, kameravirtojen automaattista toistoa ja HTTPS-yhteyttä käyttäjän asentamalla yksityisellä varmenteen myöntäjällä. **Piilota Androidin järjestelmäpalkit** näyttää kojelaudan reunasta reunaan. Tuo palkit uudelleen näkyviin sipaisemalla näytön reunasta. Paneeleissa, joissa käytetään sovelluksen omaa navigointipalkkia, **Kojelauta** tuo renderöintimoottorin etualalle lataamatta sitä uudelleen. **Lataa uudelleen** on erillinen palautustoiminto.

Panel Assistant 1.1:ssä ja paneelisovelluksessa 1.1 voit valita kohdassa **Kaikki paneelit → Asetukset** olevan **Eleet**-kortin avulla, mitä kukin ele tekee kaikissa paneeleissa. Eleitä ovat sipaisu alas yläreunasta, sipaisu sisään vasemmasta tai oikeasta reunasta, kahden sormen sipaisu mihin tahansa suuntaan, kahden sormen kaksoisnapautus, minkä tahansa kulman pitkä painallus ja käden heilautus. Voit esimerkiksi palata takaisin, siirtyä kojelaudan seuraavaan tai edelliseen näkymään, avata kojelaudan, ladata näkymän uudelleen, herättää tai sammuttaa näytön, muuttaa kirkkautta tai käynnistää Assistin. Home Assistantissa suoritettavia toimintoja ovat paneelin alueen valojen sytyttäminen tai sammuttaminen, komentosarjan tai automaation suorittaminen ja Ele-tapahtuman lähettäminen. Panel Assistant välittää niille paneelin nimen ja alueen, joten sama valinta toimii kaikissa huoneissa. Kullekin näistä toiminnoista määritetty ele näkyy myös paneelin **Ele**-tapahtumaentiteetissä, jolloin automaatio voi reagoida siihen. Oletuksena vain sipaisu alas yläreunasta tekee jotakin. Paneelin **Määritä**-sivun kohdassa **Tämän paneelin eleet** voit antaa mille tahansa eleelle paneelikohtaisen toiminnon. Muille eleille pätee **Kaikki paneelit** -asetus. Sipaisu ylös alareunasta, seitsemän napautusta vasempaan yläkulmaan ja koskettamalla herättäminen toimivat samalla tavalla kaikissa paneeleissa.

**Zoomaus (%)** muuttaa kojelaudan näyttökokoa. Oletus on 100 %. Renderöintimoottori lisää Home Assistantin sivupalkkiin kohdan **Sovelluksen asetukset**, josta avautuu paneelin määrityssivu. Ensimmäisellä käynnistyksellä se piilottaa kiinnitetyn sivupalkin ja pitää yhteyden auki käyttötauon aikana. Voit avata sivupalkin tai muuttaa näitä oletuksia myöhemmin. Erillinen asetus **Piilota Home Assistantin oma navigointi** pyytää Home Assistantin käyttöliittymää piilottamaan navigointinsa sisäisen kioskitilan ollessa käytössä. Jos kojelauta näkyy vain väärän kokoisena, katso [Näytön mitoitus](/fi/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Vaatimukset ja yhteensopivuus

Sisäinen renderöintimoottori tarvitsee molemmat:

- **Home Assistant 2026.4.2 tai uudempi**
- Android System WebView, joka tukee Home Assistantin natiiville isäntärajapinnalle tarvittavaa WebMessage-kuuntelijaa ja skriptejä dokumentin latauksen alussa.

Useimmille riittää ajan tasalla oleva Android System WebView. Paneelisovellus tarkistaa WebView’n ominaisuudet ja selvittää Home Assistantin version ennen kojelaudan lataamista. Jos Home Assistantia ei tilapäisesti tavoiteta, sovellus voi käyttää uudelleen samassa Home Assistant -osoitteessa aiemmin vahvistettua yhteensopivaa versiota.

Jos paneelissa lukee **Home Assistant on päivitettävä**, päivitä Home Assistant ja valitse **Yritä uudelleen**. Päivitys on tehtävä Home Assistantissa.

Jos paneelissa lukee **<span lang="en">This panel’s web viewer is too old</span>**, noudata [WebView’n päivitysohjetta](/fi/hardware/guides/update-the-webview/). Myös Home Assistantista käynnistetty paneelisovelluksen päivitys voi asentaa yhteensopivaksi todetun WebView’n, jos paneeli sallii sen. Muissa paneeleissa tarvitaan oppaassa kuvattu menetelmä. Kun olet päivittänyt WebView’n, valitse **Yritä uudelleen**.

Sisäinen renderöintimoottori käyttää samaa eristettyä siltaa myös silloin, kun yhteensopivuustarkistus epäonnistuu. Toinen kojelautasovellus voi auttaa, jos itse Home Assistantia ei voi päivittää. Samaa järjestelmän WebView’ta käyttävät sovellukset tarvitsevat edelleen sen tarjoamat ominaisuudet.

<a id="setting-it-up"></a>

## Käyttöönotto

Valitse uudessa tai nollatussa paneelissa **Ota käyttöön** (**<span lang="en">Set up</span>** versiossa 1.0.7) itse paneelissa tai avaa käyttöönoton sivu tietokoneella tai puhelimella (oletusportilla esimerkiksi `http://<panel>:8888/setup`). Ohjattu käyttöönotto valitsee renderöintimoottorin, ohjaa kirjautumaan Home Assistantiin ja antaa valita tilin oletuksen, tietyn kojelaudan tai tietyn välilehden. Jos paneeli hallitsee entiteettisuodatusta paikallisesti, käyttöönotto kysyy suodatuksesta ennen ensimmäisen kojelaudan lataamista. Käyttöoikeus myönnetään ylläpitäjän selaimessa, joten tunnuksia ei kirjoiteta paneeliin.

Jos paneeli on jo otettu käyttöön, valitse Home Assistantissa sen laitesivulta **Vieraile** ja avaa **Määritä**. Anna **Home Assistant -yhteys** -kohdassa Home Assistantin URL-osoite ja valitse **Selaimessa kirjautuminen**. Valitse sitten **Kojelautasovellus**-kohdassa **Sisäinen hahmonnin (Panel Assistant)**. Paneelisovelluksen versiossa 1.0.7 nämä valinnat ovat **<span lang="en">Configure</span>**, **<span lang="en">Home Assistant connection</span>**, **<span lang="en">Browser sign-in</span>**, **<span lang="en">Dashboard app</span>** ja **<span lang="en">Built-in renderer (Panel Assistant)</span>**.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Kojelaudan ulkoasu ja Androidin lukitus

**Määritä**-sivun lisäasetuksissa on kolme toisistaan riippumatonta asetusta:

| Asetus                                                                 | Mitä se muuttaa                                                                                                                                                                                                                                                                                                                                                   | Mihin se ei vaikuta                                                                                                                                                                             |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Piilota Home Assistantin oma navigointi** (oletuksena pois käytöstä) | Kun Home Assistant on muodostanut yhteyden, renderöintimoottori pyytää sen käyttöliittymää piilottamaan oman navigointinsa. Vain sisäiselle renderöintimoottorille.                                                                                                                                                                                               | Ei lukitse Androidia, piilota Androidin järjestelmäpalkkeja eikä lisää tai muokkaa kojelaudan CSS:ää. Jos Home Assistant hylkää pyynnön tai toiminto ei ole tuettu, kojelauta säilyy ennallaan. |
| **Piilota Androidin järjestelmäpalkit** (oletuksena käytössä)          | Piilottaa Androidin tila- ja navigointipalkit, jotta kojelauta näkyy reunasta reunaan. Tuo palkit näkyviin sipaisemalla reunasta. Vain sisäiselle renderöintimoottorille.                                                                                                                                                                                         | Ei estä poistumasta sovelluksesta eikä piilota Home Assistantin omia valikoita tai navigointia.                                                                                                 |
| **Lukitse Android kojelautaan** (oletuksena pois käytöstä)             | Kun root-oikeudet ja verkkovirheenkorjaus ovat käytettävissä, asetus piilottaa Androidin järjestelmäpalkit ja palaa valitulle kojelaudalle noin kolmessa sekunnissa, jos joku avaa toisen sovelluksen tai viimeksi käytettyjen sovellusten näkymän. Tämä vaikeuttaa sovelluksesta poistumista kokeilumielessä, mutta ei suojaa tarkoitukselliselta ohittamiselta. | Ei muuta kojelaudan ulkoasua. Ei toimi ilman root-oikeuksia. Käynnistyksen jälkeen lukitus on poissa käytöstä 60 sekuntia palauttamista varten. Sen jälkeen tallennettu lukitus palaa voimaan.  |

Kun kukaan ei enää tarvitse Home Assistantin navigointia paneelissa, voit siistiä näkymää ottamalla käyttöön asetuksen **Piilota Home Assistantin oma navigointi**. **Piilota Androidin järjestelmäpalkit** on jo käytössä. Käytä asetusta **Lukitse Android kojelautaan** vain, jos haluat vaikeuttaa kojelaudasta poistumista kokeilumielessä. Kokeile ensin, miten pääset pois lukituksesta **Määritä**-sivun, Home Assistantin kytkimen, `adb`:n, vasemman yläkulman seitsemän nopean napautuksen tai uudelleenkäynnistyksen jälkeisen lukitsemattoman ajan avulla.

Kun sekä paneelisovellus että integraatio ovat versiota 1.1, voit määrittää yhteiset asetukset Panel Assistantin kohdassa **Kaikki paneelit → Asetukset → Sisäänrakennettu näkymämoottori**. Asetukset koskevat kojelaudan teemaa, paluuta käyttötauon jälkeen, Androidin järjestelmäpalkkeja ja Home Assistantin navigointia. Yksittäisellä paneelilla voi olla jokaiselle oma arvo, jonka voi palauttaa yhteiseen arvoon. Panel Assistant 1.1:ssä **Piilota Androidin järjestelmäpalkit** on myös määritysentiteetti paneelin Home Assistant -laitesivulla. Entiteetti luodaan oletuksena pois käytöstä.

<a id="entity-filter"></a>

## Entiteettisuodatus

:::caution
Automaattinen oppiminen ei pysty varmistamaan kaikkia mukautetun kortin tai dynaamisen mallineen riippuvuuksia. Jos entiteettejä puuttuu, kortti voi kadota tai näyttää vanhentuneita tietoja. Tarkista opittu joukko kojelaudan muuttuessa ja pidä ohje suodatuksen poistamiseen käsillä.
:::

Suodatus koskee vain sisäistä renderöintimoottoria. Se muuttaa käyttöliittymän Home Assistant -tilausta niin, että Home Assistant suodattaa tilat ennen niiden sarjallistamista ja lähettämistä paneeliin. Tämä ei vaikuta muihin kojelautasovelluksiin. [Suorituskyky](/fi/manage/performance/) kertoo, miksi tästä on yleensä eniten hyötyä hitaassa paneelissa.

<a id="automatic-workflow"></a>

### Automaattinen oppiminen

Toimi näin paneeleissa, joissa entiteettisuodatusta hallitaan paikallisesti.

1. Valitse **Vieraile** paneelin Home Assistant -laitesivulta. Avaa **Määritä** ja sitten **Kojelauta**. Valitse **Sisäinen hahmonnin (Panel Assistant)** ja ota käyttöön **Entiteettisuodatus**.
2. Avaa **Entiteetit**-välilehti ja valitse **Tarkista kojelauta nyt**.
3. Käy kojelaudan jokaisella välilehdellä ja käytä sen säätimiä, ponnahdusikkunoita ja ehdollista sisältöä, jotta paneeli voi havaita niiden riippuvuudet käytön aikana.
4. Tarkista nykyiset, ehdotetut ja poissuljetut entiteetit. Kiinnitä entiteetit, joita mukautetut kortit tai mallineet käyttävät epäsuorasti, ja selvitä taulukoiden yläpuolella näkyvien suodatustarkistusten havaitsemat ongelmat.
5. Valitse **Ota käytännön mukainen tilaus käyttöön**, kun ehdotus on valmis. Paneeli näyttää entiteettien vanhan ja uuden määrän ennen vahvistusta ja lataa sitten kojelaudan uudelleen käyttäen suodatettua tilausta.

![Paneelin verkkokäyttöliittymän Entiteetit-välilehdellä näkyvät entiteettitilauksen suodatin sekä nykyiset ja ehdotetut entiteetit](/screenshots/ui-entities-dark.png)

**Entiteetit**-sivulla näkyy, miksi kukin entiteetti löytyi. Sivu tallentaa tekemäsi kiinnitykset ja poissulkemiset. Tunnistetut laajat tai dynaamiset säännöt pysyvät näkyvissä, kunnes korjaat ne tai valitset erikseen, miten jatkat. Paneeli ei välttämättä tunnista kaikkia toimintatapoja, joten testaa jokainen kojelaudan välilehti suodatuksen käyttöönoton jälkeen. Jos jotakin puuttuu, poista **Entiteettisuodatus** käytöstä **Määritä**-sivulla ja lataa kojelauta uudelleen ennen ehdotuksen muokkaamista.

<a id="when-the-panel-holds-the-dashboard"></a>

### Kun paneeli viivästyttää kojelaudan avaamista

Jos automaattinen suodatus on käytössä ja suodatin ei vielä ole valmis, sisäinen renderöintimoottori voi näyttää paneelissa odotusnäkymän ennen kojelaudan avaamista. Jos odotus jatkuu noin 90 sekunnin jälkeen, renderöintimoottori voi avata kojelaudan ilman suodatusta ja tarkistaa suodatinta taustalla. Home Assistant -kirjautumisen ja yhteensopivuuden vaatimukset ovat edelleen voimassa. Jos paneeli hallitsee entiteettisuodatusta paikallisesti ja ensimmäinen tarkistus on kesken tai epäonnistunut, se yrittää uudelleen pitenevin väliajoin. Jos Home Assistant hylkää paneelin tunnukset, paneeli näyttää kirjautumisohjeet. Jos tarkistus löytää säännön, jota se ei pysty rajaamaan, kuten strategian luoman kojelaudan tai rajaamattoman valitsimen, paneeli voi pyytää ohittamaan ohituskelpoiset säännöt ja jatkamaan, poistamaan suodatuksen käytöstä tai tarkistamaan säännöt **Entiteetit**-sivulta. Voit tehdä päätöksen paneelissa tai toisella saman verkon laitteella. Valitse **Vieraile** paneelin Home Assistant -laitesivulta ja avaa **Entiteetit** (oletusportilla esimerkiksi `http://<panel>:8888/entities`). Osoite näkyy myös odotusnäkymässä.

Paneeli välttää luettelon toistuvaa tarkistamista, kun entiteettitarkistus odottaa päätöstä. Se tarkistaa ensin viiden minuutin kuluttua, onko kojelauta muuttunut, ja pidentää sitten välin enintään tuntiin. Paneeli voi tehdä uuden tarkistuksen, kun kojelaudan määritys, tilin oletus tai paneelin Home Assistant -asetukset muuttuvat tai kun teet päätöksen.

Paneelisovelluksen päivitys voi vaatia uuden tarkistuksen kojelaudalle, joka käyttää jo suodatinta. Jos tarkistus löytää sääntöjä, jotka voi ohittaa, paneeli voi kirjata ne ohitetuiksi ja jatkaa kojelaudan näyttämistä suodatettuna, jos jokainen aiemmin hyväksytyn joukon entiteetti voidaan säilyttää eikä mikään sääntö enää estä suodatusta. Ohitetut säännöt näkyvät edelleen **Entiteetit**-sivulla, ja ne voi ottaa siellä uudelleen käyttöön. Tämä palautumistapa koskee vain päivityksen vaatimaa tarkistusta. Säännöt, joita ei voi ohittaa, voivat yhä aiheuttaa edellä kuvatun odotustilan. Näin voi käydä esimerkiksi silloin, kun kojelauta on liian suuri analysoitavaksi.

<a id="templates-and-manual-pins"></a>

### Mallineet ja manuaaliset kiinnitykset

Paneelisovellus ei suorita palvelimessa käsiteltäviä Home Assistant -kojelaudan mallineita. Siksi paneeli ei voi tietää, mitkä entiteetit malline palauttaa, eikä se arvaa niitä. Se käsittelee mallineen käyttämiä entiteettejä kahdella eri tavalla.

Jos malline vain **lukee** entiteetin, esimerkiksi testaa sen tilaa ehdossa, sinun ei tarvitse tehdä mitään. Home Assistant käsittelee mallineen itse ja lähettää tuloksen paneelille erillisen tilauksen kautta. Suodatin ei vaikuta tähän tilaukseen. Näiden entiteettien kuuluukin puuttua **Entiteetit**-sivun luetteloista. Niiden lisääminen vain kasvattaisi tilausta hyödyttämättä kojelautaa.

Mallineen **palauttamat** entiteetit sen sijaan näkyvät kortteina kojelaudalla. Kortit lukevat niiden tilan suodatetusta tilauksesta, joten niiden on kuuluttava tilaukseen. Paneeli ei voi löytää niitä suorittamatta mallinetta. Entiteettien etsinnän tarkistuksen ohittaminen ei myöskään lisää niitä. Ohittaminen ainoastaan sallii automaattisten päivitysten jatkua ilman niitä.

Lisää entiteetti kirjoittamalla nimen tai tunnuksen osa **Entiteetit**-sivun yläreunan hakukenttään. Haku kattaa koko paneeliin synkronoidun Home Assistant -luettelon, myös entiteetit, joita ei vielä löydetty. Haku näyttää osumien määrän kussakin taulukossa. Valitse jokaiselle tarvitsemallesi entiteetille **Kiinnitetty**. Manuaalinen kiinnitys säilyy, kunnes poistat sen, vaikka kojelauta muuttuisi tai tarkistus ajettaisiin uudelleen.

<a id="reset-learned-data"></a>

### Opittujen tietojen nollaaminen

Valitse **Entiteetit**-sivulla **Nollaa opitut tiedot**, jos vanhat kojelaudasta kerätyt tiedot tai aiemmat manuaaliset valinnat vääristävät ehdotusta. Kun vahvistat, paneeli poistaa opitut tiedot siitä, mitkä entiteetit kuuluvat kojelautaan, ja niiden perusteet, manuaaliset kiinnitykset ja poissulut sekä päätökset ohittaa turvallisuustarkistuksia. Se säilyttää toimivaksi todetun aktiivisen suodattimen ja ehdotusten nimiin käytetyn Home Assistant -luettelon. Jos oppiminen on käytössä, se käynnistää uuden tarkistuksen. Näin paneeli rakentaa ehdotuksen uudelleen laajentamatta tilausta heti kaikkiin Home Assistantin tiloihin.

<a id="theming"></a>

## Teema

**Kojelaudan teema** (sivulla **Määritä** kohdassa **Sisäinen renderöinti**) määrittää, kuka valitsee vaalean tai tumman tilan:

- **Seuraa Home Assistantia** (oletus) jättää valinnan Home Assistantille. Paneeli antaa vain lähtöarvon. Android 13:ssa ja uudemmissa se seuraa järjestelmäasetuksen muutoksia heti, Android 10–12:ssa se seuraa asetusta kojelaudan latautuessa, ja Android 9:ssä ja vanhemmissa sen määrittää **Tumma tila** (sivulla **Määritä**, kohdassa **Näyttö**). Home Assistantissa valittu teema ohittaa tämän lähtöarvon.
- **Ympäristön valo** valitsee vaalean tai tumman tilan automaattisen kirkkauden käyttämän huonemallin perusteella. Automaattisen kirkkauden on oltava käytössä. Ennen käyttökelpoisia lukemia renderöintimoottori seuraa Home Assistantia. Tila vaihtuu vasta, kun huoneessa on ollut riittävän valoisaa tai pimeää kokonaisen minuutin.
- **Tumma** ja **Vaalea** jättävät valinnan paneelille. Tämä sopii seinäpaneeliin, jonka ulkoasun haluat pysyvän samana.

Kun paneeli pakottaa tilan, vain vaalea tai tumma tila muuttuu. Valitun teeman nimi ja mukautetut värit säilyvät. Kun palaat asetukseen **Seuraa Home Assistantia**, aiempi tila palautuu, tai jos tilaa ei ollut valittu, käyttöön tulee automaattinen tila. Paneelin pakottamaa tilaa ei koskaan tallenneta Home Assistant -tilille.

Nimetty Home Assistant -teema, jossa on vain yksi tila, voi edelleen määrätä ulkoasun. Jos Home Assistant ohittaa paneelin pyytämän tilan, tieto näkyy paneelin verkkokäyttöliittymän **Ajonaikainen vianmääritys** -kortissa ja `/diag`-raportin `[renderer]`-rivillä merkintänä `theme_overridden=true`.

Paneelin verkkokäyttöliittymä on tästä erillinen ja seuraa aina selainta, jolla sitä katsotaan.

<a id="using-a-separate-dashboard-app-instead"></a>

## Erillisen kojelautasovelluksen käyttö

Jos paneeli tarvitsee jonkin kohdassa [Rajoitukset](#limits) mainituista ominaisuuksista, avaa **Määritä**-sivu ja valitse toinen asennettu sovellus kohdassa **Kojelautasovellus**. Tallenna muutos, niin sovellus vaihtuu. Valitse toinen sovellus erikseen, sillä **automaattinen** (**<span lang="en">auto</span>** versiossa 1.0.7) käyttää sisäistä renderöintimoottoria aina, kun se on valmis.

<a id="limits"></a>

## Rajoitukset

- **Yksi Home Assistant -palvelin kojelautaa kohden.** Sisäinen renderöintimoottori ei vastaanota Companion-sovelluksen Android-push-ilmoituksia. Paneelisovelluksen ja integraation versiossa 1.1 se tukee [paneelin ilmoituskortteja](/fi/manage/notifications/) ja paikallista ilmoitusääntä yhteensopivissa paneeleissa. Useita palvelimia tai Companionin push-ilmoituksia varten käytä erillistä kojelautasovellusta, joka tukee niitä. Mikrofonilla varustetussa paneelissa paneelin oma [puheavustaja](/fi/manage/voice-assistant/) hoitaa Assist-puheohjauksen riippumatta käytössä olevasta kojelautasovelluksesta.
- **Ei tiedostonvalitsinta eikä casting-toistoa.** Sisäinen renderöintimoottori tukee kojelaudan videon toistoa koko näytöllä.
- Home Assistantin käyttöliittymän näyttämiseen tarvitaan edelleen **yhteensopiva järjestelmän WebView**. Vanhentunut WebView aiheuttaa tilavaroituksen verkkokäyttöliittymässä. Päivitä se [paneelillesi sopivalla tavalla](/fi/hardware/guides/update-the-webview/).
- Selaimessa kirjautuminen ja edistynyt ei-vuorovaikutteinen asennus toimivat ilman root-oikeuksia.
