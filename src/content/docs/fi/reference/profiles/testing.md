---
title: Profiilien testaus ja vianmääritys
description: Paneeliprofiilin vaiheittainen testaus oikealla laitteella, kerättävä näyttö ja palautuminen, kun ehdokas ei toimi.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Validi YAML-tiedosto ei vielä ole laitteella vahvistettu profiili. Validointi osoittaa, että ha-paneld voi tulkita dokumentin rakenteen turvallisesti. Vaiheittainen testaus osoittaa, kuvaavatko tiedot ja valitut ajurit fyysistä paneelia.

<a id="before-activation"></a>

## Ennen käyttöönottoa

Varmista, että joku voi nähdä paneelin ja koskea siihen aina, kun ehdokas vaikuttaa näytön virtaan, syötteen sieppaukseen, ledeihin, releisiin, käynnistyssovellukseen, paketteihin tai korotettujen oikeuksien laitteistotoimintoihin. Älä käynnistä etäpaneelia uudelleen, poista sen sovelluksia tai kirjoita sen laiteohjelmistoa profiilitestin osana. Älä käynnistä uudelleen PIN-koodilla lukittua etäpaneelia. Androidin tiedostokohtainen salaus voi estää ha-paneldin käynnistymisen ennen lukituksen avaamista.

Varmista, että käytössä oleva versio toimii ja palautuskohde on kunnossa ennen muutoksen valmistelua. Käytä julkaistun paneelisovelluksen 1.0 erillistä <span lang="en">**Profile**</span>-sivua. Jos käytät Panel Assistant 1.1:tä ja paneelisovellusta 1.1, avaa **Kaikki paneelit** → **Profiilit**, valitse paneeli kohdassa **Paneelin työkalut** ja avaa **Palautus**. Vie tai säilytä käytössä olevan version ja ehdokkaan tarkka YAML. Varmista ennen näytön toiminnan testausta, että paneeli on tavoitettavissa paikallisesta hallintakäyttöliittymästä ja että siinä on määritetty tavallinen kojelauta.

<a id="staged-test-sequence"></a>

## Testausvaiheet

<a id="stage-1-identity-and-matching-only"></a>

### Vaihe 1: tunnistetiedot ja tunnistus

Aloita metatiedoista, vaatimuksista ja tarkoista tunnistussäännöistä. Jätä valinnainen laitteisto pois. Tuo ja validoi 1.0-version <span lang="en">**Profile**</span>-sivulla ottamatta profiilia käyttöön. Valitse Panel Assistant 1.1:n editorissa kohde kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**, jotta voit validoida ja verrata tallentamatonta YAMLia kyseisessä paneelissa. Varmista, että kohteen tunnistetiedot täsmäävät ja samankaltaiset laitteet eivät, erityisesti samaa Rockchip-referenssimallia käyttävät paneelit. Jos profiilissa on myös yleinen varasääntö, anna sille pienempi haaran prioriteetti ja testaa profiilien välinen osuma, jossa toisen tuotteen tarkan säännön pitää voittaa.

Ota ensin käyttöön tämä suppea versio. Tallenna 1.0-versiossa passiivinen paikallinen versio ennen käyttöönottoa. Panel Assistant 1.1:n hallitussa työnkulussa tallenna itsenäinen profiili ennen sen määrittämistä testipaneelille. Jaetun profiilin muutosten tallentaminen voi päivittää sitä seuraavat paneelit. Varmista, että palvelu palaa käyttöön, haluttu versio on käynnissä, Generic-profiilille turvalliset ominaisuudet toimivat ja palautus vie edelliseen versioon. Tarkista voimassa oleva keskitetty määritys tai oletus ennen kuin luotat hallitun paneelin pysyvän palautetussa versiossa.

<a id="stage-2-standard-android-capabilities"></a>

### Vaihe 2: Androidin vakiotoiminnot

Lisää näyttöä ja antureita kuvaavat tiedot sekä Androidin tavalliset mekanismit. Tarkista kirkkaus, ääni, navigointi, kojelaudan renderöinti, Androidin tarjoamat valo- ja läheisyysanturit sekä ominaisuusraportti. Profiilin pitää toimia ilman valinnaista anturia, jos Android ei tarjoa sitä.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Vaihe 3: mahdolliset laitereitit ja vain luettavat havainnot

Lisää passiivisella diagnostiikalla perusteltuja mahdollisia reittejä tai laiteohjelmistovariantteja. Vertaa ilmoitettuja ja ajon aikana havaittuja tuloksia diagnostiikassa. Sovellukseen käännetty ajuri tai laiteohjelmistosta löydetty solmun nimi ei riitä. Kohdepaneelin on tarjottava todellinen rajapinta ja sallittava sen käyttö.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Vaihe 4: yksi käyttäjälle näkyvä laiteohjaus kerrallaan

