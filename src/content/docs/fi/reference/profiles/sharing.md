---
title: Profiilien jakaminen ja ehdottaminen
description: Näin jaat paneeliprofiilin, tarkistat sen ennen käyttöä ja ehdotat sitä paneelisovellukseen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Jaa profiilisi

1. Hae jaettavan version koko YAML-teksti:
   - Valitse versiossa 1.0 **Profiili**-sivulla **Vie**.
   - Avaa profiili Panel Assistant 1.1:ssä kohdasta **Kaikki paneelit** → **Profiilit** ja kopioi koko teksti.
2. [Täytä metatiedot](#metadata-to-fill-in).
3. Kirjoita lyhyt README tai viesti, jossa kerrot testatun laitteiston ja laiteohjelmiston.
4. Lisää [vaiheittaiset testitulokset](/fi/reference/profiles/testing/) ja passiiviset diagnostiikkatiedot, joista olet poistanut arkaluonteiset tiedot. Katso, [mitä kannattaa kirjata](/fi/reference/profiles/testing/#what-to-record).
5. [Poista yksityiset tiedot](#privacy-and-redaction) kaikista tiedostoista ennen julkaisua.

Älä sisällytä profiiliin APK-paketteja, natiivikirjastoja, komentotulkin komentosarjoja, laiteohjelmistotiedostoja, kirjautumistietoja tai yksityisiä diagnostiikka-arkistoja. Toimita uusi ajuri erikseen ha-paneld-paneelisovellukseen. Profiili voi vaatia ajuria, kun se sisältyy julkaistuun versioon.

<a id="privacy-and-redaction"></a>

## Yksityisyys ja arkaluonteisten tietojen poistaminen

Poista seuraavat tiedot:

- paneelien nimet ja tunnukset sekä huoneiden nimet
- IP-osoitteet, myös julkiset IPv6-osoitteet, ja MAC-osoitteet
- Wi-Fi-verkkojen SSID-tunnukset tai kirjautumistiedot
- MQTT-palvelinnimet, käyttäjätunnukset ja salasanat
- Home Assistantin URL-osoitteet, käyttöoikeustunnukset, entiteettien tilat ja kojelautojen sisältö
- pakettien tai sovellusten yksityiset tiedot
- laitekohtaiset sarjanumerot tai valmistajan antamat laitekohtaiset tunnisteet. Säilytä ne vain, jos ne ovat ehdottoman välttämättömiä ja jaat ne tietoisesti.

Säilytä koontiversion malli- ja laitetiedot, Android-versio, ABI, valmistajan tuoteversio ja laitepolut. Ne auttavat yleensä tunnistamisessa. Tarkista ennen julkaisua myös raportti, josta on jo poistettu arkaluonteiset tiedot.

<a id="check-a-profile-before-you-use-it"></a>

## Tarkista profiili ennen käyttöä

Pelkkä profiilin julkaiseminen ei tarkoita, että projekti tukisi tai suosittelisi sitä. Allekirjoitus ei osoita, että profiili sopii paneeliisi. Kypsyystaso, kuten `verified`, kuvaa testinäyttöä, ei allekirjoituksen luotettavuutta.

1. Varmista, että [tunnistussäännöt](/fi/reference/profiles/format/#match) tunnistavat tuotteesi eivätkä pelkästään sen järjestelmäpiiriä (SoC).
2. Tarkista [ajurit](/fi/reference/profiles/format/#capabilities-and-compiled-drivers), käyttöoikeusvaatimukset, tiedostojärjestelmä- ja laitepolut, pakettisuositukset ja ytimen hallinnoimien päivityspakettien tunnukset.
3. Tarkista tekijä, lähde ja lisenssi sekä vertaa tiedoston tiivistettä julkaisijan ilmoittamaan tiivisteeseen.
4. Säilytä toimivaksi todettu versio ja varmista, että hallittu määritys tai oletusasetus sallii siihen palaamisen.
5. Esikatsele ja validoi profiili ja vertaa sitä kohdepaneelissa käytössä olevaan versioon.
6. Tallenna profiili ja ota se käyttöön alla olevien ohjeiden mukaan. Varmista, että joku on paneelin luona ensimmäisen testin aikana.

[Yhteisöprofiilin kokeiluohjeissa](/fi/reference/profiles/community/#trying-a-community-profile-safely) kerrotaan, miten lataat tiedoston ja palaat aiempaan versioon.

**Versiossa 1.0:** tallenna profiili paikallisesti **Profiili**-sivulla ja ota käyttöön vain juuri se versio, jonka tarkistit.

**Panel Assistant 1.1:ssä, kun paneelisovelluksen versio on 1.1:**

1. Avaa **Kaikki paneelit** → **Profiilit**, valitse kohde kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**.
2. Valitse ensimmäistä testiä varten **Uusi profiili** tai **Muokkaa kopiota**. Jaetun profiilin päivityksen tallentaminen voi päivittää automaattisesti paneelit, joille profiili on määritetty. Tämä koskee myös yhteydettömiä paneeleja, kun ne muodostavat yhteyden uudelleen.
3. Valitse **Tallenna profiili** ja määritä profiili sitten vain kyseiselle paneelille.

<a id="metadata-to-fill-in"></a>

## Täytettävät metatiedot

- pysyvä profiilitunnus ja profiilin sisältöversio
- paneeliperhe ja malli selkokielellä
- tekijä tai ylläpitävä organisaatio
- `metadata.source`: profiilin kotisivu
- `metadata.links`: valinnaiset tuote-, valmistaja-, yhteisö- tai viitesivut
- edelleenjakelun salliva lisenssi
- kypsyystaso alla olevasta taulukosta
- tarkat testatut mallit, Android-koontiversiot ja laiteohjelmistoversiot sekä tärkeät testaamattomat variantit
- rajoitukset, supistetut toiminnot ja palautusohjeet
- lähteet laitetiedoille, jotka eivät ole ilmeisiä tai joita ei voi tarkistaa ajon aikana.

Linkkien on käytettävä HTTPS:ää. Tarkat kentät on lueteltu [tiedostomuodon kuvauksessa](/fi/reference/profiles/format/#metadata-and-requires).

| Kypsyystaso    | Milloin tasoa käytetään                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Tiedosto perustuu lähinnä [Generic-profiiliin](/fi/reference/profiles/#starting-from-generic), laiteohjelmistoon tai myyntitietoihin. |
| `experimental` | Profiilia on käytetty laitteella, mutta tärkeitä ohjaimia tai laiteohjelmistovariantteja ei ole vahvistettu.                          |
| `verified`     | Ilmoitettu toiminta on testattu mainitulla laitteistolla, ja sekä aiempaan versioon palaamisesta että palautuksesta on näyttöä.       |

Kirjaa arvaus aina rajoitukseksi, älä koskaan ominaisuudeksi.

<a id="propose-a-profile-for-the-panel-app"></a>

## Ehdota profiilia paneelisovellukseen

Sovellukseen sisältyvä profiili toimitetaan ha-paneldin mukana, eikä sitä voi muokata asennetussa sovelluksessa. Suosio tai kelvollinen tiedosto ei riitä. Liitä ehdotukseen kaikki, mitä [jakaisit profiilin mukana](#share-your-profile), sekä seuraavat:

- tunnistuksen testiaineisto, jossa tarkat säännöt tarkistetaan ennen yleisiä ja jossa on sekä oikeita osumia että lähes täsmääviä tapauksia
- testit, jotka kattavat skeeman ja kaikkien profiilien ominaisuuksille asetetut muuttumattomat ehdot
- näyttö jokaisesta korotettuja oikeuksia vaativasta polusta, valitusta ytimen hallinnoimasta päivityspaketista ja laitetiedosta, jota sovellus ei voi itse havaita
- näyttö siitä, että profiili toimii turvallisesti myös toimintojen rajoittuessa
- validointi kullekin ilmoitetulle laiteohjelmistoperheelle tai selkeä erittely varianteista tai rajoituksista, jos kattavuus on puutteellinen
- paikan päällä valvotut testit, joissa tarkistetaan käyttäjälle näkyvät laitteistotoiminnot, aiempaan versioon palaaminen ja se, ettei näyttö jää koskaan tyhjäksi
- julkinen laitesivu, jossa kuvataan SoC/ABI, näyttö, anturit, ledit, releet, painikkeet, radiot, käyttöoikeudet ja käyttöönottotapa
- päivitykset tuettujen laitteiden hakemistoon ja paneelilaitteiston vikailmoitusmallien molempiin luetteloihin
- julkiset lataus- tai arkistotiedot laiteohjelmistosta, jos sen edelleenjakelu on lain mukaan sallittua, mutta ei itse laiteohjelmistotiedostoja
- julkaisutiedot, joissa kuvataan vaikutus käyttöönottoon ja nykyisissä asennuksissa mahdollisesti tarvittavat toimet.

Profiili voi jäädä kypsyystasolle `draft` tai `experimental`, kunnes toiminnasta fyysisellä laitteella on näyttöä.

<a id="maintain-a-shared-profile"></a>

## Jaetun profiilin ylläpito

- Julkaise jokainen muutos [uutena sisältöversiona](/fi/reference/profiles/format/#identity-and-versions). Älä koskaan muuta jo julkaistua versiota.
- Säilytä vanhat tiedostot ja tiivisteet.
- Nosta esiin tunnistuksen, ajurien, käyttöoikeuksien ja oletusarvojen muutokset. Erota pelkät metatietokorjaukset toiminnan muutoksista.
- Testaa vanhimmalla yhteensopivaksi ilmoittamallasi ha-paneld-versiolla ja uudelleen ytimen skeeman tai ajurien muutosten jälkeen.
- Jos lopetat ylläpidon, kerro siitä lähteen metatiedoissa ja rajaa testattujen laiteohjelmistoversioiden aluetta.
