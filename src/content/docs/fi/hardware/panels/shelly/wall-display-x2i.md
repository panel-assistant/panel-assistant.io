---
title: Shelly Wall Display X2i
description: Shelly Wall Display X2i:n laitteistotiedot. Tämä 6,9 tuuman RK3326-S-paneeli käyttää Android 11:tä ja koodinimeä Jenna. Tiedot on mitattu fyysisellä laitteella.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tuumaa, 1440 × 720
support: Täysi
root: 'Root-oikeuksia ei tarvita; käyttöönotto vaatii USB-virheenkorjauksen, jonka avaaminen riippuu laiteohjelmistosta'
webview_ships_with: 'Chromium 131.0.6778.200 laiteohjelmistossa 2.5.4'
webview_can_reach: 'Chromium 131 — ennen laiteohjelmistoa 2.8.5 mitatusti vain valmistajan toteutus; uudempaa Shellyn allekirjoittamaa toteutusta ei ollut. 2.8.5 lisää omistajan valittavan WebView’n; sen toteutuksia ei ole varmennettu tällä X2i:llä. Chromium 131 ei enää saa Chromium-projektin tietoturvakorjauksia'
released: '2025-12 (arvio)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä päivitä Shelly Wall Display X2i -paneelia laiteohjelmistoversioon 2.8.6 tai 2.8.7 ennen kuin yhteensopivuus on varmennettu.** Laiteohjelmistoversioissa 2.8.6 ja 2.8.7 on poistettu tarkistus, jolla tietyt mallit voitiin ohittaa, kun laitteen omistaja lukitsi aloitussovelluksen. Tilalle on lisätty `ACTION_PREFERRED_ACTIVITY_CHANGED`-tapahtuman valvonta. Aina kun Stargaten pääaktiviteetti suoritetaan tai HOME-sovellus vaihtuu, valvonta asettaa Shellyn Stargaten laitteen omistajan oikeuksilla ehdoitta uudelleen pysyvästi ensisijaiseksi HOME-sovellukseksi. Laiteohjelmistoversio 2.8.6 poistaa myös toiminnon **Uninstall all updates**, joten aiempaan versioon ei voi palata asetuksista. Katso [malliston laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Tämä on ainoa oikealla laitteistolla tutkittu Shelly Wall Display.** Historialliset mittaukset ovat yhdestä myyntilaitteesta tehdasohjelmistolla 2.5.4 ja sitten versiolla 2.7.4. Valittuja toimintoja on sittemmin tarkistettu versioilla 2.8.2, 2.8.3, 2.8.4 ja 2.8.5 julkaisun 1.0 kehityksen aikana; [laiteohjelmisto-osio](#firmware-and-why-the-shipped-version-matters) kirjaa niiden rajat. Teknisten tietojen taulukko yhdistää nämä mittaukset Shellyn omiin tuotetietoihin. X2i:n kautta opittu tieto Shellyn laiteohjelmistosta muovaa myös [X1i:n](/fi/hardware/panels/shelly/wall-display-x1i/) ja [XL:n](/fi/hardware/panels/shelly/wall-display-xl/) tukea [tuoteperheen sivun](/fi/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) mukaisesti; tämän sivun laitteistotiedot koskevat vain X2i:tä.
:::

Wall Display X2i, laiteohjelmiston koodinimi **Jenna**, on 6,9 tuuman 1440×720-paneeli, jossa on Rockchip RK3326 (neljä Cortex-A35-ydintä), Android 11 ja arm64-v8a. Shellyn tekniset tiedot nimeävät RK3326-S-version; itse piiri ilmoittaa vain RK3326-perheen, mikä on tämän kanssa yhteensopivaa. Se kuuluu nykyaikaiseen **WallDisplayV2**-OTA-haaraan X1i:n, XL:n, Maverickin ja Daynan kanssa, ja siinä on sisäänrakennettu AppStore.

