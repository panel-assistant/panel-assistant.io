---
title: Mikä paneeli kannattaa ostaa?
description: Mitä kannattaa tarkistaa ennen seinäpaneelin ostamista ja missä paneeleissa Panel Assistant toimii valmistajan omalla laiteohjelmistolla.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Etsi seinäpaneeli, jossa on ARM-suoritin ja Android 8.0 tai uudempi ja jossa virheenkorjauksen voi ottaa käyttöön.** Osa tunnettujen merkkien älynäytöistä on lukittuja.

<a id="check-before-you-buy"></a>

## Tarkista ennen ostamista

1. **Etsi paneelia [Tuetaanko paneeliani?](/fi/install/supported-panels/) -sivulta** millä tahansa sen myyntinimellä. Katso laitteistosivulta, millä laiteohjelmistolla paneeli on tarkistettu. Myöhempi päivitys voi muuttaa sitä, mitä paneeli sallii.
   - Ryhmän **Vaatii omistajan valmisteleman Androidin** paneeleihin ei voi asentaa Panel Assistantia vakio-ohjelmistolla.
2. **Tarkista myynti-ilmoituksesta, että paneelissa on Android 8.0 tai uudempi ja ARM-suoritin.**
3. **Jos paneeli ei ole luettelossa, kysy myyjältä virheenkorjauksesta.** Voiko mukana toimitettavassa laiteohjelmistossa ottaa käyttöön virheenkorjauksen USB:n tai verkon kautta (ADB)?
   - Kehittäjäasetusten näkyminen asetuksissa ei yksin riitä, sillä valmistaja voi silti rajoittaa virheenkorjausta.
4. **Tarkista kojerasia.** Rasioiden koot, kuten 86 mm ja 120 mm, vaihtelevat maittain. Tarkista, että paneelin takaosa mahtuu rasiaasi.
5. **Tarkista virransyöttö.** Samasta mallista voi olla saatavana verkkovirta-, PoE- (Power over Ethernet) ja pienjänniteversioita.
6. **Tarkista releen nimellisarvo, jos aiot kytkeä kuorman.** [NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) -mallin ilmoitettu nimellisvirta resistiivisellä kuormalla on 5 A relettä kohti ja yhteensä 10 A.
   - Muilla kuormilla sallittu virta voi olla pienempi. Releiden toiminta edellyttää, että paneeli saa verkkovirtaa.
7. **Valitse kojelaudallesi sopiva paneeli.** Pieni neliöruutu sopii muutamalle säätimelle. 2 GB RAM-muistia rajoittaa raskaan kojelaudan käyttöä.

