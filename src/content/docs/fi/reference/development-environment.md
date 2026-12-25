---
title: Kehitysympäristö
description: Paneelisovelluksen koontityökalut, koonti Dockerilla tai kehityssäilössä sekä ohjeet oman projektikopion koontiversioiden allekirjoittamiseen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Käännä ha-paneld itse vain, jos osallistut kehitykseen tai käytät omaa projektikopiota. Lähdekoodiin voit tutustua [DeepWikin koodikierroksella](https://deepwiki.com/panel-assistant/android).

Jos paneelissasi on virallinen sovellus, [vaihda se omaan koontiversioosi](#switch-between-the-official-app-and-your-own-build).

<a id="toolchain"></a>

## Koontityökalut

Käytä macOS:ssä tai Windowsissa [Dockeria](#docker) tai [kehityssäilöä](#devcontainer). Jos haluat kääntää sovelluksen ilman niitä, käytä Linux-tietokonetta, jossa on 64-bittinen Intel- tai AMD-suoritin. Asenna:

- **JDK 17**
- Python 3
- Android SDK, jossa ovat **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 ja CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Kun Docker on asennettu, hakemiston [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) komentosarja suorittaa koonnin säilössä.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Jos ajat komentosarjan säilössä, joka käyttää säilön ulkopuolista Docker-taustapalvelua, lue ensin `build.sh`-tiedoston `HOST_WORKDIR`-huomautus.

Käytä ARM-tietokoneessa, kuten Applen sirulla varustetussa Macissa, sen sijaan kehityssäilöä. Säilöohjelmiston on pystyttävä ajamaan Intelin (x86-64) ohjelmia esimerkiksi Rosettan avulla.

<a id="devcontainer"></a>

## Kehityssäilö

Avaa repositorio VS Codessa, valitse **Avaa uudelleen säilössä** ja suorita sitten kohdan [Koontityökalut](#toolchain) komennot.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Kojelaudan suorituskyvyn mittaaminen tietokoneelta

Katso tavallista käyttöä varten [Suorituskyky](/fi/manage/performance/). Jos haluat vertailla kojelautaa entiteettisuodattimen kanssa ja ilman sitä, käytä [ha-paneld-repositorion](https://github.com/panel-assistant/android) työkopiota.

Vertailu ei onnistu, jos paneelin **Määrittele**-sivulta puuttuu **Entiteettien suodatus**. Tällöin Panel Assistant 1.1 hallitsee suodatinta, eikä sitä voi poistaa käytöstä.

Jos paneelissa on sovelluksen versio 1.1 ja sitä hallitsee Panel Assistant 1.1, **REST API** on otettava käyttöön. Muuten komentosarja saa HTTP 403 -virheen. Kun **REST API** on käytössä, kuka tahansa verkossasi voi käyttää rajapintaa ilman salasanaa.

1. Jos paneelisi tarvitsee **REST API** -rajapintaa, ota se käyttöön kohdassa **Määrittele**, **Järjestelmä**. Käytä itse paneelia tai Panel Assistantia. Älä käytä paneelin verkkosivua toiselta tietokoneelta.
2. Ota **Entiteettien suodatus** käyttöön **Määrittele**-sivulla ja odota, että kojelauta latautuu uudelleen. Avaa mitattava näkymä ja suorita sitten seuraava komento paneelisi osoitteella:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Poista **Entiteettien suodatus** käytöstä ja odota, että kojelauta latautuu uudelleen. Komentosarja ei tunnista näkymän vaihtumista, joten pidä näkymä ja työkuorma samoina ja suorita sitten:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Vertaa kahta tulosta:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Palauta **Entiteettien suodatus** alkuperäiseen tilaansa. Jos otit **REST API** -rajapinnan käyttöön mittausta varten, poista se taas käytöstä.

Ajon oletuskesto on kolme minuuttia, lämmittely 30 sekuntia ja kyselyväli 10 sekuntia. Komentosarja ei koskaan korvaa aiempaa tulostiedostoa. Sen ensimmäinen pyyntö voi luoda paneelisovellukseen yksityisen asennusavaimen.

Ajo hylätään, jos:

- odotettu suodatustila ei ole käytössä tai suodatus siirtyy varatilaan;
- suodattimen versio, renderöintimoottorin sukupolvi, koontiversio tai määritykset muuttuvat ajon aikana;
- talteen jää alle kolme näytettä, alle kolme koko paneelin suoritinnäytettä tai alle kolme natiivin renderöintimoottorin suoritinnäytettä.

Tarkat syyt löytyvät tulostiedostosta. Vertailu voi myös hylätä tuloksen, jos paneeli, Home Assistant, kojelauta tai mittaukseen vaikuttava asetus on eri.

Yli 15 sekuntia vanhat selainmittaukset merkitään pysähtyneiksi ja jätetään pois yhteenvedoista.

Suodattamaton entiteettimäärä on viimeisin synkronoitu lukumäärä. Se ei päivity reaaliajassa.

JSON-tiedosto ei sisällä paneelin ja Home Assistantin URL-osoitteita, paneelin tunnusta, kojelaudan polkua eikä entiteettitunnuksia.

<a id="signing"></a>

## Allekirjoittaminen

Debug-koonnit eivät edellytä allekirjoitusasetuksia. Ne käyttävät repositorioon tallennettua `debug.keystore`-avainsäilöä tai omaa avaintasi, jos se on määritetty `keystore.properties`-tiedostossa. Viralliset julkaisut allekirjoitetaan projektin yksityisellä avaimella.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Vaihtaminen virallisen sovelluksen ja oman koontiversion välillä

Android ei hyväksy eri avaimella allekirjoitettua päivitystä. Siirtyminen virallisen julkaisun, omalla julkaisuavaimella allekirjoitetun version ja debug-koonnin välillä edellyttää sovelluksen poistamista ensin.

1. Tee täydellinen salattu `.hpb`-varmuuskopio valitsemalla **Lataa varmuuskopio** kohdassa **Asenna → Varmuuskopiointi ja palautus**. Tarkista, että tiedosto tallentui, sillä asennuksen poisto hävittää profiilit, opitut tiedot ja historian.
2. Lue paneeliasi koskeva kohta sivulta [Ennen kuin poistat ha-paneldin](/fi/manage/removal-risks/).

   Joissakin paneeleissa Androidin asetuksiin tai verkon kautta tehtävään virheenkorjaukseen ei enää pääse sovelluksen poistamisen jälkeen. Uudelleenasennus voi tällöin vaatia palautusmenetelmän käyttöä.

3. Valitse Home Assistantissa **Määrittele → Poista tästä paneelista**. Älä käynnistä paneelia uudelleen ennen kuin toinen koontiversio on asennettu.

   Jos haluat sen sijaan poistaa sovelluksen ADB:n kautta, suorita molemmat komennot:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Ensimmäinen komento poistaa laitteen järjestelmänvalvojan oikeudet, jotka estävät asennuksen poistamisen. Ohita se, jos sovellus ei toimi laitteen järjestelmänvalvojana. Jos `pm uninstall` palauttaa virheen `DELETE_FAILED_DEVICE_POLICY_MANAGER`, suorita ensimmäinen komento, odota sekunti ja yritä uudelleen.

4. Asenna toinen koontiversio ja [palauta sitten varmuuskopio](/fi/manage/updates-and-recovery/) kohdasta **Asenna → Palautus**. Paneeli oppii entiteettiluettelonsa uudelleen ja kerää uudestaan läheisyys- ja ympäristöhistoriansa.

Jos haluat vaihtaa takaisin, toista nämä vaiheet uudella varmuuskopiolla. Katso virallisen sovelluksen ohjeet kohdasta [Sovelluksen asentaminen uudelleen tähän paneeliin](/fi/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Omien koontiversioiden allekirjoittaminen

1. Luo avain:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopioi [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) tiedostoksi `keystore.properties` ja täytä kentät. Tämän jälkeen `assembleRelease` allekirjoittaa koonnin julkaisuavaimella.

Jos julkaiset omasta projektikopiostasi tunnisteilla merkittyjä versioita GitHub Actionsin kautta, sinun on lisäksi:

- annettava sama avain `keystore.properties`-tiedoston sijaan repositorion salaisuuksina `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` ja `ANDROID_KEY_PASSWORD`;
- korvattava virallisen allekirjoitusvarmenteen SHA-256-sormenjälki oman varmenteesi sormenjäljellä kaikkialla repositoriossa (hae merkkijonoa `ac619330`);
- vaihdettava `.github/workflows/release.yml`-tiedoston `RELEASE_REPOSITORY`-arvoksi oma repositoriosi.

Julkaisutyönkulku hylkää millä tahansa muulla avaimella allekirjoitetun APK:n.

:::danger
Älä koskaan vie `keystore.properties`- tai `.jks`-tiedostoa versionhallintaan. Molemmat on rajattu Gitin seurannan ulkopuolelle. Ota varmuuskopio avainsäilöstä ja sen salasanasta. Ilman niitä et voi enää koskaan päivittää omia koontiversioitasi poistamatta ensin asennettua versiota.
:::
