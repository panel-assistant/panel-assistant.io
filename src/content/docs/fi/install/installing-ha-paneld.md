---
title: Lisää paneeli
description: Paneelin lisääminen Home Assistantista verkon tai USB-kaapelin kautta.
---

Paneeli lisätään Home Assistantissa ilman komentoriviä. Voit käyttää kahta asennustapaa, ja kummankin jälkeen paneeli näkyy laitteena.

Käy kummassakin tapauksessa ensin läpi ohje [Valmistele paneeli](/fi/install/prepare-a-panel/).

Jos Sonoff NSPanel Pro on uusi, avaa paneelin sisäinen eWeLink-sovellus vähintään kerran ennen kuin käynnistät kummankaan asennusohjelman.

## Verkon kautta

Tämä asennustapa sopii paneelille, joka on jo verkossasi. Avaa **Asetukset** ja **Laitteet ja palvelut**, lisää **Panel Assistant** ja anna paneelin osoite. Integraatio tarkistaa, mitä paneelissa on. Se pyytää tarvittaessa hyväksymään virheenkorjauspyynnön paneelin omalla näytöllä ja vahvistamaan asennuksen. Sitten se asentaa ja käynnistää paneelisovelluksen ja luo laitteen vasta tämän jälkeen. Jos sovellus on jo käynnissä paneelissa, integraatio ottaa sen käyttöön suoraan, mikä on nopeampaa.

## USB:n kautta

Tämä asennustapa sopii vielä paketissa olevalle paneelille tai paneelille, jonka valmistajan ohjelmisto hankaloittaa verkkoyhteyttä. Kytke paneeli kannettavaan tietokoneeseen ja asenna selaimessa USB-kaapelin kautta. Selain pysyy yhteydessä Home Assistantiin, joka toimittaa varmennetun julkaisun. Paneeli ei tarvitse verkko-ADB:tä. Avaa **Asetukset**, **Laitteet ja palvelut** ja **Lisää integraatio**. Valitse **Panel Assistant** ja **Asenna tämän tietokoneen USB-yhteydellä (Install using USB on this computer)**. Tarvitset Chromium-pohjaisen selaimen. Katso [Asenna USB:n kautta](/fi/install/install-over-usb/).

Kumpikin asennusohjelma voi pyytää tuetuille paneeleille varmennetun ja yhteensopivan selainmoottoripäivityksen. Jos päivitys ei valmistu, voit silti tehdä käyttöönoton ja pariliitoksen. Katso palautusohjeet sivulta [Valmistele paneeli](/fi/install/prepare-a-panel/).

## Mitä asennusohjelma suojaa

Kumpikin asennustapa tarkistaa paneelin ennen muutoksia. Verkkoasennus ottaa jo asennetun sovelluksen käyttöön asentamatta sitä uudelleen. USB-asennus ei korvaa eri asennusta. Jos täsmälleen valittu koontiversio on jo asennettu, USB-asennus viimeistelee sen käyttöönoton. USB-asennusohjelma voi jatkaa saman paneelin ja julkaisun tallennetusta etenemiskohdasta, jos tarkistukset onnistuvat. Katso ennen sovelluspäivitystä otettavista varmuuskopioista [Päivitykset ja palautus](/fi/manage/updates-and-recovery/).

## Mitä käyttöönotto muuttaa

### Paneelissa

Panel Assistant tekee nämä muutokset vain käynnistämäsi asennuksen tai päivityksen aikana tai kun vahvistat niiden viimeistelyn Korjaukset-näkymässä. Home Assistantin säännöllinen paneelin tarkistus, yhteyden muodostaminen uudelleen tai uudelleenkäynnistys ei toista muutoksia muuten kuin käynnistämäsi asennuksen viimeistelemiseksi. Jos palautat asetuksen paneelissa entiselleen, se pysyy valitsemassasi tilassa seuraavaan päivitykseen asti. Poikkeukset ovat esteettömyyspalvelu ja rootattujen paneelien verkkovirheenkorjaus, jotka kuvataan alla.