Panel Assistant toimii siinä tavallisena Android-sovelluksena. **Mitattu käyttöönotto ja päivittäiset ohjaukset toimivat ilman root-oikeuksia**: asennus, omien käyttöoikeuksien myöntäminen, anturit, kirkkaus, aloitusnäytön haltuunotto sekä näytön täydellinen sammutus ja herätys. [Version 2.8.2 kehitystarkistukset](#firmware-and-why-the-shipped-version-matters) kattavat vain siellä luetellut toiminnot. Root-oikeudet antaisivat yhä muutamia etuoikeutettuja lisätoimintoja, jotka on lueteltu osiossa [Mitä tästä laiteohjelmistosta puuttuu](#what-this-firmware-does-not-have). X2i on siten vähiten rajoittava tässä dokumentoitu Shelly Wall Display ja ainoa, jolla on vahvistettu asennuspolku.

<a id="also-sold-as"></a>

## Myydään myös nimillä

Shelly Wall Display X2i, laiteohjelmiston koodinimi Jenna.

|                  |                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | RK3326-S Shellyn tietojen mukaan; piiri ilmoittaa RK3326-perheen, neljä Cortex-A35-ydintä                                                                                                                                                                                                                                                         |
| Näyttö           | **1440×720**, 6,9 tuumaa, 240 dpi                                                                                                                                                                                                                                                                                                                 |
| Android          | 11 (API 30), arm64-v8a, `user`-koonti                                                                                                                                                                                                                                                                                                             |
| WebView          | Toimitettaessa Chromium **131.0.6778.200**, yli Panel Assistantin vähimmäisversion; ennen 2.8.5:tä vain valmistajan toteutus, ei uudempaa Shellyn allekirjoittamaa toteutusta; Shellyn versiossa 2.8.5 lisäämiä valittavia WebView-toteutuksia ei ole varmennettu tällä X2i:llä. Chromium 131 ei enää saa Chromium-projektin tietoturvakorjauksia |
| Anturit          | Läheisyys ja ympäristön valo, molemmat tavallisia Android-antureita ilman lupavaatimusta; **ei lämpötila- eikä kosteusanturia**                                                                                                                                                                                                                   |
| Mikrofoni        | Sisäänrakennettu; herätesana ja äänikomennot toimivat paneelin lähellä, mutta äänen poiminta huoneen toiselta puolelta on heikkoa                                                                                                                                                                                                                 |
| Rele             | Vaihdettava alusta: vakiona 1 lähtö, lisävarusteena 2 lähdön alusta. Kytkentä ilman root-oikeuksia vahvistettu; suora Panel Assistant -ohjaus saatavilla paneelisovelluksesta 1.0.1 alkaen; katso [Releet](#relays)                                                                                                                               |
| Root             | Ei tarvita. Käyttöönotto käyttää USB-virheenkorjausta; katso laiteohjelmistosta riippuva [kehittäjätilan avaaminen](#unlocking-developer-mode)                                                                                                                                                                                                    |
| Julkaistu        | Noin joulukuussa 2025 (arvio); Shelly julkaisi X2i:n Euroopassa vähin äänin noin 22. joulukuuta 2025 ([julkaisua käsittelevä artikkeli, Notebookcheck, joulukuu 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                   |

<a id="unlocking-developer-mode"></a>

## Kehittäjätilan avaaminen

Alla oleva piilotettu avaus vahvistettiin aiempaa laiteohjelmistoa, myös versiota 2.5.4, käyttävällä X2i:llä. Sen saatavuus riippuu laiteohjelmistosta: [omistajaraportti versiosta 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) kertoo, ettei laitteen tietonäkymän sarja enää avaa kehittäjätilaa. Raportti ei osoita pysyvää poistoa eikä kaikkien mallien toimintaa. Jos se ei ole käytettävissä, pyydä Shellyltä oman täsmällisen mallisi ja laiteohjelmistosi tuettu kehittäjätilamenettely ennen asennusyritystä.

Vahvistetussa laiteohjelmistossa avaa <span lang="en">**Settings → General → About Device**</span> ja napauta näiden kahden rivin oikeassa reunassa olevia **arvoja** tässä järjestyksessä:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![X2i:n laitetietonäkymä. Laitteistotietokortti näyttää sarjanumeron, laitetunnisteen, numeerisen laitetunnisteen ja laitteistorevision; kolme ensimmäistä arvoa on peitetty kuvassa. Alla oleva ohjelmistotietokortti näyttää laiteohjelmistoversion, päivämäärän, WebView'n ja WebView-version. Ylemmän kortin Hardware Revision -rivillä ja alemman kortin FW Version -rivillä oikealla oleva arvo on rajattu yhtenäisellä viivalla ja vasemmalla oleva nimeke katkoviivalla. Korttien alla ovat kaatumisraporttien kytkin ja päivitysten tarkistuspainike.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Napauta kahta yhtenäisellä viivalla rajattua arvoa. Jos mitään ei avaudu, napauta kahta katkoviivalla rajattua nimekettä samassa järjestyksessä.** Avasimme kehittäjätilan kahdessa X2i-paneelissa. Toinen reagoi vain arvojen ja toinen vain nimekkeiden napautuksiin. Molemmissa oli laiteohjelmistoversio 2.5.4. Emme tiedä, mistä ero johtuu.

Korttien otsikoiden <span lang="en">"Hardware Information"</span> ja <span lang="en">"Software Information"</span> napauttaminen ei vaikuta mihinkään. Oikeat napautuskohteet eivät takaa avauksen saatavuutta laiteohjelmistossasi.

Näyttö palaa aloitusnäkymään muutaman sekunnin toimettomuuden jälkeen, joten napauta tasaiseen tahtiin pysähtymättä tarkistamaan napautusten välissä.

Mitatussa aiemmassa laiteohjelmistossa kehittäjäasetukset ja USB-virheenkorjaus ilmestyivät tämän jälkeen asetuksiin. USB-A–USB-C-kaapeli yhdisti paneelin adb:hen **ilman näytöllä hyväksyttävää valtuutuskehotetta**. Nämä havainnot eivät osoita samaa käyttöönottotoimintaa myöhemmissä laiteohjelmistoissa.

Verkko-ADB:n käyttöönottoon X2i:llä ilman tietokonetta ei tunneta keinoa. Kun USB-virheenkorjaus on käytettävissä, asenna USB:n kautta [selainasennusohjelmalla](/fi/install/install-over-usb/).

:::caution
USB-C–USB-C-kaapeli **ei syötä paneeliin virtaa eikä tunnista sitä USB-laitteena**. USB-portti on kytketty vanhanmalliselle isännän virransyötölle, joten USB-C-lähde ei kytke syöttöä. Käytä USB-A–USB-C-kaapelia Shellyn omien ohjeiden mukaisesti.

**Kaapelityyppi ei kerro kaikkea, ja tämä voi viedä kokonaisen iltapäivän.** Paneelille hyvin virtaa syöttävä kaapeli ei välttämättä välitä dataa, ja näyttö syttyy kummassakin tapauksessa. Tässä tarvittiin viisi kaapelia. Katso tuoteperheen sivun [Paneelin yhdistäminen tietokoneeseen](/fi/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Huomaa myös, että **releliittimet ovat toimimattomia paneelin käyttäessä USB-virtaa**. Releiden toimintaa voi tarkistaa vain paneelin käyttäessä verkkovirtaa virransyöttöalustan kautta.
:::

<a id="installing-panel-assistant"></a>

## Panel Assistantin asentaminen

[Selainasennusohjelma](/fi/install/install-over-usb/) suoritti asennuksen tehdaslaitteeseen USB:n kautta ilman root-oikeuksia: se sivulatasi sovelluksen ja myönsi kaikki tarvittavat luvat, mukaan lukien esteettömyyden, asetusten kirjoittamisen ja muiden sovellusten päällä näyttämisen. Tästä eteenpäin Panel Assistant 1.0 viimeistelee X2i:n käyttöönoton:

- **Se myöntää yhden näytön täydellisen sammutuksen tarvitseman lisäluvan.** Shellyn laiteohjelmisto pitää näytön päällä paneelin saadessa virtaa, ja sovellus tarvitsee luvan kumota tämän näytön ollessa pois päältä ja palauttaa sen myöhemmin. Panel Assistant myöntää luvan käyttöönotossa ja uudelleen joka päivityksen jälkeen.
- **Se asettaa näyttö- ja tekstikoon** tälle näytölle sopiviksi, jotta hallintanäkymä ja paneelin omat sivut ovat oikeassa mittakaavassa ensimmäisestä käynnistyksestä.
- **Se poistaa Shellyn kulmapeitteen käytöstä**, eli pienen Shelly-ohjaimen, jonka laiteohjelmisto muuten piirtää kaikkien sovellusten päälle, jotta hallintanäkymä on siisti. Kun navigointipalkki näkyy ja sen käynnistin on <span lang="en">**Auto**</span>-tilassa, avaa <span lang="en">**Launcher**</span> ja valitse Shellyn sovellus, jos se näkyy sovellusvalikossa kuten mitatulla X2i:llä.
- **Se opastaa läheisyysasetuksissa.** Muutama käden liike paneelin edessä opettaa lähellä olevan ja vapaan tilan eron, mikä mahdollistaa näytön herättämisen heilautuksella.

Kaksi käyttöönoton yksityiskohtaa on hyvä tietää ennen aloittamista:

- **Wi-Fi yhdistetään paneelissa asennuksen aikana.** Pakasta otetulla paneelilla ei ole vielä verkkoa. Kun sovellus on asennettu, USB-asennusohjelma avaa X2i:n Wi-Fi-asetukset kaapelin kautta, odottaa, kun yhdistät sen siellä, ja jatkaa sitten suoraan käyttöönottoon samassa selainvälilehdessä. Jos ohitat tämän vaiheen, voit yhdistää Wi-Fi-verkkoon myöhemmin paneelin näytön kohdasta **Verkkoasetukset**.
- **Käyttöönotto yrittää tehdä Panel Assistantista aloitussovelluksen ja tarkistaa tuloksen.** Noudata tarvittaessa jäljellä olevaa valintaohjetta. Aloitussovellukseksi asettaminen toimii ilman root-oikeuksia ja säilyy sen jälkeen luotettavasti. Shellyn aloitusnäkymään palauttava valvonta ei ota sitä takaisin.

<a id="screen-off-and-waking"></a>

## Näytön sammutus ja herätys

Panel Assistant **1.0**:sta alkaen paneelisovellus sammuttaa X2i:n taustavalon kokonaan Shellyn paikallisen Stargate-API:n kautta ilman root-oikeuksia Androidin pysyessä hereillä. Ensimmäinen herätysele käsitellään niin, ettei se samalla ohjaa hallintanäkymää. Aiemmat julkaisut pystyivät vain himmentämään näytön.

**Jos Shellyn salasanasuojaus on käytössä**, näytön API vaatii Digest-todennuksen. Jos paikallinen API ei voi sammuttaa näyttöä, paneelisovellus kokeilee Androidin näytön aikakatkaisua ja sitten laitehallinnan näyttölukitusta, jos saatavilla. Jos kumpikaan ei toimi, se voi himmentää näytön. Home Assistant voi pyytää näytön käynnistystä Androidin lepotilan jälkeen. [Laiteohjelmistotarkistuksessa](#firmware-and-why-the-shipped-version-matters) näyttö palautui, kun Shellyn salasanasuojaus poistettiin.

Herätystavat ovat:

- **Kosketus.** Yksi kosketus herättää paneelin; kaksoisnapautusta ei tarvita.
- **Heilautus tai lähestyminen.** Panel Assistant seuraa läheisyysanturia ja herättää paneelin jonkun tullessa lähelle. Tämä vaatii läheisyyskalibroinnin käyttöönotossa.
- **Home Assistant.** Käynnistä paneelin näyttö käsin tai automaatiolla.

Läheisyyskalibrointi mahdollistaa myös paneelin pysymisen hereillä jonkun ollessa lähellä. Nämä ominaisuudet todettiin aiemmissa mittauksissa; [version 2.8.2 kehitystarkistukset](#firmware-and-why-the-shipped-version-matters) kattavat syötetyn herätyksen ja Home Assistant -palautuksen, mutta fyysisen kosketuksen ja läheisyyden tarkistukset ovat yhä tekemättä. X2i:ssä ei ole herätyksen jälkeen ohitettavaa fyysistä painiketta tai lukitusnäyttöä.

<a id="sensors"></a>

## Anturit

Läheisyys ja ympäristön valo ovat molemmat käytettävissä Androidin tavallisen anturi-API:n kautta ilman lupaa. Panel Assistant raportoi lukevansa läheisyyttä raakamuotoisella Sensortek-reitillään Android-anturin sijaan. Sen oma diagnostiikka nimeää reitin `driver_raw16`:ksi, ja se ilmoittaa arvovälillisen signaalin lähellä/kaukana-lipun sijaan. Kummassakin tapauksessa se lukee niitä tavallisena sovelluksena ilman etuoikeuksia. Läheisyysanturi on rekisteröity herätysanturiksi ja raportoi edelleen näytön ollessa kokonaan pois päältä, mikä mahdollistaa heilautuksella herättämisen. Molemmat osat ovat Sensortek STK3A5x -laitteita samassa I²C-osoitteessa.

X2i:ssä **ei ole fyysisiä painikkeita**. XL:n F1–F4-etupainikekartta ei koske tätä mallia.

X2i:ssä **ei ole lämpötila- eikä kosteusanturia**, joten itse paneelista ei saa huoneilmaston lukemia.

<a id="relays"></a>

## Releet

X2i:n virransyöttöalusta tarjoaa tiedostot `/sys/class/strelay/relay1` ja `relay2` kaikkien luku- ja kirjoitusoikeuksilla. Etuoikeudettomat kirjoitukset kytkivät koskettimia kuuluvasti mitatulla laitteella. **Suora Panel Assistant -releohjaus on saatavilla paneelisovelluksesta 1.0.1 alkaen**. Se käyttää näitä tiedostoja tavallisena sovelluksena, kun valittu profiili määrittää reitin ja käynnissä oleva sovellus voi lukea ja kirjoittaa sitä. Tämä ei osoita releohjausta kaikilla Shelly-malleilla.

Tätä mitattua reittiä koskee kaksi ehtoa:

- Releet ovat toimimattomia paneelin käyttäessä USB-virtaa. Ne tarvitsevat verkkovirtaa virransyöttöalustan kautta.
- Mitattu laiteohjelmisto on sallivassa tilassa. Pääsyn estävää käytäntöä valvova laiteohjelmistopäivitys voi estää sovelluksen, vaikka tiedostojen oikeudet näyttäisivät ennallaan.

Releohjaimet näkyvät Home Assistantissa, kun paneelin profiili ja käynnissä oleva laiteohjelmisto tukevat niitä.

<a id="what-this-firmware-does-not-have"></a>

## Mitä tästä laiteohjelmistosta puuttuu

- **Ei lainkaan Viimeisimmät-toimintoa.** Laiteohjelmisto ohittaa Viimeisimmät-näppäimen, eikä Androidin esteettömyyden Viimeisimmät-toimintokaan tee mitään. Molemmat testattiin tavallisella sovelluksella ja asetusten ollessa etualalla. Syy on kummankin alapuolella: järjestelmä kirjaa, ettei viimeisimpien tehtävien hakemistoa ole, joten mikään reitti ei tuota tehtävänvaihtajaa. Panel Assistant tarjoaa tällä paneelilla Takaisin- ja Aloitus-ohjaimet mutta ei Viimeisimmät-ohjainta.
- **Ei kameraa.** Laiteohjelmisto ilmoittaa kameraominaisuuksia ilman vastaavaa laitteistoa, eikä Android löydä kameroita. Profiilikaan ei ilmoita kameraa, joten Panel Assistant ei aiheellisesti tarjoa sellaista.
- **Ei root-oikeuksia.** Tehtaan komentotulkista ei löydy `su`-komentoa eikä tuettua tapaa saada root-oikeuksia. Käyttöönotto ja päivittäinen käyttö eivät tarvitse root-oikeuksia, ja Panel Assistant asentaa ja päivittää sovelluksen ilman niitä. Uudelleenkäynnistys paneelisovelluksesta vaatii yhä root-oikeudet. Navigointipalkki voi avata Shellyn käyttöliittymän mitatulla laiteohjelmistolla osion [Panel Assistantin asentaminen](#installing-panel-assistant) mukaisesti. Android 11 tai uudempi voi myös tarjota kuvakaappauksia ja napautuksia käyttöön otetun esteettömyyspalvelun kautta ilman root-oikeuksia. Etänapautuksiin sovelletaan edelleen suojausasetuksia. Sisäiset releet on kuvattu yllä.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Laiteohjelmisto ja toimitusversion merkitys

Tutkittu laite saapui tehtaalta versiona **2.5.4** ja päivitettiin myöhemmin versioihin **2.7.4**, **2.8.2** ja **2.8.3**; alla olevat tarkistukset ovat näiltä versioilta. Myöhemmin se tarkistettiin versioilla 2.8.4 ja 2.8.5, kuten [tuoteperheen sivulle](/fi/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps) on kirjattu. Havaittu 2.7.4-päivitys muutti laitteen omistajuutta keskeyttämättä Panel Assistantia:

- Versiossa 2.5.4 **ei ole lainkaan laitteen omistajaa eikä laitejärjestelmänvalvojaa**.
- **2.7.4 asentaa Shellyn käynnistimen laitteen omistajaksi.** Tutkitulla laitteella Panel Assistant ei menettänyt mitään: se pysyi aloitusnäyttönä, jatkoi toimintaansa ja pysyi verkossa Home Assistantissa. Laitteen omistaja ei rajoita muita sovelluksia. Versiosta 2.7.4 lähtien Shellyn käynnistin on suojattu paketti, jota ei voi poistaa käytöstä; tehtaan 2.5.4 toimi toisin, joten älä luota siihen.
- **2.8.3 säilyttää saman laitteen omistajan yhä ilman rajoituksia.** Omistajuustiedostot eivät ole muuttuneet versiosta 2.7.4, eikä Shellyn käynnistin estä muiden sovellusten asennusta, adb:n käyttöä tai esteettömyyspalvelun ajoa. **2026-10-15** Panel Assistant 1.0:n esiversion puhdas asennus Home Assistantin verkkoreitillä onnistui versiossa 2.8.3, ja paneeli näytti sen jälkeen Home Assistant -hallintanäkymänsä.
- **Version 2.8.5 tietoturvapaketti**, erillinen lataus tavallisesta 2.8.5-päivityksestä, otti testatussa X2i:ssä käyttöön adb-avaimen valtuutuksen: adb pyysi tämän jälkeen hyväksymään avaimen näytöllä. Tämä ei kuvaa tavallista pakettia, vanhempia laiteohjelmistoja eikä muita malleja.

**2026-10-12** tarkistettuna molemmat laiteohjelmistohaarat tarjosivat **vakaata 2.8.3:a**, koonti `20261012-141904/2.8.3-48174502c`, ilman betaa. **2026-10-13** yksi X2i, jossa oli **2.8.3**, koonti `20261012-141904/2.8.3-48174502c`, tarkistettiin allekirjoitetulla koonnilla Panel Assistant **1.0**:n kehityksen aikana. Valmistajan laiteohjelmistopäivitys säilytti sovellusasetukset, aloitusnäyttövalinnan ja Home Assistant -yhteyden. Alla olevat mitatut toiminnot tarkistettiin myös versiossa 2.8.2, koonti `20261008-101206/2.8.2-7bb488885`:

- **Asetusten palautus:** 84 tuettua asetusta palautettiin; käynnistysäänen vaimennus ja verkko-ADB olivat nimenomaisesti poissa käytöstä ja ohitettiin. Palautus- tai peruutusvirhettä ei raportoitu. Todellinen palautus tarkistettiin versiossa 2.8.3 valmistajapäivityksen jälkeen.
- **Päivitys Panel Assistantin kautta, vain versiossa 2.8.2:** tavallinen paikallaan tehtävä päivitys valmistui Home Assistantin kautta, ja Androidin asennusvahvistus hyväksyttiin. Sovellus säilytti asetuksensa ja aloitusnäyttöroolinsa, ja Home Assistant raportoi sen terveeksi jälkikäteen. Uudelleenkäynnistystä, nollausta tai asennuksen poistoa ei tarvittu. Tätä reittiä ei ole varmennettu versiossa 2.8.3.
- **Kirkkaus käynnistyksessä ja uudelleenkäynnistyksessä:** pyydetty kirkkaus säilyi molemmissa. API-sammutuksen ja syötetyn herätyksen jälkeen kirkkaus pysyi 5 ja 30 sekunnin kohdalla; päällekkäisistä kirkkauskomennoista uusin voitti. Ensimmäinen syötetty ele käsiteltiin herätyksenä avaamatta alla olevaa hallintanäkymän valikkoa.
- **Näytön ohjaus:** API-sammutus toimi Shellyn todennuksen ollessa pois käytöstä. Salasanasuojauksen ollessa päällä Androidin lepotila toimi varareittinä, ja Home Assistantin näytönkäynnistys palautti paneelin salasanasuojauksen poistamisen jälkeen. Syötetty napautus ei herättänyt nukkuvaa paneelia tässä testissä; fyysistä kosketusherätystä salasanasuojauksella ei ole varmennettu.

Nämä testit kattavat vain nämä toiminnot; näytönohjauskorjaukset julkaistiin versiossa 1.0. Ne eivät osoita täyttä yhteensopivuutta kummankaan laiteohjelmiston kanssa. Oikean sormen kosketus sekä pareittaiset lähellä/kaukana-läheisyysmittaukset ja ympäristön valomittaukset ovat vielä varmentamatta. Läheisyysajuri oli terve mutta vaati edelleen kalibroinnin. Ilmoita laiteohjelmistoversio raportoidessasi päivityksen jälkeisestä ongelmasta.

Uudemmissa malleissa oli versioissa **2.8.0**–**2.8.5** <span lang="en">**Uninstall all updates**</span> -toiminto, jolla voitiin palata valmistajan sovelluksen toimitusversioon. **Laiteohjelmistoversio 2.8.6 poistaa tämän toiminnon** ja lukitsee HOME-sovelluksen ehdoitta Androidin Device Owner -roolin oikeuksilla kaikissa WallDisplayV2-malleissa (`X2i`, `X1i`, `U1`, `D1` ja `XL`). Lukitus säilyy versiossa 2.8.7. Ensimmäisen sukupolven `WallDisplay`-käännöksessä on `DeviceAdminBridge`-tynkä, joka ei tee mitään. Pidä X2i versiossa **2.8.5 tai sitä vanhemmassa**, kunnes version 2.8.6 ja sitä uudempien versioiden yhteensopivuus on varmennettu. Tämän laitteen toimitusversio 2.5.4 on vanhempi kuin 2.6.2, joten Shellyn mukaan toiminto palauttaa myös tehdasasetukset. Ota ensin erilliset Panel Assistant- ja Shelly-asetusten varmuuskopiot; kumpikaan ei ole täydellinen Android-palautuskuva. Panel Assistantin säilymistä toiminnon läpi ei ole varmennettu. Tarkat rajat ovat [tuoteperheen palautusmuistiinpanoissa](/fi/hardware/panels/shelly/#returning-to-the-shipped-version).

Katso `WallDisplayV2`-haaran OTA-rajapinnat ja laiteohjelmistojen versiohistoria [Wall Display -tuoteperheen sivulta](/fi/hardware/panels/shelly/).

<a id="lower-level-access"></a>

## Alemman tason pääsy

Täydellisyyden vuoksi, vaikka Panel Assistant ei tarvitse näistä mitään:

- `adb reboot loader` siirtää paneelin Rockchip Loader -tilaan, jossa osiotaulukon voi lukea oikein. **Lukuvirhe 32 MiB:n kohdalla:** Kaikki sektorit absoluuttisesta LBA-osoitteesta `65536` (`32.0 MiB`) alkaen palautuvat hiljaisesti `0xCC`-täytteenä, vaikka komento päättyy tilakoodiin 0. Tämän vuoksi `boot` katkeaa 7 MiB:n jälkeen ja osioiden `recovery`, `super`, `stback` ja `userdata` luenta tuottaa vioittunutta dataa. Menetelmällä ei saa luotettavia kokonaisia osiolevykuvia. Tarkista datan tunnistetavut (magic bytes), sillä poistumistila yksin ei osoita onnistumista. Älä koskaan kirjoita yhden laitteen `security`- tai `trust`-osiota toiseen laitteeseen.
- Maskrom-tila hylkää allekirjoittamattoman lataajan: käynnistys-ROM vaatii allekirjoituksen.
- Käynnistyslataaja ilmoittaa olevansa suojattu ja lukittu. Yhteisön root-menetelmä muuttaa käytössä olevaa käynnistysosiota, eikä tutkitulle laitteelle ole varmennettua palautuskuvaa kyseisen osion palauttamiseksi. Panel Assistant ei käytä tällaista muutosta.

<a id="source"></a>

## Lähde

[Shelly Wall Display X2i -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
