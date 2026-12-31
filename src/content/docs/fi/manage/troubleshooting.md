---
title: Vianmääritys
description: Seinäpaneelin yleisimmät ongelmat ja mistä niiden selvittäminen kannattaa aloittaa.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jos mikään alla olevista kohdista ei vastaa ongelmaasi, avaa paneelin oma raportti:

1. Avaa Home Assistantissa **Asetukset → Laitteet ja palvelut → Panel Assistant**. Avaa paneelin laitesivu ja tarkista sen tila-anturi.
2. Valitse **Vieraile**.
3. Avaa **Ominaisuudet**-kortista **Diagnostiikkaraportti** (`/diag`).

Jos Home Assistant ei tavoita paneelia, tarkista paneelin virransyöttö ja verkkoyhteys. Avaa sitten selaimessa `http://<panel-address>:8888/diag`.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Kojelauta on tyhjä, näkyy vain osittain tai antaa paljon komentosarjavirheitä

1. Tarkista järjestelmän WebView, joka piirtää kojelaudan. Vanhentunut WebView on yleisin syy näihin ongelmiin. Katso [WebView’n päivitysohjeesta](/fi/hardware/guides/update-the-webview/), miten se päivitetään paneelissasi.
2. Paina paneelin laitesivulla **Lataa kojelauta uudelleen**.
3. Jos sisäänrakennettu kojelauta jää jumiin Panel Assistantin versiossa 1.1, [ota käyttöön painike **Käynnistä hallintapaneelisovellus uudelleen** ja paina sitä](/fi/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Painike on vain tuetuissa paneeleissa.

Jos WebView on ajan tasalla, katso [Käynnistys ja palautus](/fi/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Kojelauta on hidas

[Suorituskykyohje](/fi/manage/performance/) kertoo, mitä kannattaa mitata ja mistä yleensä on apua.

<a id="the-installer-cannot-reach-the-panel"></a>

## Asennusohjelma ei tavoita paneelia

Verkon kautta:

1. Tarkista paneelin osoite reitittimen laiteluettelosta.
2. Tarkista paneelin asetuksista, että verkkovirheenkorjaus (verkko-ADB TCP-portissa 5555) on yhä käytössä. Jotkin paneelit poistavat sen käytöstä uudelleenkäynnistyksen jälkeen.
3. Jos paneeli pyytää lupaa yhteyden muodostamiseen, hyväksy pyyntö.

USB:n kautta:

1. Käytä Chromea, Edgeä tai muuta Chromium-pohjaista selainta tietokoneessa, johon kaapeli on kytketty.
2. Tarkista, että USB-virheenkorjaus on käytössä, ja kokeile sitten toista kaapelia.

[Paneelin valmisteluohjeessa](/fi/install/prepare-a-panel/) ja [laitteistosivuilla](/fi/hardware/) kerrotaan, miten virheenkorjaus otetaan käyttöön. Jos paneeli ei hyväksy verkkoyhteyttä, [asenna USB:n kautta](/fi/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Verkkoasennus keskeytyi

Älä poista Panel Assistantia, tyhjennä sen tietoja tai nollaa paneelia.

Etsi alta omaa ilmoitustasi vastaava kohta ja noudata sen ohjeita.

Onko paneeli jo lisätty ja olitko sallimassa päivityksiä kohdassa **Määrittele** tai Korjaukset-näkymässä? Yritä silloin uudelleen samasta kohdasta. Älä lisää integraatiota uudelleen, vaikka jossakin vaiheessa niin neuvottaisiin.

<a id="no-apk-was-installed"></a>

### APK-tiedostoa ei asennettu

Ilmoituksen mukaan mitään ei asennettu tai sovellus tai APK-tiedosto (sovelluksen asennustiedosto) jäi asentamatta. Ilmoituksessa voi myös lukea, ettei paneeliin tehty muutoksia.

1. Tarkista, että paneeli on päällä ja yhteydessä verkkoosi samalla osoitteella kuin aiemmin.
2. Lisää Panel Assistant -integraatio uudelleen ja anna sama osoite.
3. Jos asennus pysähtyy taas samaan kohtaan ja paneelissa on Panel Assistant, noudata seuraavan kohdan ohjeita. Muussa tapauksessa [pyydä apua](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Sovellus asennettiin, mutta sitä ei saatu käynnistettyä tai tarkistettua

Ilmoituksen mukaan Panel Assistant on asennettu, mutta Home Assistant ei pystynyt käynnistämään tai tavoittamaan sitä tai suorittamaan tarkistusta loppuun.

1. Avaa Panel Assistant paneelin sovellusluettelosta ja odota, että käyttöönottonäkymä tai kojelauta avautuu. Jos kumpikaan ei avaudu, älä yritä automaattista asennusta uudelleen. [Pyydä apua](#the-install-may-have-changed-the-panel).
2. Lisää Panel Assistant -integraatio uudelleen samalla osoitteella. Kun sovellus vastaa, Home Assistant ei asenna mitään.
3. Jos näet ilmoituksen ”Viimeistele tämän paneelin käyttöönotto”, valitse **Avaa ohjattu käyttöönotto** ja suorita se loppuun.
4. Jos näet ilmoituksen ”Panel Assistant on asennettu, mutta sitä ei ole yhdistetty”, valitse **Yhdistä Home Assistantiin**.

Home Assistant saattaa ilmoittaa, että paneelissa on jo eri koontiversio. Avaa silloin sovellus paneelissa, sulje valintaikkuna ja lisää paneeli uudelleen.

<a id="the-install-may-have-changed-the-panel"></a>

### Asennus on saattanut muuttaa paneelia

Ilmoituksen mukaan asennus keskeytyi, saattoi jäädä kesken tai sen valmistumista ei voitu vahvistaa. Vanhemmissa versioissa ilmoituksen mukaan asennusohjelma ”pysähtyi tunnistamattomaan tulokseen” tai ei pysty varmistamaan, että jatkaminen on turvallista.

Älä vielä yritä automaattista asennusta uudelleen. Valitse korjauksessa **Yritä uudelleen** vasta, kun olet tarkistanut paneelin ja [tukiraportin](/fi/home-assistant/support-report/). Katso paneelia:

- **Panel Assistant näkyy näytöllä tai avautuu sovellusluettelosta:** muodosta yhteys [edellisen kohdan ohjeiden](#installed-but-not-started-or-checked) mukaan.
- **Paneelissa ei ole Panel Assistantia:** pyydä apua [integraation ongelmailmoituksissa](https://github.com/panel-assistant/ha-integration/issues). Kerro paneelin malli ja valitsemasi versio. Liitä mukaan koko ilmoitus sekä Home Assistantin lokirivit, joilla esiintyy `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Paneelin laitteisto puuttuu Home Assistantista

[Laitteistosivuilla](/fi/hardware/) kerrotaan, mitä kukin paneeli tarjoaa.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Paneelin näyttö jää mustaksi tai sovellus jumiutuu

Noudata ohjetta [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/). Lue ensin sen sähköturvallisuusohjeet. Jos paneelia ei saa palautettua toimintakuntoon, katso [Rikkoutuneen paneelin vaihtaminen](/fi/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- ja Let's Encrypt -varmennevirheet

Tämä ohje koskee tilanteita, joissa vain paneeli ilmoittaa, ettei se luota varmenteeseen. Tarkista, lähettääkö käänteinen välityspalvelin pelkän `ISRG Root X2` -juureen päättyvän ECDSA-ketjun ilman `ISRG Root X1` -varmenteen ristiinallekirjoitusta. Jos näin on, määritä välityspalvelin tai ACME-asiakas lähettämään oletusvarmenne, jonka ketju päättyy `ISRG Root X1` -juureen.

Seinäpaneeleissa, joiden koko ROM on arkistoitu, on seuraavat juurivarmenteet:

- **ISRG Root X1 (`6187b673.0`):** kaikissa näissä paneeleissa.
- **ISRG Root X2 (`8794b4e3.0`):** Android 14 -paneeleissa, kuten malleissa Sunworld P76S01 ja ZHICAI SMT1019. Sisältyy myös Shelly Wall Displayn laiteohjelmiston versioon 2.8.5 ja uudempiin. Puuttuu kaikista muista arkistoiduista Android 8.1-, 9-, 10- ja 11 -paneeleista.

Panel Assistant 1.1:ssä paneelin `/diag`-raportin `[tls-trust]`-rivi näyttää, mihin näistä juurivarmenteista paneeli luottaa.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Paneelin kellonaika tai aikavyöhyke on väärä

Jos käytössäsi on Panel Assistant 1.1 ja paneelisovelluksen versio 1.1, tarkista, että **Käytä Home Assistantin aikaa ja aikavyöhykettä** on käytössä. Paneeli tarkistaa Home Assistantin ajan viiden minuutin välein.

Jos kellonaika on niin paljon pielessä, ettei paneeli saa muodostettua suojattua yhteyttä, se on ehkä korjattava käsin.

<a id="see-the-panels-live-log"></a>

## Seuraa paneelin lokia reaaliajassa

- **Panel Assistant 1.1:** avaa Panel Assistantin sivupalkista **Kaikki paneelit** ja valitse **Lokit**.
- **Panel Assistant 1.0:** käytä paneelin oman sivun **Lokit**-välilehteä.

Pidä versiossa 1.1 välilehti auki. Jos et määritä lokikohdetta, välilehti näyttää lokirivejä vain ollessaan auki. Home Assistantin uudelleenkäynnistys tyhjentää lokin välilehdeltä.

<a id="something-else"></a>

## Muu ongelma

Pyydä apua [integraation ongelmailmoituksissa](https://github.com/panel-assistant/ha-integration/issues). Jos kysymys koskee itse paneelisovellusta, käytä [ha-paneld-projektin ongelmailmoituksia](https://github.com/panel-assistant/android/issues). Kerro paneelin malli ja laitesivulla näkyvä versio sekä liitä mukaan laitesivulta ladatut diagnostiikkatiedot.

Lue diagnostiikkatiedot ennen julkaisua. Poista kaikki tiedot, joista paneelisi, verkkosi tai Home Assistant -asennuksesi voi tunnistaa.