- **Aloitusnäyttö.** Sovelluksesta tulee paneelin aloitusnäyttö. Se asetetaan aloitusnäytöksi uudelleen jokaisessa asennuksessa ja päivityksessä.
- **Käyttöoikeudet.** Kamera ja mikrofoni, jos paneelissa on ne, sekä ilmoitukset Android 13:ssa ja uudemmissa. Lisäksi sovellus saa muuttaa järjestelmäasetuksia, näkyä muiden sovellusten päällä, asentaa omat päivityksensä ja muuttaa suojattuja asetuksia. Jos olet poistanut käyttöoikeuden, se pysyy pois käytöstä.
- **Verkkovirheenkorjaus.** Panel Assistant päivittää sovelluksen verkkovirheenkorjauksen kautta (ADB portissa 5555). Uusi USB-asennus yrittää ottaa sen käyttöön. Se, pysyykö verkkovirheenkorjaus käytössä uudelleenkäynnistyksen jälkeen, riippuu paneelin laiteohjelmistosta ja siitä, miten verkkovirheenkorjaus otettiin käyttöön. Paneelisovelluksen versiosta 1.0.5 lähtien verkkovirheenkorjaus säilyy rootatussa paneelissa laiteohjelmiston määrittämässä tilassa. Paneelin asetus **Pidä ADB poissa käytöstä (Keep ADB off)** on oletuksena pois käytöstä. Jos otat sen käyttöön, portti sulkeutuu, kun paneeli muodostaa yhteyden Home Assistantiin, ja pysyy suljettuna, koska Panel Assistant käyttää sovelluksen omaa yhteyttä.
- **Laitteen järjestelmänvalvoja.** Käyttöönoton jälkeen Panel Assistant voi antaa paneelisovellukselle luvan lukita näytön. Sovellus tarvitsee luvan vain, jos paneeli voi sammuttaa näytön Androidin näytön lukituksella, vaikka vain varakeinona.
- **Esteettömyyspalvelu.** Palvelu otetaan käyttöön ja kytketään takaisin päälle aina, kun sovellus käynnistyy. Sovellus käyttää sitä seuraaviin tarkoituksiin:
  - fyysisten painikkeiden painallusten välittämiseen Home Assistantiin
  - Takaisin- ja Viimeaikaiset sovellukset -toimintojen näyttämiseen paneeleissa, joissa ei ole navigointipainikkeita
  - kuvakaappausten ottamiseen (Android 11 ja uudemmat) ja paneelisivulta lähetettyjen napautusten suorittamiseen paneeleissa, joissa ei ole root-oikeuksia
  - itsensä valitsemiseen, kun Android kysyy, mikä sovellus toimii aloitusnäyttönä
  - Asenna (Install) -painikkeen painamiseen, kun Android pyytää vahvistamaan sovelluksen oman päivityksen
  - Metan peittokuvapyynnön sulkemiseen käynnistyksessä ja laitteen nimen asettamiseen Meta Portalissa
- **Selainmoottori.** Paneeleissa, joissa päivitystä tarvitaan, asennus tai päivitys voi päivittää Androidin WebView’n eli kojelaudan piirtävän moottorin, kuten edellä kuvataan.
- **Näytön ja tekstin koko.** Koko määritetään kerran malleissa, joissa sitä tarvitaan.
- **Meta Portal.** Metan näytönsäästäjä poistetaan käytöstä. Metan ohjauskeskus lakkaa piirtämästä ylöspäin pyyhkäistävää palkkia muiden sovellusten päälle. Androidin pakettien tarkistus poistetaan käytöstä, jotta sovellus voi päivittää itsensä. Viimeinen muutos vaikuttaa tietoturvaan: Portal ei enää ennen uusien sovellusten asentamista tarkista, että Meta on allekirjoittanut ne.
- **Shelly Wall Display.** Shellyn käynnistin lakkaa piirtämästä kulmaan tulevaa peittokuvaa muiden sovellusten päälle.

Kaksi toimintoa tapahtuu automaattisesti. Kun rootattu paneeli käynnistyy uudelleen, Home Assistant käynnistää sovelluksen root-apuohjelman uudelleen, jos se on pysähtynyt. Apuohjelma huolehtii verkkovirheenkorjauksesta. Aina kun Shelly Wall Display muodostaa yhteyden uudelleen, Home Assistant tarkistaa paneelin verkkovirheenkorjauksen kautta. Jos Shellyn laiteohjelmisto on pysäyttänyt sovelluksen, Home Assistant palauttaa sen painamalla Koti-painiketta kerran.

