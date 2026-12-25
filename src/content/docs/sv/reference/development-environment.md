---
title: Utvecklingsmiljö
description: Verktyg för att bygga panelappen, byggmetoder med Docker och devcontainer och vad du behöver veta om signering när du vidareutvecklar en egen kopia.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bygg bara ha-paneld själv om du vill bidra till projektet eller köra en egen variant. Se [kodguiden på DeepWiki](https://deepwiki.com/panel-assistant/android) för en genomgång av källkoden.

Om panelen har den officiella appen behöver du [byta app](#switch-between-the-official-app-and-your-own-build) för att installera ditt eget bygge.

<a id="toolchain"></a>

## Byggverktyg

På macOS eller Windows använder du [Docker](#docker) eller [devcontainern](#devcontainer). För att bygga utan dem behöver du en Linux-dator med en 64-bitarsprocessor från Intel eller AMD. Installera:

- **JDK 17**
- Python 3
- Ett Android SDK med **plattform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 och CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Med Docker installerat kör skriptet i [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) bygget i en container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Om du vill köra skriptet i en container som använder en extern Docker-daemon läser du först notisen om `HOST_WORKDIR` i `build.sh`.

På en ARM-dator, till exempel en Mac med Apple-chip, använder du devcontainern i stället. Din containerprogramvara måste kunna köra Intel-program (x86-64), till exempel via Rosetta.

## Devcontainer

Öppna kodförrådet i VS Code, välj **Öppna igen i container** och kör sedan kommandona under [Byggverktyg](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mäta kontrollpanelens prestanda från en dator

För daglig användning, se [Prestanda](/sv/manage/performance/). Om du vill jämföra en kontrollpanel med och utan entitetsfilter använder du en lokal kopia av [ha-panelds kodförråd](https://github.com/panel-assistant/android).

Du kan inte göra jämförelsen om **Entitetsfiltrering** saknas på panelens sida **Konfigurera**. Då styr Panel Assistant 1.1 filtret och det går inte att stänga av.

Om panelen har appversion 1.1 och hanteras av Panel Assistant 1.1 måste **REST API** vara aktiverat. Annars får skriptet HTTP-fel 403. Så länge **REST API** är aktiverat kan alla i ditt nätverk använda API:et utan lösenord.

1. Om panelen behöver **REST API** aktiverar du det under **Konfigurera**, **System**. Använd själva panelen eller Panel Assistant, inte panelens webbsida på en annan dator.
2. Aktivera **Entitetsfiltrering** på sidan **Konfigurera** och vänta tills kontrollpanelen har lästs in igen. Öppna vyn du vill mäta och kör sedan följande kommando med panelens adress:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Stäng av **Entitetsfiltrering** och vänta tills kontrollpanelen har lästs in igen. Skriptet kan inte upptäcka om du byter vy. Behåll därför samma vy och arbetsbelastning och kör sedan:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Jämför de två resultaten:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Återställ **Entitetsfiltrering** till den tidigare inställningen. Om du aktiverade **REST API** för mätningen stänger du av det igen.

En körning tar som standard tre minuter, med 30 sekunders uppvärmning och en avläsning var tionde sekund. Skriptet skriver aldrig över en befintlig utdatafil. Den första begäran kan skapa en privat installationsnyckel i panelappen.

Skriptet avvisar en körning om:

- det förväntade filterläget inte är aktivt eller filtreringen går över till reservläget
- filterrevisionen, renderarens generation, bygget eller konfigurationen ändras under körningen
- det återstår färre än tre mätvärden, färre än tre värden för hela panelens processoranvändning eller färre än tre värden för den nativa renderarens processoranvändning.

Resultatfilen anger de exakta orsakerna. Jämförelsen kan också avvisas om panelen, Home Assistant-instansen, kontrollpanelen eller någon relevant inställning skiljer sig åt.

Webbläsarmätningar som är äldre än 15 sekunder rapporteras som avstannade och utelämnas ur sammanfattningarna.

Antalet ofiltrerade entiteter är det senast synkroniserade antalet och uppdateras inte i realtid.

JSON-filen utelämnar panelens och Home Assistants URL:er, panelens id, sökvägen till kontrollpanelen och entitets-id:n.

<a id="signing"></a>

## Signering

Felsökningsbyggen kräver inga signeringsinställningar. De använder den incheckade `debug.keystore` eller din egen nyckel om den anges i `keystore.properties`. Officiella versioner signeras med projektets privata nyckel.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Växla mellan den officiella appen och ditt eget bygge

Android vägrar att installera en uppdatering som signerats med en annan nyckel. När du växlar mellan en officiell version, en version signerad med egen utgivningsnyckel och ett felsökningsbygge måste du därför avinstallera först.

1. Ta en fullständig krypterad `.hpb`-säkerhetskopia med **Hämta säkerhetskopian** under **Installera → Säkerhetskopiering och återställning**. Kontrollera att filen sparades. Vid avinstallationen försvinner profiler, inlärt tillstånd och historik.
2. Läs avsnittet om din panel i [Innan du tar bort ha-paneld](/sv/manage/removal-risks/).

   På vissa paneler går det efter avinstallationen inte längre att komma åt Androids inställningar eller nätverksfelsökning. Då kan du behöva använda en återställningsmetod för att installera appen igen.

3. Välj **Konfigurera → Ta bort från den här panelen** i Home Assistant. Starta inte om panelen förrän det andra bygget är installerat.

   Om du i stället vill avinstallera via ADB kör du båda kommandona:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Det första kommandot tar bort behörigheten som enhetsadministratör, som blockerar avinstallationen. Hoppa över det om appen inte är aktiv som enhetsadministratör. Om `pm uninstall` returnerar `DELETE_FAILED_DEVICE_POLICY_MANAGER` kör du det första kommandot, väntar en sekund och försöker sedan igen.

4. Installera det andra bygget och [återställ sedan säkerhetskopian](/sv/manage/updates-and-recovery/) via **Installera → Återställ**. Panelen lär sig sin entitetskatalog på nytt och bygger åter upp historiken för närhet och omgivning.

För att byta tillbaka upprepar du stegen med en ny säkerhetskopia. För den officiella appen, se [Installera om på den här panelen](/sv/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Signera dina egna byggen

1. Skapa en nyckel:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Kopiera [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) till `keystore.properties` och fyll i filen. Därefter signerar `assembleRelease` med utgivningsnyckeln.

Om du publicerar taggade versioner av en egen fork via GitHub Actions måste du också:

- ange samma nyckel via kodförrådets hemligheter i stället för `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` och `ANDROID_KEY_PASSWORD`
- ersätta det officiella signeringscertifikatets SHA-256-fingeravtryck med ditt eget överallt där det förekommer i kodförrådet (sök efter `ac619330`)
- ändra `RELEASE_REPOSITORY` i `.github/workflows/release.yml` så att det pekar på ditt eget kodförråd.

Arbetsflödet för utgivning avvisar APK-filer som signerats med någon annan nyckel.

:::danger
Checka aldrig in `keystore.properties` eller `.jks`-filen. Båda undantas av Git. Säkerhetskopiera nyckellagret och lösenordet. Utan dem kan du aldrig mer uppdatera dina egna byggen utan att först avinstallera dem.
:::
