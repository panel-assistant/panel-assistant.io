---
title: Meta Portal -mallisto
description: Mitkä Meta Portal -mallit toimivat Panel Assistantin kanssa ja miten hyvin, miten paneelisovellus tunnistaa mallit ja mitä on hyvä tietää ennen käytetyn tai avaamattoman Portalin ostamista Home Assistant -seinäpaneeliksi.
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
vendor: Meta
panelIndex: true
sidebar:
  label: Yleiskatsaus
  order: 0
---

Luetteloitujen Portalin koontiversioiden numeroita vastaavia valmistajan julkaisutietoja ei löytynyt. Laiteohjelmistoluettelo sisältää pakettien metatiedot ja arkistoidut lataukset. Metan tuotejulkistuksista ei käy ilmi, mitä yksittäisessä koontiversiossa on muuttunut.

:::note
**Yhdestä mallista on mittaustuloksia: [Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/).** Mallisivulla kerrotaan mittaustulokset, toimivat ja toimimattomat ominaisuudet sekä olennaiset käyttöönottovaiheet. Portal-tuki ja molemmat Portal-profiilit sisältyvät paneelisovellukseen versiosta 1.0 alkaen. Aiemmat versiot käyttävät Portalissa Generic-profiilia. Panel Assistant 1.1 lisää mallikohtaiset profiilit Portalille (1. sukupolvi), Portal+:lle (1. sukupolvi) ja Portal Go:lle. Tämän sivun tiedot muista malleista perustuvat Metan kehittäjädokumentaatioon ja omistajien julkisiin raportteihin. Niitä ei ole tarkistettu laitteella.
:::