Testaa yhtä lediä, painiketta, relettä tai näyttömekanismia versiota kohden. Varmista, että fyysinen tulos on nähtävissä ja että palautus onnistuu uudesta ohjaimesta riippumatta. Jos ehdokas sammuttaa näytön, vahvista ensin paikallinen herätystapa, kuten kosketus tai fyysinen painike, ennen kuin luotat Home Assistantiin tai läheisyysanturiin. ha-paneld ei saa koskaan jättää paneelia pimeäksi ja reagoimattomaksi.

Varmista syöttölaitteiden tapahtumasolmu, tyyppi, koodi, painallus- ja vapautustapahtumat sekä se, estääkö laitteen varaaminen yksinomaiseen käyttöön olennaisen Android-toiminnon. Älä varaa virta- tai navigointisyötettä vain siksi, että tapahtuman numero näyttää sopivalta.

Käytä releille ja verkkovirtaan kytketyille laitteille sähköisesti turvallista testikuormaa paikalla olevan henkilön valvonnassa. Tarkista sekä katkaisu että kytkentä. Älä päättele fyysisen releen olemassaoloa pelkkien näennäisten sysfs-solmujen perusteella.

<a id="stage-5-authority-dependent-behaviour"></a>

### Vaihe 5: käyttöoikeuksista riippuva toiminta

Testaa määritettyä korotettujen oikeuksien reittiä vasta, kun tavallinen reitti toimii. Varmista ajonaikainen käyttöoikeus erillään profiilin määrityksestä.

Root- tai apupalvelureittiä käyttävä ajuri saa käyttää vain siihen käännettyä toimintoa ja validoituja parametreja. Testaa tavallisina virhetilanteina puuttuva apupalvelu, torjuttu `su`, saavuttamaton solmu ja virheellinen paluulukema.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Vaihe 6: uudelleenkäynnistys, päivitys ja palautus

Käynnistä ha-paneld uudelleen profiilin käyttöönottotyönkululla. Testaa tavallinen laitteen uudelleenkäynnistys vain, kun joku on laitteen luona ja uudelleenkäynnistys on muuten turvallinen. Varmista, että valittu versio palaa käyttöön, käyttöoikeuden menetys raportoidaan ja hallintakäyttöliittymä toimii edelleen ajurin tarkistuksen epäonnistuttua.

Esikatsele tarkoituksella virheellistä tai yhteensopimatonta ehdokasta ja varmista, ettei sitä voi ottaa käyttöön tavallisen työnkulun kautta. Paneelin oman validoinnin esikatselun pitää onnistua 1.0-versiossa ennen <span lang="en">**Save revision**</span> -toimintoa. Valitse Panel Assistant 1.1:n editorissa kohdepaneelille **Tarkista** ennen tallennusta tai määritystä. Testaa kehitysympäristössä myös tilanne, jossa asennetusta versiosta tulee yhteensopimaton ytimen päivityksen jälkeen, ja varmista automaattinen palautus viimeksi toimivaksi todettuun versioon. Tarkista, että ominaisuuksien muutos sekä lisää uudet että poistaa vanhentuneet Home Assistantin löytämät entiteetit.

<a id="what-to-record"></a>

## Mitä kirjataan

Kirjaa jokaisesta testatusta toiminnosta hyödylliset tiedot:

- Paneelin valmistaja, malli ja tarkka Androidin tuoteversiomerkkijono.
- Profiilin tunniste, versio, tarkka revisio ja sisällön tiiviste.
- ha-paneld-versio.
- Android-versio ja ABI.
- Todella käytettävissä oleva käyttöoikeusreitti: Androidin vakiotoiminto, apupalvelu, valmistajan `su` tai erikseen määritelty vaihtoehto.
- Ajurin valintaa tukevat passiivisen diagnostiikan havainnot.
- Havaittu fyysinen tulos ja palautuksen tulos.
- Testatut laiteohjelmistoversiot ja tärkeät testaamattomat versiot.
- Puuttuvat, torjutut tai rajoittuneet ominaisuudet.

Älä julkaise paneelien osoitteita tai tunnuksia, Wi-Fi-tietoja, MQTT-tunnuksia, Home Assistantin URL-osoitteita tai tunnisteita, kojelautasisältöä tai pakettien ja sovellusten yksityisiä tietoja.

<a id="troubleshooting"></a>

## Vianmääritys

<a id="the-yaml-will-not-import"></a>

### YAMLin tuonti epäonnistuu

Käytä virheen ilmoittamaa kenttäpolkua sekä riviä ja saraketta. Tavallisia syitä ovat kaksoisavaimet, sisennysvirheet, tuntemattomat kentät, vääräntyyppinen yksittäinen arvo, tukematon luetteloarvo tai ajuritunnus tai uudemmalle skeemalle luotu dokumentti. Älä kierrä tuntematonta kenttää siirtämällä sitä toiseen osioon. Validoi kohdepaneelin skeemaa ja ajuriluetteloa vasten.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Validointi ilmoittaa uudemman ytimen tarpeesta tai puuttuvasta ajurista

Nykyinen ha-paneld-koontiversio ei voi tulkita pyydettyä toimintaa turvallisesti. Päivitä ha-paneld yhteensopivaan julkaisuun tai muokkaa profiili käyttämään vain todella tarvitsemiaan mekanismeja. Apupalvelun asentaminen tai root-käyttöoikeuksien myöntäminen ei lisää ajuria, jota ei ole käännetty sovellukseen.

