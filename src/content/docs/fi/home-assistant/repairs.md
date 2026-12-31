---
title: 'Korjaukset'
description: 'Näin ratkaiset Panel Assistantin ilmoittamat ongelmat Home Assistantin Korjaukset-osiossa.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Avaa Home Assistantissa **Asetukset → Järjestelmä → Korjaukset** ja valitse Panel Assistantin ilmoitus. **Lue lisää** avaa vastaavan osion alla. Jos vastaavaa osiota ei ole, noudata korjausilmoituksen ohjeita.

Jos mikään korjausilmoitus ei selitä ongelmaa, katso [Vianmääritys](/fi/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Poista Panel Assistant paneelista &lt;panel&gt;

Paneelissa ei muutu mikään ennen kuin vahvistat valintasi.

- **Jos haluat säilyttää sovelluksen:** valitse **Säilytä Panel Assistant**.
- **Jos haluat poistaa sovelluksen:** valitse **Poista Panel Assistant**, lue, [mitä poistamisesta seuraa ja miten sovellus asennetaan uudelleen](/fi/manage/removal-risks/), ja valitse sitten **Lähetä**.

Jos poisto onnistuu, paneeli poistetaan myös Home Assistantista. Jos korjausilmoitus pyytää sallimaan Home Assistantin paneelissa, salli se ja vahvista poisto uudelleen.

<a id="panel-app-too-old"></a>

## Paneelin sovellus on liian vanha

Avaa Home Assistantissa **Asetukset → Järjestelmä → Päivitykset**, asenna tämän paneelin sovelluspäivitys ja odota, että paneeli muodostaa yhteyden uudelleen. Jos päivitystä ei ole tarjolla, noudata [ohjeita paneelille, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Älä asenna vanhempaa versiota summassa.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Paneelissa on edelleen käytössä vanha sovellus

Panel Assistant 1.0 ja uudemmat versiot eivät voi siirtää vanhaa ha-paneld-sovellusta automaattisesti. Kun korvaat sovelluksen, paneeli näkyy Home Assistantissa uutena laitteena, jonka historiatietojen keruu alkaa alusta.

1. Avaa vanhan sovelluksen verkkokäyttöliittymässä **Asenna** ja valitse **Vie asetukset**. Versiota 0.9.5 vanhemmissa versioissa valitse sen sijaan **Määritä**-sivulla **Vie paketti**.

   Ota tiedosto talteen ennen sovelluksen poistamista. Salasanat ja käyttöoikeustunnukset jätetään oletuksena pois tiedostosta, joten kirjaa muistiin ne, joita tarvitset uudelleen.

2. Lue ennen aloitusnäytön vaihtamista, [mitä seurauksia poistamisella voi olla paneelille](/fi/manage/removal-risks/). Pidä ADB-verkkoyhteys käytössä portissa **5555**, jotta Panel Assistant voi asentaa uuden sovelluksen.

   Älä käynnistä paneelia uudelleen vanhan sovelluksen poistamisen ja uuden asentamisen välillä. Joistakin aloitusnäytöistä ei voi avata Androidin asetuksia. Tämä koskee esimerkiksi Shelly Wall Display -laitteita sekä Sonoff NSPanel Pro -paneeleita, joiden laiteohjelmistoversio on vanhempi kuin 4.0.0.

   Tarvitset Androidin asetuksia, jos paneelia ei ole lisätty Panel Assistantiin tai sen vanhan sovelluksen versio on vanhempi kuin 0.9.8. Tarkista nyt, että voit [avata Androidin asetukset vanhasta sovelluksesta](/fi/manage/removal-risks/#opening-android-settings-from-ha-paneld). Jos et voi, lopeta tähän ja jatka vanhan sovelluksen käyttöä.

   Jos olet poistanut valmistajan sovelluksia käytöstä vanhalla sovelluksella, avaa sen **Asenna**-sivu ja valitse **Palauta aloitusnäyttö**. Versiota 0.9.8 vanhemmissa versioissa valitse sen sijaan **Valmistajan paketit** -kohdassa kunkin sovelluksen vierestä **Ota uudelleen käyttöön** (versiota 0.9.5 vanhemmissa versioissa **Määritä**-sivulla).

3. Poista vanha sovellus. Jos paneeli on lisätty Panel Assistantiin ja vanhan sovelluksen versio on 0.9.8 tai uudempi, avaa paneelin **Määritä**-valikko Home Assistantissa.

   Valitse **Poista tästä paneelista** ja sitten **Lähetä**. Tämä poistaa vanhan sovelluksen paneelista ja paneelin Home Assistantista.

   Muussa tapauksessa tai jos poisto keskeytyy virheeseen, jota et saa korjattua, avaa Androidin asetukset vanhasta sovelluksesta. Valitse ensin Sovellukset-kohdassa oletukseksi toinen aloitusnäyttösovellus. Avaa sitten ha-paneld ja valitse **Poista asennus**.

   Jos et voi avata Androidin asetuksia tai valittavana ei ole muuta aloitusnäyttösovellusta, älä poista sovellusta. Jatka vanhan sovelluksen käyttöä. Älä nollaa paneelia.

4. Poista paneeli Panel Assistantista, jos se on vielä siellä. [Lisää paneeli](/fi/install/installing-ha-paneld/) sitten Panel Assistantin nykyisellä versiolla. Kun sinua pyydetään valitsemaan versio, valitse uusin 1.0-versio. Sovelluksen versio 1.1.0-rc2 ja sitä uudemmat versiot eivät voi tuoda vanhan sovelluksen asetuksia.

   Viimeistele paneelin käyttöönotto linkin kautta avautuvalla sivulla, palaa sitten Home Assistantiin ja valitse **Lähetä**.

5. Avaa uuden sovelluksen verkkokäyttöliittymässä **Asenna**, valitse **Tuo asetukset…** ja valitse viemäsi tiedosto. Tarkista muutokset ennen niiden käyttöönottoa.

   MQTT-asetukset eivät siirry. Vanhan sovelluksen oletusasetukset voivat korvata uuden sovelluksen oletusasetukset, joten tarkista puheavustaja ja entiteettisuodatin **Määritä**-sivulla.

6. Avaa **Määritä → Home Assistant -yhteys** ja valitse **Selainkirjautuminen**-kohdan vierestä **Yhdistä uudelleen**. Tuonti voi poistaa osan kirjautumistiedoista.

   Tarkista, että hallintapaneeli latautuu ja paneeli näkyy Home Assistantissa yhdistettynä. Päivitä sitten vanhoja entiteettejä käyttävät automaatiot.

<a id="panel-permissions"></a>

## Paneelin käyttöoikeudet

Jotkin paneelin ominaisuudet toimivat vasta, kun Android myöntää tarvittavat käyttöoikeudet. Hallintapaneeli toimii edelleen.

1. Avaa paneelissa Androidin asetukset → Sovellukset → Panel Assistant. Salli kameran ja mikrofonin käyttö sekä ilmoitukset, jos ne ovat luettelossa.
2. Salli Sovellusten erityiskäyttöoikeudet -kohdassa Järjestelmäasetusten muokkaaminen ja Näyttäminen muiden sovellusten päällä.
3. Ota Panel Assistant käyttöön Esteettömyys-kohdassa.
4. Palaa korjausilmoitukseen ja valitse **Lähetä**.

Kameran käyttöoikeus tarvitaan, kun kamera on käytössä. Mikrofonin käyttöoikeus tarvitaan, kun kamera on käytössä tai puhetoiminnot ovat käytössä.

<a id="finish-setting-up"></a>

## Viimeistele käyttöönotto

1. Varmista, että paneeli on käynnissä ja yhteys on muodostettu. Suorita tarvittaessa paneelin ohjattu käyttöönotto loppuun.
2. Odota, että paneelissa mahdollisesti käynnissä oleva asennus tai päivitys valmistuu.
3. Avaa korjausilmoitus, valitse **Viimeistele käyttöönotto nyt**, jos vaihtoehto on tarjolla, ja valitse **Lähetä**.
4. Hyväksy Home Assistant paneelissa, jos paneeli pyytää sitä. Jos Android pyytää laitteen järjestelmänvalvojan oikeuksia, myönnä ne, jotta sovellus voi lukita näytön.

Jos käyttöönotto epäonnistuu edelleen, korjaa korjausilmoituksen kohdassa **Tarkistuksen tulokset** mainittu ongelma ja yritä uudelleen.

Jos haluat jättää paneelin ennalleen, valitse **Älä kysy uudelleen**, jos vaihtoehto on tarjolla. Käyttöönottovaihe suoritetaan uudelleen, kun seuraavan kerran käynnistät tämän paneelin asennuksen tai päivityksen.

<a id="panel-proximity-setup"></a>

## Paneelin läheisyysanturin käyttöönotto

Paneeli ei herää käden heilautuksella ennen kuin sen läheisyysanturi on otettu käyttöön. Kosketus herättää edelleen paneelit, jotka tukevat tätä toimintoa.

1. Avaa tämän paneelin **Määritä**-sivun kohta **Läsnäolo ja herätys** ja valitse **Ota läheisyysanturi käyttöön paneelissa**.
2. Asetu paneelin eteen ja noudata sen ohjeita.

Jos et halua ottaa toimintoa käyttöön tai käyttöönottoa ei voi viimeistellä, poista **Herätys käden heilautuksella** käytöstä tai valitse korjausilmoituksessa **Ohita**.

Automaattinen lepotila voi edellyttää samaa käyttöönottoa, kun **Läsnäolo**-asetuksena on **Automaattinen**, **Manuaalinen** tai **Hybridi**. Automaattinen lepotila on tauolla, kunnes anturi on kalibroitu. Joissakin paneeleissa tilat **Automaattinen** ja **Hybridi** voivat oppia kosketuksistasi.

<a id="dashboard-unfiltered"></a>

## Hallintapaneelia ei suodateta

Paneeli lataa kaikki Home Assistantin entiteetit, vaikka sen pitäisi ladata vain hallintapaneelin käyttämät entiteetit.

1. Avaa tämä paneeli Panel Assistantin sivupalkista ja valitse sitten **Entiteetit**, niin näet, mitä paneeli odottaa.
2. Tee siellä tarvittavat päätökset tarkistettaviksi merkityistä säännöistä.
3. Jos Home Assistant hylkäsi kirjautumisen, kirjaudu uudelleen **Määritä**-sivulta.
4. Jos Panel Assistant tarjoaa paneelille uudempaa selainmoottoria, asenna se.

Paneeli palaa sitten suodatettuun hallintapaneeliin, ja korjausilmoitus poistuu automaattisesti.

<a id="voice-microphone-silent"></a>

## Puheavustajan mikrofoni on hiljainen

Paneeli ei kuuntele herätesanaa, koska mikrofonin tarkistuksessa tallentui vain hiljaisuutta tai tasaista taustakohinaa.

1. Avaa tämä paneeli Panel Assistantin sivupalkista ja valitse sitten **Määritä → Puheavustaja**.
2. Suorita tarkistus uudelleen poistamalla puheavustaja käytöstä ja ottamalla se uudelleen käyttöön.
3. Jos tarkistus epäonnistuu edelleen, muuta saman kortin lisäasetusta **Äänilähde**.

Kun tarkistus onnistuu, korjausilmoitus poistuu. Se poistuu myös, jos poistat puhetoiminnot käytöstä.

<a id="voice-microphone-no-audio"></a>

## Puheavustajan mikrofonista ei saada ääntä

Paneeli ei kuuntele herätesanaa, koska mikrofonin tarkistuksessa ei saatu lainkaan ääntä. Noudata kohdan [Puheavustajan mikrofoni on hiljainen](#voice-microphone-silent) ohjeita.

<a id="voice-microphone-no-audio-detail"></a>

## Puheavustajan mikrofonista ei saada ääntä – virheen tiedot

Mikrofonin tarkistuksessa ei saatu lainkaan ääntä, ja korjausilmoituksessa näkyy paneelin ilmoittama virhe. Noudata kohdan [Puheavustajan mikrofoni on hiljainen](#voice-microphone-silent) ohjeita.

<a id="wake-word-kept"></a>

## Herätesana säilytettiin

Tässä paneelissa on oma malli samalla herätesanan tunnisteella, joten paneeli ei käytä jaettua mallia. Jos tämä oli tarkoituksesi, älä muuta mitään.

Jos haluat käyttää jaettua mallia, avaa paneeli Panel Assistantissa ja valitse ensin **Määritä** ja sitten **Herätesanat**. Tuo versiossa 1.1 ensin näkyviin **Puhe**-kortin lisäasetukset.

Tuo sinne jaetun mallin .json-kuvaustiedosto ja sitä vastaava .tflite-tiedosto. Tämä korvaa jaetun kopion ja voi päivittää myös muita paneeleja.

Jos paneelissa näkyy sen sijaan **Muuta kaikissa paneeleissa**, noudata ohjetta [Jaetun herätesanan korvaaminen](/fi/manage/custom-wake-words/#replacing-a-shared-wake-word). Tarvitset molemmat tiedostot ja niille uuden nimen. Jos sinulla ei ole tiedostoja, jätä asetus ennalleen.

<a id="wake-word-refused"></a>

## Herätesana hylätty

Tämä paneeli hylkäsi jaetun herätesanan. Sen muut herätesanat toimivat edelleen.

1. Korjaa microWakeWord-malli tai kouluta se uudelleen korjausilmoituksessa mainitun syyn perusteella.
2. Avaa tämä paneeli Panel Assistantissa ja valitse ensin **Määritä** ja sitten **Herätesanat**.
3. Tuo versiossa 1.1 ensin näkyviin **Puhe**-kortin lisäasetukset. Tuo .json-kuvaustiedosto ja sitä vastaava .tflite-tiedosto. Tämä korvaa jaetun kopion ja voi päivittää myös muita paneeleja.
4. Valitse herätesana, jos haluat paneelin kuuntelevan sitä.

Jos paneelissa näkyy sen sijaan **Muuta kaikissa paneeleissa**, noudata ohjetta [Jaetun herätesanan korvaaminen](/fi/manage/custom-wake-words/#replacing-a-shared-wake-word) ja käytä korjattuja tiedostoja. Säilytä vanha herätesana, kunnes uusi toimii, sillä jos poistat vanhan herätesanan, se poistuu kaikista paneeleista.

<a id="volume-number-removed"></a>

## Äänenvoimakkuuden numeroentiteetti poistettu

Paneelin mediasoitin säätää nyt paneelin äänenvoimakkuutta, ja erillinen äänenvoimakkuuden numeroentiteetti on poistettu.

1. Avaa Automaatiot tai Skriptit ja etsi korjausilmoituksessa luetellut automaatiot tai skriptit.
2. Korvaa poistettuun numeroentiteettiin kohdistuvat number.set_value-toiminnot paneelin mediasoittimeen kohdistuvilla media_player.volume_set-toiminnoilla.
3. Aseta volume_level välille 0–1. Esimerkiksi 0.5 vastaa 50 %:n äänenvoimakkuutta.
4. Päivitä myös kaikki muut viittaukset vanhaan numeroentiteettiin, tallenna muutokset ja tarkista, että jokainen viittaus toimii. Ohita sitten korjausilmoitus.

<a id="restart-required"></a>

## Uudelleenkäynnistys vaaditaan

Home Assistant käyttää edelleen Panel Assistantin edellistä versiota. Avaa korjausilmoitus ja valitse **Lähetä**, kun olet valmis käynnistämään Home Assistantin uudelleen.

<a id="panel-user-mismatch"></a>

## Paneelin käyttäjä ei täsmää

Home Assistantiin kirjautunut käyttäjä pyysi lupaa muodostaa yhteyden tämän paneelin nimissä. Valitse **Lähetä** vain, jos olet määrittänyt korjausilmoituksessa nimetyn käyttäjän tälle paneelille. Jos et odottanut pyyntöä, sulje valintaikkuna ja ohita korjausilmoitus.

Jos paneelilla on jo toinen tili, sitä ei enää hyväksytä vahvistuksen jälkeen.

<a id="no-update-route"></a>

## Päivitystapaa ei ole käytettävissä

Noudata [ohjetta paneelille, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Palauta virheenkorjausyhteys tai muodosta USB-yhteys uudelleen vain, kun ohjeessa niin kehotetaan.

Paneeli toimii edelleen sovelluksen nykyisellä versiolla.

<a id="merged-panel-identity"></a>

## Paneelien tunnistetiedot yhdistyneet

Useat paneelit ilmoittavat samat tunnistetiedot, joten Home Assistant ei pysty erottamaan niitä toisistaan.

1. Päivitä sovellus kaikissa paneeleissa, joita ongelma koskee, jotta kukin ilmoittaa omat tunnistetietonsa.
2. Poista yhdistetty laite Home Assistantista. Tämä poistaa myös laitteen ohjaimet, anturit, tallennushistorian ja herätesanatallenteet, mutta ei paneelin sovellusta eikä sen asetuksia.
3. Lisää kukin paneeli uudelleen erikseen.
4. Tarkista kaikki entiteetit, jotka aiempi versio on poistanut käytöstä. Niitä ei palauteta käyttöön automaattisesti.

<a id="installer-failure"></a>

## Asennusohjelman virhe

Avaa korjausilmoituksen [tukiraportti](/fi/home-assistant/support-report/#copy-the-report-instead), korjaa siinä mainittu ongelma ja valitse sitten **Yritä uudelleen**.

Älä käynnistä uutta automaattista asennusta, poista sovellusta tai nollaa paneelia, ennen kuin tiedät, mitä on asennettu. Katso [Asennuksen palauttaminen](/fi/manage/troubleshooting/#a-network-install-stopped-partway).

**Poista virheilmoitus** poistaa raportin eikä tee muutoksia paneeliin.

<a id="installer-failure-authorization-failed"></a>

## Asennusohjelman virhe: valtuutus epäonnistui

Asennus keskeytyi ennen kuin paneeliin tehtiin muutoksia. Lisää paneeli uudelleen samalla osoitteella ja hyväksy Home Assistant paneelissa, jos paneeli pyytää sitä. Jos tämä epäonnistuu, lähetä [tukiraportti](/fi/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Asennusohjelman virhe: paneeli ei läpäissyt ennakkotarkistusta

Sovellusta ei asennettu, koska paneeli ei läpäissyt tarkistusta. Korjaa [tukiraportissa](/fi/home-assistant/support-report/#copy-the-report-instead) mainittu ongelma. Varmista, että haluat edelleen käyttää valittua paneelia ja julkaisua, ja valitse sitten **Yritä uudelleen**.

<a id="installer-failure-artifact-rejected"></a>

## Asennusohjelman virhe: asennuspaketti hylätty

Sovellusta ei asennettu, koska julkaisua ei voitu varmentaa tai valmistella. Korjaa [tukiraportissa](/fi/home-assistant/support-report/#copy-the-report-instead) mainittu ongelma ja yritä sitten uudelleen korjausilmoituksen kautta.

<a id="installer-failure-transport-failed"></a>

## Asennusohjelman virhe: tiedonsiirto epäonnistui

Home Assistant ei saanut sovelluksen siirtoa tai asennusta valmiiksi. Palauta paneelin yhteys ja valitse sitten **Yritä uudelleen**. Panel Assistant tarkistaa paneelin ennen jatkamista.

<a id="installer-failure-install-failed"></a>

## Asennusohjelman virhe: asennus epäonnistui

Android hylkäsi asennuksen. Korjaa [tukiraportissa](/fi/home-assistant/support-report/#copy-the-report-instead) mainittu Android-virhe ja valitse sitten **Yritä uudelleen**.

<a id="installer-failure-launch-failed"></a>

## Asennusohjelman virhe: käynnistys epäonnistui

Sovellus on asennettu, mutta se ei käynnistynyt. Avaa Panel Assistant paneelin sovellusluettelosta ja valitse sitten **Yritä uudelleen**. Jos sovellus ei avaudu, lue [tukiraportti](/fi/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Asennusohjelman virhe: toiminnan tarkistus epäonnistui

Home Assistant ei saanut sovellukselta vastausta TCP-portissa 8888.

1. Tarkista, että paneeli on päällä ja yhdistettynä tavalliseen verkkoonsa. Avaa sitten Panel Assistant paneelissa.
2. Tarkista reitittimestä, että paneelin osoite on sama kuin Home Assistantiin antamasi osoite.
3. Jos osoite täsmää, salli palomuurin tai verkon säännöissä Home Assistantin yhteys paneelin TCP-porttiin 8888.
4. Lisää paneeli uudelleen sen nykyisellä osoitteella.
5. Jos korjausilmoitus näkyy vielä tämän jälkeen, valitse **Poista virheilmoitus**.

<a id="installer-failure-ambiguous-mutation"></a>

## Asennusohjelman virhe: muutoksista ei ole varmuutta

Panel Assistant ei pysty selvittämään, tekikö epäonnistunut yritys muutoksia paneeliin. Älä poista sovellusta, tyhjennä sovelluksen tietoja tai nollaa paneelia ilmoituksen poistamiseksi.

Lue korjausilmoituksen [tukiraportti](/fi/home-assistant/support-report/#copy-the-report-instead).

Jos Panel Assistant on asennettu paneeliin ja avautuu, valitse **Yritä uudelleen**. Muussa tapauksessa [pyydä apua](/fi/manage/troubleshooting/#the-install-may-have-changed-the-panel) ennen kuin yrität uudelleen.

<a id="installer-failure-verification-required"></a>

## Asennusohjelman virhe: tarkistus vaaditaan

Panel Assistantin on tarkistettava paneeli, ennen kuin se asentaa mitään muuta.

Älä poista sovellusta, tyhjennä sovelluksen tietoja tai nollaa paneelia ilmoituksen poistamiseksi. Lue [tukiraportti](/fi/home-assistant/support-report/#copy-the-report-instead).

Jos Panel Assistant on asennettu paneeliin ja avautuu, valitse **Yritä uudelleen**. Muussa tapauksessa [pyydä apua](/fi/manage/troubleshooting/#the-install-may-have-changed-the-panel) ennen kuin yrität uudelleen.

<a id="installer-failure-update"></a>

## Asennusohjelman virhe: päivitys

Home Assistant ei pystynyt vahvistamaan, että päivitys valmistui. On mahdollista, että sovellus on jo päivitetty mutta sen selainmoottori (WebView) on vielä päivittämättä. Älä poista sovellusta tai nollaa paneelia, kun tilanne on epäselvä.

1. Jos korjausilmoituksessa on vaihtoehto **Salli päivitykset**, hyväksy Home Assistant paneelissa sen avulla.
2. Lue [tukiraportti](/fi/home-assistant/support-report/#copy-the-report-instead) ja korjaa siinä mainittu yhteys- tai asennusongelma.
3. Valitse **Yritä uudelleen**. Jos vain selainmoottori on vielä päivittämättä ja sovelluksen versio on vahvistettu, sovellusta ei asenneta uudelleen.

Jos selainmoottoria ei voi päivittää, katso [WebView-opas](/fi/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Asennusohjelman virhe: uusi yritys keskeytetty

Turvatarkistus tai odottamaton virhe keskeytti uuden yrityksen. Älä asenna sovellusta uudelleen, poista sitä tai nollaa paneelia, jos et ole varma, mitä on asennettu.

Korjaa [tukiraportissa](/fi/home-assistant/support-report/#copy-the-report-instead) mainittu ongelma. Varmista, että haluat edelleen käyttää valittua paneelia ja julkaisua, ja valitse sitten **Yritä uudelleen**.

<a id="panel-address-unreachable"></a>

## Paneelin osoitteeseen ei saada yhteyttä

Home Assistant voi edelleen ohjata paneelia, mutta paneeli ei enää vastaa tallennetussa osoitteessaan. Yhdistä paneeli uudelleen verkkoosi tai [lisää sama paneeli uudelleen](/fi/install/installing-ha-paneld/) sen nykyisessä osoitteessa. Älä hyväksy toista paneelia kyseisessä osoitteessa.

<a id="panel-address-unverified"></a>

## Paneelin osoitetta ei ole vahvistettu

Home Assistant voi edelleen ohjata paneelia, mutta se ei pystynyt vahvistamaan paneelin osoitetta. Yhdistä paneeli uudelleen verkkoosi tai [lisää sama paneeli uudelleen](/fi/install/installing-ha-paneld/) sen nykyisessä osoitteessa. Älä hyväksy toista paneelia kyseisessä osoitteessa.

<a id="panel-identity-mismatch"></a>

## Paneelin tunnistetiedot eivät täsmää

Paneelin osoitteessa saattaa vastata toinen paneeli tai asennus, joten tilatietojen haku ja paneelin ohjaus on estetty.

Tarkista paneeli ja sen osoite. Jos paneelin osoite on muuttunut, lisää paneeli uudelleen sen nykyisessä osoitteessa. Älä koskaan hyväksy poikkeavia tunnistetietoja pelkästään siksi, että osoite on sama kuin ennen.

<a id="panel-link-shared"></a>

## Paneelin yhteys on jaettu

Panel Assistant ei pysty päättelemään, mihin nykyiseen merkintään uudelleenasennettu paneeli kuuluu. Säilytä edelleen käytössä olevien paneelien merkinnät. Poista vain käyttämättömät merkinnät tai lisää uudelleenasennettu paneeli erikseen.

<a id="panel-identity-confirmation"></a>

## Paneelin tunnistetietojen vahvistaminen

Panel Assistant ei pystynyt yhdistämään uudet tunnistetiedot saaneita paneeleja niiden nykyisiin määrityksiin. Tarkista luettelon jokaisen paneelin nimi ja osoite. Valitse **Lähetä** vain, jos jokainen luettelon paneeli kuuluu nykyiseen määritykseensä.

<a id="installer-failure-adb-authorization"></a>

## Asennusohjelman virhe: ADB-valtuutus

1. Valitse korjauksessa **Salli päivitykset** ja sitten **Lähetä**.
2. Valitse ilmoitetussa paneelissa **Salli aina tästä tietokoneesta** -valintaruutu ja napauta **Salli**.
3. Palaa korjaukseen ja valitse **Yritä uudelleen**.

<a id="adb-update-authorization"></a>

## ADB-päivitysten valtuutus

Home Assistant ei voi päivittää tätä paneelia, ennen kuin paneeli antaa siihen luvan. Avaa korjaus ja valitse **Lähetä**. Valitse ilmoitetussa paneelissa **Salli aina tästä tietokoneesta** -valintaruutu ja napauta **Salli**.

<a id="home-assistant-certificate"></a>

## Home Assistantin varmenne

Paneeli on kirjautunut sisään, mutta se ei pysty vahvistamaan Home Assistant -osoitteessaan olevaa varmennetta. Varmenteen palautus edellyttää Panel Assistantin versiota 1.1 ja palautusta tukevaa paneelisovellusta.

1. Jos korjauksen mukaan palautus on käynnissä, anna paneelille aikaa muodostaa yhteys uudelleen.
2. Tarkista muussa tapauksessa, että paneeliin määritetty osoite johtaa omaan Home Assistantiisi.
3. Tarkista, että varmenne on voimassa ja kattaa kyseisen osoitteen.
4. Jos käänteinen välityspalvelin esittää varmenteen, määritä sille varmenne, johon paneeli jo luottaa. Voit myös käyttää Home Assistant -osoitetta, jolla on luotettu varmenne.

Jotkin paneelit voivat ottaa hallitun ADB-verkkokäytön uudelleen käyttöön varmenteen palautusta varten, kun yhteys on ollut poikki viisi minuuttia. Ne poistavat sen jälleen käytöstä, kun yhteys palautuu.

<a id="local-https-for-new-panels"></a>

### Paikallinen HTTPS uusille paneeleille

Jos Home Assistant käyttää salaamatonta HTTP-yhteyttä, voit lisätä uusille paneeleille erillisen HTTPS-osoitteen. Tämä edellyttää Panel Assistantin versiota 1.1.0-rc2 tai uudempaa ja toimintoa tukevaa paneelisovellusta.

1. Avaa Home Assistantissa **Asetukset → Laitteet ja palvelut → Panel Assistant** ja valitse minkä tahansa paneelin kohdalla **Määritä**.
2. Valitse **Paikallinen HTTPS**, ota käyttöön **Ota paikallinen HTTPS käyttöön uusille paneeleille** ja valitse **Lähetä**.

Osoitteena käytetään Home Assistantin havaittua yksityistä IP-osoitetta ja TCP-porttia 8124. Nykyinen HTTP-portti, käytössä olevat asiakasohjelmat ja jo määritetyt paneelit säilyvät ennallaan.

Viimeistele sisäänkirjautuminen uudella paneelilla, jotta se voi käyttää osoitetta ja varmennetta.

<a id="panel-storage-low"></a>

## Paneelissa on vähän tallennustilaa

Paneeli toimii edelleen, mutta seuraavalle sovelluspäivitykselle ei ehkä ole riittävästi tilaa.

1. Käynnistä paneeli uudelleen ja avaa lukitus pyydettäessä.
2. Jos korjausilmoitus näkyy vielä kymmenen minuutin kuluttua, poista käyttämättömät sovellukset paneelin Android-asetuksista.

Säilytä Panel Assistant ja sen tiedot paneelissa. Sovellustietojen tyhjentäminen poistaa sovelluksen asetukset ja pariliitoksen.

<a id="another-home-assistant"></a>

## Toinen Home Assistant

Tämä paneeli on määritetty käyttämään toista Home Assistantia. Paneelin lisääminen tänne ei muuta siihen tallennettua palvelinta tai tiliä.

Jos paneelin kuuluu käyttää toista palvelinta, jätä sen asetukset ennalleen ja ohita tämä korjaus. Jos haluat yhdistää paneelin tänne, toimi seuraavasti:

1. Valitse paneelin omalla näytöllä ensin **Määritä** ja sitten **Home Assistant -yhteys**.
2. Anna tämän Home Assistantin osoite ja tallenna.
3. Muodosta yhteys uudelleen ja kirjaudu sisään tilillä, jota haluat paneelin käyttävän.

<a id="entity-filter-not-converged"></a>

## Entiteettisuodatin ei ole päivittynyt

Sama entiteettisuodattimen päivitys on odottanut paneelin hyväksyntää vähintään 30 minuuttia. Paneelin kojelauta käyttää edelleen aiempaa entiteettijoukkoa. Tämä korjaus on käytettävissä Panel Assistantin versiosta 1.1 alkaen.

Jos kojelaudasta puuttuu jotain tai tiedot ovat vanhentuneet, käynnistä paneeli uudelleen. Avaa lukitus pyydettäessä. Korjausilmoitus poistuu, kun paneeli hyväksyy päivityksen.

<a id="entity-filter-analysis-unavailable"></a>

## Entiteettisuodattimen analyysi ei ole käytettävissä

Panel Assistant ei pystynyt lukemaan tai analysoimaan kojelautaa. Tarkista, että kojelauta avautuu Home Assistantissa. Jos tila ei muutu, tarkista kohdasta **Asetukset → Järjestelmä → Lokit**, onko Panel Assistantissa ilmennyt virheitä.

Tämä tila on käytettävissä Panel Assistantin versiosta 1.1 alkaen.

<a id="panel-storage-writes"></a>

## Paneelin tallennustilaan kirjoitetun tiedon määrä

Paneeli toimii edelleen. Se on viime aikoina kirjoittanut tallennusmuistiinsa niin paljon tietoa, että muisti saattaa kulua loppuun ennenaikaisesti. Korjauksessa näkyvät päivittäin kirjoitetun tiedon määrä ja tämän paneelin raja-arvo.

1. Asenna kaikki sovelluspäivitykset, joita Home Assistant tarjoaa tälle paneelille. Sovelluksen uudemmat versiot kirjoittavat vähemmän tietoa.
2. Poista käyttämättömät sovellukset paneelin Android-asetuksista. Säilytä Panel Assistant ja sen tiedot paneelissa.
3. Jos korjaus näkyy vielä viikon kuluttua, avaa se, valitse **Kysy kehittäjältä**, jätä **Automaattinen** valituksi ja valitse **Lähetä**.

Yksittäinen päivä, jolloin tietoa kirjoitetaan paljon esimerkiksi sovelluspäivityksen vuoksi, ei yleensä aiheuta tätä korjausta. Korjaus tulee näkyviin vasta, kun kirjoitusmäärän keskiarvo on suuri kolmen–seitsemän päivän ajalta. Se poistuu itsestään keskiarvon laskettua. Siihen voi kulua useita päiviä.

Jos haluat nähdä nopeammin, auttoiko muutos, tarkista paneelin laitesivulta **Tallennustilaan kirjoitettu päivässä**. Arvo kattaa viime vuorokauden.

Tämä korjaus on käytettävissä Panel Assistantin versiosta 1.1 alkaen.

<a id="home-screen-kept"></a>

## Aloitusnäyttö säilyi ennallaan

Tämän paneelin Android säilyttää oman käynnistyssovelluksensa aloitusnäyttönä. Panel Assistant on edelleen käynnissä ja käyttöönotto on valmis. Valitse **Ohita**.

<a id="root-access-lost"></a>

## Root-oikeudet menetetty

Käynnistä paneeli uudelleen, jotta saat root-oikeudet takaisin. Jos paneelissa ei ole näytön lukitusta, Home Assistant voi käynnistää sen uudelleen korjausilmoituksen kautta. Muussa tapauksessa käynnistä paneeli uudelleen käsin ja avaa lukitus.