Meta (entinen Facebook) myi Portalia videopuheluihin tarkoitettuna älynäyttönä vuodesta 2018, kunnes se lopetti kuluttajamallien myynnin vuonna 2022 ([MobileSyrup, kesäkuu 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Metan oman käyttöliittymän alla toimii kaikissa malleissa Android. Metan kehittäjädokumentaation mukaan jokaisessa mallissa on **ADB Enabled** -kytkin kohdassa **Settings › Debug** ([Meta: Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Kytkimen ansiosta Panel Assistant voi asentaa paneelisovelluksensa. Portal onkin harvoja edullisia ja laajalti saatavilla olevia älynäyttöjä, joita voi käyttää Home Assistant -paneelina ilman root-oikeuksia.

Käytetty Portal voi olla houkutteleva ostos. Laadukkaan 10 tuuman näytön, kameran, mikrofonit, kaiuttimen ja yksityisyyssuojan liukukytkimen saa usein hyvin edullisesti. Käyttöön liittyy myös ehtoja, joita varsinaiseen seinäpaneeliin ei liity. Meta-tilin on pysyttävä kirjautuneena, ja virheenkorjausyhteys katkeaa uudelleenkäynnistyksessä. Lue [10 tuuman mallin (2. sukupolvi) sivu](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy) ennen ostamista.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, mallinumero WD50JM (10 tuuman malli, 2. sukupolvi), laitteiden koodinimet `omni`, `aloha`, `ohana`, `cipher` ja `terry` sekä Metan ohjelmistopakettien etuliite `com.facebook.aloha`.

<a id="models-and-support"></a>

## Mallit ja tuki

| Malli                                                                | Julkaisuvuosi | Näyttö                                 | Android | Laitteen koodinimi                | Panel Assistant -tuki                                                                                                                                                                                         |
| -------------------------------------------------------------------- | ------------- | -------------------------------------- | ------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2. sukupolvi)**                                            | 2019          | 10,1 tuumaa, 1280×800, vaaka           | 10      | `omni` (mitattu)                  | **[Alustava](/fi/hardware/panels/meta/portal-10-gen2/)**. Yksi laite testattu, oma laiteprofiili.                                                                                                             |
| [Portal Mini](/fi/hardware/panels/meta/portal-mini/)                 | 2019          | 8 tuumaa, 1280×800                     | 10      | `omni` (yhden omistajan raportti) | Malliston yhteinen profiili. Testaamatta.                                                                                                                                                                     |
| [Portal+ (2. sukupolvi)](/fi/hardware/panels/meta/portal-plus-gen2/) | 2021          | 14 tuumaa, 2160×1440                   | 10      | `cipher` (yhteisön raportti)      | Testaamatta. Malliston yhteinen profiili.                                                                                                                                                                     |
| [Portal Go](/fi/hardware/panels/meta/portal-go/)                     | 2021          | 10,1 tuumaa, 1280×800, akkukäyttöinen  | 10      | `terry` (yhteisön raportti)       | Testaamatta. Panel Assistant 1.1:ssä oma profiili, jota ei ole vielä varmennettu laitteella.                                                                                                                  |
| [Portal (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/)       | 2018          | 10,1 tuumaa, 1280×800                  | 9       | `aloha` (omistajien raportit)     | Testaamatta. Panel Assistant 1.1:ssä oma profiili, jota ei ole vielä varmennettu laitteella. Vanhempi alusta, jossa on vähemmän antureita. Raporttien mukaan laitteessa on valoanturi, mutta ei liikeanturia. |
| [Portal+ (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/)      | 2018          | 15,6 tuumaa, 1920×1080, kääntyvä       | 9       | `aloha` (omistajien raportit)     | Testaamatta. Panel Assistant 1.1:ssä oma profiili, jota ei ole vielä varmennettu laitteella.                                                                                                                  |
| Portal TV                                                            | 2019          | Ei omaa näyttöä, liitetään televisioon | 9       | `ripley` (omistajien raportit)    | **Ei tuettu.** Laitteessa ei ole omaa näyttöä eikä kosketusohjausta.                                                                                                                                          |

Android-versiot ovat Metan kehittäjädokumentaatiosta. Sen mukaan toisen sukupolven mallit, Mini ja Go käyttävät Android 10:tä ja ensimmäisen sukupolven mallit Android 9:ää. Molemmat ylittävät Panel Assistantin vähimmäisvaatimuksen, Android 8.0:n.

<a id="how-to-tell-which-model-you-have"></a>

## Näin tunnistat mallisi

**10 tuuman mallin (2. sukupolvi)** tarrassa on mallinumero **WD50JM**. Etsi käytetyn laitteen ilmoituksesta tätä numeroa. Myyjät kutsuvat usein eri sukupolvien laitteita pelkästään nimellä ”Portal”, ja ensimmäisen sukupolven laitteet perustuvat erilaiseen, vanhempaan alustaan.

Automaattisessa profiilivalinnassa paneelisovellus tunnistaa Portalin Androidin ilmoittamista laitetiedoista. Pakkaukseen painettu mallinimi ei vaikuta valintaan.

- Jos Portal ilmoittaa mallikseen **Portal** ja koodinimekseen **`omni`**, sovellus tunnistaa sen 10 tuuman malliksi (2. sukupolvi) ja valitsee sille [oman profiilin](/fi/hardware/panels/meta/portal-10-gen2/). Kamera, mikrofonit ja valoanturi otetaan käyttöön mittaustulosten mukaisesti.
- Panel Assistant 1.1:ssä koodinimen `terry` ilmoittava Portal saa Portal Go:n oman profiilin. Ensimmäisen sukupolven Portal, joka ilmoittaa laitteistotunnisteeksi `ohana`, saa Portal (1. sukupolvi) -profiilin. Jos sekä laite- että laitteistotunniste ovat `aloha`, paneeli saa Portal+ (1. sukupolvi) -profiilin. Yhtäkään näistä kolmesta profiilista ei ole vielä varmennettu fyysisellä laitteella.
- Muut Portalit saavat **Meta Portal -malliston yhteisen profiilin**, jos ne ilmoittavat koodinimen **`omni`** (Android 10 -alusta, jota myös Minin kerrotaan käyttävän), **`aloha`** tai **`ohana`** (ensimmäisen sukupolven Portalin ja Portal+:n Android 9 -alusta) tai **`cipher`** (yhteisön mukaan Portal+ (2. sukupolvi)). Profiili säilyttää mahdollisuuden sammuttaa näyttö kokonaan ja tavan käsitellä Metan käynnistyssovellusta. Kamera ja mikrofoni otetaan käyttöön vain paneelin omien tarkistusten perusteella. Profiili ei määritä valoanturia eikä näytön tiheyttä, koska niitä ei ole mitattu näillä malleilla.
- Muun koodinimen ilmoittava Portal, mukaan lukien Portal TV:n `ripley`, käyttää [Generic-profiilia](/fi/install/supported-panels/#every-other-android-panel).

Paneelisovelluksen diagnostiikasta näet, mikä profiili valittiin. Jos omistat Portal Minin, Portal+:n tai Portal Gon, voit [ilmoittaa](https://github.com/panel-assistant/android/issues) laitteen koodinimen ja valitun profiilin. Tiedot auttavat varmistamaan mallin tiedot [paneeliluettelossa](/fi/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Koko mallistoa koskevat tiedot

Nämä tiedot ovat peräisin Metan dokumentaatiosta tai kuvaavat Metan yhteistä ohjelmistoa. Ne on vahvistettu 10 tuuman mallilla (2. sukupolvi). Muiden mallien odotetaan toimivan samoin, mutta sitä ei ole varmennettu.

- **ADB on Metan oma asetus Androidin kehittäjäasetusten sijaan.** Se löytyy kohdasta **Settings › Debug › ADB Enabled**. Metan dokumentaatio kehottaa antamaan PIN-koodin, jos laite pyytää sitä. Testatussa laitteessa käytettiin käyttöönotossa Meta-tilille asetettua PIN-koodia.
- **Käyttöönotto vaatii kirjautumisen Meta-tilille** ennen kuin asetuksiin pääsee. Meta tarjoaa Facebook- ja WhatsApp-kirjautumisen. Testissä vain Facebook toimi. Pidä tili kirjautuneena niin kauan kuin käytät Portalia paneelina. Syy kerrotaan [10 tuuman mallin (2. sukupolvi) sivulla](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy).
- **Tehdaslaiteohjelmistossa ei ole root-oikeuksia.** Myytävissä Portaleissa on lukittu tuotantokoontiversio ilman `su`-komentoa, eikä käynnistyslataimen lukituksen avaamiseen tunneta menetelmää. Yhteisön selvityksessä on sittemmin raportoitu tiettyjen koontiversioiden tilapäisistä korotetuista oikeuksista käyttöönotossa. Katso [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant ei tarvitse Portalissa root-oikeuksia. Root-oikeuksia edellyttävä sovelluksen itsensä päivittäminen ja näyttökuviin perustuva etäohjaus eivät ole käytettävissä. Testattu Portal käyttää Android 10:tä. Esteettömyyspalvelun näyttökuvat ilman root-oikeuksia vaativat vähintään Android 11:n.
- **Panel Assistant yrittää käyttöönotossa poistaa pakettien varmennuksen käytöstä Portaleissa, jotka ilmoittavat koodinimekseen `omni` tai `aloha`.** Kun varmennus on poissa käytöstä, Androidin asennusohjelma ohittaa Metan allekirjoitustarkistuksen sovellusten ja päivitysten asennuksessa, myös paneelisovelluksen päivityksissä. Käyttöönotto tallentaa palautettavan varmennusasetuksen. Jos varmennus on jo poissa käytöstä ensimmäisellä tallennuskerralla, tallennetaan tehtaan oletusasetus eli varmennus käytössä. Panel Assistantin **Poista tästä paneelista (Remove from this panel)** -toiminto yrittää palauttaa tallennetun asetuksen verkko-ADB:n kautta. Sovelluksen poistaminen voi jatkua, vaikka palautus epäonnistuisi.
- **Metan oma WebView.** Varmennettu tehdaslaiteohjelmisto hyväksyy vain Metan WebView-toteutuksen, joten vain Meta voi päivittää sen. Testatussa 10 tuuman Portalissa (2. sukupolvi) oli toimitettaessa Chromium **131**. Marraskuussa 2026 Metan oma päivitystoiminto asensi WebView 16.0.1:n eli Chromium **138**:n. Chromium 138 ei enää saa Chromiumin tietoturvakorjauksia, mutta yhtään kojelaudan toimintahäiriötä ei ole yhdistetty siihen. Alla kuvattu yhteisön selvitys ei ole osoittanut varmennettua tapaa päivittää WebView’ta. Muiden Portal-mallien versioita ja päivitysrajoja ei ole varmennettu.
- **Meta ajaa Portal-palvelua alas.** Meta lopetti Portalien myynnin vuonna 2022 ja on sen jälkeen poistanut ominaisuuksia. Lisää Metan omia palveluja ja mahdollisesti myös kirjautumistapoja lakkaa todennäköisesti toimimasta ajan mittaan. Paneelisovellus toimii niistä riippumatta, mutta vain Meta hallitsee Meta-tiliä ja tilin käyttöä edellyttävää ADB-kytkintä.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 ja yhteisön selvitys käyttöönotosta

**Tilanne 29.10.2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) julkaistiin 21.5.2026. Se on Linux-ytimen rtmutex/futex-lukituksessa oleva haavoittuvuus, jonka avulla laitteessa jo paikallisesti suoritettava koodi voi saada laajemmat oikeudet. [Virallisessa CVE-tietueessa](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) vakavuus on korkea, CVSS 3.1 **7.8**. Epäluotettava paikallinen koodi, kuten haitallinen sovellus, voisi sen avulla ottaa laitteen hallintaansa. Haavoittuvuus tarjoaa myös omistajalle mahdollisuuden muuttaa muuten rajoitettuja asetuksia.

[Yhteisön selvitys Portalin käyttöönotosta](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) sovittaa GhostLock-haavoittuvuuden hyödyntämistavan Portalin laiteohjelmistoon. Tekijä ilmoittaa testanneensa [seuraavat laite- ja versioyhdistelmät](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Malli                     | Koodinimi | Android | Laiteohjelmiston koontiversio | Ydin            |
| ------------------------- | --------- | ------- | ----------------------------- | --------------- |
| Portal (1. sukupolvi)     | `aloha`   | 9       | `1041515800015050`            | `4.4.153+`      |
| Portal+ (1. sukupolvi)    | `aloha`   | 9       | `1041515800015050`            | `4.4.153+`      |
| Portal 10" (2. sukupolvi) | `omni`    | 10      | `3051355900018050`            | `4.9.227-perf+` |
| Portal Mini               | `omni`    | 10      | `3051355900018050`            | `4.9.227-perf+` |
| Portal+ (2. sukupolvi)    | `cipher`  | 10      | `4051355900018050`            | `4.9.227-perf+` |
| Portal Go                 | `terry`   | 10      | `5051355900018050`            | `4.9.227-perf+` |

Taulukossa ovat selvityksen tekijän ilmoittamat kohteet, joissa haavoittuvuutta on hyödynnetty. Panel Assistantin tukea ei ole varmennettu itsenäisesti näillä kohteilla, eikä luettelo osoita, että kaikki koontiversiot olisivat tuettuja. Linkitetyssä lähteessä on laiteohjelmistojen täydet koontitunnisteet. Selvityksessä mainitaan myös Portal TV, jolle Panel Assistant ei tarjoa tukea.

Projektin mukaan tilapäisesti korotetuilla oikeuksilla voi pitää langattoman ADB:n käytettävissä uudelleenkäynnistyksen jälkeen, muuttaa rajoitettuja ääniasetuksia tai asentaa rajattuja apuohjelmia asentamatta pysyvää `su`-komentoa tai root-taustapalvelua. Projektin suosittelema `kiosk`-esiasetus asentaa toisen sovelluksen ja määrittää sen aloitusnäytöksi ja laitteen omistajaksi (Device Owner), poistaa Meta-tilit ja poistaa palveluja käytöstä. Se siis korvaa Panel Assistantin.

Panel Assistant käyttää edelleen [USB-asennusta tehdaslaiteohjelmistolla](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), eikä siihen ole liitetty haavoittuvuuden hyödyntämistä. Hyödyntämisyritys voi jumittaa laitteen tai käynnistää sen uudelleen. Käyttöönotossa tehdyt pysyvät muutokset eivät korjaa haavoittuvuutta. Näiden sivujen tehdaslaiteohjelmistolla mitatut tulokset ja mallikohtaiset tukitiedot ovat ennallaan.

<a id="firmware"></a>

## Laiteohjelmisto

Luetteloissa ovat indeksoidut koontiversiot, Metan alkuperäiset latausosoitteet ja Internet Archiven kopiot. Alkuperäiset osoitteet ovat allekirjoitettuja CDN-linkkejä, jotka voivat vanhentua.

- [Portal (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/fi/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/fi/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/fi/hardware/firmware/builds/meta-portal-tv/) ei ole tuettu Panel Assistant -paneeli.

<a id="sources"></a>

## Lähteet

- [Meta for Developers: Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) kuvaa **Settings › Debug › ADB Enabled** -asetuksen, tuetut mallit ja kunkin mallin Android-version.
- [MobileSyrup, kesäkuu 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/) kertoo, että Meta lopetti Portal-kuluttajamallien myynnin.
