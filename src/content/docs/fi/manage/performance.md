---
title: Suorituskyky
description: Miksi puhelimessa toimiva kojelauta voi tuntua hitaalta seinäpaneelissa, miten hitautta mitataan ja mitkä korjaukset vaikuttavat eniten.
---

Edullinen Android-seinäpaneeli voi tuntua hitaalta, nykiä vieritettäessä, näyttää tyhjää tai lakata päivittymästä, vaikka sama kojelauta toimisi hyvin puhelimessa tai tietokoneella. Selvitä ensin, kuinka paljon käsiteltävää Home Assistant lähettää paneelille. Mittaa sitten, kuinka paljon kojelauta ja laitteisto vielä rajoittavat suorituskykyä, ennen kuin harkitset paneelin vaihtamista.

:::tip
Yleinen syy on kojelaudalle tulevien Home Assistant -entiteettien tilojen ja päivitysten määrä. [Suorituskykyvertailussa](/fi/manage/drag-race/) kuvataan rinnakkain kaksi samanlaista paneelia, joiden renderöintimoottorit, WebView-moottorit ja entiteettitilaukset eroavat toisistaan. Suuri asennus voi kuormittaa vähätehoista paneelia tuhansilla entiteeteillä, joita se ei koskaan näytä. Jos käytät [sisäistä renderöintimoottoria](/fi/manage/built-in-renderer/), kokeile ensimmäiseksi entiteettisuodatusta.
:::

<a id="measure-before-changing-anything"></a>

## Mittaa ennen muutoksia

Paneelin Home Assistant -laitesivun **Vieraile**-painike avaa paneelin yleensä Panel Assistantin sivupalkissa. Jos paneeli on tavoitettavissa suoraan, voit avata sen verkkokäyttöliittymän myös määritetyssä osoitteessa (oletusportilla esimerkiksi `http://<panel-ip>:8888/`). Avaa paneelisovelluksen **Kojelauta**-välilehti (versiossa 1.0.7 **<span lang="en">Dashboard</span>**) ja mittaa samaa kojelautanäkymää suunnilleen yhtä pitkään ennen jokaista muutosta ja sen jälkeen.

- **Kojelaudan vaste**: aika siihen, että kojelautaa voi käyttää, ja renderöintimoottorin odottamattomat uudelleenlataukset. Kortissa näkyy myös mitattu napautusviive sekä hitain mitattu toiminto eriteltynä syötteen, tapahtumakäsittelijän ja esittämisen aikaosuuksiin. Jos WebView-mittaukset ovat käytettävissä, kortti näyttää myös pääsäikeen estymisen.
- **Home Assistantin tilatietovirta**: tilapäivitysten määrä sekunnissa, pakkaamattoman JSON-datan siirtonopeus, ensimmäisessä latauksessa saatujen tilojen määrä sekä näytteisiin perustuva arvio pääsäikeen viiveestä. Kun automaattinen entiteettien oppiminen on kerännyt entiteettikohtaisia liikennetietoja, kortissa näkyy lisäksi enintään kolme entiteettiä, joiden havaittu tilatietojen kokonaismäärä on suurin suunnilleen viimeisen tunnin ajalta. Kortti näyttää samalta ajalta myös niiden päivitysmäärät.
- **Suorituskyky** ja **Eniten kuormittavat prosessit**: suorittimen, muistin ja grafiikkasuorittimen tiedot, kellotaajuus, lämpötila sekä kuormittavimmat prosessit sen mukaan, mitä paneelista saadaan mitattua.
- **Kameran kuvavirta**, kun paneelissa on käytettävissä kamera: istunnon auki pitävät tilaajat, käytetty koodain, pyydetty ja toteutunut kuvataajuus sekä toteutunut bittinopeus ja koodaimen asettama yläraja. Jos toteutunut kuvataajuus on selvästi pyydettyä pienempi, kortti ilmoittaa siitä nimeämättä syytä. Mahdollisia syitä ovat kuvanoton tahdistus hämärässä, käytetty koodausreitti ja kilpailu videolaitteiston resursseista. Sovellus ei pienennä pyydettyä kuvataajuutta huomaamatta. Jos istunto ei pysty tarjoamaan pyydettyä nopeutta, kortissa näkyvät pyyntö ja koodaimelle annettu nopeus rinnakkain. Kortti jättää CPU-luvun pois, sillä laitteistokoodaus käyttää koodekkilaitteistoa, kuvan koostajaa ja sovellusta. Kameraa ei voi laskea yhden prosessin kuormaksi. Katso paneelin kokonaiskuormaa korteista **Suorituskyky** ja **Eniten kuormittavat prosessit**.
- **Entiteetit**-sivu, kun paneelissa on paikalliset entiteettisuodatuksen valinnat: mitä sisäinen renderöintimoottori tällä hetkellä tilaa, mitä automaattinen oppiminen löysi ja mitkä kojelaudan säännöt odottavat päätöstä.
- **Vianmääritysraportti** (`/diag`): voit kopioida raportin vikailmoitukseen, jos syy on edelleen epäselvä.

