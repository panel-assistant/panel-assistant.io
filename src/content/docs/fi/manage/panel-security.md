---
title: Paneelin tilin ja verkon turvallisuus
description: Valitse paneelin käyttämä Home Assistant -tili ja suunnittele paneelin verkkoyhteydet.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Mitä Home Assistant -tiliä paneeli käyttää?

Kun lisäät uuden paneelin Panel Assistantista, paneelin selainkirjautuminen alkaa yleensä sillä Home Assistant -tilillä, jolla olet jo kirjautunut sisään tietokoneellasi. Tili voi ladata kojelautoja ja olla yhteydessä Home Assistantiin käyttöoikeuksiensa mukaisesti.

Uudessa verkkoasennuksessa paneeli voi vaihtaa yhteiseen, vain paikalliseen käyttöön tarkoitettuun Panel Assistant -tiliin, kun käytössä ovat Panel Assistant 1.1 ja yhteensopiva paneelisovellus. Tämä edellyttää, että määrität paneelin järjestelmänvalvojana Home Assistantissa ja paneeli muodostaa yhteyden Home Assistantiin luotetun HTTPS-yhteyden kautta. Panel Assistant luo tarvittaessa käyttäjän ilman järjestelmänvalvojan oikeuksia. USB-asennukset ja HTTP:tä käyttävät paneelit säilyttävät käyttöönotossa käytetyn kirjautumisen. Jo käytössä olevat paneelit säilyttävät nykyisen kirjautumisensa, kunnes päätät vaihtaa sen. Voit käyttää erillistä olemassa olevaa käyttäjätiliä ilman järjestelmänvalvojan oikeuksia, jos haluat sallia kojelautojen käytön ilman pääsyä Home Assistantin asetuksiin.

Home Assistant tallentaa kullekin käyttäjälle myös oletuskojelautaa ja teemaa koskevat valinnat. Paneelin käyttäjä voi valita seinäpaneelille oman kojelaudan ja ulkoasun muuttamatta puhelimella tai tietokoneella käyttämiäsi valintoja. Sisäänrakennettu renderöijä käyttää oletuskojelautaa, kun **Kotikojelauta** (**Home dashboard**)-asetuksen arvona on **Automaattinen** (**Auto**). Paneelin asetuksissa valittu kojelauta on etusijalla. **Kojelaudan teema** (**Dashboard theme**) -asetuksessa voit valita tälle paneelille **Seuraa Home Assistantia** (**Follow Home Assistant**), **Vaalea** (**Light**) tai **Tumma** (**Dark**) muuttamatta Home Assistant -profiiliin tallennettua vaalean tai tumman tilan valintaa. Jos nimetty Home Assistant -teema sisältää vain yhden tilan, se käyttää silti omaa tilaansa.

Kohdassa **Home Assistant → Käyttäjäprofiili → Yleiset** voit valita paneelin käyttäjän sivupalkin kohteet ja niiden järjestyksen sekä määrittää kielen, aikavyöhykkeen sekä lukujen, päivämäärien ja kellonaikojen esitystavan. Sivupalkin asetukset vaikuttavat, kun sivupalkki on näkyvissä. Sisäänrakennettu renderöijä piilottaa kiinnitetyn sivupalkin ensimmäisellä käynnistyskerralla. Sivupalkin kohteen piilottaminen ei rajoita pääsyä siihen. Lisätietoja näistä tiliasetuksista on [Home Assistantin käyttäjäprofiiliohjeessa](https://www.home-assistant.io/docs/configuration/user-configuration/).

<a id="change-the-panels-sign-in"></a>

### Vaihda paneelin kirjautumistiliä

Avaa Home Assistantissa **Panel Assistant**, valitse paneeli ja avaa sen **Määritä** (**Configure**)-välilehti. Valitse kohdassa **Selaimessa kirjautuminen** (**Browser sign-in**) ensin **Yhdistä uudelleen** (**Reconnect**) ja sitten **Kopioi linkki** (**Copy link**). Avaa linkki selaimen yksityisessä ikkunassa. Kirjaudu Home Assistantiin sillä olemassa olevalla tilillä, jota haluat paneelin käyttävän, ja anna selaimen palata paneeliin. Yksityinen ikkuna auttaa, jos olet jo kirjautunut tavallisessa selainikkunassa järjestelmänvalvojana. Voit myös avata **Määritä** (**Configure**)-välilehden suoraan paneelissa ja aloittaa selainkirjautumisen sieltä. Jos Home Assistant ilmoittaa kohdassa **Asetukset → Korjaukset**, että paneelin käyttäjä on vaihtunut, vahvista, että ilmoituksessa nimetty uusi käyttäjä on se, jonka valitsit.

Kirjautumisen viimeistely edellyttää, että selain tavoittaa sekä Home Assistantin että paneelin paikallisen osoitteen. Myös paneelin on tavoitettava Home Assistant. Jos avasit Määritä-välilehden etänä Home Assistantin kautta eikä selaimesi tavoita paneelin paikallista osoitetta, viimeistele kirjautuminen, kun olet yhteydessä paneelin verkkoon, tai tee se suoraan paneelissa.

<a id="put-the-panel-on-a-separate-network"></a>

## Liitä paneeli erilliseen verkkoon

Paneelia voi käyttää VLAN-verkossa ilman internetyhteyttä, jos palomuuri antaa paneelin ja Home Assistantin tavoittaa toisensa ja verkossasi oleva selain tavoittaa paneelin, kun jonkun täytyy kirjautua sisään. Paneeli käyttää kirjautumiseen ja kojelaudan lataamiseen Home Assistantin paikallista osoitetta. Myös Home Assistantin on tavoitettava paneeli sen hallintaa ja päivityksiä varten.

Panel Assistant voi noutaa varmennetun paneelisovelluksen päivityksen laitteelle, jossa Home Assistant toimii, ja lähettää sen paneeliin paikallisverkon kautta. Home Assistantin on silti päästävä päivityslähteeseen. Tuetuissa paneeleissa Panel Assistant voi noutaa myös varmennetun WebView-päivityksen ja lähettää sen paneelin todennetun yhteyden kautta, myös paneelisovelluksen päivityksen yhteydessä. Tämä onnistuu ilman paneelin omaa internetyhteyttä. Jos Home Assistant ei voi toimittaa WebView-tiedostoa, paneeli yrittää ladata sen suoraan. Ensimmäisen verkkoasennuksen hallitussa WebView-vaiheessa tiedosto ladataan myös suoraan paneelissa. Suorat lataukset edellyttävät paneelilta internetyhteyttä. Huomioi suunnittelussa myös paneelisi tukema [WebView’n päivitystapa](/fi/hardware/guides/update-the-webview/).

Verkkojen erottelu rajoittaa sitä, mitkä laitteet voivat tavoittaa paneelin verkkokäyttöliittymän ja API-rajapinnan. Se ei vähennä paneeliin jo kirjautuneen Home Assistant -tilin käyttöoikeuksia. Jos paneeli käyttää järjestelmänvalvojan tiliä, tilin oikeudet säilyvät myös eristetyssä VLAN-verkossa. Valitse tili ja palomuurisäännöt sen mukaan, mihin luotat seinäpaneelissa ja paikallisverkossa.

Paneelin verkkokäyttöliittymä ja tavalliset ohjaustoiminnot on tarkoitettu luotettuun paikallisverkkoon. Lisätietoja verkkoyhteyksistä ja paneelin luottamusmallista on [tietoturvaohjeessa](/fi/reference/security/).
