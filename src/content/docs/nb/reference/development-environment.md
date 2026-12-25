---
title: Utviklingsmiljø
description: Verktøyene for å bygge panelappen, bruk av Docker og utviklingscontainere og signering av en egen variant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bygg ha-paneld selv bare hvis du vil bidra til prosjektet eller kjøre en egen variant. Hvis du vil utforske kildekoden, se [kodegjennomgangen på DeepWiki](https://deepwiki.com/panel-assistant/android).

Hvis panelet har den offisielle appen, må du [bytte app](#switch-between-the-official-app-and-your-own-build) for å installere ditt eget bygg.

<a id="toolchain"></a>

## Byggeverktøy

På macOS eller Windows bruker du [Docker](#docker) eller [utviklingscontaineren](#devcontainer). Hvis du vil bygge uten noen av delene, bruker du en Linux-maskin med en 64-bits Intel- eller AMD-prosessor. Installer følgende:

- **JDK 17**
- Python 3
- Et Android-SDK med **plattform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 og CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Når Docker er installert, kjører skriptet i [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) byggingen i en container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Hvis du vil kjøre skriptet i en container som bruker en Docker-daemon utenfor containeren, må du først lese merknaden om `HOST_WORKDIR` i `build.sh`.

På en ARM-maskin, for eksempel en Mac med Apple silicon, bruker du utviklingscontaineren i stedet. Containerprogramvaren må kunne kjøre Intel-programmer (x86-64), for eksempel via Rosetta.

<a id="devcontainer"></a>

## Utviklingscontainer

Åpne repositoriet i VS Code, velg **Åpne på nytt i container** og kjør kommandoene under [Byggeverktøy](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mål dashbordytelsen fra en datamaskin

For daglig bruk, se [Ytelse](/nb/manage/performance/). Hvis du vil sammenligne et dashbord med og uten entitetsfilter, bruker du en arbeidskopi av [ha-paneld-repositoriet](https://github.com/panel-assistant/android).

Du kan ikke gjøre dette hvis **Entitetsfiltrering** mangler på panelets **Konfigurer**-side. Da styrer Panel Assistant 1.1 filteret, og du kan ikke slå det av.

Et panel med appversjon 1.1 som administreres av Panel Assistant 1.1, må ha **REST API** slått på. Ellers får skriptet en HTTP 403-feil. Så lenge **REST API** er slått på, kan alle på nettverket ditt bruke API-et uten passord.

1. Hvis panelet trenger **REST API**, slår du det på under **Konfigurer**, **System**. Bruk selve panelet eller Panel Assistant, ikke panelets nettside på en annen datamaskin.
2. Slå på **Entitetsfiltrering** på **Konfigurer**-siden og vent til dashbordet er lastet på nytt. Åpne visningen du vil måle, og kjør deretter denne kommandoen med panelets adresse:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Slå av **Entitetsfiltrering** og vent til dashbordet er lastet på nytt. Skriptet kan ikke oppdage at du bytter visning, så behold samme visning og belastning og kjør deretter:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Sammenlign de to resultatene:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Sett **Entitetsfiltrering** tilbake slik den var. Hvis du slo på **REST API** for å gjøre målingen, slår du det av igjen.

Hver kjøring varer som standard i tre minutter, med 30 sekunders oppvarming og avspørring hvert 10. sekund. Skriptet overskriver aldri en eksisterende resultatfil. Den første forespørselen kan opprette en privat installasjonsnøkkel i panelappen.

En kjøring avvises hvis:

- den forventede filtermodusen ikke er aktiv, eller filtreringen går over til en reserveløsning
- filterrevisjonen, generasjonen av gjengivelsesmotoren, bygget eller konfigurasjonen endres under kjøringen
- det gjenstår færre enn tre målinger, færre enn tre CPU-målinger for hele panelet eller færre enn tre CPU-målinger for den plattformspesifikke gjengivelsesmotoren

Resultatfilen oppgir de nøyaktige grunnene. Sammenligningen kan også avvise resultatene hvis panelet, Home Assistant-instansen, dashbordet eller en relevant innstilling er forskjellig.

Nettlesermålinger som er mer enn 15 sekunder gamle, merkes som stanset og utelates fra sammendragene.

Antallet entiteter uten filter er det siste synkroniserte antallet, ikke en sanntidsmåling.

JSON-filen utelater nettadressene til panelet og Home Assistant, panel-ID-en, dashbordstien og entitets-ID-ene.

<a id="signing"></a>

## Signering

Feilsøkingsbygg krever ikke at du konfigurerer signering. De bruker `debug.keystore` fra repositoriet eller din egen nøkkel hvis den er angitt i `keystore.properties`. Offisielle utgivelser bruker prosjektets private nøkkel.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Bytt mellom den offisielle appen og ditt eget bygg

Android avviser oppdateringer som er signert med en annen nøkkel. Skal du bytte mellom en offisiell utgivelse, et bygg signert med din egen utgivelsesnøkkel og et feilsøkingsbygg, må du avinstallere først.

1. Ta en fullstendig kryptert `.hpb`-sikkerhetskopi med **Last ned sikkerhetskopi** under **Installer → Sikkerhetskopi og gjenoppretting**. Kontroller at filen er lagret. Avinstallering fjerner profiler, innlært tilstand og historikk.
2. Les avsnittet om panelet ditt i [Før du fjerner ha-paneld](/nb/manage/removal-risks/).

   På noen paneler mister du all tilgang til Android-innstillingene og nettverksfeilsøking når du fjerner appen. Da kan du trenge en gjenopprettingsmetode for å installere den på nytt.

3. Velg **Konfigurer → Fjern fra dette panelet** i Home Assistant. Ikke start panelet på nytt før det andre bygget er installert.

   Hvis du heller vil avinstallere via ADB, kjører du begge kommandoene:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Den første kommandoen fjerner appens rettigheter som enhetsadministrator. Disse rettighetene hindrer avinstallering. Hopp over den hvis appen ikke er aktiv som enhetsadministrator. Hvis `pm uninstall` returnerer `DELETE_FAILED_DEVICE_POLICY_MANAGER`, kjører du den første kommandoen, venter ett sekund og prøver på nytt.

4. Installer det andre bygget og [gjenopprett sikkerhetskopien](/nb/manage/updates-and-recovery/) under **Installer → Gjenopprett**. Panelet lærer inn entitetskatalogen og historikken for nærhet og omgivelsesforhold på nytt.

Hvis du vil bytte tilbake, gjentar du disse trinnene med en ny sikkerhetskopi. For den offisielle appen, se [Installer appen på nytt på dette panelet](/nb/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Signer dine egne bygg

1. Opprett en nøkkel:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopier [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) til `keystore.properties` og fyll ut filen. Da signerer `assembleRelease` APK-filen med utgivelsesnøkkelen.

Hvis du publiserer taggede utgivelser av en egen variant via GitHub Actions, må du også:

- angi samme nøkkel som hemmeligheter i repositoriet i stedet for i `keystore.properties` (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` og `ANDROID_KEY_PASSWORD`)
- erstatte SHA-256-fingeravtrykket til det offisielle signeringssertifikatet med ditt eget overalt i repositoriet (søk etter `ac619330`)
- endre `RELEASE_REPOSITORY` i `.github/workflows/release.yml` slik at den peker på ditt eget repositorium

Arbeidsflyten for utgivelser avviser APK-filer som er signert med en annen nøkkel.

:::danger
Legg aldri `keystore.properties` eller `.jks`-filen inn i Git. Begge er utelatt med gitignore. Ta sikkerhetskopi av nøkkellageret og passordet. Uten dem kan du aldri mer oppdatere dine egne bygg uten å avinstallere først.
:::