Sisäinen renderöintimoottori kerää selaimen mittaukset suoraan ilman root-oikeuksia tai WebView’n virheenkorjausta. Jos käytössä on erillinen kojelautasovellus, paneelisovellus voi näyttää renderöintimoottorin CPU-kuorman ja Androidin renderöintiluvut, kun root-oikeudet tai aputaustapalvelu ovat käytettävissä. Se ei kuitenkaan voi mitata erillisen sovelluksen todellista käyttöviivettä.

Tilatapahtumien pääsäieluku arvioi, kuinka kauan aikaa kuluu olennaisesta Home Assistant -viestinkuuntelijasta myöhempään tehtävään ajoitettuun takaisinkutsuun. Aikaan voi sisältyä paneelisovelluksen tarkkailijan, muiden käsittelijöiden ja mikrotehtävien työ sekä takaisinkutsun odotus. Siirtonopeus mittaa havaittujen WebSocket-viestien pakkaamatonta JSON-dataa.

Etsi yhteyksiä kaaviosta, jonka mittauksilla on yhteinen aikajana. Jos käyttöviiveen piikit osuvat runsaan tilaliikenteen ja pääsäiettä kuormittavien tilatapahtumien kohdalle, syy voi olla tilatietovirran koko. Pitkä käsittelyaika hiljaisen tilavirran aikana viittaa kojelaudan JavaScriptiin. Esitysviive ja pitkät renderöintiruudut viittaavat asetteluun, animaatioihin, kameraan tai muuhun mediaan. Renderöintimoottorin toistuvat uudelleenlataukset viittaavat muistin tai renderöintimoottorin vakauden ongelmaan. Tarkastele mittauksia yhdessä. Yhdestä CPU-lukemasta ei voi päätellä syytä.

**Todennäköinen syy** -rivi soveltaa näitä sääntöjä varovasti ja ilmoittaa arvion varmuuden. Rivillä kerrotaan myös, jos näyttö ei riitä osoittamaan yhtä hallitsevaa syytä.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Suodatetun ja suodattamattoman näkymän vertailu paneelin ulkopuolelta

