---
title: Vianmääritys
description: Seinäpaneelin yleisimmät ongelmat ja mistä niiden selvittäminen kannattaa aloittaa.
---

Aloita paneelin laitesivulta Home Assistantissa. Siellä näet tila-anturin ja voit ladata diagnostiikkatiedot. Avaa paneelin oma tilasivu valitsemalla laitesivulta **Avaa** (Visit). Paneelin `/diag`-raportti auttaa selvittämään useimmat alla kuvatut ongelmat.

Kun haluat seurata paneelin toimintaa reaaliajassa, avaa sen tilasivulta **Logs** (Lokit). Välilehti näyttää paneelisovelluksen oman lokin reaaliajassa. Käyttöoikeustunnukset ja salasanat on peitetty. Panel Assistant 1.1:ssä voit nähdä kaikkien yhteydessä olevien paneelien lokirivit samassa luettelossa. Avaa sivupalkin Panel Assistant -kohdasta **Kaikki paneelit** ja valitse **Lokit**. Voit suodattaa rivejä paneelin, lähteen (Sovellus, Järjestelmä tai Selaimen konsoli) ja alimman lokitason mukaan. Kun saman sivun **Asetukset**-välilehdellä lokikohde on pois käytöstä, Lokit-välilehti näyttää saapuvat rivit reaaliajassa vain ollessaan auki. Välilehti säilyttää rivit vain muistissa, joten ne katoavat, kun Home Assistant käynnistetään uudelleen. Valitsemasi lokikohde voi säilyttää oman kopionsa.

