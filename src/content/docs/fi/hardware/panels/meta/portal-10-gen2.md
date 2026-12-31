---
title: Meta Portal 10" (2. sukupolvi)
description: Meta Portal 10" -älynäytön (2. sukupolvi, WD50JM) laitetiedot ja osto-ohjeet. Qualcomm QCS605, Android 10. Tiedot mitattiin fyysisellä laitteella, jossa Panel Assistantia käytettiin ilman root-oikeuksia.
vendor: Meta
model: Portal 10" (2. sukupolvi), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tuumaa, 1280 × 800
support: Alustava
root: Ei root-oikeuksia. Metan ADB-kytkin riittää käyttöönottoon.
webview_ships_with: 'Metan WebView, Chromium 131.0.6778.39 laiteohjelmistoversiolla 3051355900018050'
webview_can_reach: 'Chromium 138 — vain valmistajan WebView: Meta päivitti sen versioon 16.0.1 marraskuussa 2026. Muita toteutuksia ei hyväksytä. Tämä pääversio ei enää saa Chromiumin tietoturvakorjauksia.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. sukupolvi)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

10 tuuman Portal (2. sukupolvi), malli **WD50JM**, toimii Home Assistant -paneelina ilman root-oikeuksia. Kirjaudu sisään Facebookilla ja [ota ADB käyttöön](#enabling-adb), jotta voit asentaa sovelluksen tietokoneelta. [Asenna sovellus sitten USB:n kautta](#installing-panel-assistant).

Portal-tuki vaatii paneelisovelluksen version 1.0 tai uudemman.

:::caution
**Pysy kirjautuneena Meta-tilille äläkä poista Metan käyttöönottosovellusta (`com.facebook.alohaapps.devicesetup`) käytöstä.** Ilman niitä testatusta Portalista katosivat sekä ADB-kytkin että mahdollisuus palauttaa tehdasasetukset Metan käyttöliittymästä. Vain [palautus painikkeilla](#recovery-factory-reset) palautti laitteen käyttöön, ja se poistaa kaiken.
:::

<a id="enabling-adb"></a>

## ADB:n käyttöönotto

Tarvitset tietokoneen, jossa on Chrome, Edge tai muu Chromium-pohjainen selain, sekä USB-C-tiedonsiirtokaapelin.

1. Kirjaudu Metan käyttöönoton aikana sisään Facebookilla. Kieltäydy laiteohjelmiston lataamisesta, jos voit. Meta ei ole julkaissut tapaa palata aiempaan versioon.
2. Avaa Portalissa **Asetukset › Virheenkorjaus**.
3. Napauta **ADB käytössä** kerran. Anna pyydettäessä sen Meta-tilin PIN-koodi, jolla kirjauduit sisään.
4. Liitä Portal tietokoneeseen USB-C-kaapelilla.
5. Napauta ensimmäisellä kerralla Portalissa **Salli**. Jos käytät USB-asennusohjelmaa, viesti tulee näkyviin, kun painat **Etsi paneelini**.

**ADB käytössä -kohta näyttää samalta päällä ja pois päältä, ja jokainen napautus vaihtaa tilan.** Tarkista tila käynnistämällä [USB-asennusohjelma](/fi/install/install-over-usb/) ja painamalla **Etsi paneelini**. Jos Portal ei näy luettelossa, napauta **ADB käytössä** vielä kerran ja tarkista uudelleen.

Jos paneelisovellus on jo asennettu, korvaa vaiheet 2 ja 3 seuraavasti. Napauta sovelluksen navigoinnissa **Käynnistin**, avaa **Kehittäjäasetukset** ja ota **USB-virheenkorjaus** käyttöön.

Verkkovirheenkorjauksen (ADB verkon kautta) käyttöönottoon ilman tietokonetta ei ole varmennettua tapaa.

<a id="installing-panel-assistant"></a>

## Panel Assistantin asennus

1. Käynnistä [USB-asennusohjelma](/fi/install/install-over-usb/) Home Assistantista.
2. Kun kojelaudan määritysnäkymä avautuu Portalissa, [lisää paneeli](/fi/install/installing-ha-paneld/) Panel Assistantiin.

Asennusohjelma asettaa paneelisovelluksen aloitusnäytöksi ja myöntää mikrofonin ja kameran käyttöoikeudet. Se poistaa myös käytöstä Metan näytönsäästäjän ja ylöspäin pyyhkäisemällä avattavan palkin.

Asennusohjelma yrittää myös poistaa Androidin pakettien tarkistuksen käytöstä. Jos se onnistuu, Portal ei enää tarkista, onko Meta allekirjoittanut uudet sovellukset.

Jos kojelauta näkyy väärän kokoisena, muuta **Zoomaus (%)** -asetusta [sisäisen renderöijän](/fi/manage/built-in-renderer/) asetuksissa.

<a id="before-you-buy"></a>

## Ennen ostamista

- **Tarvitset Facebook-tilin.** Voit luoda paneelia varten uuden tilin. WhatsApp-kirjautuminen ei toiminut testissämme.
- **Tilillä on pysyttävä kirjautuneena.** Ilman kirjautumista emme löytäneet tapaa ottaa ADB:tä uudelleen käyttöön.
- **ADB ei pysy päällä.** Raporttien mukaan se poistuu käytöstä jokaisessa uudelleenkäynnistyksessä. Verkkovirheenkorjaus poistui käytöstä aina, kun käynnistimme laitteen uudelleen. Tavalliset [päivitykset](#updates) eivät vaadi kumpaakaan.
- **Meta ajaa Portalia alas.** Sen palvelut ja mahdollisesti myös kirjautumistavat voivat lakata toimimasta.

Jos haluat USB-virheenkorjauksen palaavan käyttöön jokaisen uudelleenkäynnistyksen jälkeen, valitse **Pidä USB-ADB käytössä**. Löydät sen paneelin **Määritä**-sivulta **Järjestelmä**-osion lisäasetuksista.

<a id="what-works"></a>

## Toimivat ominaisuudet

Testasimme yhtä vähittäismyynnistä ostettua Portalia ilman root-oikeuksia. Laitteessa oli laiteohjelmisto `QKQ1.210213.001.3051355900018050` (tietoturvakorjaus 2020-08-05). Laite on sittemmin päivittynyt laiteohjelmistoon `3051392000021050`, ja sovellus toimii siinä edelleen.

- **Kojelauta:** toimii sujuvasti.
- **Kamera:** oletuksena pois käytöstä. Ota se käyttöön Määritä-sivun **Kamera**-kortista.
- **Puhe:** mikrofonit, herätyssana ja puhutut vastaukset toimivat [puheavustajan](/fi/manage/voice-assistant/) kanssa.
- **Ympäristön valo:** kirkkaus ja väri.
- **Näytön sammutus:** taustavalo pimenee kokonaan.
- **Herätys:** kaksoisnapauta näyttöä. Myös liike lähellä herättää näytön.

<a id="current-limitations"></a>

## Nykyiset rajoitukset

- **Jätä automaattinen lepotila oletuksen mukaisesti pois käytöstä.** Näyttö voi sammua ja herätä toistuvasti, vaikka olet sen edessä.
- **Ensimmäinen puhuttu vastaus ei ehkä kuulu.** Median äänenvoimakkuus voi olla aluksi nolla. Säädä sitä paneelin **Mediasoitin**-entiteetillä Home Assistantissa.
- **Metan asetussovellus piilottaa Androidin asetussovelluksen.** Avaa Androidin asetukset napauttamalla paneelisovelluksen navigoinnissa ensin **Käynnistin** ja sitten **Asetukset**.
- **Paneelisovelluksen versiota 1.1.0-rc2 aiemmissa versioissa sovelluksen näytöllä näkyvää kameran käyttöilmaisinta ei voi poistaa käytöstä.**

<a id="updates"></a>

## Päivitykset

Käynnistä päivitys Home Assistantista. Jos Androidin asennuskehote jää Portalin näytölle, napauta **Asenna**. Versiosta 1.0 alkaen päivitykset toimivat uudelleenkäynnistyksen jälkeen ilman root-oikeuksia tai verkkovirheenkorjausta.

Jos paneelisovelluksella ei ole lupaa asentaa päivityksiä, Home Assistant näyttää korjausilmoituksen Portalin uudelleenkäynnistyksen jälkeen. Versiosta 1.1.0-rc2 alkaen korjausilmoitus tulee näkyviin myös, jos Androidin pakettien varmennus hylkää päivityksen. Toimi kummassakin tapauksessa näin:

1. Ota [ADB](#enabling-adb) käyttöön ja liitä Portal tietokoneeseen USB-kaapelilla.
2. Käynnistä USB-asennusohjelma Home Assistantista kohdan [Paneeli, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated) ohjeiden mukaan. Asennusohjelma ottaa verkkovirheenkorjauksen uudelleen käyttöön, jotta päivitys voi käynnistyä.
3. Käynnistä päivitys uudelleen ja tarkista sitten, että Portal avaa kojelaudan edelleen aloitusnäyttönään.

<a id="privacy"></a>

## Yksityisyys

Portalissa toimii edelleen Metan ohjelmisto. Emme tehneet täydellistä tarkastusta.

- **Metan kuva-analyysi toimii ilman vihreää merkkivaloa.** Metan liike- ja läsnäolotunnistus tarkkailee huonetta jatkuvasti erillisen, kevennetyn kuvavirran kautta.
- **Vihreä merkkivalo palaa aina, kun paneelisovellus käyttää kameraa.** Sovellus ei voi avata Metan kuvavirtaa.
- **Metan sovellukset ottavat yhteyttä Metaan.** Ne lähettivät noin 3 Mt tietoa noin 25 minuutissa tehdasasetusten palauttamisen jälkeen. Emme havainneet videon lähetystä, mutta testi oli liian lyhyt sen poissulkemiseen.
- **Meta kirjaa toimintaa lokiin,** myös yksityisyyskytkimen käytön ja kameran merkkivalon tilan.
- **Yksityisyyskytkin toimii paneelisovelluksessa.** Kun kamera on peitetty, sovellus ei saa siitä kuvia. Kun kytkin oli mikrofonit pois päältä -asennossa, puheavustaja ei kuullut mitään.
- **Versiosta 1.0 alkaen sovellus ilmoittaa mikrofonin mykistetyksi kytkimen ollessa tässä asennossa.** Emme ole tarkistaneet tätä Home Assistantissa.
- **Paneelisovelluksen kameran kuvavirta on käytettävissä lähiverkossasi, kun kamera on päällä.** Jos mikrofonin käyttö on sallittu, mukana kuuluu huoneen ääni.

<a id="recovery-factory-reset"></a>

## Palautus tehdasasetuksiin

Palautus poistaa kaiken, myös paneelisovelluksen ja sen asetukset. Se toimii ilman Metan sovelluksia, toimivaa näyttöä tai ADB:tä. Uudelleenkäyttöönotto vaatii kirjautumisen Metan palveluun, joten älä palauta toimivan Portalin tehdasasetuksia.

1. Irrota virtajohto ja **irrota mahdollinen Portalin ja tietokoneen välinen USB-kaapeli**.
2. Pidä **molemmat äänenvoimakkuuspainikkeet** painettuina ja kytke virta takaisin. Pidä painikkeita painettuina, kunnes Portal näyttää, että tietoja poistetaan.
3. Käy Metan käyttöönotto uudestaan läpi, [ota ADB käyttöön](#enabling-adb) ja [asenna Panel Assistant](#installing-panel-assistant).

Jos Portal näkyy tietokoneella Qualcomm-USB-laitteena, palautus ei käynnistynyt. Mikään ei ole muuttunut. Aloita uudelleen vaiheesta 1.

<a id="specifications"></a>

## Tekniset tiedot

Myydään myös nimillä Meta Portal, Facebook Portal, Portal (2. sukupolvi) ja Portal 10". Android ilmoittaa malliksi `Portal` ja laitteen tunnukseksi `omni`.

|                  |                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | Qualcomm **QCS605**, 8 ydintä                                                                                   |
| RAM              | Noin **3 Gt**                                                                                                   |
| Tallennustila    | 6,7 Gt sovelluksille ja tiedoille, noin 3,9 Gt vapaana käyttöönoton jälkeen. Ei muistikorttipaikkaa.            |
| Näyttö           | **1280×800** vaakasuunnassa, 10,1 tuumaa                                                                        |
| Android          | 10 (API 29), arm64-v8a                                                                                          |
| Anturit          | Kiihtyvyysanturi ja kallistuksen tunnistus, ympäristön valo ja väri. **Ei lähestymisanturia**                   |
| Kamera           | **13 MP**. Sovelluksille tarjotaan 1280×720                                                                     |
| Ääni             | Kaksi mikrofonia, yksi kaiutin                                                                                  |
| Yksityisyys      | Kolmiasentoinen liukukytkin: kaikki käytössä, kamera peitettynä tai kamera peitettynä ja mikrofonit pois päältä |
| Painikkeet       | Vain äänenvoimakkuuden säätö. Ei virtapainiketta                                                                |
| Radiot           | Wi-Fi ja Bluetooth, myös Bluetooth Low Energy                                                                   |
| Root-oikeudet    | Ei root-oikeuksia. Ei tunnettua tapaa avata käynnistyslataimen lukitusta                                        |

<a id="firmware"></a>

## Laiteohjelmisto

[Laiteohjelmistoluettelosta](/fi/hardware/firmware/builds/meta-portal-10-gen2/) löydät koontiversiot ja latauslinkit. Käynnistyslatain on lukittu, joten et voi asentaa laiteohjelmistoa levykuvasta. Yhteisön tätä laiteohjelmistoa koskevasta tutkimuksesta kerrotaan kohdassa [CVE-2026-43499](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant ei ole testannut sitä.
