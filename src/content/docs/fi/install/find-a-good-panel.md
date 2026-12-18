---
title: Löydä hyvä paneeli
description: Osto-opas sinulle, jolla ei vielä ole seinäpaneelia. Lue, miksi vähemmän tunnetun valmistajan paneeli on usein parempi ostos kuin tunnetun merkin älynäyttö, mitkä huolet ovat aiheellisia ja mitä kannattaa tarkistaa ennen maksamista.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Arjessa helpoin paneeli on usein valmistajalta, josta et ole kuullutkaan.** Myynti-ilmoituksessa on vähän tietoa, laitetta myydään monella tuotemerkillä eikä mukana yleensä tule dokumentaatiota. Paneeli on kuitenkin tehty seinälle, ja siinä on usein tavallinen Android, jossa virheenkorjaus on jätetty käytettäväksi. Panel Assistant tarvitsee sitä asennukseen.

Tunnetun merkin älynäytössä tilanne on päinvastainen. Laite on hyvin tehty, mutta sen ohjelmisto on suunniteltu pitämään näyttö valmistajan omassa ekosysteemissä. Joihinkin malleihin saa pääsyn tietyin ehdoin. Toisissa Panel Assistant ei toimi lainkaan mukana toimitetulla laiteohjelmistolla.

<a id="two-kinds-of-panel"></a>

## Kahdenlaisia paneeleita