![Paneelin verkkokäyttöliittymän Lokit-välilehti näyttää paneelisovelluksen lokin reaaliajassa. Näkymässä on suodatinkenttä sekä seurannan ja keskeytyksen painikkeet.](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Kojelauta on tyhjä, näkyy vain osittain tai antaa paljon komentosarjavirheitä

Tarkista ensin järjestelmän WebView. Vanhentunut WebView on selvästi yleisin ongelma ensimmäisellä käyttökerralla. Se aiheuttaa juuri tällaisia oireita, vaikka vika näyttäisi olevan paneelisovelluksessa. Katso [järjestelmän WebView’n päivitysohjeesta](/fi/hardware/guides/update-the-webview/), miten se päivitetään kussakin paneelissa.

Jos WebView on ajan tasalla, kohdassa [Käynnistys ja palautus](/fi/manage/built-in-renderer/#startup-and-recovery) kerrotaan, mitä paneeli tekee, kun kojelauta ei lataudu, ja mistä näet syyn.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- ja Let's Encrypt -varmennevirheet

Jos Home Assistant avautuu tietokoneen selaimessa HTTPS-yhteydellä mutta seinäpaneeli ei luota varmenteeseen, tarkista, mihin Let's Encryptin juurivarmenteeseen käänteisen välityspalvelimen lähettämä varmenneketju päättyy, ja vertaa ketjua alla oleviin juurivarmenteisiin. Panel Assistant 1.1:ssä paneelin `/diag`-raportin `[tls-trust]`-rivi näyttää, mihin niistä paneeli luottaa.

- **ISRG Root X1 (`6187b673.0`).** Sisältyy Androidin juurivarmennevarastoon kaikissa seinäpaneeleissa, joiden koko ROM on arkistoitu. Tavalliset Let's Encryptin RSA-ketjut ja X1-juureen päättyvät ECDSA-oletusvarmenteet toimivat näissä paneeleissa sellaisenaan.
- **ISRG Root X2 (`8794b4e3.0`).** Niistä seinäpaneeleista, joiden koko ROM on arkistoitu, tämä on vain Android 14 -paneelien (esimerkiksi Sunworld P76S01 ja ZHICAI SMT1019) ja Shelly Wall Displayn laiteohjelmiston 2.8.5 ja uudempien versioiden juurivarmennevarastossa. Se puuttuu kaikista muista arkistoiduista Android 8.1-, 9-, 10- ja 11-paneeleista.

Jos Let's Encrypt -varmenteen TLS-tarkistus epäonnistuu paneelissa, josta puuttuu `ISRG Root X2`, vaikka yhteys toimii tietokoneen selaimessa, tarkista lähettääkö käänteinen välityspalvelin pelkän `ISRG Root X2` -juureen päättyvän ECDSA-ketjun ilman `ISRG Root X1` -varmenteen ristiinallekirjoitusta. Määritä käänteinen välityspalvelin tai ACME-asiakas lähettämään oletusvarmenne, jonka ketju päättyy `ISRG Root X1` -juureen. Silloin kaikki paneelit voivat vahvistaa ketjun TLS-tarkistusta heikentämättä.

<a id="the-dashboard-is-slow"></a>

## Kojelauta on hidas

Nopeuteen vaikuttavat sekä paneeli että kojelauta. [Suorituskykyohje](/fi/manage/performance/) kertoo, mitä voit mitata paneelin tilasivulta ja mistä yleensä on apua. [Laitteistovertailu](/fi/hardware/) asettaa tuetut paneelit suorituskykyjärjestykseen. Sen avulla voit arvioida, onko kojelauta paneelillesi liian raskas.

<a id="the-installer-cannot-reach-the-panel"></a>

## Asennusohjelma ei tavoita paneelia

Jos asennat verkon kautta, tarkista paneelin osoite ja varmista paneelin omista asetuksista, että verkkovirheenkorjaus (verkko-ADB TCP-portissa 5555) on yhä käytössä. Jotkin paneelit poistavat sen käytöstä uudelleenkäynnistyksen jälkeen. Jos paneeli pyytää lupaa, hyväksy pyyntö paneelin näytöllä. Jos asennat USB:n kautta, käytä Chromium-pohjaista selainta, kytke kaapeli selainta käyttävään tietokoneeseen ja varmista, että USB-virheenkorjaus on käytössä. Kehittäjäasetusten sijainti ja virheenkorjauksen käyttöönotto vaihtelevat malleittain. Katso [paneelin valmistelu](/fi/install/prepare-a-panel/) ja [laitteistosivut](/fi/hardware/). Jos paneeli ei hyväksy verkkoyhteyttä, [asenna USB:n kautta](/fi/install/install-over-usb/). Paneeli ei tarvitse verkko-ADB:tä, ja selain pysyy yhteydessä Home Assistantiin, jolta se saa varmennetun julkaisun.

<a id="a-network-install-stopped-partway"></a>

## Verkkoasennus keskeytyi

Kun Home Assistant keskeyttää verkkoasennuksen, ilmoitus kertoo, mihin vaiheeseen asennus ehti. Etsi alta omaa ilmoitustasi vastaava kohta. Säilytä paneelin nykyinen tila, jotta voit selvittää, mihin vaiheeseen asennus pysähtyi. Älä poista Panel Assistantia, tyhjennä sen tietoja tai nollaa paneelia.

Jos paneeli on jo lisätty ja ilmoitus näkyi, kun sallit päivitykset kohdassa **Määrittele** tai Korjaukset-näkymässä, yritä uudelleen samasta kohdasta, vaikka alla neuvottaisiin lisäämään integraatio uudelleen.

<a id="no-apk-was-installed"></a>

### APK-tiedostoa ei asennettu

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant tarkistaa paneelin uudelleen ennen muutosten tekemistä. Jos asennus pysähtyy toistamiseen samaan kohtaan, tarkista paneeli. Jos siinä on Panel Assistant, noudata seuraavan kohdan ohjeita.

<a id="installed-but-not-started-or-checked"></a>

### APK asennettiin, mutta sovellus ei käynnistynyt tai läpäissyt tarkistusta

Jos ilmoitus kertoo, että APK on asennettu, mutta Panel Assistant ei käynnistynyt tai läpäissyt tarkistusta, sovellus on paneelissa ja vain viimeinen vaihe jäi kesken. Avaa Panel Assistant paneelin sovellusluettelosta ja odota, että käyttöönottonäkymä avautuu. Lisää sitten Panel Assistant -integraatio uudelleen samalla osoitteella. Kun sovellus vastaa, Home Assistant tarjoaa yhteyden muodostamista ilmoituksella ”Panel Assistant on asennettu, mutta paneelia ei ole yhdistetty”. Tällöin mitään ei asenneta. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Jos Panel Assistant ei avaudu tai käyttöönottonäkymä ei tule näkyviin, pyydä apua seuraavan kohdan ohjeen mukaan. Älä yritä automaattista asennusta uudelleen.

<a id="the-install-may-have-changed-the-panel"></a>

### Asennus on saattanut muuttaa paneelia

Ilmoituksessa saatetaan kertoa, että asennusohjelma ”pysähtyi tunnistamattomaan tulokseen”, asennus on saattanut muuttaa paneelia, tulosta ei voitu varmistaa tai jatkamisen turvallisuudesta ei saatu varmuutta. Tällöin Home Assistant ei pystynyt selvittämään, mihin vaiheeseen paneelin asennus ehti, ja keskeytti asennuksen. Älä vielä yritä automaattista asennusta uudelleen. Tarkista ensin paneeli. Jos ruudulla näkyy Panel Assistantin käyttöönotto tai kojelauta tai sovellus avautuu sovellusluettelosta, yhdistä se edellisen kohdan ohjeen mukaan. Jos paneelissa ei ole Panel Assistantia, pyydä apua [integraation ongelmailmoituksissa](https://github.com/panel-assistant/ha-integration/issues). Kerro paneelin malli ja valitsemasi versio. Liitä ilmoitus kokonaisuudessaan sekä asennuksen aikaiset Home Assistantin lokirivit. Etsi niitä lokista hakusanalla `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Paneelin laitteisto puuttuu Home Assistantista

Jos vain osa entiteeteistä näkyy, se johtuu yleensä paneelin mallikohtaisesta laitteistoprofiilista. [Laitteistosivuilla](/fi/hardware/) kerrotaan, mitä entiteettejä kukin paneeli tarjoaa.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Paneelin näyttö on musta tai sovellus on jumissa

Useimmissa seinäpaneeleissa ei ole fyysisiä äänenvoimakkuus- tai virtapainikkeita, joten tavalliset Androidin palautusohjeet eivät päde. [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/) alkaa sähköturvallisuudesta ja tiedot säilyttävistä korjauksista ja kertoo sen jälkeen paneelikohtaiset valmistajan palautusmenetelmät.

## Paneelin kellonaika tai aikavyöhyke on väärä

Panel Assistant 1.1:ssä ja paneelisovelluksessa 1.1 **Käytä Home Assistantin aikaa ja aikavyöhykettä** on oletuksena käytössä. Paneeli tarkistaa Home Assistantin ajan nykyisen yhteyden kautta viiden minuutin välein ja päivittää ajan ja aikavyöhykkeen, jos laite sallii sen. Jos kellossa on suuri heitto tai paneeli ei voi korjata aikavyöhykettä, se näyttää varoituksen. Androidin automaattiset aika-asetukset ja itse määrittämäsi NTP-palvelin säilyvät. Poista asetus käytöstä, jos haluat jättää ajan säädön Androidille. Jos kellonaika on niin paljon pielessä, ettei paneeli saa muodostettua suojattua yhteyttä, se on ehkä korjattava käsin.

<a id="something-else"></a>

## Muu ongelma

Jos et löydä vastausta tältä sivustolta tai sen linkittämistä ohjeista, pyydä apua [integraation ongelmailmoituksissa](https://github.com/panel-assistant/ha-integration/issues). Jos kysymys koskee paneelisovellusta, käytä [ha-paneld-projektin ongelmailmoituksia](https://github.com/panel-assistant/android/issues). Kerro paneelin malli ja laitesivulla näkyvä versio sekä liitä ladatut diagnostiikkatiedot. Ongelman selvittäminen alkaa näistä tiedoista. Arkaluonteisia tietoja on jo peitetty diagnostiikkatiedoista. Lue ne silti läpi ennen julkaisua ja poista jäljellä olevat tiedot, joista paneelisi, verkkosi tai Home Assistant -asennuksesi voi tunnistaa.