Kun paneeli saapuu, [valmistele paneeli](/fi/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneelit, joissa Panel Assistant toimii valmistajan laiteohjelmistolla

Panel Assistant on toiminut kaikissa seuraavissa paneeleissa. Laitteistosivulla selitetään [tukitasot](/fi/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Käyttöönotto valmistajan laiteohjelmistolla, vaiheet dokumentoitu

| Paneeli                                                                                                                       | Tuki                    | Tarkista ensin                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/) ja [120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/) | Täysi tuki              | Kokeile kehittäjätilaa puhelimen eWeLink-sovelluksessa. Jos se puuttuu, [vaihtoehtoiset vaiheet](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access) vaativat tietokoneen ja USB-kaapelin.                            |
| [Tuya TPA10](/fi/hardware/panels/tuya/tpa10/)                                                                                 | Täysi tuki              | Sekä virheenkorjausoikeus että selainmoottori riippuvat laiteohjelmistoversiosta. Laitteen sivulla luetellaan ilmoitetut versiot.                                                                                          |
| [Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/)                                                       | Täysi tuki              | Kehittäjätilan lukituksen avaaminen [riippuu laiteohjelmistosta](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Releet eivät toimi USB-virralla.                                                  |
| [Meta Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/)                                                    | Alustava                | Lue alla oleva Meta Portalia koskeva varoitus.                                                                                                                                                                             |
| [Smatek S9E](/fi/hardware/panels/smatek/s9e/)                                                                                 | Yhteisön testaama       | Verkkovirheenkorjaus portissa 5555 on käytössä käynnistyksessä molemmissa tutkituissa koontiversioissa. Tarkista, ostatko verkkovirta- vai PoE/DC-version.                                                                 |
| [Electron WF2489T](/fi/hardware/panels/electron/wf2489t/), myydään myös nimillä Apolosign WF2489T ja ZHICAI SMT1019           | Yhteisön testaama       | Alkuperäisessä V1.0A:ssa käytetään Android 14:n kehittäjäasetuksia. Toimittajan V2.0:ssa USB-virheenkorjaus ja virheenkorjaus portissa 5555 ovat käytössä käynnistyksessä. Root-oikeudet eroavat koontiversioiden välillä. |
| [Sunworld YC-SM55P](/fi/hardware/panels/sunworld/yc-sm55p/)                                                                   | Yhteisön testaama       | USB-virheenkorjaus ja virheenkorjaus portissa 5555 ovat käytössä käynnistyksessä tutkitussa Android 14 -koontiversiossa. Myynti-ilmoituksissa tarjotaan myös Android 11:tä tai 13:a. Tarkista, minkä version ostat.        |
| [Sonoff NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Vain omistajan raportti | Tutkituissa laiteohjelmistoversioissa 4.8.0–4.9.6 eWeLinkin kehittäjätila otetaan käyttöön samoilla vaiheilla. Käyttökokemukset koskevat kahta omistajien laitetta, joiden versiot ovat 4.6.0 ja 4.7.0.                    |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Toimii, mutta ensimmäistä vaihetta ei ole vielä dokumentoitu

Kysy myyjältä, miten USB-virheenkorjaus otetaan käyttöön paneelin mukana toimitettavassa laiteohjelmistossa ja tukeeko USB-portti tiedonsiirtoa.

| Paneeli                                                                                               | Tuki                    | Tarkista ensin                                                                                   |
| ----------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/fi/hardware/panels/electron/wf1589t/)                                             | Täysi tuki              | Virheenkorjauksen käyttöönotto. Kaikki myöhemmät vaiheet on dokumentoitu.                        |
| [Electron SMT156](/fi/hardware/panels/electron/smt156/)                                               | Yhteisön testaama       | Virheenkorjauksen käyttöönotto.                                                                  |
| [Portworld YC-SM10P](/fi/hardware/panels/portworld/yc-sm10p/), myydään myös nimellä Sunworld YC-SM10P | Yhteisön testaama       | Tällä nimellä myydään kahta versiota. Raportit koskevat versiota, jossa on RK3566 ja Android 11. |
| [Electron SMT97T](/fi/hardware/panels/electron/smt97t/)                                               | Vain omistajan raportti | Yhden omistajan raportti.                                                                        |

<a id="think-twice-about-these"></a>

## Harkitse näitä tarkkaan

- **4 tuuman Tuya-paneelit.** Samannäköisissä Linux-malleissa ei voi käyttää Android-sovelluksia. Varmista juuri kyseisen tuotteen myynti-ilmoituksesta, että paneelissa on Android 8.1 tai uudempi, PX30, vähintään 1 GB RAM-muistia ja vähintään 8 GB tallennustilaa.
  - Android-malleja ovat muun muassa [Tuya T6E](/fi/hardware/panels/tuya/t6e/), [Smatek S6E](/fi/hardware/panels/smatek/s6e/) ja Sznaner 86M. Panel Assistantin toimivuutta ei ole vielä vahvistettu yhdessäkään niistä.
  - Vältä Linux-malleja `TPP01-Z` ja Smatek `P6EL` (RK3308, 256 MB RAM-muistia, 256 MB tallennustilaa).
- **Lukitut älynäytöt.** [Aqara Panel Hub S1 Plus](/fi/hardware/panels/aqara/panel-hub-s1-plus/), Fire OS:ää käyttävä [Echo Show](/fi/hardware/panels/amazon/echo-show-5-gen2/) ja [Lenovo ThinkSmart View](/fi/hardware/panels/lenovo/thinksmart-view/) vaativat omistajan valmisteleman Androidin.
- **[Meta Portal](/fi/hardware/panels/meta/) vaatii Meta-tilin, jolle on pysyttävä kirjautuneena.** Virheenkorjaus poistuu käytöstä jokaisen uudelleenkäynnistyksen yhteydessä. Paneelisovelluksen **Pidä USB ADB käytössä** -asetus voi ottaa USB-virheenkorjauksen takaisin käyttöön, mutta ei verkkovirheenkorjausta.
  - Meta ei julkaise ohjeita aiempaan versioon palaamiseen päivityksen jälkeen, joten [kieltäydy latauksesta käyttöönoton aikana](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb), jos voit.
- **Kassapäätteet (EPOS).** Ne voivat näyttää seinäpaneeleilta, mutta ne ovat lähes varmasti lukittuja. Panel Assistantin toiminta on niissä kaikkein epätodennäköisintä.
- **Android 8:aa tai 9:ää käyttävät paneelit.** Niiden selainmoottorin uusin mahdollinen versio on Chromium 138, joka ei enää saa tietoturvakorjauksia. Myös Portal 10" -mallissa (2. sukupolvi) on Chromium 138, ja vain Meta voi päivittää sen.
- **Tabletit.** Emme suosittele tabletin kiinnittämistä seinälle. Vuosia laturiin kytketty litiumakku voi aiheuttaa palovaaran.

<a id="common-worries"></a>

## Yleisiä huolenaiheita

- **Tyhjä kojelauta tai ilmoitus ”Selainta ei tueta”.** Yleensä syynä on vanha järjestelmän WebView. Panel Assistant voi asentaa varmennetun WebView’n tuettuihin paneeleihin käyttöönoton aikana. Monissa muissa malleissa voit [päivittää sen itse](/fi/hardware/guides/update-the-webview/).
- **Mallia ei ole luettelossa.** Panel Assistant toimii luetteloimattomassakin paneelissa, jos [vaatimukset](/fi/install/supported-panels/#what-a-panel-needs) täyttyvät.
- **Root-oikeudet.** Asennukseen ei tarvita root-oikeuksia. Joissakin malleissa niitä tarvitaan [muutamiin lisätoimintoihin](/fi/hardware/guides/root-access/).
