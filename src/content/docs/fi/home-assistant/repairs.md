---
title: Korjaukset
description: Mitä kukin Panel Assistantin korjausilmoitus tarkoittaa, miksi se tulee näkyviin ja miten ongelma ratkaistaan.
---

Avaa Home Assistantissa **Asetukset → Järjestelmä → Korjaukset** ja valitse Panel Assistantin ilmoitus. Sen ensimmäinen linkki avaa tarvittavan asetuksen tai palautusohjeen. Valitse **Lue lisää** ja katso ilmoituksen selitys alta.

Jos valitset Panel Assistant 1.1:ssä korjausilmoituksessa **Lähetä** ja sivu jää auki virheilmoituksen kanssa, voit valita samalla sivulla **Yritä uudelleen**, **Lähetä kehittäjälle** tai **Tukiraportti**.

Säilytä tallennettu tukiraportti, kun selvität epäonnistunutta asennusta tai päivitystä. **Poista virhe** (**Clear error**) poistaa raportin eikä muuta paneelia.

Valitse korjausilmoituksen **Yritä uudelleen** (**Try again**) vasta, kun olet tarkistanut sen raportin ja paneelin. Toiminto tarkistaa, voiko yritystä jatkaa. Älä aloita uutta automaattista asennusta, poista sovellusta tai nollaa paneelia, jos et tiedä, mitä paneelille on asennettu. Katso [asennuksen palautusohje](/fi/manage/troubleshooting/#a-network-install-stopped-partway) ja [tukiraportit](/fi/home-assistant/support-report/).

<a id="find-your-repair"></a>

## Etsi korjausilmoitus

- [Poista Panel Assistant paneelista &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Paneelisovellus on liian vanha](#panel-app-too-old)
- [Paneelissa on yhä vanha sovellus](#old-app-needs-090)
- [Paneelin käyttöoikeudet](#panel-permissions)
- [Viimeistele käyttöönotto](#finish-setting-up)
- [Paneelin lähitunnistuksen käyttöönotto](#panel-proximity-setup)
- [Kojelauta on suodattamaton](#dashboard-unfiltered)
- [Puheavustajan mikrofoni tallentaa vain hiljaisuutta](#voice-microphone-silent)
- [Puheavustajan mikrofoni ei vastaanota ääntä](#voice-microphone-no-audio)
- [Puheavustajan mikrofoni ei vastaanota ääntä, lisätiedot](#voice-microphone-no-audio-detail)
- [Paneelin oma herätesana säilytettiin](#wake-word-kept)
- [Paneeli torjui herätesanan](#wake-word-refused)
- [Äänenvoimakkuuden numeroentiteetti poistettiin](#volume-number-removed)
- [Uudelleenkäynnistys vaaditaan](#restart-required)
- [Paneelin käyttäjätili ei täsmää](#panel-user-mismatch)
- [Päivitysreittiä ei ole](#no-update-route)
- [Paneelien tunnisteet ovat yhdistyneet](#merged-panel-identity)
- [Asennus epäonnistui](#installer-failure)
- [Asennus epäonnistui, valtuutus ei onnistunut](#installer-failure-authorization-failed)
- [Asennus epäonnistui, esitarkistus hylkäsi paneelin](#installer-failure-preflight-rejected)
- [Asennus epäonnistui, asennuspaketti hylättiin](#installer-failure-artifact-rejected)
- [Asennus epäonnistui, siirto epäonnistui](#installer-failure-transport-failed)
- [Asennus epäonnistui, asennus ei onnistunut](#installer-failure-install-failed)
- [Asennus epäonnistui, sovellus ei käynnistynyt](#installer-failure-launch-failed)
- [Asennus epäonnistui, toimintatilan tarkistus ei onnistunut](#installer-failure-health-check-failed)
- [Asennus epäonnistui, paneelin muutoksista ei ole varmuutta](#installer-failure-ambiguous-mutation)
- [Asennus epäonnistui, paneeli on tarkistettava](#installer-failure-verification-required)
- [Asennus epäonnistui, päivitys](#installer-failure-update)
- [Asennus epäonnistui, uusi yritys on keskeytetty](#installer-failure-retry-hold)
- [Paneelin osoitetta ei tavoiteta](#panel-address-unreachable)
- [Paneelin osoitetta ei ole vahvistettu](#panel-address-unverified)
- [Paneelin tunniste ei täsmää](#panel-identity-mismatch)
- [Paneelin laitelinkki on yhteinen](#panel-link-shared)
- [Paneelin tunnisteen vahvistaminen](#panel-identity-confirmation)
- [Asennus epäonnistui, ADB-valtuutus](#installer-failure-adb-authorization)
- [Päivityksen ADB-valtuutus](#adb-update-authorization)
- [Home Assistantin varmenne](#home-assistant-certificate)
- [Paneelissa on vähän tallennustilaa](#panel-storage-low)
- [Toinen Home Assistant](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Poista Panel Assistant paneelista &lt;panel&gt;

**Mitä tämä tarkoittaa?** Joku valitsi paneelin laitesivulla **Poista tästä paneelista** (**Remove from this panel**). Painike luo odottavan pyynnön ja jättää paneelin ennalleen.

**Miksi näin käy?** Panel Assistant pyytää vahvistusta ennen kuin se alkaa palauttaa aloitusnäytön hallintaa ja yrittää poistaa ha-paneld-sovelluksen. Jos poistaminen onnistuu, myös paneeli poistetaan Home Assistantista.

**Miten korjaan ongelman?** Peru pyyntö valitsemalla korjausilmoituksen valikosta **Säilytä Panel Assistant** (**Keep Panel Assistant**). Jos haluat jatkaa, valitse **Poista Panel Assistant** (**Remove Panel Assistant**), lue [mitä poistaminen tekee ja miten sovellus asennetaan uudelleen](/fi/manage/removal-risks/) ja valitse **Lähetä**. Jos korjausilmoitus pyytää sallimaan Home Assistantin paneelissa, noudata ohjeita ja vahvista poistaminen uudelleen, kun vahvistuslomake palaa näkyviin.

<a id="panel-app-too-old"></a>

## Paneelisovellus on liian vanha

**Mitä tämä tarkoittaa?** Home Assistant ei näe paneelia eikä voi ohjata sitä nykyisen yhteysprotokollan kautta.

**Miksi näin käy?** Paneelisovellus ei ilmoita tuettua yhteysprotokollaa, tai sen ilmoittama protokollaversioiden alue ei kohtaa tämän Panel Assistantin tukemaa aluetta.

**Miten korjaan ongelman?** Avaa Home Assistantin päivitykset ja asenna paneelille yhteensopiva sovelluspäivitys, jos sellainen on tarjolla. Odota, että paneeli muodostaa yhteyden uudelleen. Jos päivitystä ei tarjota, noudata päivityksen palautusohjetta. Älä palaa vanhempaan versioon selvittämättä yhteensopivuutta.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Paneelissa on yhä vanha sovellus

**Mitä tämä tarkoittaa?** Paneelissa on yhä vanha ha-paneld-sovellus. Nykyinen Panel Assistant ei voi siirtää sitä automaattisesti uuteen sovellukseen.

**Miksi näin käy?** Automaattinen siirto vanhasta ha-paneld-sovelluksesta poistettiin versiossa 1.0.

**Miten korjaan ongelman?** Korvaa vanha sovellus nykyisellä Panel Assistantilla. Tämä luo Home Assistantiin uuden laitteen, jonka historia alkaa alusta. Tarkista vanhoja entiteettejä käyttävät automaatiot.

1. Avaa vanhan sovelluksen verkkokäyttöliittymän **Install**-sivu ja valitse **Export settings**. Tallenna tiedosto ennen sovelluksen poistamista. Vienti jättää oletuksena salasanat ja tunnukset pois, joten ota talteen uudelleen tarvittavat kirjautumistiedot.
2. Jos vaimensit valmistajan sovelluksia vanhalla sovelluksella, valitse sen **Install**-sivulta **Restore the home screen** ennen sovelluksen poistamista. Pidä verkko-ADB käytössä portissa **5555**, jotta Panel Assistant voi asentaa uuden sovelluksen.
3. Yhdistä paneeliin ADB:llä ja poista ainoastaan vanha sovellus:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Korvaa `PANEL_IP` paneelin osoitteella. Älä nollaa paneelia.

4. Poista paneelin aikaisempi merkintä Home Assistantin Panel Assistantista, jos merkintä on olemassa. Asenna nykyinen sovellus [lisäämällä paneeli](/fi/install/installing-ha-paneld/) nykyisessä Panel Assistantissa. Viimeistele asetukset linkitetyllä paneelin käyttöönottosivulla, myös nimi, Home Assistantin osoite, kirjautuminen ja kojelauta. Palaa sitten Home Assistantiin ja valitse **Lähetä**.
5. Avaa uuden sovelluksen verkkokäyttöliittymän **Asenna**-sivu, valitse **Tuo asetukset…** ja valitse vientitiedostosi. Tarkista luettelo muutoksista ennen niiden käyttöönottoa. MQTT-asetuksia ei siirretä. Vanhan sovelluksen oletusarvoilla tallennetut asetukset voivat korvata uuden sovelluksen oletusarvot, joten tarkista sen jälkeen puheavustaja ja entiteettisuodatin **Määritä**-sivulta.
6. Avaa tuonnin jälkeen **Määritä → Home Assistant -yhteys**. Kirjaudu uudelleen valitsemalla **Yhdistä uudelleen** kohdasta **Selaimessa kirjautuminen**. Tuonti voi tyhjentää osan kirjautumistiedoista ja aiheuttaa **Sisäinen hahmonnin: Home Assistant hylkäsi kirjautumisen** (**Home Assistant sign-in rejected**) -ilmoituksen, kun tunnus seuraavan kerran uusitaan. Varmista, että kojelauta latautuu ja paneeli muodostaa yhteyden Home Assistantiin. Tarkista sitten asetukset ja automaatiot.

<a id="panel-permissions"></a>

## Paneelin käyttöoikeudet

**Mitä tämä tarkoittaa?** Jotkin paneelin toiminnot eivät toimi, koska Android ei ole myöntänyt niiden käyttöoikeuksia. Kojelauta pysyy käytettävissä.

**Miksi näin käy?** Vanhasta asennuksesta tai Androidin oikeuksien muuttamisen jälkeen voi puuttua tarvittava käyttöoikeus. Kameran käyttöoikeus tarvitaan, kun kamera on käytössä, ja mikrofonin käyttöoikeus, kun kamera tai puhetoiminnot ovat käytössä. Jos toiminnon tilaa ei tunneta, varoitus näkyy, kunnes tila voidaan tarkistaa.

**Miten korjaan ongelman?** Avaa itse paneelissa Androidin **Asetukset → Sovellukset → Panel Assistant**. Salli kamera, mikrofoni ja ilmoitukset, jos ne näkyvät luettelossa. Salli sovellusten erityiskäyttöoikeuksissa järjestelmäasetusten muuttaminen ja näyttäminen muiden sovellusten päällä. Ota sitten Panel Assistant käyttöön esteettömyysasetuksissa. Jos navigoinnin asetuksena on **Näytä pyyhkäisemällä** tai **Aina näkyvissä** eikä oikeutta näyttää muiden sovellusten päällä ole, avaa oikeus pyyhkäisemällä kojelaudan alareunasta ylöspäin, salli se, palaa kojelaudalle ja pyyhkäise uudelleen. Palaa korjausilmoitukseen ja valitse **Lähetä**. Home Assistantin on tarkistettava jokainen tarvittava oikeus uudelleen. Ilmoitus ei poistu pelkällä sovelluspäivityksellä tai jos oikeuksia ei pystytä lukemaan.

<a id="finish-setting-up"></a>

## Viimeistele käyttöönotto

**Mitä tämä tarkoittaa?** Asennus tai päivitys jätti käyttöönoton viimeisen vaiheen kesken. Vaihe ottaa käyttöön paneelimallin asetukset ja asettaa Panel Assistantin aloitusnäytöksi, jos sitä on pyydetty. Se voi myös antaa paneelisovellukselle laitteen järjestelmänvalvojan oikeudet näytön lukitsemista varten.

**Miksi näin käy?** Panel Assistant tarvitsee oikealta paneelilta tuoreen vastauksen, paneelin oman käyttöönoton pitää olla valmis ja yhteyden on sallittava vaiheen viimeistely. Ilmoitus poistuu, kun käyttöönoton tarkistukset on läpäisty ja paneeli vahvistaa, ettei sen aloitusnäyttöpyyntö enää odota käsittelyä. Jos käyttöönotossa pyydetään laitteen järjestelmänvalvojan oikeuksia, Androidin on vahvistettava ne. Jos lähettämisen jälkeen näkyy **Tarkistuksen tulos** (**What the check found**), kohdassa kerrotaan, mikä tarkistus pysäytti yrityksen.

**Miten korjaan ongelman?** Varmista, että paneeli on päällä ja yhteydessä. Suorita tarvittaessa sen ohjattu käyttöönotto loppuun ja odota, että paneelilla käynnissä oleva asennus tai päivitys valmistuu. Avaa korjausilmoitus, valitse **Viimeistele käyttöönotto nyt** (**Finish the setup now**), jos valinta näkyy, ja valitse **Lähetä**. Hyväksy Home Assistant paneelissa, jos hyväksyntää pyydetään. Jos tarkistus epäonnistuu edelleen, korjaa ilmoitettu syy ennen uutta yritystä.

Jos korjausilmoitus tarjoaa vaihtoehdon **Älä kysy uudelleen** (**Stop asking**), voit poistaa ilmoituksen ja jättää paneelin ennalleen valitsemalla sen. Kun aloitat kyseiselle paneelille seuraavan asennuksen tai päivityksen, käyttöönottovaihe suoritetaan uudelleen. Panel Assistant 1.0.4 näyttää suoraan **Lähetä**-painikkeen ja ilmoittaa yleisestä virheestä, jos paneeli ei ole vielä valmis.

<a id="panel-proximity-setup"></a>

## Paneelin lähitunnistuksen käyttöönotto

**Mitä tämä tarkoittaa?** Paneeli ei voi herätä käden heilautuksesta ennen lähestymisanturin käyttöönottoa. Lähitunnistus on valinnainen. Näyttö herää aina kosketuksesta, ja lähitunnistusta tarvitsee vain **Herätä heilauttamalla kättä** -toiminto.

**Miksi näin käy?** **Herätä heilauttamalla kättä** on käytössä, mutta paneelin lähestymisanturille ei ole tallennettu kalibrointia. Kalibrointi mittaa anturin toimintaa asennuspaikassa ja edellyttää, että joku on paneelin edessä.

**Miten korjaan ongelman?** Jos haluat herättää näytön käden heilautuksella, avaa paneelin **Määritä**-sivun kohta **Läsnäolotunnistus ja herätys** ja valitse **Määritä lähestymisanturi paneelissa**. Noudata paneelin ohjeita. Kalibrointi kestää noin minuutin. Voit myös käynnistää toiminnon paneelin kojelaudan valinnalla **Avaa lähitunnistuksen käyttöönotto**. Korjausilmoitus poistuu, kun paneeli ilmoittaa tallennetusta kalibroinnista. Jos et halua herättää paneelia heilauttamalla tai käyttöönotto ei onnistu paneelillasi, poista **Herätä heilauttamalla kättä** käytöstä tai valitse korjausilmoituksesta **Sivuta**.

<a id="dashboard-unfiltered"></a>

## Kojelauta on suodattamaton

**Mitä tämä tarkoittaa?** Paneelin kojelauta saa käyttöönsä kaikki Home Assistantin entiteetit pelkästään kojelaudan tarvitsemien entiteettien sijaan.

**Miksi näin käy?** Kun paneeli selvittää kojelaudan käyttämiä entiteettejä, näytöllä kerrotaan, mitä paneeli odottaa. Jos odotus kestää yli 90 sekuntia, paneeli avaa kojelaudan suodattamattomana, jotta voit käyttää sitä. Lyhyestä suodattamattomasta jaksosta tulee vain varoitus Home Assistantin lokiin. Korjausilmoitus tulee näkyviin, jos kojelauta on yhä suodattamaton 30 minuutin kuluttua. Yleisiä syitä ovat analyysi, johon Home Assistant ei vastannut, Home Assistantin hylkäämä kirjautuminen, päätöstäsi odottavat kojelaudan säännöt ja suodatukseen liian vanha selainmoottori. Paneeli jatkaa yritystä taustalla.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantin sivupalkista ja valitse **Entiteetit**, niin näet, mitä paneeli odottaa. Tee siellä pyydetty päätös merkityistä säännöistä tai kirjaudu uudelleen **Määritä**-sivulta, jos Home Assistant hylkäsi kirjautumisen. Jos Panel Assistant tarjoaa paneeliin uudemman selainmoottorin, asenna se. Paneeli palaa automaattisesti suodatettuun kojelautaan ja korjausilmoitus poistuu.

<a id="voice-microphone-silent"></a>

## Puheavustajan mikrofoni tallentaa vain hiljaisuutta

**Mitä tämä tarkoittaa?** Paneeli ei kuuntele herätesanaa, koska mikrofonin tarkistus tallensi pelkkää hiljaisuutta.

**Miksi näin käy?** Tarkistuksessa havaittiin vain hiljaisuutta tai muuttumaton taustakohinan taso.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantin sivupalkista ja valitse **Määritä → Puheavustaja**. Poista puheavustaja käytöstä ja ota se uudelleen käyttöön, jotta tarkistus suoritetaan uudelleen. Jos tarkistus epäonnistuu yhä, vaihda **Äänilähde** samassa puheavustajan kortissa. Asetuksen suora linkki näyttää lisäasetuksen. Onnistunut tarkistus poistaa ilmoituksen. Ilmoitus poistuu myös, jos poistat puhetoiminnot käytöstä, koska silloin kuuntelua ei enää pyydetä.

<a id="voice-microphone-no-audio"></a>

## Puheavustajan mikrofoni ei vastaanota ääntä

**Mitä tämä tarkoittaa?** Paneeli ei kuuntele herätesanaa, koska mikrofonin tarkistus ei saanut ääntä.

**Miksi näin käy?** Androidin äänentallennus ei toimittanut ääntä eikä ilmoittanut tarkempaa virhettä.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantin sivupalkista ja valitse **Määritä → Puheavustaja**. Poista puheavustaja käytöstä ja ota se uudelleen käyttöön, jotta tarkistus suoritetaan uudelleen. Jos tarkistus epäonnistuu yhä, vaihda **Äänilähde** samassa puheavustajan kortissa. Asetuksen suora linkki näyttää lisäasetuksen. Onnistunut tarkistus poistaa ilmoituksen. Ilmoitus poistuu myös, jos poistat puhetoiminnot käytöstä, koska silloin kuuntelua ei enää pyydetä.

<a id="voice-microphone-no-audio-detail"></a>

## Puheavustajan mikrofoni ei vastaanota ääntä, lisätiedot

**Mitä tämä tarkoittaa?** Paneeli ei kuuntele herätesanaa, koska mikrofonin tarkistus ei saanut ääntä.

**Miksi näin käy?** Androidin äänentallennus ei palauttanut ääntä. Paneelin ilmoittamat lisätiedot selittävät tallennusvirheen.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantin sivupalkista ja valitse **Määritä → Puheavustaja**. Poista puheavustaja käytöstä ja ota se uudelleen käyttöön, jotta tarkistus suoritetaan uudelleen. Jos tarkistus epäonnistuu yhä, vaihda **Äänilähde** samassa puheavustajan kortissa. Asetuksen suora linkki näyttää lisäasetuksen. Onnistunut tarkistus poistaa ilmoituksen. Ilmoitus poistuu myös, jos poistat puhetoiminnot käytöstä, koska silloin kuuntelua ei enää pyydetä.

<a id="wake-word-kept"></a>

## Paneelin oma herätesana säilytettiin

**Mitä tämä tarkoittaa?** Paneeli säilytti oman mallinsa jaetun herätesanan tunnisteella, joten se ei käytä jaettua mallia.

**Miksi näin käy?** Asennetun mallin SHA-256-tarkiste poikkeaa jaetusta mallista eikä asennettu malli ole aiemmin jaettu kopio. Panel Assistant säilyttää erikseen tuodun mallin eikä korvaa sitä.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantissa ja valitse **Määritä → Herätesanat**. Jos haluat käyttää jaettua mallia siinä paneelissa, tuo sitä vastaava .json-manifesti ja .tflite-malli paneeliin. Jos nykyisen mallin käyttö on tarkoituksellista, voit jättää sen ennalleen. Automaattinen jakaminen ei koskaan korvaa sitä. Tuonnissa sivupalkin kautta tuodusta mallista tulee myös jaettu kopio. Jakaminen ei aktivoi herätesanoja.

Tuonti sivupalkin kautta korvaa jaetun kopion ja saattaa päivittää muita paneeleita. Katso [mukautetut herätesanat](/fi/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Paneeli torjui herätesanan

**Mitä tämä tarkoittaa?** Jaettua herätesanaa ei asennettu tähän paneeliin. Muut asennetut herätesanat pysyvät käytettävissä.

**Miksi näin käy?** Paneeli torjui tuodun mallin ja ilmoitti syyn. Mallin manifesti voi olla virheellinen, malli voi ylittää raja-arvot tai epäonnistua herätesanamoottorin tarkistuksessa tai tallennuksessa. Yhden paneelin hyväksymä malli voi tulla torjutuksi toisessa.

**Miten korjaan ongelman?** Avaa paneeli Panel Assistantissa ja valitse **Määritä → Herätesanat**. Korjaa microWakeWord-malli tai kouluta se uudelleen ilmoitetun syyn perusteella. Tuo sitten sitä vastaava .json-manifesti ja .tflite-tiedosto. Tuonti näyttää paneelin vastauksen ja säilyttää viimeisen toimivan mallin torjunnan yhteydessä. Jakaminen ei aktivoi herätesanaa. Jos haluat paneelin kuuntelevan herätesanaa, valitse se. Vanhemman sovelluksen tukemattomat komennot ja yhteyden aikakatkaisut näkyvät varoituksina eivätkä aiheuta tätä korjausilmoitusta.

Tuonti sivupalkin kautta korvaa jaetun kopion ja saattaa päivittää muita paneeleita. Katso [mukautetut herätesanat](/fi/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Äänenvoimakkuuden numeroentiteetti poistettiin

**Mitä tämä tarkoittaa?** Automaatiot tai komentosarjat käyttävät yhä erillistä äänenvoimakkuuden numeroentiteettiä, joka poistettiin nyt mediasoittimen sisältävältä paneelilta. Niiden toiminnot pitää päivittää.

**Miksi näin käy?** Paneelin mediasoitin vastaa nyt äänenvoimakkuudesta. Home Assistantin käynnistyttyä Panel Assistant poistaa vain kyseisen paneelin vanhan äänenvoimakkuuden numeroentiteetin ja luettelee sitä edelleen käyttävät automaatiot ja komentosarjat.

**Miten korjaan ongelman?** Avaa Automaatiot tai Komentosarjat ja etsi ilmoituksessa mainitut automaatiot tai komentosarjat. Korvaa poistettuun numeroentiteettiin kohdistuvat number.set_value-toiminnot paneelin mediasoittimeen kohdistuvilla media_player.volume_set-toiminnoilla. Aseta volume_level-arvo välille 0–1, esimerkiksi 0.5 vastaa arvoa 50 %. Päivitä muut viittaukset käyttötarkoituksen mukaan. Tallenna, tarkista automaation tai komentosarjan toiminta ja ohita sitten ilmoitus. Panel Assistant ei muuta niitä automaattisesti.

<a id="restart-required"></a>

## Uudelleenkäynnistys vaaditaan

**Mitä tämä tarkoittaa?** Home Assistant käyttää yhä Panel Assistantin edellistä versiota.

**Miksi näin käy?** Asennettu integraatioversio tai koontiversio poikkeaa Home Assistantin jo lataamasta koodista.

**Miten korjaan ongelman?** Avaa korjausilmoitus ja tarkista asennettu ja käytössä oleva versio. Kun voit käynnistää Home Assistantin uudelleen ja ladata asennetun version, valitse **Lähetä**.

<a id="panel-user-mismatch"></a>

## Paneelin käyttäjätili ei täsmää

**Mitä tämä tarkoittaa?** Paneelin käyttäjätilipyyntö odottaa vahvistustasi.

**Miksi näin käy?** Home Assistantiin kirjautunut käyttäjä pyysi yhteyttä tämän paneelin nimissä. Ensimmäinen tilin liittäminen ja tallennetun tilin vaihtaminen edellyttävät hyväksyntääsi.

**Miten korjaan ongelman?** Avaa korjausilmoitus ja vertaa siinä mainittuja paneelia ja käyttäjää tiliin, jonka otit tarkoituksella käyttöön. Valitse **Lähetä** vain, jos tunnistat pyynnön. Jos paneelilla on jo toinen tili, muutoksen vahvistamisen jälkeen paneeli ei enää hyväksy vanhaa tiliä. Jos et odottanut pyyntöä, sulje ikkuna ja ohita ilmoitus. Kuka tahansa kirjautunut käyttäjä voi pyytää yhteyttä paneelina.

<a id="no-update-route"></a>

## Päivitysreittiä ei ole

**Mitä tämä tarkoittaa?** Panel Assistant ei voi asentaa sovelluspäivityksiä. Paneeli jää nykyiseen sovellusversioon, ja muut toiminnot jatkavat toimintaansa.

**Miksi näin käy?** Paneelille ei ole enää toimivaa päivitysreittiä. Tämä voi seurata laiteohjelmiston muuttamisesta tai paneelin nollaamisesta.

**Miten korjaan ongelman?** Noudata [sellaisen paneelin ohjetta, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Palautus riippuu mallista ja laiteohjelmistosta. Palauta virheenkorjausyhteys tai yhdistä paneeli uudelleen USB:llä vain, jos ohje niin neuvoo. Ilmoitus poistuu, kun Home Assistantilla on toimiva päivitysreitti.

<a id="merged-panel-identity"></a>

## Paneelien tunnisteet ovat yhdistyneet

**Mitä tämä tarkoittaa?** Useampi merkintä käyttää samaa tunnistetta, joten paneelia ei voi kohdistaa turvallisesti oikeaan merkintään.

**Miksi näin käy?** Monistetut tai aiemmin jaetut tunnisteet tekevät istunnon kohteesta epäselvän. Integraatio ei valitse paneelia.

**Miten korjaan ongelman?** Päivitä sovellus jokaisessa ongelmasta kärsivässä fyysisessä paneelissa, jotta kukin ilmoittaa oman tunnisteensa. Poista sitten yhdistetty laite Home Assistantista ja anna paneelien rekisteröityä uudelleen. Tarkista aiemman version käytöstä poistamat entiteetit, sillä niitä ei palauteta automaattisesti.

<a id="installer-failure"></a>

## Asennus epäonnistui

**Mitä tämä tarkoittaa?** Asennus tai päivitys jäi kesken.

**Miksi näin käy?** Virhe ei vastaa mitään tarkempaa korjausilmoituksen syytä.

**Miten korjaan ongelman?** Avaa ilmoituksen **Tukiraportti** (**Support report**), katso mitä tapahtui ja valitse **Yritä uudelleen**, kun ilmoitettu syy on korjattu.

<a id="installer-failure-authorization-failed"></a>

## Asennus epäonnistui, valtuutus ei onnistunut

**Mitä tämä tarkoittaa?** Asennus ei saanut yhteyttä paneelin Android-järjestelmään.

**Miksi näin käy?** Paneeli ei hyväksynyt Home Assistantin ADB-yhteyttä.

**Miten korjaan ongelman?** Tarkista paneelin virheenkorjaus ja hyväksyntäpyyntö paneelin valmisteluohjeen (**Prepare a panel**) mukaan. Valitse sitten korjausilmoituksesta **Yritä uudelleen**.

<a id="installer-failure-preflight-rejected"></a>

## Asennus epäonnistui, esitarkistus hylkäsi paneelin

**Mitä tämä tarkoittaa?** Pyydettyä sovellusta ei asennettu.

**Miksi näin käy?** Asennusohjelman tarkistukset hylkäsivät paneelin ennen asennusta.

**Miten korjaan ongelman?** Avaa **Tukiraportti** ja korjaa siinä ilmoitetun tarkistuksen syy. Valitse sitten **Yritä uudelleen**, jos paneeli ja valittu julkaisu vastaavat edelleen aiottuja.

<a id="installer-failure-artifact-rejected"></a>

## Asennus epäonnistui, asennuspaketti hylättiin

**Mitä tämä tarkoittaa?** Pyydettyä sovellusta ei asennettu.

**Miksi näin käy?** Julkaisun aitoutta ei voitu vahvistaa tai sen paikallisen valmistelun tarkistus epäonnistui. Valmisteluun käytetty polku voi esimerkiksi olla turvaton tai jo käytössä.

**Miten korjaan ongelman?** Avaa **Tukiraportti** ja selvitä, mikä julkaisu tai valmistelutarkistus hylättiin. Yritä uudelleen korjausilmoituksen kautta, kun syy on korjattu.

<a id="installer-failure-transport-failed"></a>

## Asennus epäonnistui, siirto epäonnistui

**Mitä tämä tarkoittaa?** Home Assistant ei saanut sovelluksen siirtoa tai asennusta valmiiksi.

**Miksi näin käy?** Siirtoreitin toiminto epäonnistui. Syynä voi olla yhteysongelma tai siirto- tai asennustoiminnon hylkääminen.

**Miten korjaan ongelman?** Palauta paneelin yhteys ja valitse korjausilmoituksesta **Yritä uudelleen**, jotta Panel Assistant tarkistaa paneelin nykyisen tilan ennen jatkamista.

<a id="installer-failure-install-failed"></a>

## Asennus epäonnistui, asennus ei onnistunut

**Mitä tämä tarkoittaa?** Android hylkäsi pyydetyn asennuksen.

**Miksi näin käy?** Paketin asennus paneelille epäonnistui. Tulos on tukiraportissa.

**Miten korjaan ongelman?** Lue tukiraportti, korjaa ilmoitettu Android-virhe ja valitse korjausilmoituksesta **Yritä uudelleen**.

<a id="installer-failure-launch-failed"></a>

## Asennus epäonnistui, sovellus ei käynnistynyt

**Mitä tämä tarkoittaa?** Sovellus on asennettu, mutta se ei käynnistynyt.

**Miksi näin käy?** Asennusohjelma ei saanut Panel Assistantia käynnistettyä asennuksen jälkeen.

**Miten korjaan ongelman?** Avaa Panel Assistant paneelin sovellusluettelosta ja valitse korjausilmoituksesta **Yritä uudelleen**, jotta yritys tarkistetaan ja viimeistellään. Jos sovellus ei avaudu, katso ohjeita sen tukiraportista.

<a id="installer-failure-health-check-failed"></a>

## Asennus epäonnistui, toimintatilan tarkistus ei onnistunut

**Mitä tämä tarkoittaa?** Sovellus käynnistyi, mutta sen toimintaa ei ole vahvistettu.

**Miksi näin käy?** Asennusohjelma ei saanut vaadittua vastausta, joka osoittaisi sovelluksen toimivan.

**Miten korjaan ongelman?** Tarkista sovellus paneelissa ja valitse korjausilmoituksesta **Yritä uudelleen**, jotta tila tarkistetaan. Jos sovellus ei vieläkään toimi, katso ohjeita tukiraportista.

<a id="installer-failure-ambiguous-mutation"></a>

## Asennus epäonnistui, paneelin muutoksista ei ole varmuutta

**Mitä tämä tarkoittaa?** Panel Assistant ei tiedä, muuttiko epäonnistunut yritys paneelia.

**Miksi näin käy?** Asennuksen tulos ei osoittanut, mihin tilaan sovelluspaketti paneelissa jäi.

**Miten korjaan ongelman?** Tarkista, mitä fyysisellä paneelilla on, ja avaa korjausilmoituksen tukiraportti. Käytä ilmoituksen tarkistukset sisältävää **Yritä uudelleen** -toimintoa vasta, kun olet varmistanut ilmoitetun tilan. Älä poista sovellusta, tyhjennä sen tietoja tai nollaa paneelia ilmoituksen poistamiseksi.

<a id="installer-failure-verification-required"></a>

## Asennus epäonnistui, paneeli on tarkistettava

**Mitä tämä tarkoittaa?** Uutta asennusta ei aloiteta ennen kuin paneeli voidaan tarkistaa.

**Miksi näin käy?** Aiempi yritys on tarkistettava ennen seuraavaa asennusta.

**Miten korjaan ongelman?** Tarkista paneeli ja sen tukiraportti. Valitse sitten korjausilmoituksesta **Yritä uudelleen**, jotta paneelin tila tarkistetaan uudelleen. Älä poista sovellusta, tyhjennä sen tietoja tai nollaa paneelia ilmoituksen poistamiseksi.

<a id="installer-failure-update"></a>

## Asennus epäonnistui, päivitys

**Mitä tämä tarkoittaa?** Home Assistant ei pystynyt vahvistamaan päivityksen valmistumista. Paneelisovellus voi jo olla asennettuna samalla, kun sen selainmoottorin päivitys on kesken.

**Miksi näin käy?** Sovelluksen tai selainmoottorin päivitys epäonnistui tai sen onnistumista ei pystytty vahvistamaan. Korjausilmoitus säilyttää koko yrityksen kattavan raportin.

**Miten korjaan ongelman?** Lue tukiraportti ja palauta siinä mainittu yhteys tai täytä ilmoitettu asennuksen edellytys. Valitse sitten **Yritä uudelleen**. Jos vain selainmoottorin päivitys on kesken ja Panel Assistant varmistaa, että pyydetty sovellusversio on jo asennettu, se jatkaa selainmoottorin päivitystä asentamatta sovellusta uudelleen. Jos **Salli päivitykset** näkyy, käytä sitä ja hyväksy ensin Home Assistant paneelissa. Jos selainmoottoria ei voi päivittää, katso [WebView-ohje](/fi/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Asennus epäonnistui, uusi yritys on keskeytetty

**Mitä tämä tarkoittaa?** Uusi yritys on keskeytetty, eikä se ole saanut lupaa jatkua.

**Miksi näin käy?** Turvatarkistus tai odottamaton virhe uudella yrityksellä pysäytti sen. Tallennettu raportti kertoo, mitä havaittiin. Keskeytys ei anna lupaa asentaa uudelleen.

**Miten korjaan ongelman?** Lue uuden yrityksen virheilmoitus ja tukiraportti, tarkista, että paneeli ja julkaisu vastaavat edelleen aiottuja, ja valitse **Yritä uudelleen**, kun syy on korjattu. **Poista virhe** -toiminto poistaa ainoastaan korjausilmoituksen ja tallennetun raportin.

<a id="panel-address-unreachable"></a>

## Paneelin osoitetta ei tavoiteta

**Mitä tämä tarkoittaa?** Ohjaus toimii aktiivisen yhteyden kautta, mutta HTTP-toiminnoilta puuttuu tarkistettu ja tavoitettava osoite.

**Miksi näin käy?** Tallennettu osoite ei enää vastaa. Automaattinen palautus ei löytänyt sopivaa osoitetta tai ei voinut vahvistaa sitä.

**Miten korjaan ongelman?** Palauta paneelin verkko- tai HTTP-yhteys tai lisää sama paneeli sen nykyisessä osoitteessa. Älä ohita tunnisteen tarkistusta.

<a id="panel-address-unverified"></a>

## Paneelin osoitetta ei ole vahvistettu

**Mitä tämä tarkoittaa?** Ohjaus toimii aktiivisen yhteyden kautta, mutta HTTP-toiminnoilta puuttuu tarkistettu ja tavoitettava osoite.

**Miksi näin käy?** Tallennettu osoite ei enää vastaa. Automaattinen palautus ei löytänyt sopivaa osoitetta tai ei voinut vahvistaa sitä.

**Miten korjaan ongelman?** Palauta paneelin verkko- tai HTTP-yhteys tai lisää sama paneeli sen nykyisessä osoitteessa. Älä ohita tunnisteen tarkistusta.

<a id="panel-identity-mismatch"></a>

## Paneelin tunniste ei täsmää

**Mitä tämä tarkoittaa?** Paneelin tilaa ja ohjausta ei voi käyttää osoitteesta, josta vastataan eri tunnisteella.

**Miksi näin käy?** Osoitteessa vastaa nyt toinen asennus tai tallennettuja tunnistetietoja ei voi turvallisesti yhdistää.

**Miten korjaan ongelman?** Tarkista fyysinen paneeli ja osoite. Jos paneeli on siirtynyt toiseen osoitteeseen, lisää uudelleen paneeli, jonka tunnet. Älä koskaan hyväksy eri tunnistetta sillä perusteella, että se käyttää vanhaa osoitetta.

<a id="panel-link-shared"></a>

## Paneelin laitelinkki on yhteinen

**Mitä tämä tarkoittaa?** Uudelleenasennettua paneelia ei voi turvallisesti liittää yhteen aikaisemmista määrityksistä.

**Miksi näin käy?** Useampaan merkintään on tallennettu sama vanha laitelinkki. Osoitteen tavoitettavuus ei aiheuta ongelmaa.

**Miten korjaan ongelman?** Säilytä muut toimivat paneelit. Poista ainoastaan käyttämättömät merkinnät tai lisää uudelleenasennettu paneeli erikseen.

<a id="panel-identity-confirmation"></a>

## Paneelin tunnisteen vahvistaminen

**Mitä tämä tarkoittaa?** Paneelit ovat ilmoittaneet uusia laitetunnisteita. Aiemmat paneelimääritykset odottavat vahvistustasi.

**Miksi näin käy?** Panel Assistant ei pystynyt automaattisesti varmistamaan, että kukin uusi tunniste kuuluu aikaisempaan määritykseensä.

**Miten korjaan ongelman?** Tarkista jokaisen luettelossa olevan paneelin nimi ja osoite. Valitse **Lähetä** vain, jos jokainen luettelon paneeli kuuluu aikaisempaan määritykseensä. Ikkunan avaaminen ei muuta mitään.

<a id="installer-failure-adb-authorization"></a>

## Asennus epäonnistui, ADB-valtuutus

**Mitä tämä tarkoittaa?** Epäonnistunutta päivitystä ei voi jatkaa ennen kuin paneeli hyväksyy Home Assistantin.

**Miksi näin käy?** ADB-yhteys tarvitsee vielä hyväksynnän. Epäonnistuneen päivityksen raportti pysyy käytettävissä.

**Miten korjaan ongelman?** Valitse korjausilmoituksesta **Salli päivitykset** ja sitten **Lähetä**. Rastita mainitussa paneelissa **Salli aina tältä tietokoneelta** ja napauta **Salli**. Palaa ilmoitukseen ja valitse epäonnistuneelle päivitykselle **Yritä uudelleen**.

<a id="adb-update-authorization"></a>

## Päivityksen ADB-valtuutus

**Mitä tämä tarkoittaa?** Home Assistant ei voi käyttää ADB:tä paneelin päivittämiseen ennen kuin paneeli sallii sen.

**Miksi näin käy?** Päivitysreitti vaatii yhteyden nimenomaisen hyväksymisen paneelissa.

**Miten korjaan ongelman?** Avaa korjausilmoitus ja valitse **Lähetä**. Rastita sitten mainitussa paneelissa **Salli aina tältä tietokoneelta** ja napauta **Salli**. Android voi kutsua Home Assistantia tietokoneeksi. Toiminto jatkuu hyväksymisen jälkeen.

<a id="home-assistant-certificate"></a>

## Home Assistantin varmenne

> Varmenteen palautus ja paikallinen HTTPS tulevat Panel Assistantin versiossa 1.1. Alla olevat ohjeet edellyttävät, että sekä paneelisovellus että Home Assistant -integraatio tukevat ominaisuuksia.

**Mitä tämä tarkoittaa?** Paneeli on kirjautunut sisään, mutta se ei pysty vahvistamaan käyttämänsä Home Assistant -osoitteen varmennetta. Kojelauta ja Home Assistantin ohjaustoiminnot voivat olla poissa käytöstä, kunnes paneeli muodostaa yhteyden uudelleen.

**Miten palautus toimii?** Kun Home Assistant tarjoaa itse HTTPS-yhteyden, Panel Assistant voi lähettää sen varmenteen jo valtuutetulla Android Debug Bridge (ADB) -yhteydellä. Hallittua verkko-ADB:tä tukeva paneeli voi avata sen uudelleen, kun Panel Assistant -yhteyttä ei ole ollut viiteen minuuttiin ja varmennevirhe jatkuu. Paneeli sulkee hallitun verkko-ADB:n uudelleen, kun yhteys palautuu.

**Miten korjaan ongelman?** Jos korjausilmoitus kertoo palautuksen olevan käynnissä, odota, että paneeli muodostaa yhteyden uudelleen. Muussa tapauksessa tarkista epäonnistunut yhteys paneelin **Lokit**-sivulta. Varmista, että paneelin URL-osoite osoittaa omaan Home Assistantiisi ja että varmenne on voimassa ja kattaa osoitteen. Jos varmenteen tarjoaa käänteinen välityspalvelin, määritä sille paneelin jo luottama varmenne tai käytä Home Assistant -osoitetta, jolla on luotettu varmenne. Korjausilmoitus poistuu, kun paneeli saa jälleen yhteyden.

<a id="local-https-for-new-panels"></a>

### Paikallinen HTTPS uusille paneeleille

Jos Home Assistant käyttää salaamatonta HTTP-yhteyttä, voit ottaa paneeleille käyttöön erillisen HTTPS-osoitteen. Lisää seuraava Home Assistantin `configuration.yaml`-tiedostoon. Jos tiedostossa on jo `panel_assistant`-lohko, lisää asetus siihen. Käynnistä sitten Home Assistant uudelleen.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant käyttää TCP-porttia 8124 Home Assistantin yksityisessä osoitteessa, jonka Panel Assistant tunnistaa. Home Assistant säilyttää nykyisen HTTP-porttinsa, ja nykyiset asiakasohjelmat ja määritetyt paneelit säilyttävät URL-osoitteensa. Yhteensopiva uusi paneeli voi saada HTTPS-osoitteen ja varmenteen käyttöönotossa. Viimeistele kirjautuminen paneelissa, jotta se voi käyttää toimitettua varmennetta.

<a id="panel-storage-low"></a>

## Paneelissa on vähän tallennustilaa

**Mitä tämä tarkoittaa?** Paneeli toimii edelleen, mutta seuraavalle sovelluspäivitykselle ei ehkä ole riittävästi tilaa. Versiosta 1.1.0-rc2 alkaen Panel Assistant lähettää päivityksen vain, jos se mahtuu paneeliin. Automaattiset päivitykset odottavat, kunnes tilaa on tarpeeksi.

**Miksi näin käy?** Asennus vaatii tilaa usealle sovelluksen kopiolle yhtä aikaa. Android varaa myös osan tilasta itselleen. Android 11:ssä vanhemmat versiot saattoivat jättää jokaisen päivityksen jälkeen vanhan kopion paneelin seuraavaan uudelleenkäynnistykseen asti. Versio 1.1.0-rc2 estää tämän, mutta sen asennuksesta voi jäädä vielä yksi kopio.

**Miten korjaan ongelman?** Käynnistä paneeli uudelleen ja avaa lukitus pyydettäessä. Jos korjausilmoitus näkyy vielä kymmenen minuutin kuluttua, poista käyttämättömät sovellukset paneelin Android-asetuksista. Säilytä Panel Assistant ja sen tiedot. Sovellustietojen tyhjentäminen poistaa asetukset ja pariliitoksen. Korjausilmoitus poistuu itsestään, kun tilaa on tarpeeksi.

<a id="another-home-assistant"></a>

## Toinen Home Assistant

**Mitä tämä tarkoittaa?** Paneelin lisääminen tänne ei muuta sen tallennettua palvelinta tai tiliä.

**Miksi näin käy?** Paneeliin tallennettu Home Assistant -osoite osoittaa muuhun palvelimeen kuin tähän.

**Miten korjaan ongelman?** Jos haluat paneelin yhdistävän tänne, avaa **Määritä**-sivu korjausilmoituksen linkistä, anna tämän Home Assistantin osoite ja tallenna. Yhdistä sitten uudelleen ja kirjaudu tilillä, jota paneelin kuuluu käyttää. Jos paneeli kuuluu toiselle palvelimelle, jätä sen asetukset ennalleen ja ohita ilmoitus. Jos sivupalkki ei saa paneeliin yhteyttä, avaa **Määritä** suoraan paneelin verkossa.

<a id="entity-filter-not-converged"></a>

## Entiteettisuodatin ei ole ajan tasalla

> Palvelimen hallitsema entiteettisuodatus tulee Panel Assistantin versiossa 1.1.

Paneeli on hylännyt saman entiteettisuodattimen päivityksen tai päivitys on muusta syystä epäonnistunut vähintään 30 minuutin ajan. Kojelauta käyttää edelleen aiempaa entiteettijoukkoa.

Avaa korjausilmoituksesta **entiteettiasetukset** ja tarkista paneelin suodatin ja yhteyden tila. Noudata siellä mahdollisesti näkyviä ohjeita. Varoitus poistuu, kun paneeli hyväksyy päivityksen tai ilmoittaa, että sitä vastaava entiteettijoukko on käytössä tai odottaa käyttöönottoa.

<a id="entity-filter-analysis-unavailable"></a>

## Entiteettisuodattimen analyysi ei ole käytettävissä

> Palvelimen hallitsema entiteettisuodatus tulee Panel Assistantin versiossa 1.1.

Tämä on kojelaudan analyysin tilailmoitus. Panel Assistant voi näyttää sen, jos se ei pysty lukemaan tai analysoimaan kojelautaa. Tarkista, että kojelauta avautuu Home Assistantissa. Jos tila näkyy edelleen, tarkista Panel Assistantin virheet kohdasta **Asetukset → Järjestelmä → Lokit**.
