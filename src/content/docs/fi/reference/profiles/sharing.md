---
title: Profiilien jakaminen ja osallistuminen
description: Miten yhteisön paneeliprofiili paketoidaan, tarkastetaan ja jaetaan turvallisesti ja mitä profiililta vaaditaan, jotta se voidaan toimittaa paneelisovelluksen mukana.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Ajonaikaisilla profiileilla paneelitukea voi jakaa ilman, että jokainen käyttäjä kääntää ha-paneldin itse. Kaikilla jaetuilla tiedostoilla ei ole virallista tukea. Yhteisön kokeiluista kannattaa tehdä helppoja ja samalla kertoa selvästi profiilin alkuperä, näyttö ja kypsyystaso.

<a id="community-and-curated-profiles"></a>

## Yhteisöprofiilit ja projektin ylläpitämät profiilit

**Yhteisöprofiili** kirjoitetaan ja jaetaan itsenäisesti. Paneelin ylläpitäjä asentaa sen erikseen. Se voi käyttää koko julkista profiiliskeemaa ja käännettyjen ajurien luetteloa. Julkaisu vikailmoituksessa, keskustelufoorumilla tai kolmannen osapuolen repositoriossa ei merkitse, että projekti tukisi profiilia tai takaisi sen turvallisuuden.

**Mukana toimitettava profiili** toimitetaan ha-paneldin mukana. Sitä ei voi muuttaa asennetussa sovelluksessa, ja se noudattaa projektin julkaisu-, katselmointi-, testaus- ja dokumentointivaatimuksia. Käyttäjä voi viedä profiilin tai luoda paikallisen kopion. Paikalliset muutokset eivät muuta sovelluksen mukana tulevaa lähdettä.

Yhteisöprofiilin hyväksyminen mukaan sovellukseen on erillinen päätös. Suosio tai validi skeema ei riitä. Tunnistuksesta, teknisesti tarkistamattomista laitetiedoista, korotettujen oikeuksien reiteistä, laiteohjelmistojen kattavuudesta ja turvallisesta toiminnasta puuttuvien ominaisuuksien tapauksissa tarvitaan tarkastettavaa näyttöä.

<a id="metadata-and-provenance"></a>

## Metatiedot ja alkuperä

Täydennä profiilin metatiedot ennen jakamista:

- pysyvä profiilitunnus ja profiilin sisältöversio
- ymmärrettävä paneeliperheen tai mallin nimi
- kirjoittaja tai ylläpitävä organisaatio
- lähde tai kotisivu, josta päivitykset ja näyttö löytyvät
- valinnaiset tuote-, valmistaja-, yhteisö- tai viitelinkit, joiden kohdepalvelimen nimi näytetään
- edelleenjakelun salliva lisenssi
- kypsyystaso, kuten **draft**, **experimental** tai **verified**
- tarkat testatut mallit, Android-koontiversiot ja laiteohjelmistoversiot
- tärkeät testaamattomat variantit
- rajoitukset, puuttuvat ominaisuudet ja palautusohjeet
- lähdeviitteet laitetiedoille, joita ei voi tarkistaa ajon aikana.

Käytä arvoa **draft** (luonnos), kun tiedosto perustuu lähinnä Generic-luonnokseen, laiteohjelmistoon tai myyntitietoihin. Käytä arvoa **experimental** (kokeellinen), kun profiili on otettu käyttöön laitteella mutta tärkeitä ohjaimia tai laiteohjelmistovariantteja ei ole vahvistettu. Käytä arvoa **verified** (vahvistettu) vain, kun luvattu toiminta on testattu ilmoitetulla laitteistolla ja palautuksen toimivuudesta on näyttöä. Tunnisteet kuvaavat näytön tasoa. Ne eivät kerro koodin allekirjoituksen luotettavuudesta.

Kirjaa oletus rajoitukseksi, älä toimivaksi ominaisuudeksi. Esimerkiksi anturiajurin löytyminen ytimen määrityksestä ei osoita, että anturi on asennettu, kytketty, Androidin käytettävissä tai ha-paneldin saavutettavissa.

