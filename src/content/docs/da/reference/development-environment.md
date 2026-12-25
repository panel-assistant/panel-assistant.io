---
title: Udviklingsmiljø
description: Værktøjerne til at bygge panelappen, brug af Docker eller devcontainer og det, du skal vide om signering i en fork.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Byg kun selv ha-paneld, hvis du vil bidrage til projektet eller køre en fork. Se [gennemgangen af kildekoden på DeepWiki](https://deepwiki.com/panel-assistant/android) for at få et overblik.

Hvis dit panel har den officielle app, skal du [skifte app](#switch-between-the-official-app-and-your-own-build) for at installere dit eget build.

<a id="toolchain"></a>

## Byggeværktøjer

På macOS eller Windows skal du bruge [Docker](#docker) eller [devcontaineren](#devcontainer). Hvis du vil bygge uden nogen af delene, skal du bruge en Linux-computer med en 64-bit Intel- eller AMD-processor. Installér:

- **JDK 17**
- Python 3
- Et Android SDK med **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 og CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Når Docker er installeret, kører scriptet i [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) buildet i en container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Hvis du vil køre scriptet i en container, der bruger en ekstern Docker-daemon, skal du først læse bemærkningen om `HOST_WORKDIR` i `build.sh`.

På en ARM-computer, f.eks. en Mac med Apple silicon, skal du i stedet bruge devcontaineren. Din containersoftware skal kunne køre Intel-programmer (x86-64), f.eks. via Rosetta.

## Devcontainer

Åbn repositoryet i VS Code, vælg **Åbn igen i container**, og kør kommandoerne under [Byggeværktøjer](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mål betjeningspanelets ydelse fra en computer

Til daglig brug kan du se [Ydeevne](/da/manage/performance/). Hvis du vil sammenligne et betjeningspanel med og uden entitetsfilter, skal du bruge en lokal kopi af [ha-panelds repository](https://github.com/panel-assistant/android).

Det kan du ikke gøre, hvis **Entitetsfiltrering** mangler på panelets side **Konfigurer**. I så fald styrer Panel Assistant 1.1 filteret, og du kan ikke slå det fra.

På et panel med appversion 1.1, der administreres af Panel Assistant 1.1, skal **REST API** være slået til. Ellers får scriptet en HTTP 403-fejl. Mens **REST API** er slået til, kan alle på dit netværk bruge API'et uden adgangskode.

1. Hvis dit panel kræver **REST API**, skal du slå det til under **Konfigurer**, **System**. Brug selve panelet eller Panel Assistant, ikke panelets webside på en anden computer.
2. Slå **Entitetsfiltrering** til på siden **Konfigurer**, og vent på, at betjeningspanelet indlæses igen. Åbn den visning, du vil måle, og kør så denne kommando med panelets adresse:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Slå **Entitetsfiltrering** fra, og vent på, at betjeningspanelet indlæses igen. Scriptet kan ikke registrere et skift til en anden visning, så behold samme visning og arbejdsbelastning, og kør så:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Sammenlign de to resultater:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Sæt **Entitetsfiltrering** tilbage til den oprindelige indstilling. Hvis du slog **REST API** til for at måle ydelsen, skal du slå det fra igen.

Hvert forsøg varer som standard tre minutter med 30 sekunders opvarmning og aflæsning hvert 10. sekund. Scriptet overskriver aldrig en eksisterende outputfil. Den første forespørgsel kan oprette en privat installationsnøgle i panelappen.

Et forsøg afvises, hvis:

- den forventede filtertilstand ikke er aktiv, eller filteret falder tilbage til sin reservetilstand
- filterrevisionen, visningsmotorens generation, buildet eller konfigurationen ændres under forsøget
- der gemmes færre end tre målinger, tre CPU-målinger af hele panelet eller tre CPU-målinger af den native visningsmotor.

Resultatfilen angiver de præcise årsager. Sammenligningen kan også afvises, hvis panelet, Home Assistant, betjeningspanelet eller en relevant indstilling er forskellig fra det ene forsøg til det andet.

Browsermålinger, der er mere end 15 sekunder gamle, rapporteres som gået i stå og udelades fra oversigterne.

Antallet af ufiltrerede entiteter er det senest synkroniserede antal og opdateres ikke i realtid.

JSON-filen udelader panelets URL og id, Home Assistants URL, betjeningspanelets sti og entitets-id'er.

<a id="signing"></a>

## Signering

Debug-builds kræver ingen opsætning af signering. De bruger repositoryets `debug.keystore` eller din egen nøgle, hvis den er angivet i `keystore.properties`. Officielle udgivelser signeres med projektets private nøgle.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Skift mellem den officielle app og dit eget build

Android afviser en opdatering, der er signeret med en anden nøgle. Når du skifter mellem en officiel udgivelse, en udgivelse signeret med din egen nøgle og et debug-build, skal du derfor først afinstallere appen.

1. Lav en fuld krypteret `.hpb`-sikkerhedskopi med **Hent sikkerhedskopi** under **Installér → Backup og gendannelse**. Kontrollér, at filen er gemt. Afinstallationen fjerner profiler, indlært tilstand og historik.
2. Læs afsnittet om dit panel i [Før du fjerner ha-paneld](/da/manage/removal-risks/).

   På nogle paneler kan du efter afinstallationen ikke længere få adgang til Android-indstillingerne eller fejlfinding via netværket. Det kan så være nødvendigt at bruge en gendannelsesmetode for at geninstallere appen.

3. Vælg **Konfigurer → Fjern fra dette panel** i Home Assistant. Genstart ikke panelet, før det andet build er installeret.

   Hvis du i stedet vil afinstallere via ADB, skal du køre begge kommandoer:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Den første kommando fjerner adgangen som enhedsadministrator, der blokerer for afinstallationen. Spring den over, hvis appen ikke er aktiv som enhedsadministrator. Hvis `pm uninstall` returnerer `DELETE_FAILED_DEVICE_POLICY_MANAGER`, skal du køre den første kommando, vente et sekund og prøve igen.

4. Installér det andet build, og [gendan sikkerhedskopien](/da/manage/updates-and-recovery/) under **Installér → Gendan**. Panelet opbygger sit entitetskatalog og sin historik for nærhed og omgivelseslys på ny.

Hvis du vil skifte tilbage, skal du gentage trinnene med en ny sikkerhedskopi. Se [Geninstallation på dette panel](/da/manage/removal-risks/#reinstalling-this-panel) for den officielle app.

<a id="sign-your-own-builds"></a>

### Signér dine egne builds

1. Opret en nøgle:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopiér [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) til `keystore.properties`, og udfyld filen. Derefter signerer `assembleRelease` buildet med udgivelsesnøglen.

En fork, der offentliggør taggede udgivelser via GitHub Actions, skal også:

- angive den samme nøgle som repository-hemmeligheder i stedet for i `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` og `ANDROID_KEY_PASSWORD`
- erstatte det officielle signeringscertifikats SHA-256-fingeraftryk med sit eget alle steder i repositoryet (søg efter `ac619330`)
- ændre `RELEASE_REPOSITORY` i `.github/workflows/release.yml`, så det peger på forkens eget repository.

Udgivelsesworkflowet afviser en APK, der er signeret med en anden nøgle.

:::danger
Commit aldrig `keystore.properties` eller `.jks`-filen. Begge ignoreres af Git. Sikkerhedskopiér nøglelageret og dets adgangskode. Uden dem kan du aldrig igen opdatere dine egne builds uden først at afinstallere dem.
:::
