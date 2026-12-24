---
title: Kehitysympäristö
description: Paneelisovelluksen koontityökalut, Docker ja kehityssäilö sekä sovelluksen haaran allekirjoittaminen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

ha-paneldia ei tarvitse kääntää käyttöä varten. Paneelin asennus noutaa allekirjoitetun julkaisun. Tämä sivu on tarkoitettu osallistujille ja oman haaran ylläpitäjille. Lähdekoodiin voi tutustua [DeepWikin koodikierroksella](https://deepwiki.com/panel-assistant/android).

<a id="toolchain"></a>

## Koontityökalut

Paneelisovellus on Kotlinilla kirjoitettu Android-sovellus, joka kootaan Gradlella. Se tarvitsee **JDK 17:n** ja Android SDK:n, jossa ovat **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 ja CMake 3.22.1**. CMake ja NDK kääntävät natiivin lediajurin. Gradle Wrapper kiinnittää Gradlen version. Riippuvuuksien versiot ovat tiedostossa [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Kun koontityökalut on asennettu paikallisesti:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Jos haluat asentaa vain Dockerin, [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) rakentaa Docker-levykuvan ja ajaa Gradlea sen sisällä. Hakemiston Dockerfile luettelee kuvaan sisältyvät SDK-paketit. APK tulee työhakemistoon, kuva jää ensimmäisen koonnin jälkeen välimuistiin ja Gradlen välimuistit säilyvät nimetyssä Docker-taltiolla.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Jos ajat komentosarjan säilöstä, joka käyttää säilön ulkopuolista Docker-taustapalvelua, lue `build.sh`-tiedoston `HOST_WORKDIR`-huomautus.

<a id="devcontainer"></a>

## Kehityssäilö

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) kiinnittää samat Android-koontityökalut VS Codeen, jolloin SDK:ta ja NDK:ta ei asenneta omalle koneelle. Avaa repositorio VS Codessa, valitse <span lang="en">**Reopen in Container**</span> ja aja yllä olevat Gradle-komennot. Julkaistun sovelluksen main-haaran kehityssäilö käyttää JDK 23:a. Kehityshaarassa 1.1 kehityssäilö käyttää JDK 17:ää, samoin kuin haaran CI.

<a id="the-root-helper"></a>

## Root-apupalvelu

Gradle kääntää ja tarkistaa automaattisesti kummankin ABI:n root-apupalvelun ennen sovelluksen koontia. Sovellus ja apupalvelut sisältävät saman tunnisteen, joka johdetaan kaikista apupalvelun lähdetiedostoista, otsikkotiedostoista ja komentomäärityksistä. Paikallinen koontiversio ei siksi voi huomaamatta jäädä käyttämään vanhentunutta korotettujen oikeuksien koodia.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Kojelaudan suorituskyvyn mittaaminen tietokoneelta

Paneelin oma tilasivu riittää tavalliseen suorituskyvyn seurantaan. Katso [Suorituskyky](/fi/manage/performance/). Repositoriossa on keräin, jolla voi tallentaa paneelin ulkopuolelta mitatun vertailun kojelaudasta entiteettisuodattimen kanssa ja ilman sitä.

Jos suodattamaton kojelauta ylikuormittaa oman WebView’nsa, sivun lukemat voivat lakata päivittymästä. Tietokoneella ajettava keräin tekee kyselyt paneelisovelluksen omaan suorituskykyrajapintaan, joka kuuluu [poistuvaan REST APIin](/fi/reference/api/#the-rest-api-is-deprecated). Näin koko paneelin suoritinkäyttöä voi edelleen seurata, ja jos root-käyttöoikeus tai apupalvelu on käytettävissä, myös Chromiumin renderöintisäiettä voi mitata natiivisti. Keräin tallentaa myös viimeisimmän selainmittauserän iän. Yli 15 sekuntia vanhat selainmittaukset merkitään pysähtyneiksi.

Keräin ei muuta asetuksiasi. Se ei kytke entiteettisuodatinta päälle tai pois eikä kirjoita sitä uudelleen. Ensimmäinen pyyntö voi luoda paneelisovelluksen sisäiseen tilaan yhden yksityisen asennusavaimen. Käytä kummassakin ajossa samaa kojelautanäkymää ja työkuormaa. Vaihda suodatus paneelin verkkokäyttöliittymässä, odota kojelaudan uudelleenlatausta ja aja [ha-paneld-repositorion](https://github.com/panel-assistant/android) työkopiosta yksi komento kumpaakin tilaa varten:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Vertaa kahta tulosta:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Ajon oletuskesto on kolme minuuttia, lämmittely 30 sekuntia ja kyselyväli 10 sekuntia. `--pair-with` käyttää uudelleen ensimmäisen tuloksen läpinäkymätöntä vertailutunnusta. Vertailu voi sen ansiosta hylätä toisen fyysisen paneelin, toisen asetetun Home Assistantin tai kojelaudan tai mittaukseen vaikuttavan muuttuneen asetuksen tallentamatta näitä yksityisiä arvoja. Keräin ei tunnista samasta kojelaudasta käsin valittua eri näkymää, joten pidä näkyvä näkymä ja työkuorma samoina.

Keräin hylkää ajon, jos odotettu tila ei ole käytössä, suodattimen versio tai renderöintimoottorin sukupolvi vaihtuu, koontiversio tai määritykset muuttuvat keruun aikana, suodatus siirtyy varatilaan tai talteen jää alle kolme näytettä, alle kolme koko paneelin suoritinnäytettä tai alle kolme natiivia renderöintimoottorin suoritinnäytettä. Keräin kirjoittaa myös hylätyn tuloksen tarkkoine syineen. Se ei koskaan korvaa aiempaa tulostiedostoa.

JSON-tiedosto ei sisällä paneelin URL-osoitetta tai tunnusta, Home Assistantin URL-osoitetta tai kojelaudan polkua, entiteettitunnuksia, prosessien nimiä eikä suodattimen tiivistettä. Paneeli laskee läpinäkymättömät tunnisteet yksityisellä satunnaisella 256-bittisellä asennusavaimella, joka ei koskaan poistu paneelilta. Tunnisteet ovat vertailuparikohtaisia, joten niillä ei voi yhdistää erillisiä mittauksia tai arvata paneelin nimeä. Jos paneeli ei pysty tallentamaan avainta, se torjuu mittauksen. Suodattamaton entiteettimäärä on viimeisin luettelosta synkronoitu lukumäärä. Sitä ei lueta reaaliajassa ylikuormitetusta WebView’sta. Jos luettelo on tyhjä, määrä ei ole saatavilla. Verkon ja selaimen liikennelaskurit suhteutetaan mitattuihin aikaväleihin, jotta puuttuva kysely ei vääristä vertailua. Vanhentuneet selaimen ajoitus- ja liikenneluvut jätetään pois yhteenvedoista. Paneelisovelluksen omien suoritin-, muisti-, verkko- ja renderöintilukujen keruu jatkuu.

<a id="signing"></a>

## Allekirjoittaminen

ha-paneldin kääntäminen ja ajaminen ei edellytä omia allekirjoitusasetuksia. Ilman niitä työkopio käyttää debug-koonneissa repositorion `debug.keystore`-avainta. Jos `keystore.properties` sisältää allekirjoitusasetukset, debug-koonnit käyttävät sen avainta. Viralliset julkaisut allekirjoitetaan projektin yksityisellä julkaisuavaimella, jota ei koskaan tallenneta repositorioon.

Android ei päivitä asennettua sovellusta APK:lla, joka on allekirjoitettu eri avaimella. Siirtyminen virallisen julkaisun, oman julkaisuavaimen ja debug-koonnin välillä edellyttää siksi sovelluksen poistamista ensin. Tee sitä ennen täydellinen salattu `.hpb`-varmuuskopio kohdassa **Asenna → Varmuuskopiointi ja palautus → Lataa varmuuskopio** (<span lang="en">**Install → Backup & restore → Download backup**</span>) ja tarkista, että tiedosto tallentui. Asennuksen poisto hävittää muuten profiilit, opitut tiedot ja historian.

Version 1.1 kehitysversioissa Panel Assistant tarkistaa, miten paneeli sammuttaa näytön. Jos Panel Assistant tunnistaa menetelmän, se aktivoi paneelisovelluksen laitteen järjestelmänvalvojaksi vain, jos menetelmä voi käyttää Androidin näytön lukitusta edes varakeinona.

Android estää sovelluksen poistamisen, kun sovellus toimii laitteen järjestelmänvalvojana. Vanhemmissa asennuksissa sovelluksella voi yhä olla nämä oikeudet, vaikka paneeli ei tarvitse niitä.

Valitse Home Assistantissa **Määrittele → Poista tästä paneelista**. Jos haluat sen sijaan poistaa sovelluksen ADB:n kautta, poista ensin laitteen järjestelmänvalvojan oikeudet ensimmäisellä komennolla ja sitten sovellus toisella komennolla. Ohita ensimmäinen komento, jos sovellus ei toimi laitteen järjestelmänvalvojana.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Jos `pm uninstall` palauttaa virheen `DELETE_FAILED_DEVICE_POLICY_MANAGER`, suorita ensimmäinen komento, jos ohitit sen. Odota sekunti yleislähetyksen jälkeen ja yritä sitten komentoa `pm uninstall` uudelleen. Asenna toinen koontiversio ja palauta varmuuskopio kohdassa **Asenna → Varmuuskopiointi ja palautus → Palautus** (<span lang="en">**Install → Backup & restore → Restore**</span>). Katso [Päivitykset ja palautus](/fi/manage/updates-and-recovery/).

Jos haluat allekirjoittaa omat koontiversiosi aina samalla avaimella, kopioi [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) tiedostoksi `keystore.properties` ja täytä kentät. Kun tiedosto on paikallaan, `assembleRelease` allekirjoittaa koonnin julkaisuavaimella. Jos haaran julkaisut tehdään GitHub Actionsissa tunnisteiden perusteella, anna sama avain sen sijaan repositorion salaisuuksina.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Älä koskaan vie `keystore.properties`- tai `.jks`-tiedostoa versionhallintaan. Molemmat on rajattu Gitin seurannan ulkopuolelle. Ota varmuuskopio avainsäilöstä ja sen salasanasta. Jos kadotat ne, et voi enää julkaista omien koontiversioidesi päälle asentuvaa päivitystä.
:::