Profiilin linkit on tarkoitettu viitteiksi. Ne eivät ole suoritettavia määrityksiä tai suosituksia. Niiden on käytettävä HTTPS:ää, ja ne avataan vain ylläpitäjän valinnasta. ha-paneld ei nouda niistä etäkuvia, metatietoja, komentosarjoja eikä profiilipäivityksiä. Käytä kenttää `metadata.source` profiilin ensisijaiselle sivulle ja kenttää `metadata.links` muille tuote-, valmistaja-, Wikipedia-, repositorio- tai viitesivuille.

<a id="what-to-share"></a>

## Mitä kannattaa jakaa

Hyödylliseen yhteisöprofiilipakettiin riittävät yleensä:

1. Viety YAML-versio.
2. Lyhyt README tai viesti, jossa kerrotaan testattu laite ja laiteohjelmisto.
3. Passiivinen diagnostiikka, josta on poistettu arkaluonteiset tiedot.
4. [Testaus- ja vianmääritysohjeen](/fi/reference/profiles/testing/) mukaiset vaiheittaiset testitulokset.
5. Lähdeviitteet tiedoille, joiden alkuperä ei ole ilmeinen.
6. Tunnetut palautusvaiheet ja rajoitukset.

Älä sisällytä profiiliin APK-paketteja, natiivikirjastoja, komentotulkin komentosarjoja, laiteohjelmistotiedostoja, tunnuksia tai yksityisiä diagnostiikka-arkistoja. Jos tarvitaan uusi ajuri, toimita se erikseen ha-paneldiin. Profiili voi vaatia ajuria, kun toteutus on saatavana julkaistussa ytimessä.

<a id="safe-exchange"></a>

## Profiilien turvallinen jakaminen

Tarkasta profiili määrityksenä, joka vaikuttaa fyysiseen laitteeseen:

- Lue tunnistussäännöt ja varmista, että ne tunnistavat tuotteesi pelkän SoC:n sijaan.
- Tarkasta kukin ajuri ja käyttöoikeusvaatimus.
- Tarkasta tiedostojärjestelmä- ja laitereitit, pakettisuositukset ja ytimen määrittämät päivityspakettien tunnukset.
- Varmista tekijä, lähde ja lisenssi sekä julkaisijalta saatu tiedoston tiiviste.
- Esikatsele, validoi ja vertaa kohdepaneelin käytössä olevaan versioon ennen tallennusta tai määritystä.
- Tallenna julkaistun 1.0-version <span lang="en">**Profile**</span>-sivulla paikallisesti ja ota käyttöön vain tarkastettu täsmällinen versio.
- Avaa yhteensopivassa Panel Assistantin 1.1-kehityskokoonpanossa **Kaikki paneelit** → **Profiilit**, valitse kohde kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**. **Tallenna profiili** tallentaa sisällön kirjastoon. Jaetun profiilin päivityksen tallennus voi päivittää sille määritetyt paneelit automaattisesti, myös yhteydettömät niiden muodostaessa yhteyden uudelleen. Käytä ensimmäisessä testissä itsenäistä profiilia ja määritä se erikseen vain yhdelle paneelille. Varmista, että joku on paneelin luona.
- Säilytä toimivaksi todettu palautusversio ja varmista, että hallittu määritys tai oletus sallii halutun palautuksen.

Tekijän erikseen julkaisema allekirjoitus voi auttaa varmistamaan alkuperän. ha-paneld ei tulkitse sitä käyttöoikeudeksi, eikä se ohita validointia, ajonaikaisia käyttöoikeustarkistuksia tai käyttöönoton vahvistusta. Allekirjoittamaton tiedosto ei välttämättä ole haitallinen. Allekirjoitus ei takaa sopivuutta juuri omaan laitteeseesi.

<a id="privacy-and-redaction"></a>

## Yksityisyys ja arkaluonteisten tietojen poistaminen

