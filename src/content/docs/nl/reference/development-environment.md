---
title: Ontwikkelomgeving
description: De toolchain voor de paneel-app, bouwen met Docker of de devcontainer en wat je moet weten over ondertekenen als je een fork onderhoudt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bouw ha-paneld alleen zelf als je wilt bijdragen aan het project of een fork wilt draaien. Bekijk de [rondleiding door de broncode op DeepWiki](https://deepwiki.com/panel-assistant/android).

Staat de officiële app op je paneel, [stap dan over](#switch-between-the-official-app-and-your-own-build) om je eigen build te installeren.

## Toolchain

Gebruik op macOS of Windows [Docker](#docker) of de [devcontainer](#devcontainer). Wil je zonder Docker of devcontainer bouwen, gebruik dan een Linux-computer met een 64-bits Intel- of AMD-processor. Installeer:

- **JDK 17**
- Python 3
- Een Android SDK met **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 en CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Als Docker is geïnstalleerd, voert het script in [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) de build uit in een container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Voer je het script uit vanuit een container die een externe Docker-daemon gebruikt, lees dan eerst de opmerking over `HOST_WORKDIR` in `build.sh`.

Gebruik op een ARM-computer, zoals een Mac met Apple silicon, de devcontainer. Je containersoftware moet Intel-programma’s (x86-64) kunnen uitvoeren, bijvoorbeeld via Rosetta.

## Devcontainer

Open de repository in VS Code, kies **Opnieuw openen in container** en voer de opdrachten onder [Toolchain](#toolchain) uit.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Dashboardprestaties meten vanaf een computer

Zie [Prestaties](/nl/manage/performance/) voor dagelijks gebruik. Gebruik een checkout van de [ha-paneld-repository](https://github.com/panel-assistant/android) om een dashboard met en zonder entiteitsfilter te vergelijken.

Dit kan niet als **Entiteiten filteren** ontbreekt op de pagina **Configureren** van het paneel. Panel Assistant 1.1 beheert dan het filter en je kunt het niet uitschakelen.

Op een paneel met appversie 1.1 dat door Panel Assistant 1.1 wordt beheerd, moet **REST API** aanstaan. Anders krijgt het script een HTTP 403-fout. Zolang **REST API** aanstaat, kan iedereen op je netwerk de API zonder wachtwoord gebruiken.

1. Heeft je paneel **REST API** nodig, zet die dan aan onder **Configureren**, **Systeem**. Gebruik hiervoor het paneel zelf of Panel Assistant, niet de webpagina van het paneel op een andere computer.
2. Zet **Entiteiten filteren** aan op de pagina **Configureren** en wacht tot het dashboard opnieuw is geladen. Open de weergave die je wilt meten en voer deze opdracht uit met het adres van je paneel:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Zet **Entiteiten filteren** uit en wacht tot het dashboard opnieuw is geladen. Het script kan een andere weergave niet herkennen. Houd daarom de weergave en belasting gelijk en voer deze opdracht uit:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Vergelijk de twee resultaten:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Zet **Entiteiten filteren** terug op de oorspronkelijke instelling. Heb je **REST API** hiervoor aangezet, zet die dan weer uit.

Elke run duurt standaard drie minuten, met 30 seconden opwarmen en elke 10 seconden een meting. Het script overschrijft nooit een bestaand uitvoerbestand. Bij het eerste verzoek kan het script een privé-installatiesleutel in de paneel-app aanmaken.

Een run wordt geweigerd als:

- de verwachte filtermodus niet actief is of de filtering terugvalt op een andere modus;
- de filterrevisie, de generatie van de renderer, de build of de configuratie tijdens de run verandert;
- er minder dan drie metingen, drie CPU-metingen voor het hele paneel of drie CPU-metingen voor de native renderer overblijven.

Het resultaatbestand vermeldt de precieze redenen. De vergelijking kan ook worden geweigerd bij een ander paneel, een andere Home Assistant-installatie, een ander dashboard of een afwijkende relevante instelling.

Browsermetingen die ouder zijn dan 15 seconden worden als vastgelopen gemeld en weggelaten uit de samenvattingen.

Het ongefilterde aantal entiteiten is het aantal bij de laatste synchronisatie, niet het actuele aantal.

De JSON bevat geen URL’s van het paneel en Home Assistant, paneel-ID, dashboardpad of entiteits-ID’s.

<a id="signing"></a>

## Ondertekenen

Voor debugbuilds hoef je de ondertekening niet in te stellen. Ze gebruiken de `debug.keystore` uit de repository of je eigen sleutel als `keystore.properties` die opgeeft. Officiële releases gebruiken de privésleutel van het project.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Wisselen tussen de officiële app en je eigen build

Android weigert een update die met een andere sleutel is ondertekend. Als je wisselt tussen een officiële release, een release met je eigen sleutel en een debugbuild, moet je de app eerst verwijderen.

1. Maak een volledige versleutelde `.hpb`-back-up met **Back-up downloaden** onder **Installeren → Back-up en herstel**. Controleer of het bestand is opgeslagen. Bij het verwijderen van de app gaan profielen, aangeleerde gegevens en geschiedenis verloren.
2. Lees het gedeelte over je paneel in [Voordat je ha-paneld verwijdert](/nl/manage/removal-risks/).

   Op sommige panelen kun je na het verwijderen niet meer bij de Android-instellingen of foutopsporing via het netwerk. Mogelijk heb je dan een herstelmethode nodig om de app opnieuw te installeren.

3. Kies in Home Assistant **Configureren → Van dit paneel verwijderen**. Start het paneel niet opnieuw op voordat de andere build is geïnstalleerd.

   Wil je de app liever via ADB verwijderen, voer dan beide opdrachten uit:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   De eerste opdracht trekt de rechten als apparaatbeheerder in die het verwijderen blokkeren. Sla deze opdracht over als de app geen actieve apparaatbeheerder is. Als `pm uninstall` de fout `DELETE_FAILED_DEVICE_POLICY_MANAGER` geeft, voer je de eerste opdracht uit, wacht je één seconde en probeer je het opnieuw.

4. Installeer de andere build en [herstel de back-up](/nl/manage/updates-and-recovery/) via **Installeren → Herstellen**. Het paneel bouwt de entiteitscatalogus en de geschiedenis van nabijheids- en omgevingsmetingen opnieuw op.

Wil je terug, herhaal dan deze stappen met een nieuwe back-up. Zie [Dit paneel opnieuw installeren](/nl/manage/removal-risks/#reinstalling-this-panel) voor de officiële app.

<a id="sign-your-own-builds"></a>

### Je eigen builds ondertekenen

1. Maak een sleutel aan:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopieer [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) naar `keystore.properties` en vul het bestand in. `assembleRelease` ondertekent de build dan met de releasesleutel.

Een fork die getagde releases via GitHub Actions publiceert, moet ook:

- dezelfde sleutel via repositorysecrets aanleveren in plaats van via `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` en `ANDROID_KEY_PASSWORD`;
- de SHA-256-vingerafdruk van het officiële ondertekeningscertificaat overal in de repository vervangen door die van het eigen certificaat (zoek naar `ac619330`);
- `RELEASE_REPOSITORY` in `.github/workflows/release.yml` wijzigen zodat deze naar de eigen repository verwijst.

De releaseworkflow weigert elke APK die met een andere sleutel is ondertekend.

:::danger
Commit nooit `keystore.properties` of het `.jks`-bestand (Git negeert beide bestanden). Maak een back-up van de keystore en het wachtwoord. Zonder beide kun je je eigen builds nooit meer bijwerken zonder ze eerst te verwijderen.
:::