Jos suodattamaton kojelauta kuormittaa WebView’ta liikaa, sivun luvut voivat lakata päivittymästä. Jos osallistut kehitykseen ja haluat tallentaa paneelin ulkopuolelta mitatun vertailun kummastakin tilasta, käytä [kehitysympäristön ohjeessa](/fi/reference/development-environment/#measuring-dashboard-performance-from-a-computer) kuvattua keräyskomentosarjaa.

<a id="optional-remote-webview-debugging"></a>

### Valinnainen WebView’n etävirheenkorjaus

Sisäiset suorituskykykortit eivät tarvitse DevToolsia. Käytä **WebView’n etävirheenkorjaus** -korttia (versiossa 1.0.7 **<span lang="en">Remote WebView debugging</span>**) vain, jos sinun pitää tutkia sivun lähdekoodia tarkemmin.

Jos käytät erillistä kojelautasovellusta, ota ensin käyttöön sovelluksen oma WebView-etävirheenkorjaus ja käynnistä kojelauta uudelleen. Muuten välityspalvelu ei löydä sovelluksen WebView’ta. Verkkovälitys tarvitsee root-oikeudet.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Tarkista NSPanel Pron alkuperäisen Zigbee-valvonnan vika

Sonoff NSPanel Pron vanhassa alkuperäisessä laiteohjelmistossa rekursiivinen asetus `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` voi tehdä valmistajan `guard_process.sh`-valvontaskriptistä suorituskykyongelman. [Yhteisön tutkimuksessa](https://github.com/panel-assistant/android/issues/34) vika vahvistettiin NSPanel Pro 120 -paneelissa, jossa oli alkuperäinen laiteohjelmisto 3.8.0. Ilmoittaja havaitsi vian kaikissa 16 paneelissaan. Skripti lisää hakemistonsa polun alkuun viiden sekunnin välein. Noin kymmenen tunnin kuluttua ympäristömuuttujan merkkijono ylittää Linuxin yhden merkkijonon pituusrajan ohjelmaa käynnistettäessä. Ulkoiset komennot alkavat epäonnistua virheellä `E2BIG`, `sleep` ei enää hidasta silmukkaa ja valvonta voi kuormittaa yhtä suoritinydintä täydellä teholla. Se ei välttämättä enää pysty käynnistämään pysähtynyttä `zgateway`-prosessia uudelleen, jolloin Zigbee lakkaa toimimasta. Vika voi koskea versioita 1.x–3.x aina, kun sama rivi on mukana. Sitä ei ole varmennettu riippumattomasti.

Etsi näitä merkkejä, jos muuten jouten oleva NSPanel Pro, jossa on alkuperäinen laiteohjelmisto, ilmoittaa toistuvasta järjestelmäkuormasta:

- `guard_process.sh` pysyy lähellä 100 %:a yhden ytimen suorituskyvystä ja prosessin koko kasvaa selvästi tavanomaisen noin 9 Mt:n yli.
- `zgateway` puuttuu tai ei enää palaudu.
- Uudelleenkäynnistys auttaa, mutta kuormitus palaa noin kymmenen tunnin kuluttua.

Uudelleenkäynnistys nollaa kertyvän ympäristömuuttujan vain hetkeksi. Linkitetyssä vikailmoituksessa on ilmoittajan tarjoama root-oikeuksia ja ADB:tä käyttävä kiertotapa, jota projekti ei ole riippumattomasti varmistanut. Käytä sitä vain, jos valmistajan skriptissä on täsmälleen yksi esiintymä kyseisestä rekursiivisesta asetuksesta. Varmista ennen korjausta, että varmuuskopio ei ole tyhjä, ja säilytä omistajuus, tiedoston käyttöoikeudet ja SELinux-metatiedot. Pysähdy ennen muutoksia, jos osuma poikkeaa odotetusta. Peru muutos, jos uudelleenkäynnistys tai tarkistus epäonnistuu. Palauta `/vendor` vain luku -tilaan ja tarkista sekä `zgateway` että sen saatavuus Home Assistantissa. Paikallinen paikkaus katoaa, jos laiteohjelmiston päivitys kirjoittaa `/vendor`-osion uudelleen. Vika palaa vain, jos asetus on yhä uudessa laiteohjelmistossa. Yhteisön tarkistuksessa asetusta ei löytynyt versioista 4.0.12 ja 4.6.0.

Tämä vika eroaa tilanteesta, jossa muuten vakaa `zgateway` jää kuormittamaan suoritinta yrittäessään jatkuvasti saada vastausta radiolta. Paneelin Zigbee-terveysanturi näyttää valvonnan ja yhdyskäytävän CPU-kuormat erikseen sekä tiedot verkkoliittymisestä ja uudelleenkäynnistyksistä. Se varoittaa juuri kyseisestä rekursiivisesta asetuksesta muuttamatta valmistajan skriptejä. Sovellus voi 15 minuutin odotusajan jälkeen yrittää rajata häiriötä, jos se on määritetty ajamaan yhdyskäytävää, tunnistaa sen rakenteen ja tietää, onko se liittynyt verkkoon. Verkkoon liittymättömässä yhdyskäytävässä yritys käynnistyy, jos valvonnan tai yhdyskäytävän kuorma ylittää 50 % yhden ytimen kapasiteetista viidessä peräkkäisessä näytteessä. Näytteet otetaan tavallisesti minuutin välein. Verkkoon liittyneessä reitittimessä pelkkä jatkuva korkea CPU-kuorma aiheuttaa varoituksen. Toistuvat yhdyskäytävän uudelleenkäynnistykset voivat laukaista häiriön rajauksen myös verkkoon liittyneessä yhdyskäytävässä. Anturi ilmoittaa, onnistuiko rajaus.

<a id="fixes-in-order-of-impact"></a>

## Korjaukset vaikutuksen mukaan

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Suodata sisäisen renderöintimoottorin entiteettitilaus

Home Assistantin käyttöliittymä tilaa yleensä kaikkien kirjautuneelle käyttäjälle näkyvien entiteettien tilat. Paneelin on vastaanotettava ja käsiteltävä kaikki tilat, vaikka sen kojelauta käyttäisi vain muutamaa. Sisäinen renderöintimoottori voi rajata tilauksen kojelaudasta opittuihin entiteetteihin. Home Assistant suodattaa silloin tilatietovirran ennen sarjallistamista ja lähettämistä. Paneeli säilyttää tavallisen todennetun Home Assistant -yhteytensä. Välityspalvelinta tai ylimääräistä palvelinta ei tarvita.

Entiteettisuodatus koskee vain sisäistä renderöintimoottoria. Jos paneelissa on paikalliset suodatusasetukset, ohjattu käyttöönotto kysyy suodatuksen käyttöönotosta ennen kojelaudan ensimmäistä latausta. Versiossa 1.0.7 valintojen nimet näkyvät englanniksi (**<span lang="en">Configure</span>**, **<span lang="en">Dashboard</span>**, **<span lang="en">Dashboard app</span>**, **<span lang="en">Built-in renderer (Panel Assistant)</span>**, **<span lang="en">Entity filtering</span>**, **<span lang="en">Entities</span>**, **<span lang="en">Scan dashboard now</span>**). Jos paneeli on jo otettu käyttöön ja asetukset ovat yhä käytettävissä:

1. Avaa paneelin **Määritä**-sivu ja etsi **Kojelauta**-osio. Valitse kohdassa **Kojelautasovellus** vaihtoehto **Sisäinen hahmonnin (Panel Assistant)** ja ota käyttöön **Entiteettisuodatus**.
2. Avaa **Entiteetit**-välilehti ja valitse **Tarkista kojelauta nyt**.
3. Käy jokaisella kojelaudan välilehdellä ja käytä sen säätimiä, ponnahdusikkunoita ja ehdollista sisältöä, jotta paneeli voi havaita riippuvuudet käytön aikana.
4. Tarkista nykyiset, ehdotetut ja poissuljetut entiteetit. Kiinnitä entiteetit, joita mukautettu kortti tai malline tarvitsee epäsuorasti.
5. Ratkaise entiteettisuodattimen tarkistuksissa ilmenneet ongelmat. Rajaa laajaa tai dynaamista kojelautasääntöä, jos mahdollista. Muussa tapauksessa tee valinta tietoisesti ja hyväksy paneelin näyttämä varoitus.
6. Ota joukko käyttöön, anna kojelaudan latautua uudelleen ja vertaa samoja näkymiä **Kojelauta**-välilehden suorituskykykorteilla.

Automaattinen oppiminen ei pysty varmistamaan kaikkia mukautetun kortin tai dynaamisen mallineen riippuvuuksia. Puuttuva entiteetti voi jättää korttiin vanhentunutta tietoa tai estää sen toiminnan. Tarkista tulos ensin paneelissa, josta et ole riippuvainen, ja pidä suodatus pois päältä, kunnes ehdotus vaikuttaa luotettavalta. Pääset takaisin suodattamattomaan tilaukseen poistamalla **Entiteettisuodatus**-asetuksen käytöstä ja lataamalla kojelaudan uudelleen.

Jos vanhat opitut tiedot tai manuaaliset valinnat eivät enää vastaa kojelautaa, valitse **Entiteetit**-sivulla **Nollaa opitut tiedot** (versiossa 1.0.7 **<span lang="en">Reset learned data</span>**). Vahvistuksen jälkeen toiminto poistaa opitut tiedot kojelautaan kuuluvista entiteeteistä, kiinnitykset, poissulut ja päätökset ohittaa turvallisuustarkistuksia. Se säilyttää toimivaksi todetun aktiivisen suodattimen ja aloittaa uuden tarkistuksen. Suodatin säilyy varalla ehdotuksen uudelleenrakentamisen ajan.

Niissä Panel Assistant 1.1 -integraation kehitysversioissa, joissa näkyy **Kaikki paneelit → Entiteettisuodatin**, voit tarkistaa kojelaudasta tehdyt havainnot ja tallentaa päätöksiä palvelimelle. Valinnan tallentaminen siellä ei muuta paneelin aktiivista suodatinta.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Kevennä kojelautaa

- Jaa tiivis kojelauta rajattuihin näkymiin ja vältä kortteja, joita paneelissa ei tarvita.
- Suosi sisäisiä kortteja, jos mukautettu kortti animoi jatkuvasti, rakentaa suuren dokumenttipuun tai suorittaa JavaScriptiä usein.
- Seuraa toimintojen käsittelyä, pitkiä animaatioruutuja ja renderöintimoottorin uudelleenlatauksia. Jos yksi näkymä aiheuttaa suurimman osan ongelmista, yksinkertaista sitä tai käytä paneelin uudelleenlatauspainiketta tilapäisesti kuormittavan kortin etsimisen ajan. Jos sisäinen uudelleenlatausentiteetti on saatavilla Home Assistantissa, sen tunnus voi olla muotoa `button.<panel>_reload`.
- Testaa kamera- ja kaaviokortit erikseen. Videon purku, historiakyselyt ja renderöinti voivat aiheuttaa suurimman kuorman, vaikka entiteettisuodatus toimisi oikein.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Vähennä tarpeettomia päivityksiä lähteessä

Entiteettisuodatus suojaa paneelia entiteeteiltä, joita ei näytetä. Se ei vähennä tarvittavan entiteetin aiheuttamaa kuormaa. Jos kojelauta näyttää tehomittarin, Bluetooth-etäisyysanturin, nopeasti muuttuvan mallineen tai tiheästi päivittyvän vianmääritysentiteetin, harvenna päivityksiä lähteessä, jos integraatio sallii sen. Tämä voi vähentää myös koko Home Assistant -asennuksen historiatallennuksen ja tietokannan kuormaa.

Hyödyllisiä säätöjä ovat esimerkiksi ESPHomen throttle- ja delta-suodattimet, Zigbeen raportointivälit, integraation `scan_interval`-asetukset ja mallineiden harvemmat päivitykset. Tarkista ennen muutoksen laajaa käyttöönottoa, ettei automaatio tai historianäkymä muutu vähemmän hyödylliseksi.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Sovita kojelauta laitteistoon

PX30- ja RK3566-paneelit voivat käyttää hyvin rajattua kojelautaa sujuvasti. Niiden yhden säikeen suorituskyky on rajallinen, ja RAM-muistia on yleensä vain 2 Gt. Entiteettisuodatus poistaa tarpeetonta tilatietojen käsittelyä, mutta liian raskas kameravirta, monimutkainen animaatio tai hyvin suuri historiakaavio kuormittaa edelleen paneelia. Suunnittele paneelin loogisen näyttökoon mukaan ja testaa raskainta näkymää aloitusvälilehden lisäksi. [Laitteistosivuilla](/fi/hardware/) vertaillaan tuettuja paneeleita.

<a id="checklist"></a>

## Tarkistuslista

- [ ] Renderöintimoottori vastaa kojelaudan tarpeita, myös Companionin Android-push-ilmoituksia, jos niitä tarvitaan.
- [ ] Paneeleissa, joissa suodatusta voi hallita paikallisesti, automaattinen entiteettisuodatus on käytössä. Tarkistus on ajettu, tulos katsottu ja suodatus otettu käyttöön erikseen.
- [ ] Oppimisen aikana käytiin läpi kaikki kojelaudan välilehdet, ponnahdusikkunat ja ehdolliset polut.
- [ ] Mukautettujen korttien ja mallineiden riippuvuudet on kiinnitetty tai otettu muuten huomioon.
- [ ] Entiteettisuodattimen tarkistukset on ratkaistu tietoisesti.
- [ ] Samoja näkymiä on verrattu ennen suodatusta ja sen jälkeen **Kojelauta**-välilehden suorituskykykorteilla.
- [ ] Jos suodattamaton sivu jumittuu, molempien ajojen mittaustulokset on kerätty ja varmennettu mittauskomentosarjalla.
- [ ] Raskaat kortit, kameravirrat ja kaaviot on testattu erikseen.
- [ ] Tiheästi päivittyvät tarvittavat entiteetit on säädetty lähteessä tarvittaessa.
- [ ] Alkuperäistä Zigbee-ohjelmistoa käyttävässä NSPanel Prossa on tarkistettu `guard_process.sh`.
- [ ] Uudelleenlatausta on kokeiltu, samoin suodatuksen poistamista käytöstä, jos paikalliset asetukset ovat käytettävissä.

<a id="reference"></a>

## Taustatietoa

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Miksi suuri Home Assistant -asennus voi hidastaa paneelia

Home Assistantin käyttöliittymä pitää auki WebSocket-tilauksen, josta se saa käyttäjän käytettävissä olevien entiteettien nykyiset tilat ja kaikki myöhemmät päivitykset. Ilman rajattua entiteettijoukkoa renderöintimoottori vastaanottaa paljon enemmän tietoa kuin seinäpaneelin rajattu kojelauta tarvitsee. JavaScriptin pääsäikeen täytyy tulkita viestit, päivittää käyttöliittymän tilamalli ja selvittää, muuttuiko jotain näkyvää.

Edulliset paneelit ovat erityisen herkkiä tälle kuormalle, koska JavaScript, asettelu ja piirtäminen riippuvat pitkälti yhdestä renderöintisäikeestä. Lisäytimet auttavat muissa tehtävissä, mutta eivät poista sen viivettä. Jos RAM-muistia on vähän, roskienkeruu häiritsee yhä enemmän WebView’n muistinkäytön kasvaessa.

<a id="common-symptoms"></a>

### Tavallisia oireita

| Oire                                                                                                                                                | Todennäköinen syy                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Napautukset viivästyvät, navigointi on hidasta tai vieritys nykii                                                                                   | Suuri entiteettivirta, raskaat kortit tai molemmat kuormittavat renderöinnin pääsäiettä.              |
| Yksi kojelautanäkymä toimii selvästi muita huonommin                                                                                                | Tässä näkymässä on raskaita kortteja, kamerakuvan purkua, historiatietoja tai suuri dokumenttipuu.    |
| Koko näkymä tyhjenee, mutta ympäröivä käyttöliittymä jää näkyviin                                                                                   | WebView’n muistipaine tai renderöintimoottorin häiriö.                                                |
| Kojelauta hidastuu vähitellen päivien kuluessa                                                                                                      | Muistinkäytön kasvu, muistin pirstoutuminen tai kortti, jolle kertyy tehtäviä.                        |
| Entiteettien päivitykset pysähtyvät ja saapuvat sitten ryöppynä                                                                                     | WebSocket-katkos, uudelleenyhdistäminen tai renderöintimoottori, joka ei pysy mukana.                 |
| Samanlaiset paneelit toimivat eri tavalla                                                                                                           | Eroja kojelaudan sisällössä, entiteettitilauksessa, WebView-versiossa, käyttöajassa tai lämpötilassa. |
| Alkuperäistä laiteohjelmistoa käyttävä NSPanel Pro alkaa nykiä noin kymmenen tuntia käynnistyksen jälkeen ja `guard_process.sh` käyttää koko ydintä | Valmistajan Zigbee-valvonnan rekursiivinen asetus, joka aiheuttaa virheen `E2BIG`.                    |

Roskienkeruu keskeyttää JavaScriptin ajoittain vapauttaakseen käyttämätöntä muistia. Lähellä muistin ylärajaa tauot pitenevät ja tihenevät. Renderöinnille voi silloin jäädä liian vähän aikaa, vaikka itse Android-prosessi ei olisi kaatunut.