Poista seuraavat tiedot ennen kuin liität profiilin tai diagnostiikkaraportin julkiseen viestiin:

- paneelien nimet ja tunnukset sekä huoneiden nimet
- IP- ja MAC-osoitteet sekä maailmanlaajuisesti reititettävät IPv6-osoitteet
- Wi-Fi-verkkojen SSID-tunnukset ja kirjautumistiedot
- MQTT-palvelinnimet, käyttäjätunnukset ja salasanat
- Home Assistantin URL-osoitteet, tunnisteet, entiteettitilat ja kojelautasisältö
- pakettien ja sovellusten yksityiset tiedot
- laitekohtaiset sarjanumerot ja valmistajan tunnisteet, ellei tieto ole välttämätön ja sitä jaeta tietoisesti.

Tunnistamiseen hyödyllisiä tietoja ovat tavallisesti koontimalli, koontilaite, Android-versio, ABI, valmistajan tuoteversio ja rajatut laitepolut. Tarkasta myös automaattisesti puhdistettu raportti ennen julkaisua.

<a id="requirements-for-a-bundled-contribution"></a>

## Vaatimukset sovelluksen mukana toimitettavalle profiilille

Profiilin lisäämisehdotukseen tarvitaan kaikki yhteisöprofiilin aineistot sekä:

- tarkkoja sääntöjä ennen yleisiä arvioiva tunnistusaineisto, jossa on oikeita osumia ja lähelle osuvia tapauksia
- kattavuus skeemalle ja profiilien yhteisille ominaisuusehdoille
- näyttö jokaisesta korotettujen oikeuksien reitistä, valitusta ytimen määrittämästä päivityspaketista ja laitetiedosta, jota ei voi tarkistaa ajon aikana
- validointi kullekin ilmoitetulle laiteohjelmistoperheelle tai selvät variantit ja rajoitukset, jos testikattavuus on puutteellinen
- näkyvien laitteistotoimintojen testaus paikalla olevan henkilön kanssa sekä näyttö palautuksesta ja siitä, ettei tyhjä näyttö voi jäädä reagoimattomaksi
- julkinen laitesivu, jossa kuvataan SoC ja ABI, näyttö, anturit, ledit, releet, painikkeet, radiot, oikeudet ja käyttöönottotapa
- päivitykset tuettujen laitteiden hakemistoon ja molempien paneelilaitteiston ilmoitusmallien luetteloihin
- julkiset tiedot laiteohjelmiston hankinnasta ja arkistoinnista silloin, kun edelleenjakelu on lain mukaan sallittua, lisäämättä laiteohjelmistotiedostoja repositorioon
- julkaisutiedot, joissa kuvataan vaikutus käyttöönottoon ja kerrotaan, tarvitaanko toimia nykyisissä asennuksissa.

Projekti voi pitää hyödyllisen profiilin yhteisö- tai kokeellisella tasolla, kunnes fyysisestä toiminnasta on näyttöä. Varovainen Generic-toiminta on parempi kuin vakuuttavan näköisen arvauksen toimittaminen sovelluksessa.

<a id="maintaining-a-shared-profile"></a>

## Jaetun profiilin ylläpito

Pidä julkaisut muuttumattomina. Julkaise muutoksille uusi sisältöversio ja säilytä vanhat tiedostot ja tiivisteet, jotta käyttäjä voi toistaa toimivan asennuksen. Nosta esiin tunnistuksen, ajurien, käyttöoikeuksien ja oletusarvojen muutokset. Pelkät metatietokorjaukset pitää voida erottaa toimintaa muuttavista versioista.

Testaa vanhimmalla yhteensopivaksi ilmoitetulla ha-paneld-versiolla ja validoi uudelleen ydinskeeman tai ajurin muutosten jälkeen. Jos ylläpito päättyy, kerro se lähteen metatiedoissa ja rajaa testattujen laiteohjelmistojen aluetta, jotta teksti ei anna ymmärtää yhteensopivuuden jatkuvan.
