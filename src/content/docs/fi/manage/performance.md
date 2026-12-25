---
title: Suorituskyky
description: Nopeuta hidasta seinäpaneelia suodattamalla entiteetit ja selvitä sitten, mikä on yhä hidasta.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos paneelisi on hidas, ota ensin käyttöön **Entiteettisuodatus**. Home Assistant lähettää silloin paneelille vain ne entiteetit, joita se on oppinut kojelaudan käyttävän. Jos haluat mitata suorituskyvyn ensin, siirry kohtaan [Selvitä, mikä on yhä hidasta](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Suodata entiteetit

Suodatin toimii vain [sisäisen renderöintimoottorin](/fi/manage/built-in-renderer/) kanssa. Jos tarvitset Companion Androidin push-ilmoituksia, jatka nykyisen erillisen kojelautasovelluksesi käyttöä.

Automaattisessa oppimisessa voi jäädä huomaamatta entiteetti, jota mukautettu kortti tai dynaaminen malline tarvitsee. Jos kortti lakkaa tämän vuoksi päivittymästä tai näkyy tilassa Ei käytettävissä, [kiinnitä sen entiteetti](#if-a-card-stops-updating). Jos sinulla on useita paneeleita, aloita paneelista, josta et ole riippuvainen.

Valitse Home Assistantissa paneelin laitesivulla **Vieraile** ja etsi **Entiteetit**-välilehti. Jos välilehteä ei ole, [Panel Assistant 1.1 hallitsee suodatinta](#if-panel-assistant-manages-the-filter).

Jos välilehti löytyy, noudata seuraavia ohjeita. Jos välilehti katoaa kesken suorituksen, Panel Assistant 1.1 on ottanut suodattimen hallintaansa ja voit ohittaa loput vaiheet.

1. Jos paneeli käyttää toista kojelautasovellusta, avaa **Määritä**-sivu ja tuo **Kojelauta**-kortin lisäasetukset näkyviin. Valitse kohdassa **Kojelautasovellus** vaihtoehto **Sisäinen renderöintimoottori (Panel Assistant)**.
2. Ota **Määritä**-sivun **Sisäinen renderöintimoottori** -kortissa käyttöön **Entiteettisuodatus** ja jätä se päälle.
3. Avaa **Entiteetit**-välilehti ja valitse **Tarkista kojelauta nyt**. Jos painikkeessa lukee **Tarkistetaan…**, odota tarkistuksen valmistumista.
4. Käy jokaisella kojelaudan välilehdellä ja käytä sen säätimiä, ponnahdusikkunoita ja ehdollista sisältöä.
5. Käy läpi nykyisten, ehdotettujen sekä vanhentuneiden tai tiheästi päivittyvien entiteettien luettelot. Aseta tilaan **Kiinnitetty** kaikki luetteloista puuttuvat entiteetit, joita [mukautettu kortti tai malline tarvitsee](/fi/manage/built-in-renderer/#templates-and-manual-pins).
6. Korjaa entiteettisuodattimen tarkistuksissa havaitut ongelmat, jotka näkyvät luetteloiden yläpuolella. Rajaa laajaa tai dynaamista kojelautasääntöä tai tee valinta erikseen ja hyväksy varoitus.
7. Jos **Tarkista kojelauta nyt** -painikkeen viereisessä painikkeessa lukee **Ota sääntöjoukko käyttöön** tai **Ota automaattiset päivitykset käyttöön**, valitse kyseinen painike ja vahvista valinta. Jos painikkeessa lukee **Tilaus on ajan tasalla**, suodatin on jo käytössä.

<a id="if-a-card-stops-updating"></a>

### Jos kortti lakkaa päivittymästä

Jätä suodatin päälle. Etsi kortin entiteetti **Entiteetit**-välilehdeltä ja aseta sen tilaksi **Kiinnitetty**. Jos välilehteä ei ole, [kiinnitä entiteetti Panel Assistantissa](#if-panel-assistant-manages-the-filter).

Jos haluat taas vastaanottaa kaikki entiteetit, poista **Entiteettisuodatus** käytöstä **Määritä**-sivulla, jos asetus on näkyvissä, ja lataa kojelauta uudelleen. Jos Panel Assistant 1.1 hallitsee suodatinta, kiinnitä sen sijaan puuttuva entiteetti.

Jos luettelot eivät enää vastaa kojelautaa, [nollaa opitut tiedot](/fi/manage/built-in-renderer/#reset-learned-data). Tämä poistaa myös kiinnityksesi.

<a id="if-panel-assistant-manages-the-filter"></a>

### Jos Panel Assistant hallitsee suodatinta

Tähän tarvitaan Panel Assistant 1.1 ja paneelisovelluksen versio 1.1. Panel Assistant ottaa suodattimen hallintaansa vasta, kun **Entiteettisuodatus** on käytössä. Paneelin oma **Entiteetit**-välilehti ja **Entiteettisuodatus**-asetus katoavat silloin näkyvistä.

1. Jos paneelin **Määritä**-sivulla näkyvä **Entiteettisuodatus** on vielä pois päältä, ota se käyttöön.
2. Avaa Home Assistantin sivupalkista **Panel Assistant**, valitse sitten **Kaikki paneelit → Entiteettisuodatin** ja valitse kojelauta.
3. Jos kortti lakkaa päivittymästä, kiinnitä sen entiteetti siellä. Muutos välittyy kaikkiin kyseistä kojelautaa käyttäviin paneeleihin. Siihen voi kulua muutama minuutti.

<a id="2-lighten-the-dashboard"></a>

## 2. Kevennä kojelautaa

- Jaa tiivis kojelauta rajattuihin näkymiin ja poista kortit, joita paneelissa ei koskaan tarvita.
- Suosi sisäisiä kortteja sellaisten mukautettujen korttien sijaan, joissa animaatiot pyörivät jatkuvasti tai jotka suorittavat paljon JavaScriptiä.
- Testaa kamera- ja kaaviokortit erikseen. Ne voivat olla hitaita, vaikka suodatin toimisi.
- Yksinkertaista näkymiä, jotka ovat selvästi muita hitaampia. Paneelin laitesivun **Lataa kojelauta uudelleen** -painike auttaa tilapäisesti.

<a id="3-slow-down-noisy-entities"></a>

## 3. Harvenna tiheästi päivittyvien entiteettien päivityksiä

Suodatin ei harvenna kojelaudalla näkyvien entiteettien päivityksiä. Tehomittarit, Bluetooth-etäisyysanturit ja nopeasti muuttuvat mallineet voivat päivittyä hyvin usein.

Harvenna päivityksiä, jos integraatio sallii sen. Käytä ESPHomen throttle- ja delta-suodattimia, Zigbeen raportointivälejä tai `scan_interval`-asetusta tai harvenna mallineiden päivityksiä. Tarkista ennen muita muutoksia, että automaatiot ja historianäkymät toimivat edelleen.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Sovita kojelauta laitteistoon

PX30- ja RK3566-paneelit voivat käyttää rajattua kojelautaa sujuvasti, mutta niissä on yleensä vain 2 Gt RAM-muistia. Vältä raskaita kameravirtoja, monimutkaisia animaatioita ja hyvin suuria historiakaavioita. [Laitteistosivuilla](/fi/hardware/) vertaillaan tuettuja paneeleita.

<a id="find-what-is-still-slow"></a>

## Selvitä, mikä on yhä hidasta

Valitse **Vieraile** ja avaa paneelisovelluksen **Kojelauta**-välilehti. Käytä samaa kojelautanäkymää suunnilleen yhtä pitkään ennen jokaista muutosta ja sen jälkeen. Vertaa sitten lukemia.

Kun Panel Assistant 1.1 hallitsee paneelia, käytä aina **Vieraile**-painiketta. Paneelin omassa osoitteessa alla olevan luettelon kolmessa ensimmäisessä kohdassa ei näy reaaliaikaisia lukemia, ellei **REST API** ole käytössä.

- **Kojelaudan vaste**: latausaika, odottamattomat uudelleenlataukset ja napautusviive, jos WebView-mittaukset ovat käytettävissä.
- **Home Assistantin tilatietovirta**: päivitysten määrä sekunnissa ja entiteettien määrä. Kortissa voi näkyä myös enintään kolme eniten liikennettä aiheuttavaa entiteettiä.
- **Suorituskyky** ja **Eniten kuormittavat prosessit**: suorittimen ja RAM-muistin käyttö, lämpötila sekä kuormittavimmat prosessit sen mukaan, mitä tietoja on saatavilla.
- **Kameran kuvavirta**, jos paneeli tarjoaa kameran käyttöön: katsojat, bittinopeus ja kuvataajuus.

Jos käytössä on erillinen kojelautasovellus, paneelisovellus ei voi mitata napautusviivettä. Se näyttää renderöintimoottorin CPU-kuorman ja Androidin renderöintiluvut vain, jos root-oikeudet tai aputaustapalvelu ovat käytettävissä.

Kun käytössä on sisäinen renderöintimoottori ja yksi syy erottuu selvästi, **Kojelaudan vaste** -kortin **Todennäköinen syy** -kohta kertoo syyn ja arvion varmuuden.

| Oire                                                                                                                                                     | Todennäköinen syy                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Napautukset viivästyvät tai vieritys nykii, kun päivityksiä tulee paljon sekunnissa                                                                      | Suuri entiteettivirta, joskus myös raskaat kortit               |
| Napautukset viivästyvät tai vieritys nykii, vaikka päivityksiä tulee vähän                                                                               | Raskaat kortit                                                  |
| Yksi näkymä toimii selvästi muita huonommin                                                                                                              | Raskaat kortit, kamerat tai historiakaaviot                     |
| Näkymä tyhjenee tai renderöintimoottori lataa sivua toistuvasti uudelleen                                                                                | WebView’n muistipaine tai renderöintimoottorin häiriö           |
| Entiteettien päivitykset pysähtyvät ja saapuvat sitten ryöppynä                                                                                          | Yhteyskatkos tai renderöintimoottori, joka ei pysy mukana       |
| Alkuperäistä laiteohjelmistoa käyttävä NSPanel Pro hidastuu noin kymmenen tuntia käynnistyksen jälkeen ja `guard_process.sh` käyttää yhtä suoritinydintä | [Zigbee-valvonnan vika](#nspanel-pro-check-the-zigbee-watchdog) |

Jos lukemat lakkaavat päivittymästä kojelaudan ylikuormituksen vuoksi, [mittaa suorituskyky tietokoneelta](/fi/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Jos syy on edelleen epäselvä, kopioi **Ominaisuudet**-kortin **Vianmääritysraportti** (`/diag`) vikailmoitukseen.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: tarkista Zigbee-valvonta

Sonoff NSPanel Pron vanhemmissa alkuperäisissä laiteohjelmistoissa voi olla vika valmistajan `guard_process.sh`-skriptissä. Tarkkaile seuraavia merkkejä, kun paneeli on muuten joutilaana:

- `guard_process.sh` käyttää jatkuvasti lähes 100 % yhden suoritinytimen kapasiteetista. Prosessin koko kasvaa selvästi tavanomaisen noin 9 Mt:n yli.
- `zgateway` puuttuu tai ei enää palaudu, joten Zigbee ei ole käytettävissä.
- Uudelleenkäynnistys auttaa, mutta kuormitus palaa noin kymmenen tunnin kuluttua.

Viallinen skripti suorittaa komennon `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` viiden sekunnin välein.

[Yhteisön tutkimuksessa](https://github.com/panel-assistant/android/issues/34) vika vahvistettiin NSPanel Pro 120 -paneelissa, jossa oli alkuperäinen laiteohjelmisto 3.8.0.

Vika voi koskea muitakin laiteohjelmistoversioita välillä 1.x–3.x, mutta tätä ei ole vahvistettu. Yhteisön tarkistuksessa vikaa ei löytynyt versioista 4.0.12 ja 4.6.0.

Paneelin [Zigbee-terveysanturi](/fi/hardware/panels/sonoff/#zigbee-gateway) varoittaa juuri tästä rivistä.

:::caution
Linkitetyssä vikailmoituksessa on ilmoittajan tarjoama kiertotapa, jossa valmistajan skriptiä muutetaan root-oikeuksien ja ADB:n avulla. Projekti ei ole itsenäisesti varmistanut kiertotavan toimivuutta. Älä käytä kiertotapaa, ellei kyseinen rivi esiinny skriptissä täsmälleen samassa muodossa tasan kerran.
:::

Jos korjaat skriptin:

1. Tarkista ensin varmuuskopio ja varmista, ettei se ole tyhjä. Pysähdy ennen muutoksia, jos osuma poikkeaa odotetusta.
2. Säilytä tiedoston omistajuus, käyttöoikeudet ja SELinux-metatiedot.
3. Peru muutos, jos uudelleenkäynnistys tai tarkistus epäonnistuu.
4. Palauta `/vendor` vain luku -tilaan.
5. Tarkista `zgateway` ja sen saatavuus Home Assistantissa.

Laiteohjelmiston päivitys poistaa korjauksen, jos se kirjoittaa `/vendor`-osion uudelleen. Vika palaa vain, jos rivi on yhä uudessa laiteohjelmistossa.

<a id="remote-webview-debugging"></a>

## WebView’n etävirheenkorjaus

Käytä **WebView’n etävirheenkorjaus** -korttia vain sivun lähdekoodin tutkimiseen. Verkkovälitys tarvitsee root-oikeudet. Kojelautatyypistä riippumatta paina kortin **Pysäytä**-painiketta, kun olet valmis.

Jos käytät erillistä kojelautasovellusta, ota ensin käyttöön sovelluksen oma WebView’n etävirheenkorjausasetus ja käynnistä sitten kojelauta uudelleen.

Sisäistä renderöintimoottoria käytettäessä välitys tarvitsee **Verkko-ADB**-asetuksen. Kun asetus on käytössä, kuka tahansa verkossasi saattaa pystyä hallitsemaan paneelia.

1. Ota paneelin **Määritä**-sivulla käyttöön **Verkko-ADB**, joka löytyy **Järjestelmä**-osion lisäasetuksista.
2. Käynnistä paneeli uudelleen.
3. Kun olet valmis, poista **Verkko-ADB** taas käytöstä.
