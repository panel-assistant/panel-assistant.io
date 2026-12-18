---
title: Meta Portal 10" (2. sukupolvi)
description: Meta Portal 10" -älynäytön (2. sukupolvi, WD50JM) laitetiedot ja osto-ohjeet. Qualcomm QCS605, Android 10. Tiedot mitattiin fyysisellä laitteella, jossa Panel Assistantia käytettiin ilman root-oikeuksia.
vendor: Meta
model: Portal 10" (2. sukupolvi), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tuumaa, 1280 × 800
support: Alustava
root: Ei root-oikeuksia. Metan ADB-kytkin riittää käyttöönottoon.
webview_ships_with: 'Metan WebView, Chromium 131.0.6778.39 laiteohjelmistoversiolla 3051355900018050'
webview_can_reach: 'Chromium 138 — vain valmistajan WebView: Meta päivitti sen versioon 16.0.1 marraskuussa 2026. Muita toteutuksia ei hyväksytä. Tämä pääversio ei enää saa Chromiumin tietoturvakorjauksia.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. sukupolvi)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Tällä sivulla kuvattu Panel Assistantin käyttöönotto ja toiminta tehdaslaiteohjelmistolla mitattiin yhdellä myyntiin toimitetulla 10 tuuman Portalilla (2. sukupolvi).** Laitteessa oli Metan laiteohjelmisto `QKQ1.210213.001.3051355900018050` (Android 10, tietoturvakorjaus 2020-08-05), ja Panel Assistantia käytettiin ilman root-oikeuksia. Portal-tuki vaatii paneelisovelluksen version 1.0 tai uudemman. Mitään tällä sivulla kuvattua ei ole tarkistettu toisella Portal-mallilla. Muiden mallien käsittelystä kerrotaan [Meta Portal -malliston sivulla](/fi/hardware/panels/meta/).
:::

