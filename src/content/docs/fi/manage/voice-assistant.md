---
title: Puheavustaja
description: Ota paneelin puheavustaja käyttöön Home Assistantin Assistia varten, valitse herätesanat ja puheputket sekä ratkaise yleisiä ongelmia.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Mikrofonilla varustettu paneeli voi vastaanottaa Home Assistantin [Assistille](https://www.home-assistant.io/voice_control/) annettuja puhekomentoja ja lukea vastaukset ääneen.

<a id="turn-it-on"></a>

## Ota puheavustaja käyttöön

Tarvitset Assist-putken, jossa on sekä puheentunnistus että puhesynteesi. Home Assistant kutsuu putkea avustajaksi, ja sen sinulle luomasta avustajasta saattavat puuttua molemmat. Lisää ne [Home Assistantin Assist-ohjeiden](https://www.home-assistant.io/voice_control/) mukaan.

1. Valitse paneelin laitesivulla Home Assistantissa **Vieraile** ja avaa sitten **Määritä**.
2. Ota **Puheavustaja** käyttöön **Puhe**-kortissa. Se voi olla jo käytössä uuden asennuksen jälkeen.
3. Valitse herätesanat:
   - **Jos Puhe-kortissa näkyy Muuta kohdassa Kaikki paneelit**, avaa Panel Assistantin sivupalkista **Kaikki paneelit → Asetukset**. Merkitse herätesanat **Puheavustaja**-kortissa.
   - **Muussa tapauksessa** merkitse ne paneelin **Puhe**-kortin kohdassa **Herätesanat**.
4. Jos haluat määrittää herätesanalle oman putken esimerkiksi toista kieltä varten, avaa kyseisen kortin lisäasetukset. Valitse paneelin **Puhe**-kortissa **Herätesanojen putket**.

Jos **Puheavustaja**-kytkintä ei näy, paneeli ei ilmoita mikrofonista. Paneelin [laitteistosivulla](/fi/hardware/) voi olla tietoja sen mikrofonista ja kaiuttimesta.

Poista **Puheavustaja** käytöstä, jos haluat, että paneeli lakkaa kuuntelemasta herätesanaa. Jokin muu toiminto, kuten kameran huoneääni, voi yhä käyttää mikrofonia.

Voit lopettaa kaiken kuuntelun ottamalla käyttöön [**Mikrofonin mykistys**](#settings) -asetuksen (Panel Assistant 1.1 ja paneelisovellus 1.1). Jos käytössä on paneelisovellus 1.0, poista **Määritä**-sivulla käytöstä **Puheavustaja** ja myös **Kamera**, jos se näkyy.

<a id="wake-words-and-pipelines"></a>

## Herätesanat ja puheputket

Paneelissa on valmiiksi neljä herätesanaa: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** ja **Alexa**. Voit käyttää useita herätesanoja samanaikaisesti tai lisätä ja [hienosäätää](/fi/manage/custom-wake-words/#testing-and-tuning) [omia herätesanoja](/fi/manage/custom-wake-words/). Herätesana käyttää Home Assistantin ensisijaista putkea, ellet valitse toista.

- **Panel Assistant 1.1 ja paneelisovellus 1.1:** Mikrofonilla varustetuilla paneeleilla on yhteinen herätesana- ja putkiluettelo. Aluksi luetteloon kootaan näissä paneeleissa jo käytössä olevat sanat, joten paneeli saattaa alkaa kuunnella uutta sanaa. Kun luettelo on luotu, herätesanoja ei voi enää muuttaa Assist-entiteetin asetuksissa.
- **Paneelisovellus 1.0:** Kullakin paneelilla on omat herätesanansa ja putkensa Määritä-sivulla.
- **Panel Assistant 1.0:** Voit muuttaa herätesanoja myös kohdassa **Asetukset > Ääniavustajat**, mutta et niiden putkia.

Paneeli tunnistaa herätesanat itse. Kun puheavustaja odottaa herätesanaa, paneeli ei lähetä ääntä Home Assistantiin.

Herättyään paneeli lähettää ääntä, kunnes komento päättyy. Jos [**Säilytä herätysäänitteet**](#wake-clips) on käytössä, paneeli lähettää myös herätystä edeltävät 3 sekuntia ääntä.

Versiosta 1.1.0-rc2 lähtien myös Home Assistant Labsin **Seuraavan sukupolven puhe** saa paneelin lähettämään nuo 3 sekuntia ääntä. Sano tällöin herätesana ja komento yhtäjaksoisesti, sillä paneeli ei toista heräteääntä.

Jatkokysymykset, automaation aloittamat keskustelut ja kojelaudan Assist-painike eivät vaadi herätesanaa. Myös kojelaudan äänentallennus ja kameran huoneääni voivat käyttää mikrofonia.

<a id="during-a-conversation"></a>

## Keskustelun aikana

Lyhyt merkkiääni ja leviävä rengas kertovat, että paneeli kuuli herätesanan. Näytön reunat sykkivät värillä, joka kertoo käytössä olevan putken. Jos keskusteluagentti esittää jatkokysymyksen, paneeli alkaa jälleen kuunnella ilman herätesanaa. Tasainen oranssi valo näytön reunoilla tarkoittaa, että kuulutusta toistetaan tai puhelu hälyttää.

Panel Assistant 1.1:ssä paneelin alueella parhaillaan mediaa toistavien soittimien äänenvoimakkuutta lasketaan tai ne mykistetään keskustelun ajaksi. Sen jälkeen niiden aiempi tila palautetaan. Jos haluat estää tämän, avaa paneelin asetusten **Puhe**-vaihe Home Assistantissa. Poista käytöstä **Hiljennä tämän alueen muut soittimet paneelin kuunnellessa**.

Jos kaksi laitetta ilmoittaa saman herätesanan kahden sekunnin sisällä, vain toinen vastaa, vaikka laitteet olisivat eri alueilla. Saman alueen paneeleista, joissa on paneelisovelluksen versio 1.1.0-rc2, vastaa se, joka kuuli herätesanan parhaiten.

Määritä laitteille eri herätesanat, jotta voit valita, kumpi vastaa. Jos ne käyttävät yhteistä **Kaikki paneelit** -luetteloa, poista **Puheavustaja** käytöstä siinä paneelissa, jonka ei pidä vastata.

<a id="announcements-and-starting-a-conversation"></a>

## Kuulutukset ja keskustelun aloittaminen

Seuraavat toiminnot edellyttävät, että **Puheavustaja** on käytössä:

- **`assist_satellite.announce`** lukee viestin ääneen. Alkuun voi lisätä merkkiäänen.
- **`assist_satellite.start_conversation`** lukee kehotteen ja jää kuuntelemaan vastausta. Keskusteluagentin on tuettava tätä toimintoa. Home Assistantin sisäinen agentti ei tue sitä.

Jos paneelissa ei ole mikrofonia tai puheavustaja ei ole käytössä, käytä [puhesynteesiä](/fi/manage/text-to-speech/#use-a-text-to-speech-voice).

Versiosta 1.1.0-rc2 lähtien voit lähettää paneeleillesi kuulutuksia tai soittaa niille **Panel Assistant Kuulutus** -kortilla. Tätä varten Home Assistant on avattava puhelimella tai tietokoneella HTTPS-yhteyden kautta myös kotona. Paneelin oma kojelauta ei tarvitse HTTPS-yhteyttä.

<a id="the-dashboards-own-assist-button"></a>

## Kojelaudan oma Assist-painike

Paneelisovelluksen versiosta 1.1 lähtien voit käynnistää paneelin puheavustajan Home Assistantin omasta Assist-painikkeesta HTTP- tai HTTPS-yhteydellä. **Puheavustaja**-asetuksen on oltava käytössä ja mikrofonin käytettävissä. Muussa tapauksessa Home Assistant avaa oman Assist-valintaikkunansa. Jos mikrofoni on mykistetty, paneeli ilmoittaa, ettei se voi kuunnella.

Paneelisovelluksen versiosta 1.1 lähtien kojelaudan sivu voi tallentaa ääntä, jos Home Assistant on ladattu HTTPS-yhteydellä. Herätesanan kuuntelu keskeytyy tallennuksen ajaksi. Jos haluat estää kojelaudan äänentallennuksen, poista **Kojelaudan mikrofoni** käytöstä kohdassa Määritä → Kojelauta.

<a id="settings"></a>

## Asetukset

Avaa **Puhe**-kortin lisäasetukset, niin näet seuraavat asetukset:

- **Herätesanan herkkyys:** Matala, Normaali tai Korkea. Korkea-asetuksella paneeli herää helpommin, mutta myös useammin aiheettomasti.
- **Mikrofonin vahvistus (dB):** Suurenna arvoa, jos paneeli herää, mutta kuulee huoneen toiselta puolelta annetut komennot väärin.
- **Äänilähde:** Säilytä valinta **Puheentunnistus**, ellet ole saanut muuta ohjetta.

Panel Assistant 1.1 ja paneelisovellus 1.1 lisäävät Puhe-korttiin seuraavat asetukset:

- **Mikrofonin mykistys:** Lopettaa kaiken kuuntelun paneelissa. Herätesanan tunnistus, Assist, kameran huoneääni ja kojelaudan sivut eivät enää käytä mikrofonia. Asetus näkyy myös kytkimenä paneelin laitesivulla Home Assistantissa.
- **Huoneen melutason anturi** (oletuksena pois käytöstä): Ilmoittaa Huoneen melutaso -anturin lukeman desibeleinä paneelin oman hiljaisen vertailutason yläpuolella. Ääntä ei tallenneta eikä lähetetä. Anturi käyttää mikrofonia myös silloin, kun puheavustaja on pois käytöstä.
- **Mukautuva puheen äänenvoimakkuus** (oletuksena pois käytöstä): Vastaukset ja kuulutukset kuuluvat hiljaisessa huoneessa vaimeammin. Toiminto edellyttää, että huoneen melutason anturi on käytössä. **Mukautuva äänitaso hiljaisessa (%)** määrittää hiljaisen huoneen äänenvoimakkuuden, joka on oletuksena 70 % paneelin äänenvoimakkuudesta.

<a id="wake-clips"></a>

## Herätysäänitteet

**Säilytä herätysäänitteet** -asetuksen avulla voit kuunnella, mikä herätti paneelin. Paneeli lähettää Home Assistantiin jokaista keskustelun aloittavaa herätystä edeltävät 3 sekuntia ääntä.

Toiminto vaatii Panel Assistant 1.1:n ja paneelisovelluksen 1.1. Se näkyy vain, kun paneeli on yhteydessä Panel Assistantiin.

1. Avaa **Puhe**-kortin lisäasetukset itse paneelissa tai sen Määritä-sivulla Panel Assistantissa.
2. Valitse, kerätäänkö äänitteitä 1 tunti, 1 päivä vai 7 päivää. Keruu päättyy sen jälkeen automaattisesti.
3. Voit kuunnella, ladata tai poistaa äänitteitä Panel Assistantin Määritä-sivulla.

Home Assistant poistaa kunkin äänitteen noin 30 päivän kuluttua sen vastaanottamisesta. Äänitteet eivät sisälly Home Assistantin varmuuskopioihin.

<a id="troubleshooting"></a>

## Vianmääritys

**Paneeli ei herää lainkaan.** Varmista, että **Puheavustaja** on käytössä ja herätesanasi on valittu. Valitse sitten [**Herätesanan herkkyys**](#settings) -asetukseksi Korkea.

**Paneeli herää, mutta ei ymmärrä komentoa tai näyttää ilmoituksen ”En saanut selvää”.** Tarkista, että herätesanan putkessa on sekä puheentunnistus että puhesynteesi. Suurenna sitten hieman [**Mikrofonin vahvistus (dB)**](#settings) -arvoa.

**Assist-entiteetti ei ole saatavilla tai on poistettu käytöstä.** Tarkista, että paneeli on yhdistetty Home Assistantiin ja **Puheavustaja** on käytössä. Panel Assistant poistaa entiteetin käytöstä, kun yhdistetty ja yhteensopiva paneeli ilmoittaa, että puheavustaja on pois käytöstä.