<a id="the-profile-does-not-match"></a>

### Profiili ei täsmää

Vertaa luonnoksen tunnistetietoja täsmälleen sääntöön, mukaan lukien valmistajan välimerkit ja tuoteversion muoto. Korjaa ensisijaisesti rajattu sääntö. Jos mukana toimitetut profiilit jäävät tasan, paneeli valitsee varmuuden vuoksi Genericin. Tarkista näyttö ja tarkkojen sääntöjen käsittely ennen varasääntöjä. Älä nosta prioriteetteja sokkona. Paikallinen versio tai yhteisöversio tarvitsee erillisen valinnan tunnistusprioriteetista riippumatta.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profiili validoituu, mutta ominaisuus ei ole käytettävissä

Validointi vahvistaa määrityksen ja parametrit. Tarkista ajonaikaisen tarkistuksen tulos ja käyttöoikeudet. Solmu saattaa puuttua tästä laiteohjelmistosta, SELinux voi estää sovellusta käyttämästä sitä, määritetty korotettujen oikeuksien reitti voi puuttua tai myyntimallissa ei ole toisen tuoteversion laitteistoa.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Käyttöönotto jää odottamaan ja sivun yhteys katkeaa

Tilapäinen katkos kuuluu palvelun uudelleenkäynnistykseen. Julkaistun 1.0-version <span lang="en">**Profile**</span>-sivu kyselee palvelun kuntoa ja profiililuetteloa. Yhdistä takaisin samaan paneeliin ja varmista, tuliko ehdokas käyttöön, jäikö se hetkeksi odottamaan vai palautuiko edellinen versio automaattisesti. Tarkista Panel Assistant 1.1:n editorin ilmoittama käytössä oleva versio, kun paneeli on jälleen yhteydessä. Pelkkä tallennettu määritys ei vahvista käyttöönottoa.

<a id="the-candidate-auto-rolled-back"></a>

### Ehdokas palautui automaattisesti

Pidä viimeksi toimivaksi todettu versio käytössä. Tarkista keskitetysti hallitussa paneelissa, voiko määritys tai jaettu oletus ohittaa tai estää palautustoiminnon. Vie tai säilytä epäonnistunut ehdokas ja tarkasta käyttöönoton diagnostiikka ennen uuden version muokkausta. Älä yritä ottaa samoja tavuja käyttöön toistuvasti. Rajaa muutos yhteen ominaisuuteen, varmista vaatimukset ja käyttöoikeudet ja testaa uudelleen.

<a id="a-save-preview-or-activation-is-stale"></a>

### Tallennuksen esikatselu tai käyttöönotto on vanhentunut

Validoi muuttumaton YAML uudelleen 1.0-version <span lang="en">**Profile**</span>-sivulla, jos esikatselu on vanhentunut. Yritä sitten uudelleen valinnalla <span lang="en">**Save revision**</span>. Paneeli käyttää tallennuksessa lyhytikäistä ja kertakäyttöistä tunnistetta, joka on sidottu tarkkoihin YAML-tavuihin. Jos käyttöönotto ilmoittaa luetteloversion vanhentuneen, päivitä luettelo, vertaa uudelleen ja yritä ottaa käyttöön tarkastamasi täsmällinen versio. Jos joku muu on päivittänyt jaetun version Panel Assistant 1.1:n editorissa, lataa se uudelleen ja vertaa tai säilytä luonnos itsenäisenä valitsemalla **Muokkaa kopiota**.

<a id="the-local-profile-catalogue-is-full"></a>

### Paikallinen profiililuettelo on täynnä

Vie vielä tarvitsemasi versiot ja poista vanhentuneet passiiviset paikallisversiot. Luettelo rajaa versioiden kokonaismäärää, yhden profiilitunnuksen versioiden määrää ja YAML-tavujen yhteismäärää. Käytössä olevaa, odottavaa tai viimeksi toimivaksi todettua versiota ei voi poistaa. Ota korvaava versio käyttöön ja varmista sen toimivuus ennen suojatun palautuskohteen käytöstä luopumista.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant näyttää edelleen poistetun entiteetin

Anna uudelleenkäynnistetyn paneelisovelluksen muodostaa yhteys uudelleen, jotta siivous saavuttaa Home Assistantin. Jos paneeli ei ole yhteydessä, siivous ei ole vielä voinut saavuttaa Home Assistantia. Varmista yhteys ennen entiteettien poistamista käsin.

<a id="the-panel-is-dark-or-unresponsive"></a>

### Paneeli on pimeä tai ei reagoi

Käytä heti ennalta varmistettua paikallista palautusreittiä. Älä jatka profiilikokeiluja. Palauta kirkkaus tai taustavalo sekä viimeksi toimivaksi todettu profiili. Profiiliehdokasta ei voi hyväksyä, jos se voi jättää näytön pimeäksi ilman toimivaa herätystapaa, vaikka etäherätys Home Assistantista toimisi normaalisti.