Ensimmäisellä käynnistyskerralla sovellus myös mykistää soitto- ja ilmoitusäänet, mikä hiljentää käynnistysäänen. Se asettaa Androidin näytön aikakatkaisun pisimmäksi mahdolliseksi, jotta laiteohjelmisto ei himmennä näyttöä. Molemmat toiminnot voi poistaa käytöstä sovelluksen asetuksista.

Voit perua käyttöönoton valitsemalla Panel Assistantin paneelikohtaisista asetuksista **Poista tältä paneelilta (Remove from this panel)**. Toiminto palauttaa aloitusnäytön, näytön ja tekstin koon sekä valmistajan asetukset, joita se muutti. Verkkovirheenkorjaus ja päivitetty selainmoottori säilyvät ennallaan.

### Lähiverkossa ja internetissä

- **Verkkovirheenkorjauksesta ilmoittavat laitteet.** Jokainen siitä ilmoittava Android-laite näkyy paneelina, johon voi asentaa sovelluksen.
- **Muiden sovellusten tuntemat paneelit.** Kun avaat toiminnon Lisää paneeli (Add panel), Panel Assistant etsii Fully Kioskin, Shellyn, ESPHomen tai Companion-sovelluksen jo tuntemia paneeleita tarkistamalla lyhyesti niiden verkkovirheenkorjaus- ja sovellusportit. Muulloin niitä ei etsitä tällä toiminnolla.
  - Panel Assistant 1.1:ssä voit myös ottaa käyttöön asetuksen _Etsi paneeleita Home Assistantin käynnistyttyä (Look for them after Home Assistant starts)_. Löydät sen sivupalkista kohdasta **Kaikki paneelit (All panels)**, **Asetukset (Settings)**, _Muiden sovellusten tuntemat paneelit (Panels other apps know)_. Asetus on oletuksena pois käytöstä. Jos otat sen käyttöön, Panel Assistant tekee saman tarkistuksen kerran taustalla:
    - aikaisintaan 15 minuuttia Home Assistantin käynnistymisen jälkeen ja vasta kun se ei ole enää varattu. Jos se pysyy sen jälkeen varattuna tunnin, tarkistus ohitetaan seuraavaan Home Assistantin käynnistykseen asti
    - neljä laitetta kerrallaan, enintään seitsemän sekuntia laitetta kohti
    - ottamatta yhteyttä osoitteeseen, jonka olet jo lisännyt
    - näyttäen löydetyt paneelit kohdassa Löydetyt (Discovered) ja pysähtyen, kun Home Assistant sammuu tai poistat asetuksen käytöstä
- **Internetissä.** USB-asennusohjelman sivu ladataan osoitteesta install.panel-assistant.io. Home Assistant tarkistaa kuuden tunnin välein uudet paneelisovelluksen julkaisut osoitteesta panel-assistant.io tai GitHubista, jos julkaisuluetteloa ei saada. WebView-päivitykset ladataan osoitteesta panel-assistant.io.

## Asennuksen jälkeen

Paneeli näkyy Home Assistantissa laitteena, jolla on tila-anturi ja vianmääritystiedot. Se näkyy myös sivupalkin Panel Assistant -sivulla. Viimeistele paneelin oma ohjattu käyttöönotto, jossa annat paneelille nimen ja valitset kojelaudan. Paneelin omalla näytöllä näkyy QR-koodi ja **Ota käyttöön (Set up)** -painike, kunnes käyttöönotto on valmis. Voit siis viimeistellä sen myös puhelimella tai itse paneelissa. Voit vaihtaa kojelautaa myöhemmin avaamalla paneelin laitesivun Home Assistantissa ja valitsemalla **Avaa (Visit)**. Jos avaat paneelin osoitteen suoraan, käytä sen ilmoittamaa HTTP-porttia. Oletusportti on 8888.

Jatka ohjeesta [Yhdistä paneeli](/fi/home-assistant/connect-a-panel/).
