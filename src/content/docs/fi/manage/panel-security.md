---
title: Paneelin tilin ja verkon turvallisuus
description: Valitse paneelin käyttämä Home Assistant -tili ja suunnittele paneelin verkkoyhteydet.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jos haluat sallia paneelissa kojelautojen käytön ilman pääsyä Home Assistantin asetuksiin, kirjaudu paneelissa käyttäjänä, jolla ei ole järjestelmänvalvojan oikeuksia. [Luo käyttäjä ensin](https://www.home-assistant.io/docs/configuration/user-configuration/) tarvittaessa. Sivupalkin kohteen piilottaminen ei rajoita pääsyä siihen.

<a id="change-the-panels-sign-in"></a>

## Vaihda paneelin kirjautumistiliä

1. Avaa Home Assistantissa **Panel Assistant**, valitse paneeli ja avaa sen **Määritä**-välilehti.
2. Valitse kohdassa **Home Assistant -yhteys** ensin **Yhdistä uudelleen** ja sitten **Kopioi linkki**.
3. Avaa linkki selaimen yksityisessä ikkunassa.
4. Kirjaudu Home Assistantiin sillä olemassa olevalla tilillä, jota haluat paneelin käyttävän. Anna selaimen palata paneeliin.
5. Jos kohdassa **Asetukset → Järjestelmä → Korjaukset** näkyy **Vahvista paneelin &lt;panel&gt; Home Assistant -käyttäjä**, valitse **Tarkista ja vahvista**. Lähetä vahvistus vain, jos ilmoituksessa mainitaan valitsemasi käyttäjä.

Jos selaimesi ei tavoita paneelia, liity paneelin verkkoon. Jos paneelilla ei ole yhteyttä Home Assistantiin, kirjaudu sisään paneelin omalla näytöllä. Avaa ensin **Määritä** ja sitten **Home Assistant -yhteys**.

<a id="which-account-a-new-panel-uses"></a>

## Mitä tiliä uusi paneeli käyttää?

Uusi paneeli käyttää aluksi yleensä sitä Home Assistant -tiliä, jolla olet kirjautunut sisään tietokoneellasi, ja sen käyttöoikeuksia. USB-asennuksissa ja HTTP:tä käyttävissä paneeleissa kirjautuminen pysyy voimassa käyttöönotossa käytetyllä tilillä. Jo käytössä olevat paneelit säilyttävät nykyisen tilinsä, kunnes vaihdat sen.

Uusi paneeli voi vaihtaa yhteiseen, vain paikalliseen käyttöön tarkoitettuun Panel Assistant -tiliin, jolla ei ole järjestelmänvalvojan oikeuksia, jos kaikki seuraavat ehdot täyttyvät:

- teet verkkoasennuksen käyttäen Panel Assistant 1.1:tä ja yhteensopivaa paneelisovellusta;
- määrität paneelin Home Assistantin järjestelmänvalvojana;
- paneeli muodostaa yhteyden Home Assistantiin luotetun HTTPS-yhteyden kautta.

<a id="give-the-panel-its-own-dashboard"></a>

## Anna paneelille oma kojelauta

Home Assistant tallentaa kullekin käyttäjälle oletuskojelaudan ja teeman. Jos paneelilla on oma käyttäjätili, voit vaihtaa niitä vaikuttamatta puhelimesi asetuksiin.

Jos käytät [sisäänrakennettua renderöijää](/fi/manage/built-in-renderer/), voit määrittää ne myös paneelikohtaisesti **Määritä**-välilehdellä:

- **Kotikojelauta**: valitse kojelauta tai valitse **Automaattinen**, jos haluat käyttää paneelin käyttäjän oletuskojelautaa.
- **Kojelaudan teema**: valitse **Vaalea**, **Tumma** tai **Seuraa Home Assistantia**. Jos teemassa on vain yksi tila, [se pysyy käytössä](/fi/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Liitä paneeli erilliseen verkkoon

Paneelia voi käyttää VLAN-verkossa ilman internetyhteyttä, jos palomuuri sallii edelleen seuraavat yhteydet:

- paneeli ja Home Assistant tavoittavat toisensa;
- verkossasi oleva selain tavoittaa paneelin kirjautumista varten;
- Home Assistant tavoittaa päivityslähteen.

Tietoturvaohjeessa luetellaan [portit, jotka paneeli voi avata](/fi/reference/security/#what-the-panel-opens).

Näiden yhteyksien avulla Panel Assistant voi lähettää paneelisovelluksen päivityksiä ja tuettuihin paneeleihin myös WebView-päivityksiä.

Paneeli tarvitsee internetyhteyden WebView’n lataamiseen ensimmäisen verkkoasennuksen aikana tai kun Home Assistant [ei voi toimittaa sitä](/fi/hardware/guides/update-the-webview/).

Erillinen verkko ei vähennä paneelin tilin käyttöoikeuksia. Paneelin verkkokäyttöliittymä ja tavalliset ohjaustoiminnot on tarkoitettu [luotettuun paikallisverkkoon](/fi/reference/security/).
