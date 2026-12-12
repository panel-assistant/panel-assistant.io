---
title: Puheavustaja
description: Käytä paneelin mikrofonia Home Assistantin Assist-satelliittina. Herätesanat, puheputket, kuulutukset ja vianmääritys.
---

Mikrofonilla varustettu paneeli voi toimia Home Assistantin [Assist-satelliittina](https://www.home-assistant.io/voice_control/). Se kuuntelee herätesanaa, välittää komentosi Home Assistantiin ja lukee vastauksen paneelin kaiuttimesta. Erillistä laitetta ei tarvitse lisätä. Satelliitti on paneelin nykyisen Home Assistant -laitteen `assist_satellite.<panel>`-entiteetti, ja ääni kulkee paneelin nykyisen yhteyden kautta.

:::note
**Puhe**-kortti näkyy, jos laiteprofiili ilmoittaa paneelissa olevan mikrofonin. Kortti näkyy myös, jos Android ilmoittaa sisäisestä mikrofonista eikä profiili määritä sitä. Varmistamattoman mikrofonin on läpäistävä paneelin tallennustesti ennen kuuntelun aloittamista. Jos profiilissa on erikseen määritetty, ettei mikrofonia ole, korttia ei näytetä.
:::

<a id="turn-it-on"></a>

## Ota puheavustaja käyttöön

Puheavustaja on oletuksena käytössä uudessa asennuksessa, jos paneelin laiteprofiili ilmoittaa mikrofonista. Tallennetut asetukset säilyvät. Muissa paneeleissa, joissa **Puhe**-kortti näkyy, ota **Puheavustaja** käyttöön kortista. Poista asetus käytöstä, jos haluat, että paneeli lakkaa kuuntelemasta herätesanaa.

1. Valitse paneelin laitesivulla Home Assistantissa **Vieraile** ja avaa sitten **Määritä** (oletusportilla esimerkiksi osoitteesta `http://<panel>:8888/`).
2. Ota **Puheavustaja** käyttöön **Puhe**-kortissa.
3. Merkitse kohdassa **Herätesanat** sanat, joita paneelin tulee kuunnella.
4. Valitse kohdassa **Herätesanojen putket**, mitä Assist-putkea kukin merkitty herätesana käyttää.

Kun puheavustaja on pois käytöstä, se vapauttaa omat mikrofonivarauksensa. Kun yhdistetty ja yhteensopiva paneeli ilmoittaa, että puheavustaja on pois käytöstä, Panel Assistant -integraatio poistaa paneelin Assist-satelliittientiteetin käytöstä Home Assistantissa. Jokin muu käytössä oleva toiminto, kuten kameran huoneääni, voi yhä käyttää mikrofonia.

<a id="wake-words-and-pipelines"></a>

## Herätesanat ja puheputket

Paneelissa on valmiiksi neljä herätesanaa: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** ja **Alexa**. Useita herätesanoja voi käyttää samanaikaisesti, ja ne voi liittää eri Assist-putkiin. Paneeli voi siten vastata eri kielellä tai käyttää eri keskusteluagenttia sen mukaan, minkä sanan sanot. Oletusvalinta käyttää Home Assistantin kulloinkin ensisijaista putkea. Jos valitsemasi putki poistetaan myöhemmin, herätesana palaa käyttämään ensisijaista putkea.

Voit vaihtaa käytössä olevia herätesanoja myös Home Assistantissa. Satelliitin omat asetukset kohdassa **Asetukset → Ääniavustajat** tai paneelin laitesivulla näyttävät saman luettelon ja tallentavat muutokset paneeliin. Valitse kunkin herätesanan käyttämä putki paneelin määrityssivulla.

Paneeli tunnistaa herätesanat itse ilman pilvipalvelua tai Home Assistant -palvelinta. Se alkaa lähettää ääntä Home Assistantiin vasta kuultuaan herätesanan ja jatkaa vain niin kauan kuin puheentunnistus vastaanottaa komentoa. Lähetys päättyy heti, kun Home Assistant ilmoittaa komennon päättyneen.

Haluatko käyttää jotakin muuta herätesanaa? Katso [omat herätesanat](/fi/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Mitä paneeli näyttää

Lyhyt merkkiääni ja leviävä rengas kertovat, että paneeli kuuli herätesanan. Näytön reunoilla näkyy himmeä, hitaasti sykkivä sävy, kun paneeli kuuntelee, käsittelee pyyntöä tai vastaa. Väri kertoo, mikä putki vastaa. Panel Assistant antaa kullekin putkelle värin, kun jokin paneeli käyttää sitä ensimmäisen kerran, ja säilyttää valinnan. Sama putki näkyy siis samanvärisenä kodin kaikissa paneeleissa. Asetuksia ei tarvitse muuttaa.

Jos putken keskusteluagentti esittää jatkokysymyksen, paneeli alkaa jälleen kuunnella automaattisesti. Herätesanaa ei tarvitse toistaa.

<a id="announcements-and-starting-a-conversation"></a>

## Kuulutukset ja keskustelun aloittaminen

Kun puheavustaja on käytössä, `assist_satellite.announce` lukee paneelissa automaation tai komentosarjan lähettämän viestin. Alkuun voi lisätä lyhyen merkkiäänen. `assist_satellite.start_conversation` lukee kehotteen ja jää kuuntelemaan vastausta. Home Assistant sallii tämän vain keskusteluagentille, joka pystyy itse aloittamaan keskustelun. Home Assistantin sisäinen agentti ei tue sitä. Kumpikin toiminto edellyttää, että puheavustaja on käytössä. Katso mikrofonittomien paneelien yksinkertaisempi REST-vaihtoehto sivulta [Tekstistä puheeksi](/fi/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on).

<a id="several-assistants-in-one-room"></a>

## Useita avustajia samassa huoneessa

Jos saman Home Assistant -instanssin kaksi satelliittia kuulee saman heräteilmauksen kahden sekunnin sisällä, Home Assistant suodattaa toiston niin, että vain toinen vastaa. Tämä koskee instanssin kaikkia satelliitteja Home Assistantin alueesta riippumatta, myös paneelia ja ennestään käytössä olevaa muunlaista satelliittia. Jos haluat valita yhteisessä huoneessa vastaavan laitteen, anna laitteille eri herätesanat.

<a id="the-dashboards-own-assist-button"></a>

## Kojelaudan oma Assist-painike

Paneelisovelluksen versiosta 1.1.0 lähtien voit käynnistää paneelin puheavustajan Home Assistantin omasta Assist-painikkeesta HTTP- tai HTTPS-yhteydellä, kun **Puheavustaja** on käytössä ja mikrofonia voi käyttää. Jos paneeli ei tarjoa natiivia Assistia, Home Assistant avaa oman Assist-valintaikkunansa.

Selaimella tallentaminen edellyttää, että Home Assistant avataan HTTPS-yhteydellä. Mikrofonia voivat käyttää vain Home Assistantin kanssa samasta alkuperästä ladatut sivut. Muusta alkuperästä ladattu sivu ei voi tallentaa ääntä edes kojelautaan upotettuna. Herätesanan kuuntelu keskeytyy tallennuksen ajaksi ja jatkuu tallennuksen päätyttyä.

Jos haluat estää selaintallennuksen, poista **Kojelaudan mikrofoni** käytöstä kohdassa **Määritä → Kojelauta**. Asetus koskee vain selaimella tallentamista.

<a id="settings"></a>

## Asetukset

**Puhe**-kortissa on herätesanaluettelon lisäksi säätöasetuksia.

- **Herätesanan herkkyys:** Matala, Normaali tai Korkea. Korkea laskee herätesanamallin kynnystä, joten paneeli herää helpommin, mutta myös aiheeton herääminen on todennäköisempää. Matala edellyttää selvempää osumaa.
- **Mikrofonin vahvistus (dB):** Vahvistaa vain Home Assistantiin puheentunnistusta varten lähetettävää ääntä. Se ei vaikuta herätesanan tunnistukseen. Suurenna arvoa, jos herätesana toimii luotettavasti, mutta paneeli ei kuule tai tulkitsee väärin huoneen toiselta puolelta annetut komennot.
- **Äänilähde:** Androidin äänilähde, jota käytetään mikrofonilla tallentamiseen. Säilytä oletusarvo `voice_recognition`, ellet ole saanut muuta ohjetta.

<a id="troubleshooting"></a>

## Vianmääritys

**Paneeli ei herää.** Varmista, että **Puheavustaja** on käytössä ja sanomasi sana on valittu kohdassa **Herätesanat**. Kokeile **Korkea**-valintaa kohdassa **Herätesanan herkkyys** ja puhu paikasta, josta tavallisesti käytät paneelia, normaalilla etäisyydellä mikrofonista.

**Paneeli herää, mutta ei ymmärrä komentoa.** Suurenna hieman arvoa **Mikrofonin vahvistus (dB)** ja yritä uudelleen. Tämä vaikuttaa vain puheentunnistukseen välitettävään ääneen eikä itsessään helpota heräämistä. Kun opetat omaa herätesanaa, näet paneelin lokista myös läheltä piti -havainnot ja niiden pisteet. Niistä näet, kuinka lähellä sana oli laukaista herätyksen. Katso [omat herätesanat](/fi/manage/custom-wake-words/#testing-and-tuning).

**Satelliittientiteetti ei ole saatavilla tai on poistettu käytöstä.** Tarkista, että paneeli on yhdistetty Home Assistantiin ja **Puheavustaja** on käytössä. Kun sekä paneelisovelluksen että integraation versio on vähintään 1.0.0, voit ottaa puheavustajan käyttöön yhdistetyssä, yhteensopivassa paneelissa ottamalla Assist-satelliittientiteetin uudelleen käyttöön Home Assistantissa. Tämä toimii, kun integraatio poisti entiteetin käytöstä puheavustajan ollessa pois päältä. Voit myös ottaa **Puheavustaja**-asetuksen käyttöön paneelin **Määritä**-sivulla, jos asetus näkyy siellä.
