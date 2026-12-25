---
title: Laiteprofiilien arkkitehtuuri
description: Miten paneelisovellus valitsee profiilin, mitä profiililla voi tehdä ja mitä ei ja mitä tapahtuu, jos profiili ei toimi.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos haluat kirjoittaa, testata tai muuttaa profiilia, katso [Ajonaikaiset paneeliprofiilit](/fi/reference/profiles/).

Profiili on YAML-tiedosto, joka sisältää yhden paneelityypin tiedot. Paneeli käyttää yhtä profiilia kerrallaan. Sovellus valitsee profiilin tässä järjestyksessä:

1. Paneelille erikseen valittu profiilin tarkka versio. Tätä kutsutaan kiinnitetyksi profiiliksi.
2. Mukana toimitettu profiili, joka vastaa paneelia parhaiten.
3. Mukana toimitettu `generic.yaml`, jos mikään profiili ei täsmää tai parhaat ehdokkaat ovat täsmälleen tasoissa.
4. Hätätila ilman laitteistotoimintoja, jos `generic.yaml` puuttuu tai on virheellinen. Voit silti hallita paneelia paikallisesti.

Jos paneeli käyttää väärää profiilia tai uusi profiili toimii huonosti, valitse toinen:

- **Panel Assistant 1.1 ja paneelisovellus 1.1:** avaa Home Assistantissa **Kaikki paneelit** → **Profiilit**. Etsi paneeli kohdasta **Omat paneelit** ja valitse **Automaattinen** tai [toinen profiili](/fi/reference/profiles/#panel-assistant-11).
- **Paneelisovellus 1.0:** avaa paneelin [**Profiili**-sivu](/fi/reference/profiles/#panel-app-10), valitse toinen profiili ja valitse **Ota käyttöön**. **Palauta edellinen versio** palauttaa edellisen toimivan profiilin.

<a id="before-you-save-or-activate"></a>

## Ennen tallennusta tai käyttöönottoa

Panel Assistant 1.1:ssä **Tarkista** näyttää validointiongelmat ja erot valitun paneelin käytössä olevaan profiiliin. Se ei varoita alla luetelluista riskialttiista asetuksista. Tarkista ne YAMLista ennen tallennusta, sillä tallennus voi päivittää profiilia automaattisesti seuraavat paneelit:

- root-oikeuksilla hallittavat polut;
- kirjoitukset releisiin tai GPIO:hon;
- evdev-tapahtumien lukeminen ja laitteiden varaaminen yksinomaiseen käyttöön;
- suositellut intentit pakettien poistamiseksi käytöstä;
- vanhojen WebView-pakettien metatiedot;
- paikallinen profiili, jolla on sama tunnus kuin mukana toimitetulla profiililla.

Version 1.0 **Profiili**-sivun esikatselu tuo nämä riskit esiin.

<a id="profile-versus-driver"></a>

## Profiili ja ajuri

- **Profiili**: sisältää paneelin tunnistetiedot, tunnistussäännöt, nimetyt strategiat, mahdolliset ominaisuudet, ajuriasetukset ja [muut kentät](/fi/reference/profiles/format/).
- **Ajuri**: sovellukseen sisäänrakennettu koodi, joka tarkistaa tai käyttää yhtä laitteistomekanismia.

Profiili voi valita vain ajureita, jotka käynnissä oleva sovellus jo sisältää. Se ei voi sisältää koodia, komentosarjoja, lausekkeita, ehdollisia korjauksia, komentotulkin komentoja, apupalvelun komentoja, natiivikirjastoja, ioctl-hyötykuormia eikä uutta protokollaa. Uusi mekanismi on ensin lisättävä sovellukseen ja julkaistava osana sitä.

Version 1.0 **Profiili**-sivulla **Validoi YAML** ilmoittaa, jos ajuri puuttuu sovelluksesta. Version 1.1 editorissa valittu paneeli validoi YAMLin.

Tuote- ja viitelinkit käyttävät HTTPS:ää ja ovat vain näyttämistä varten. Sovellus ei koskaan nouda niiden sisältöä.

<a id="activation"></a>

## Käyttöönotto

Profiilin vaihtaminen käynnistää sovelluksen palvelun uudelleen. Version 1.0 **Profiili**-sivulla käyttöönotto etenee näin:

1. Sovellus validoi YAMLin muuttamatta käynnissä olevan paneelin toimintaa.
2. Se näyttää ehdokkaan tiivisteen, yhteensopivuuden, tunnistustuloksen, riskit ja erot käytössä olevaan versioon.
3. Kun tallennat tai tuot profiilin, siitä tallentuu versio, joka ei ole käytössä ja jota ei voi muokata.
4. Kun otat käyttöön kyseisen version, sovellus tallentaa valintasi ja käynnistää palvelun uudelleen.
5. Sovellus merkitsee käyttöönoton onnistuneeksi vasta, kun käynnistys läpäisee vaaditun kuntotarkistuksen.
6. Jos profiilia ei voi ladata tai käynnistys epäonnistuu, sovellus valitsee viimeksi toimivaksi todetun version ja käynnistyy uudelleen.

### Panel Assistant 1.1

Paneelisovelluksen versiossa 1.1 Home Assistant ylläpitää profiilikirjastoa:

- **Tallenna profiili** tallentaa version kirjastoon ja voi päivittää paneelit, joille profiili on määritetty.
- Paneelikohtainen profiili ohittaa paneelityypin oletusprofiilin.
- Paneeli validoi edelleen profiilin ja käynnistyy uudelleen ottaakseen sen käyttöön.
- **Palautus** toimii kirjastosta erillään. Keskitetty määritys tai oletus voi ohittaa palautustoiminnon tai estää sen.

<a id="sources"></a>

## Lähteet

[Mukana toimitetut profiilit](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sisältyvät APK:hon. Niitä ei voi muokata eikä poistaa. Muokkaus luo paikallisen kopion.

Paneeli tallentaa jokaisen tuodun version profiilitunnuksen ja tarkasta YAML-sisällöstä lasketun pienillä kirjaimilla esitetyn SHA-256-tiivisteen perusteella. Paneelissa tehtävä tuonti tallentaa vain täsmälleen sen YAML-sisällön, jonka esikatselit.

<a id="matching"></a>

## Tunnistaminen

Tunnistus lukee Androidin koontiversion malli- ja laitetiedot, valmistajan tuoteversion ja koontiversion näyttötunnuksen. `ro.build.display.id` on YAMLissa `build_display`. Paneelisovellus 1.1 käyttää lisäksi muun muassa piirilevy-, laitteisto- ja OEM-merkkitietoja. Katso [koko luettelo](/fi/reference/profiles/format/#match).

Useat piirilevyt ilmoittavat tunnukseksi `px30_evb`, joten versio 1.1 tarkistaa myös asennetut paketit, tietyt järjestelmätiedostot sekä näytön koon ja pikselitiheyden. Tunnistus ei kirjoita laitteistoon eikä suorita komentoja korotetuilla oikeuksilla.

Tarkat tuoteosumat ovat ensisijaisia. Mukana toimitetut alustakohtaiset vaihtoehdot, kuten `px30`, `rk3326`, `rk3566` ja `rk3576`, ovat varalla. Sovellus vertaa ensin täsmäävien ryhmien suurinta prioriteettia ja sitten profiilien prioriteettia.

Paikalliset profiilit ja yhteisöprofiilit on otettava käyttöön tai määritettävä paneelille erikseen. Paneeli hylkää profiilin, jonka tunnistussäännöt eivät täsmää siihen. Versiossa 1.1 paneeli voi hyväksyä toiselle mallille tarkoitetun mukana toimitetun profiilin, joten tarkista ensin malli. Jos paneelille on kiinnitetty tietty versio, se säilyy käytössä, vaikka tuot uudemman version.

Sovellukseen sisäänrakennetut nimetyt strategiat voivat määrittää näiden tietojen perusteella muutamia arvoja, kuten mallinimen tai näyttötiheyden.

<a id="live-checks"></a>

## Ajonaikaiset tarkistukset

Jos Android tarjoaa luotettavan tarkistustavan, ajuri varmistaa, että laitteisto on olemassa ja siihen saa yhteyden.

- **Generic on varovainen.** Se voi käyttää esimerkiksi Androidin vakioantureita ja käytettävissä olevia suorittimen kellotaajuuden säätimiä. Se jättää pois releet, evdev-painikkeet, valmistajakohtaiset radiot, sisäilmastoon liittyvät piirit sekä päivityspaketit.
- **Generic voi käyttää root-oikeuksia.** Jos paneelissa on käytettävissä Androidin tavallinen `su`, Generic kokeilee sitä esimerkiksi kuvakaappausten ottamiseen ja suorittimen nopeuden säätämiseen.
- **Profiili ei myönnä root-oikeuksia.** Root-ajuri ei ole käytettävissä, jos ajonaikainen `su`- tai apupalvelutarkistus epäonnistuu.
- **Puuttuvista ominaisuuksista ilmoitetaan.** Käyttöliittymä ja diagnostiikka näyttävät, mikä toimii ja milloin käyttöoikeus puuttuu.

Joitakin tietoja ei voi tunnistaa, joten ne on saatava profiilista:

- SoC-malli ja CPU-ydinluokka;
- painikkeiden erillinen taustavalosolmu;
- evdev-painikkeiden määritys;
- laiteohjelmistokohtainen anturin toiminta;
- näytön fyysinen pikselitiheys (PPI);
- toimivaksi todetun päivityspaketin tunnus. Paketin URL-osoite, versio ja allekirjoittajan tiiviste sisältyvät sovellukseen.

Profiili voi sisältää myös mittauksiin perustuvat lähestymisanturin kalibrointitiedot. Sovellus tarkistaa anturin ajon aikana ennen tietojen käyttöä.

<a id="generic-passive-draft"></a>

## Luonnoksen luominen passiivisesti Generic-profiilista

Jos paneeli käyttää Generic-profiilia, voit luoda profiilipohjan valitsemalla version 1.0 **Profiili**-sivulla **Luo laiteprofiilin luonnos**. Toiminto ei kirjoita laitteistoon eikä tutki sitä aktiivisesti. Se ei myöskään muuta asetuksia, suorita `su`-komentoa eikä kutsu apupalvelua.

Tuntemattomat arvot on merkitty. Katso [Aloittaminen Generic-profiilista](/fi/reference/profiles/#starting-from-generic).

Panel Assistant 1.1:n editorissa ei ole tällaista painiketta. Käytä pohjana [yhteisöprofiilin suppeaa esimerkkiä](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Skeema ja yhteensopivuus

- Skeema 2 on ainoa hyväksytty muoto. Tallennetut skeeman 1 versiot voi tunnistaa, viedä ja poistaa, mutta niitä ei voi ottaa käyttöön eikä käyttää palautuskohteena.
- Tuntemattomat kentät aiheuttavat validointivirheen. Vaadittujen ajuri- ja reseptitunnusten on löydyttävä käynnissä olevasta sovelluksesta.
- Sovellus validoi asennetut profiilit uudelleen päivityksen jälkeen. Yhteensopimaton paikallinen versio ei voi korvata toimivaa käytössä olevaa profiilia.

Lisätietoja root-oikeuksista sekä apupalvelun ja verkon käyttöoikeuksista on sivulla [Suojaus](/fi/reference/security/).