10 tuuman Portal (2. sukupolvi), malli **WD50JM**, on 10,1 tuuman vaakasuuntainen älynäyttö. Siinä on Qualcomm QCS605, noin 3 Gt RAM-muistia, 13 MP:n kamera omalla merkkivalolla, kaksi mikrofonia, kaiutin ja fyysinen yksityisyyskytkin. Metan [ADB-kytkin](#enabling-adb) riittää Panel Assistantille. Paneelisovellus asentuu USB:n kautta, tunnistaa Portalin ja lataa sille tarkoitetun laiteprofiilin. Kojelauta, kamera, mikrofoni, herätyssana, puhutut vastaukset, valoanturi ja näytön täydellinen sammutus toimivat ilman root-oikeuksia.

Portal on hyvä paneeli, mutta sen käyttöön liittyy poikkeuksellisia ehtoja, joista useimmat tulevat Metalta. Ostopäätöksen kannalta olennaiset asiat ovat kohdassa [Ennen ostamista](#before-you-buy).

:::tip
**Pysy kirjautuneena Meta-tilille**, sillä ADB-kytkin vaatii tilin PIN-koodin. **ADB-kytkin näyttää samalta päällä ja pois päältä**, joten tarkista tila tietokoneelta. **Varaudu ottamaan ADB uudelleen käyttöön uudelleenkäynnistyksen jälkeen.** Panel Assistantin päivityksissä käyttämä verkkovirheenkorjaus ei koskaan säily uudelleenkäynnistyksessä. Tehdasasetusten palautus käynnistyy, kun pidät **molemmat äänenvoimakkuuspainikkeet painettuina samalla, kun kytket virran, ilman tietokoneeseen kytkettyä USB-kaapelia**.
:::

<a id="also-sold-as"></a>

## Muita myyntinimiä

Meta Portal, Facebook Portal, Portal (2. sukupolvi), Portal 10", malli WD50JM. Android ilmoittaa malliksi `Portal`, laitteen ja piirilevyn tunnukseksi `omni`, tuotteeksi `omni_prod`, valmistajaksi ja merkiksi `Facebook` ja laitealustaksi `atlas`.

|                  |                                                                                                                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | Qualcomm **QCS605**, 8 ydintä                                                                                                                                                                                           |
| RAM              | Noin **3 Gt** (Android ilmoittaa 2,85 Gt)                                                                                                                                                                               |
| Tallennustila    | 6,7 Gt sovelluksille ja tiedoille, noin 3,9 Gt vapaana käyttöönoton jälkeen. Ei muistikorttipaikkaa.                                                                                                                    |
| Näyttö           | **1280×800** vaakasuunnassa, 10,1 tuumaa, **noin 149 ppi**, Androidin perustiheys 160 dpi. FocalTech-kosketusohjain, herätys kaksoisnapautuksella.                                                                      |
| Android          | 10 (API 29), tuotantokoontiversio `user`, SELinux pakottavassa tilassa, arm64-v8a                                                                                                                                       |
| WebView          | Metan oma WebView. Tehdasversio oli Chromium **131** ja Metan marraskuun 2026 päivityksen jälkeen versio on **138**. Vain valmistajan toteutus hyväksytään. Tämä pääversio ei enää saa Chromiumin tietoturvakorjauksia. |
| Anturit          | **Kiihtyvyysanturi** ja kallistuksen tunnistus, **ympäristön valo ja väri**. **Ei lähestymisanturia.**                                                                                                                  |
| Kamera           | **13 MP:n** kenno näytön kehyksen vasemmassa yläkulmassa, vieressä **vihreä kameran merkkivalo**. Sovelluksille, kuten paneelisovellukselle, tarjotaan 1280×720.                                                        |
| Ääni             | **Kaksi mikrofonia**, yksi kaiutin                                                                                                                                                                                      |
| Yksityisyys      | **Kolmiasentoinen liukukytkin**. Kamera ja mikrofonit käytössä, kamera peitettynä tai kamera peitettynä ja mikrofonit pois päältä.                                                                                      |
| Painikkeet       | Äänenvoimakkuuden lisäys ja vähennys. Ei virtapainiketta.                                                                                                                                                               |
| Radiot           | Wi-Fi ja Bluetooth, myös **Bluetooth Low Energy**                                                                                                                                                                       |
| Liitännät        | **USB-C**, käytetään ADB:hen                                                                                                                                                                                            |
| Root-oikeudet    | Ei root-oikeuksia. Ei `su`-komentoa eikä tunnettua tapaa avata käynnistyslataimen lukitusta. ADB otetaan käyttöön Metan omasta Debug-asetuksesta.                                                                       |
| Julkaistu        | 2019 (julkistus syyskuussa, myyntiin lokakuussa)                                                                                                                                                                        |

<a id="before-you-buy"></a>

## Ennen ostamista

Nämä asiat on hyvä tietää etukäteen, vaikka ne eivät ole este Portalin hankinnalle.

- **Tarvitset Facebook-tilin.** Metan käyttöönotto ei etene asetuksiin ilman kirjautumista. Vaihtoehtoina ovat Facebook ja WhatsApp. WhatsAppin QR-koodi ei tullut testissä näkyviin, mutta Facebook-kirjautuminen toimi. Voit luoda paneelia varten uuden tilin.
- **Tilille on jäätävä kirjautuneeksi.** ADB:n käyttöönotto kysyy käyttöönotossa luodun Meta-tilin PIN-koodia. Kun millekään tilille ei ollut kirjauduttu, emme löytäneet tapaa ottaa ADB:tä uudelleen käyttöön. Myös Metan näytön kautta tehtävä tehdasasetusten palautus lakkasi toimimasta. Vain [palautus painikkeilla](#recovery-factory-reset) palautti Portalin käyttöön. Älä poista tiliä äläkä poista Metan käyttöönottosovellusta käytöstä.
- **ADB ei pysy päällä.** Raporttien mukaan Metan ADB-asetus poistuu käytöstä jokaisessa uudelleenkäynnistyksessä, joten varaudu ottamaan se uudelleen käyttöön. Panel Assistantin päivityksissä käyttämä verkkovirheenkorjausyhteys katkesi jokaisessa kokeillussa uudelleenkäynnistyksessä. Tämä vaikuttaa [päivityksiin](#updates).
- **Kieltäydy laiteohjelmiston lataamisesta käyttöönotossa, jos voit.** Metan käyttöönotto tarjoaa päivityksen lataamista. Kieltäydyimme, joten kaikki tällä sivulla kuvatut testit tehtiin alussa mainitulla laiteohjelmistoversiolla. Ei tiedetä, muuttaako Metan uudempi laiteohjelmisto ADB:n käyttöä. Meta ei julkaise tapaa palata aiempaan versioon.
- **Meta ajaa Portal-palvelua alas.** Meta lopetti Portalien myynnin vuonna 2022 ja on sen jälkeen poistanut ominaisuuksia. Metan omia palveluita ja mahdollisesti kirjautumistapoja lakkaa todennäköisesti toimimasta lisää. Paneelisovellus ei ole riippuvainen niistä.
- **Tarvitset tietokoneen, jossa on Chromium-pohjainen selain, sekä USB-C-tiedonsiirtokaapelin.** Näitä tarvitaan kaikkien [USB:n kautta](/fi/install/install-over-usb/) asennettavien paneelien asennukseen.

<a id="enabling-adb"></a>

## ADB:n käyttöönotto

Meta ohjeistaa saman menettelyn kaikille Portaleille ([Meta, Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)):

1. Avaa Portalissa **Settings › Debug**.
2. Napauta **ADB Enabled** ja anna Meta-tilin PIN-koodi pyydettäessä.
3. Liitä Portal tietokoneeseen USB-C-kaapelilla.
4. Napauta ensimmäisellä kerralla Portalissa **Allow**, jotta laite luottaa tietokoneeseen.

:::caution
**ADB Enabled -kohta näyttää täsmälleen samalta kummassakin tilassa, ja jokainen napautus vaihtaa tilan.** Portalin näytöstä ei voi päätellä kytkimen tilaa. Ainoa varmistustapa on tietokoneelta. Portalin pitää näkyä selaimen USB-laiteluettelossa tai `adb devices` -komennon tulosteessa. Jos se ei näy, napauta kohtaa kerran lisää ja tarkista tila uudestaan. Vältä useita peräkkäisiä napautuksia.
:::

Verkko-ADB:n käyttöönottoa TCP-portissa 5555 ilman tietokonetta ei ole varmennettu. Käytä ensin yllä kuvattua USB-yhteyttä. Pelkän Metan ADB-kytkimen käyttöönottoa ei ole varmennettu verkkoasennustavaksi. USB-asennusohjelma valmistelee verkkovirheenkorjauksen myöhempiä päivityksiä varten. Root-oikeuksia ei tarvita.

<a id="installing-panel-assistant"></a>

## Panel Assistantin asennus

Asenna paneelisovellus Home Assistantista [USB-asennusohjelmalla](/fi/install/install-over-usb/). Portalin on oltava kytkettynä tietokoneeseen USB-C-kaapelilla ja ADB:n käytössä edellä kuvatulla tavalla. Panel Assistantia tarvitaan sovelluksen asentamiseen, yhdistämiseen ja päivittämiseen. Testatussa Portalissa asennusohjelma toimi normaalisti, sovellus avasi kojelaudan määritysnäkymän ja valitsi ensimmäisellä käynnistyksellä itse 10 tuuman Portalin (2. sukupolvi) profiilin.

Panel Assistant valmistelee Portalin asennuksen yhteydessä. Se asettaa paneelisovelluksen aloitusnäytöksi, myöntää mikrofonin käyttöoikeuden ja poistaa käytöstä Metan näytönsäästäjän sekä ylöspäin pyyhkäisemällä avattavan palkin. Näitä ei voi muuttaa Metan omasta asetussovelluksesta. Kameran käyttöoikeutta pyydetään Portalin näytöllä, kun otat kameran käyttöön ensimmäisen kerran.

Voit valita **kojelaudan zoomauksen**. Portalin omalla tiheysasetuksella kojelauta näkyy suurempana kuin muissa vaakasuuntaisissa paneeleissa. Paneelin profiili asettaa **Zoomaus (%)** -asetukseksi oletuksena **85**, jolloin Androidin omat näkymät pysyvät terävinä. Jos haluat muun koon, muuta asetusta [sisäisen renderöijän](/fi/manage/built-in-renderer/) asetuksissa.

[Lisää sen jälkeen paneeli](/fi/install/installing-ha-paneld/) Panel Assistantiin tavalliseen tapaan.

<a id="what-works"></a>

## Toimivat ominaisuudet

- **Kojelauta** toimii sujuvasti Metan omassa WebView’ssa (Chromium 131 ja Metan marraskuun 2026 päivityksestä lähtien Chromium 138).
- **Kamera** on oletuksena pois käytöstä, kuten kaikissa paneeleissa. Ota se käyttöön Määritä-välilehden **Kamera**-kortista. Kamera lähettää Home Assistantille 1280×720-videokuvaa ja valokuvia. Portalin vihreä kameran merkkivalo palaa käytön aikana.
- **Mikrofonit, herätyssana ja puhutut vastaukset.** Herätyssana tunnistettiin ja Home Assistantin puheputki vastasi Portalin kaiuttimesta. Katso [puheavustaja](/fi/manage/voice-assistant/).
- **Ympäristön valo**, myös väritieto, saadaan tavalliselta Android-anturilta mukautuvaa kirkkautta ja Home Assistantia varten.
- **Näytön täydellinen sammutus ilman root-oikeuksia.** Paneelisovellus sammuttaa näytön Androidin omalla näytön aikakatkaisulla. Taustavalo pimenee kokonaan. Portalin kuva jää näkyviin, jos kirkkaus asetetaan vain nollaan. Jos aikakatkaisu ei toimi, sovellus kokeilee ensin lukita näytön Androidin laitteen järjestelmänvalvojan oikeuksilla. Jos kumpikaan tapa ei toimi, sovellus himmentää näyttöä.
- **Herätys.** Näyttö herää kaksoisnapautuksella ja Metan omasta liiketunnistuksesta, kun joku liikkuu lähellä.
- Paneelisovelluksen navigoinnin **Käynnistin**-painike avaa sovelluksen oman käynnistimen. Profiili ohittaa Metan käynnistimen, jossa näkyy kellotaulu sovellusluettelon sijaan.

<a id="current-limitations"></a>

## Nykyiset rajoitukset

- **Automaattinen lepotila on oletuksena pois käytöstä, ja suosittelemme jättämään sen pois käytöstä.** Portalissa ei ole lähestymisanturia, joten paneelisovellus ei tiedä, onko joku näytön edessä. Näyttö sammui kosketuksettoman jakson jälkeen, vaikka paneelin edessä istui ihminen, ja Metan liiketunnistus herätti sen toistuvasti uudestaan. Liiketunnistus herättää näytön mistä tahansa liikkeestä, myös ohikulusta. Se herätti näytön ajoittain myös huoneen ollessa tyhjänä. Muut sovellukset eivät voi lukea Metan liiketunnistusta, joten paneelisovellus ei voi käyttää sitä läsnäolosignaalina. Voit silti kytkeä näytön pois päältä ja takaisin päälle Home Assistantista.
- **Kaksi kameran ilmaisinta.** Paneelisovellus näyttää oman kameran käyttöilmaisimensa näytön yläreunan keskellä. Portalin linssi ja vihreä merkkivalo ovat vasemmassa yläkulmassa. Näytön ilmaisin on tässä tarpeeton, eikä sitä voi poistaa käytöstä.
- **Metan äänenvoimakkuussäädin ei muuta median äänenvoimakkuutta**, jota käytetään puhutuissa vastauksissa ja kuulutuksissa. Median äänenvoimakkuus voi olla aluksi nolla, jolloin ensimmäistä vastausta ei kuule. Säädä se **Paneelin äänenvoimakkuus** -asetuksella tai paneelin äänenvoimakkuusentiteetillä Home Assistantissa. Metan säädin ei vaikuta siihen.
- **Androidin asetuksista suurin osa ei ole käytettävissä.** Meta korvaa Androidin asetussovelluksen omalla suppeammalla sovelluksellaan. Panel Assistant määrittää paneelisovelluksen tarvitsemat asetukset asennuksen aikana. Muita Android-asetuksia ei voi muuttaa itse paneelista.

:::danger
**Älä poista Metan käyttöönottosovellusta (`com.facebook.alohaapps.devicesetup`) käytöstä äläkä poista Meta-tiliä.** Kun tili poistettiin ja sovellus poistettiin käytöstä, testatusta Portalista katosivat sekä ADB-kytkin että Metan näytön kautta tehtävä tehdasasetusten palautus. Vain [palautus painikkeilla](#recovery-factory-reset) palautti laitteen käyttöön. Jätä Metan tili, asetukset ja käyttöönottosovellukset ennalleen.
:::

<a id="updates"></a>

## Päivitykset

Portal ei voi asentaa sovelluspäivityksiä itse, koska siihen tarvitaan root-oikeudet. Panel Assistant päivittää sen siksi verkkovirheenkorjauksen kautta. Portal poistaa verkkovirheenkorjauksen käytöstä jokaisen uudelleenkäynnistyksen yhteydessä, myös sähkökatkon jälkeen. Tällöin paneeli toimii edelleen nykyisellä versiolla ja Home Assistant näyttää korjausilmoituksen. Katso [Päivitykset ja palautus](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

Jotta Panel Assistant voi taas päivittää paneelin, ota [ADB](#enabling-adb) käyttöön, liitä Portal tietokoneeseen USB-kaapelilla ja käynnistä USB-asennusohjelma Home Assistantista. Katso [Paneeli, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Asennusohjelma ei asenna mitään Portalille, jossa sovellus on jo asennettu. Se ottaa verkkovirheenkorjauksen uudelleen käyttöön, jotta Panel Assistant voi päivittää paneelin. Tarkista päivityksen jälkeen, että Portal avaa kojelaudan edelleen [aloitusnäyttönään](#installing-panel-assistant).

<a id="privacy"></a>

## Yksityisyys

Portalissa toimii edelleen Metan oma ohjelmisto paneelisovelluksen rinnalla. Seuraavat tiedot ovat testatun laitteen mittaustuloksia. Täydellistä tarkastusta ei tehty.

**Metan ohjelmisto.** Noin 25 minuutissa tehdasasetusten palauttamisen jälkeen kaikki Metan sovellukset lähettivät yhteensä noin 3 Mt. Metan kuva-analyysi- ja läsnäolopalvelut lähettivät kumpikin alle 0,05 Mt. Jatkuva videon lähetys kuluttaisi paljon enemmän tietoa. Testijaksolla ei havaittu videon lähetystä, mutta lyhyt testi ei sulje pois satunnaista lähetystä. Useat Metan palvelut pitävät yhteyksiä auki Metan palvelimille. Metan järjestelmäohjelmisto kirjaa analytiikkatapahtumia, mukaan lukien jokaisen yksityisyyskytkimen käytön ja kameran merkkivalon tilan.

**Metan kuva-analyysi ei sytytä vihreää merkkivaloa.** Metan oma liike- ja läsnäolotunnistus tarkkailee huonetta erillisellä kevennetyllä kuvavirralla, joka toimii jatkuvasti sytyttämättä kameran merkkivaloa. Vihreä merkkivalo ilmaisee vain muiden sovellusten käyttämän kuvavirran. Paneelisovellus ei voi avata Metan analyysivirtaa. Vihreä valo palaa aina, kun paneelisovellus käyttää kameraa.

**Yksityisyyskytkin toimii paneelisovelluksessa.** Kun kytkin on kameran peittävässä asennossa, Android ilmoittaa, että kamera ei ole käytettävissä, ja paneelisovelluksen kamera lopettaa kuvien toimittamisen. Mikrofoni pois päältä -asennossa paneelisovelluksen puheavustaja ei kuullut mitään. Paneelisovellus seuraa versiosta 1.0 alkaen Androidin mykistystilan lisäksi Metan yksityisyystapahtumaa ja voi näyttää mikrofonin mykistyksen. Fyysisen kytkimen asennon vaihtumista ja käynnistystä mikrofoni käytössä ei ole vielä varmennettu tässä tilan ilmoitustavassa.

**Paneelisovellus.** Kamera on pois päältä, kunnes otat sen käyttöön. Kun kamera on käytössä, kuvavirta on lähiverkon asiakkaiden käytettävissä. Jos mikrofonin käyttö on sallittu, mukana kuuluu huoneen ääni. Assist ja Home Assistant -entiteetit käyttävät omaa Home Assistant -yhteyttäsi.

<a id="recovery-factory-reset"></a>

## Palautus tehdasasetuksiin

Portal voidaan palauttaa tehdasasetuksiin painikkeilla ilman Metan sovelluksia, toimivaa näyttöä tai ADB:tä:

1. Irrota virtajohto ja **irrota kaikki tietokoneeseen kytketyt USB-kaapelit**.
2. Pidä **molemmat äänenvoimakkuuspainikkeet** painettuina ja kytke virta takaisin. Pidä painikkeita painettuina, kunnes Portal näyttää, että tietoja poistetaan.

Palautus tyhjentää kaiken, myös paneelisovelluksen ja sen asetukset. Käy sen jälkeen Metan käyttöönotto uudestaan läpi, [ota ADB käyttöön](#enabling-adb) ja [asenna Panel Assistant](#installing-panel-assistant).

:::caution
**Jos USB-kaapeli on kytketty tietokoneeseen, sama painikeyhdistelmä ei palauta Portalin tehdasasetuksia.** Se käynnistää Qualcommin hätälataustilan, joka näkyy tietokoneella Qualcomm-USB-laitteena. Tila ei muuta mitään. Poistu tilasta irrottamalla virta, irrota USB-kaapeli ja yritä uudelleen.
:::

<a id="firmware"></a>

## Laiteohjelmisto

Yhteisön selvityksen mukaan tämä malli (koodinimi `omni`, laiteohjelmisto `3051355900018050`, ydin `4.9.227-perf+`) on testattu CVE-2026-43499-haavoittuvuuden kohde. Katso mahdolliset hyödyt, rajoitukset ja lähde [malliston tietoturvaa ja käyttöönottoa koskevasta kohdasta](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant ei ole testannut tätä haavoittuvuuden hyödyntämistä riippumattomasti.

[10 tuuman Portalin (2. sukupolvi) laiteohjelmistoluettelo](/fi/hardware/firmware/builds/meta-portal-10-gen2/) sisältää luetteloidut koontiversiot, Metan alkuperäiset latausosoitteet ja Internet Archiven kopiot.

<a id="source"></a>

## Lähde

[Meta for Developers, Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) kuvaa ADB-menettelyn ja luettelee tuetut mallit.