|                 | Vähemmän tunnetun valmistajan paneeli                                                                                                                                                                                     | Tunnetun merkin älynäyttö                                                                                                                                                                                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Ennen ostamista | Tietoa on niukasti. [Laitteistosivuilla](/fi/hardware/) kerromme, mitä kunkin tuntemamme paneelin sisällä on ja millä [muilla nimillä](/fi/install/supported-panels/#paneelien-tuki-ja-omistajien-raportit) sitä myydään. | Valmistajalta ja arvosteluista saa runsaasti tietoa.                                                                                                                                                                                                                                                   |
| Asennus         | Useimpiin [Valitse paneeli](/fi/install/supported-panels/) -sivun paneeleihin Panel Assistantin voi asentaa vakio-ohjelmistolla.                                                                                          | [Aqara Panel Hub S1 Plus](/fi/hardware/panels/aqara/panel-hub-s1-plus/), Fire OS:ää käyttävä [Echo Show](/fi/hardware/panels/amazon/echo-show-5-gen2/) ja [Lenovo ThinkSmart View](/fi/hardware/panels/lenovo/thinksmart-view/) toimitetaan lukittuina, joten omistajan on valmisteltava Android itse. |
| Ehdot           | Asennuksen jälkeen valmistaja ei aseta ehtoja.                                                                                                                                                                            | [Meta Portaliin](/fi/hardware/panels/meta/) voi asentaa Panel Assistantin, mutta Meta-tilin on pysyttävä kirjautuneena ja virheenkorjausyhteys katkeaa aina uudelleenkäynnistyksessä.                                                                                                                  |
| Käyttötarkoitus | Seinälle kojerasiaan. Joissakin malleissa on releitä, LED-valoja, painikkeita ja olosuhdeantureita.                                                                                                                       | Pöydälle valmistajan avustajaa ja videopuheluita varten.                                                                                                                                                                                                                                               |
| Selainmoottori  | Usein vanha jo toimitettaessa. Monissa malleissa [sen voi päivittää](/fi/hardware/guides/update-the-webview/).                                                                                                            | Valmistajan sallima versio. Portal 10" -mallissa (2. sukupolvi) se on Chromium 138, joka ei enää saa tietoturvakorjauksia.                                                                                                                                                                             |
| Ostopaikka      | Uutena verkon markkinapaikkojen myyjiltä.                                                                                                                                                                                 | Usein vain käytettynä. Meta lopetti Portalin myynnin vuonna 2022.                                                                                                                                                                                                                                      |

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneelit, joissa Panel Assistant toimii valmistajan laiteohjelmistolla

Panel Assistant on toiminut kaikissa seuraavissa paneeleissa valmistajan omalla laiteohjelmistolla. Paneelit on jaettu sen mukaan, onko niiden laitteistosivulla kuvattu ensimmäinen vaihe eli virheenkorjauksen käyttöönotto. Tukitaso on sama kuin [laitteistosivuilla](/fi/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Käyttöönotto valmistajan laiteohjelmistolla, vaiheet dokumentoitu

| Paneeli                                                                                                                       | Tuki                    | Tarkista ensin                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/) ja [120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/) | Täysi tuki              | Laiteohjelmistoversiosta 1.4 alkaen kehittäjätila on poistettu asetuksista. [Versiotaulukko](/fi/hardware/panels/sonoff/#firmware-quirks-by-version) kertoo, mitä kukin versio sallii.                                                |
| [Tuya TPA10](/fi/hardware/panels/tuya/tpa10/)                                                                                 | Täysi tuki              | Sekä virheenkorjausoikeus että selainmoottori riippuvat laiteohjelmistoversiosta. Laitteen sivulla luetellaan omistajien ilmoittamat versiot.                                                                                         |
| [Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/)                                                       | Täysi tuki              | Kehittäjätilan lukituksen avaaminen [riippuu laiteohjelmistosta](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                              |
| [Meta Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/)                                                    | Alustava                | Meta-tilin on pysyttävä kirjautuneena, ja virheenkorjaus pitää ottaa uudelleen käyttöön jokaisen uudelleenkäynnistyksen jälkeen. Lue [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy).                      |
| [Smatek S9E](/fi/hardware/panels/smatek/s9e/)                                                                                 | Yhteisön testaama       | Verkkovirheenkorjaus portissa 5555 on käytössä käynnistyksessä molemmissa tutkituissa koontiversioissa. Tarkista, minkä virtaversion (verkkovirta vai PoE/DC) olet ostamassa.                                                         |
| [Electron WF2489T](/fi/hardware/panels/electron/wf2489t/), myydään myös nimillä Apolosign WF2489T ja ZHICAI SMT1019           | Yhteisön testaama       | Alkuperäisessä V1.0A:ssa käytetään Android 14:n tavallisia kehittäjäasetuksia. Toimittajan V2.0:ssa USB-virheenkorjaus ja virheenkorjaus portissa 5555 ovat käytössä käynnistyksessä. Root-oikeudet eroavat koontiversioiden välillä. |
| [Sunworld YC-SM55P](/fi/hardware/panels/sunworld/yc-sm55p/)                                                                   | Yhteisön testaama       | USB-virheenkorjaus ja virheenkorjaus portissa 5555 ovat käytössä käynnistyksessä tutkitussa Android 14 -koontiversiossa. Myynti-ilmoituksissa tarjotaan myös Android 11:tä tai 13:a. Tarkista, minkä version ostat.                   |
| [Sonoff NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Vain omistajan raportti | eWeLinkin kehittäjätila otetaan käyttöön samoin tutkituissa laiteohjelmistoversioissa 4.8.0–4.9.6. Raportit fyysisistä laitteista koskevat edelleen kahta omistajan laitetta versioilla 4.6.0 ja 4.7.0.                               |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Toimii, mutta ensimmäistä vaihetta ei ole vielä dokumentoitu

Kysy myyjältä, miten USB-virheenkorjaus otetaan käyttöön paneelin mukana toimitettavassa laiteohjelmistossa, ja varmista, että USB-portti tukee tiedonsiirtoa.

| Paneeli                                                                                               | Tuki                    | Tarkista ensin                                                                                   |
| ----------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/fi/hardware/panels/electron/wf1589t/)                                             | Täysi tuki              | Virheenkorjauksen käyttöönotto. Kaikki myöhemmät vaiheet on dokumentoitu.                        |
| [Electron SMT156](/fi/hardware/panels/electron/smt156/)                                               | Yhteisön testaama       | Virheenkorjauksen käyttöönotto.                                                                  |
| [Portworld YC-SM10P](/fi/hardware/panels/portworld/yc-sm10p/), myydään myös nimellä Sunworld YC-SM10P | Yhteisön testaama       | Tällä nimellä myydään kahta versiota. Raportit koskevat versiota, jossa on RK3566 ja Android 11. |
| [Electron SMT97T](/fi/hardware/panels/electron/smt97t/)                                               | Vain omistajan raportti | Yhden omistajan raportti.                                                                        |

<a id="where-you-live"></a>

## Mikä riippuu asuinpaikasta?

Kolme asiaa riippuu siitä, missä asut.

- **Kojerasia.** Rasioiden koot vaihtelevat maittain. [Sonoff NSPanel Pro](/fi/hardware/panels/sonoff/) -mallit 86P ja 120P on nimetty 86 mm:n ja 120 mm:n rasioiden mukaan. [NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) on suunniteltu EU:n 86 mm:n rasiaan. Tarkista, että paneelin takaosa mahtuu rasiaasi.
- **Virransyöttö ja releet.** Samaa mallia voi olla saatavana verkkovirralle, Ethernetin kautta syötettävälle virralle tai pienjännitteelle. [Smatek S9E](/fi/hardware/panels/smatek/s9e/) -mallia myydään 100–240 V:n vaihtojännitteelle, ja S9PE-NZ toimii PoE:lla tai 9–24 V:n tasajännitteellä. Tarkista, että releiden nimellisarvot sopivat kytkettävälle kuormalle. NSPanel Pro Gen2 86:n ilmoitettu kesto resistiivisellä kuormalla on 5 A relettä kohti ja yhteensä 10 A. Muilla kuormilla sallittu virta voi olla pienempi. Releiden toiminta edellyttää, että paneeli saa verkkovirtaa. [Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/) -paneelin releet eivät toimi USB-virralla.
- **Nimi myynti-ilmoituksessa.** [Aqara Panel Hub S1 Plus](/fi/hardware/panels/aqara/panel-hub-s1-plus/) käyttää Euroopassa, Yhdysvalloissa, Australiassa ja Koreassa yhtä mallitunnusta ja Kiinassa toista. [Tuya T6E](/fi/hardware/panels/tuya/t6e/) -paneelia myydään myös Smatekin, Zemismartin, Avatton ja MOESin nimillä. [Valitse paneeli](/fi/install/supported-panels/) -sivulla on lueteltu kaikki tiedossamme olevat nimet. Saman laitteen nimet johtavat kaikki samalle sivulle.

<a id="what-about-a-tablet"></a>

## Entä tabletti?

Emme edelleenkään suosittele tabletin kiinnittämistä seinälle. Tabletille on vedettävä virtajohto, jota on vaikea piilottaa. Akku on vuosia kytkettynä laturiin, ja litiumakku voi aiheuttaa palovaaran. Vanha tabletti näyttää halvalta ratkaisulta, mutta se ei usein enää saa tietoturvapäivityksiä ja sen suorituskyky voi jäädä nykyisen kojelaudan vaatimuksista. Seinäpaneeli sopii kojerasiaan, saa virtansa seinästä ilman ladattavaa akkua ja näyttää siistiltä.

<a id="the-fears-honestly"></a>

## Mitkä huolet ovat aiheellisia?

Useimmat kauhutarinat palautuvat muutamaan ongelmaan. Osa ongelmista on todellisia, mutta useimpiin on jo ratkaisu.

<a id="real-so-check-before-you-buy"></a>

### Todelliset ongelmat, jotka kannattaa tarkistaa ennen ostamista

- **Osa 4 tuuman Tuya-paneeleista näyttää Android-malleilta mutta käyttää Linuxia.** Myyntipaikkojen ilmoituksissa nimellä ”4-inch Tuya Smart Control Panel” myydään sekä Rockchip PX30 -malleja, joissa on Android 8.1 (esimerkiksi [Tuya T6E](/fi/hardware/panels/tuya/t6e/), [Smatek S6E](/fi/hardware/panels/smatek/s6e/) sekä Sznaner 86M, FX ja F7, joissa on 1–2 Gt RAM-muistia ja 8 Gt eMMC-tallennustilaa), että samannäköisiä `TPP01-Z`- ja Smatek `P6EL` -malleja, joissa on Rockchip RK3308 (256 Mt RAM-muistia, 256 Mt SPI NAND -tallennustilaa, Linux 5.10). Vain PX30-paneelit, joissa on Android 8.1, voivat ajaa Panel Assistantia. RK3308-pohjainen Linuxia käyttävä `TPP01-Z` ei aja Android-sovelluksia. Tarkista ilmoituksesta ennen tilaamista, että paneelissa on Android 8.1, PX30, vähintään 1 Gt RAM-muistia ja 8 Gt tallennustilaa.
- **Kassapäätteet näyttävät sopivilta, mutta ne ovat huonoin valinta.** Sähköinen kassa- tai tilauspääte (EPOS) voi näyttää tyylikkäältä seinäpaneelilta, mutta ne ovat lähes varmasti tiukimmin lukittuja ostettavissa olevia Android-laitteita, ja niillä Panel Assistantin toiminta on epätodennäköisintä.
- **Osa paneeleista on lukittuja.** Joissakin paneeleissa virheenkorjaus on toimitettaessa pois päältä eikä sitä voi ottaa asetuksista käyttöön. Ne on koottu Valitse paneeli -sivun kohtaan [Vaatii omistajan valmisteleman Androidin](/fi/install/supported-panels/), koska omistajan on valmisteltava Android itse. Panel Assistantia ei voi asentaa niiden vakio-ohjelmistolle. Muuhun tarkoitukseen tehdyt laitteet ovat todennäköisimmin lukittuja. Esimerkki on kokoushuoneisiin tarkoitettu [Lenovo ThinkSmart View](/fi/hardware/panels/lenovo/thinksmart-view/).
- **Laiteohjelmisto ratkaisee, mitä pääset tekemään.** [Osa Sonoff NSPanel Pron laiteohjelmistoversioista](/fi/hardware/panels/sonoff/) piilottaa virheenkorjauksen kytkimen, ja Shelly Wall Display X2i:ssä [lukituksen avaaminen riippuu laiteohjelmistosta](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Jokaisella laitteistosivulla kerrotaan, millä laiteohjelmistolla paneeli tarkistettiin.
- **Valmistaja voi muuttaa ehtoja myöhemmin.** Päivitys voi muuttaa sitä, mitä paneeli sallii. NSPanel Pro -sivulla pidetään [kirjaa laiteohjelmistoversioista](/fi/hardware/panels/sonoff/#firmware-quirks-by-version). Meta ei julkaise tapaa palata aiempaan versioon Portal-päivityksen jälkeen, joten [laitteen sivulla](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy) ehdotetaan, että kieltäydyt latauksesta käyttöönoton aikana.
- **Joitakin selainmoottoreita ei voi päivittää.** Portal 10" -mallin (2. sukupolvi) selainmoottorin voi päivittää vain Meta, joka nosti sen Chromium 138:aan marraskuussa 2026. Android 8- ja 9 -paneeleissa yläraja on Chromium 138, joka ei enää saa tietoturvakorjauksia. Uudempi Android-versio jättää enemmän varaa päivityksille.
- **Pienissä paneeleissa muisti tulee vastaan.** 2 GB RAM-muistia rajoittaa raskaan kojelaudan käyttöä. [Suorituskykyvertailussa](/fi/hardware/#performance-comparison) on rinnakkain perustason, keskitason ja huipputason paneeli.

<a id="mostly-solved"></a>

### Pääosin ratkaistut ongelmat

- **”Kojelauta on tyhjä” tai ”Selainta ei tueta”.** Yleensä syynä on vanha järjestelmän WebView. Panel Assistant voi asentaa varmennetun WebView’n tuettuihin paneeleihin käyttöönoton aikana. Muista tapauksista kerrotaan oppaassa [Järjestelmän WebView’n päivittäminen](/fi/hardware/guides/update-the-webview/).
- **”Malliani ei löydy mistään luettelosta.”** Panel Assistant toimii luetteloimattomassakin paneelissa, jos [vaatimukset](/fi/install/supported-panels/#paneelin-vaatimukset) täyttyvät. Paneelissa on oltava ARM-suoritin, Android 8.0 tai uudempi sekä käytettävissä oleva virheenkorjausyhteys. Generic-profiili kattaa kojelaudan, kirkkaudensäädön, näytön sammuttamisen, äänitoiminnot ja vakioanturit.
- **”Kukaan ei dokumentoi näitä paneeleita.”** [Laitteistosivuilla](/fi/hardware/) kerrotaan, mitä kunkin paneelin sisällä on ja mistä tiedot ovat peräisin, sekä luetellaan kaikki nimet, joilla paneelia myydään.
- **”Laite täytyy rootata.”** Asennukseen tarvitaan Androidin virheenkorjausyhteys USB:n tai verkon kautta, mutta root-oikeuksia ei tarvita. Root-oikeuksia tarvitaan vain joihinkin lisätoimintoihin tietyissä malleissa. Laitteistosivu kertoo, mihin niitä tarvitaan.
- **”Paneeli tarvitsee kiinteän osoitteen verkossani.”** Kiinteää osoitetta ei tarvita. Panel Assistant löytää paneelin myös sen osoitteen vaihtuessa.

<a id="check-before-you-buy"></a>

## Tarkista ennen ostamista

1. **Android 8.0 tai uudempi ja ARM-suoritin.** Android-versio kerrotaan yleensä myynti-ilmoituksessa. Tarkista 4 tuuman Tuya-paneeleista (`T6E`, `S6E`, `86M`) lisäksi PX30, 1–2 Gt RAM-muistia ja 8 Gt tallennustilaa, jotta et osta samannäköistä RK3308-pohjaista Linuxin `TPP01-Z`-mallia.
2. **Etsi paneelia [Valitse paneeli](/fi/install/supported-panels/) -sivulta** millä tahansa sen myyntinimellä. Jos se löytyy, lue laitteistosivu ja tarkista, millä laiteohjelmistolla paneeli on tarkistettu. Jos paneeli kuuluu ryhmään, jossa omistajan on valmisteltava Android, asennus ei onnistu vakio-ohjelmistolla.
3. **Jos paneeli ei ole luettelossa,** kysy myyjältä, voiko toimitettavassa laiteohjelmistossa ottaa käyttöön USB-virheenkorjauksen tai verkon kautta käytettävän virheenkorjauksen (ADB). Kehittäjäasetusten näkyminen asetuksissa ei yksin riitä, koska valmistaja voi rajoittaa asennusohjelman käyttämää virheenkorjausyhteyttä.
4. **Tarkista mitat ja virransyöttö.** Tarkista kojerasian koko, tarvitseeko paneeli verkkovirtaa, PoE:n vai tasavirtaa, sekä releen nimellisarvo, jos aiot kytkeä kuorman.
5. **Valitse kojelaudallesi sopiva näyttö.** Pieni neliöruutu sopii muutamalle säätimelle. 10 tuuman näyttö ja suurempi RAM-muisti sopivat täyteen kojelautaan.
6. **Ostatko tunnetun merkin näytön käytettynä?** Tarkista ensin valmistajan ehdot laitteistosivulta. Esimerkiksi Meta Portal edellyttää, että Meta-tili pysyy kirjautuneena.

Kun paneeli saapuu, [Valmistele paneeli](/fi/install/prepare-a-panel/) opastaa kahdessa tarkistuksessa ennen sen lisäämistä.
