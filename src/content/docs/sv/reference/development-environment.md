---
title: Utvecklingsmiljö
description: Verktyg för att bygga panelappen, byggmetoder med Docker och devcontainer och vad du behöver veta om signering när du vidareutvecklar en egen kopia.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Du behöver inte bygga ha-paneld för att använda det. En panelinstallation hämtar en signerad version. Den här sidan är till för den som bidrar till projektet eller underhåller en egen kopia av koden. Se [kodguiden på DeepWiki](https://deepwiki.com/panel-assistant/android) för en genomgång av källkoden.

<a id="toolchain"></a>

## Byggverktyg

Panelappen är en Android-app skriven i Kotlin och byggs med Gradle. Du behöver **JDK 17** och ett Android SDK med **plattform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 och CMake 3.22.1**. CMake och NDK bygger den nativa drivrutinen för lysdioder. Gradle-wrappern låser Gradle-versionen och versionerna för beroenden finns i [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

När verktygen är installerade lokalt:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Om du bara vill installera Docker kan [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) bygga en Docker-avbildning och köra Gradle i den. Dess Dockerfile listar vilka SDK-paket som ingår. APK-filen hamnar i ditt arbetskatalogträd. Avbildningen sparas efter första bygget och Gradles cache ligger kvar i en namngiven Docker-volym.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Om skriptet körs i en container som ansluter till en extern Docker-daemon läser du notisen om `HOST_WORKDIR` i `build.sh`.

## Devcontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) låser samma byggverktyg för Android i VS Code, så att SDK och NDK inte installeras på din dator. Öppna kodförrådet i VS Code, välj <span lang="en">**Reopen in Container**</span> (öppna igen i container) och kör sedan Gradle-kommandona ovan. Devcontainern i huvudgrenen för den publicerade appen använder JDK 23. I utvecklingsgrenen för 1.1 använder devcontainern JDK 17, samma version som CI använder där.

<a id="the-root-helper"></a>

## Root-hjälptjänsten

Gradle bygger och verifierar automatiskt båda ABI-specifika root-hjälparna innan appen byggs. Appen och hjälparna innehåller samma identitet, härledd från hjälparnas samtliga källfiler, deklarationsfiler och kommandodefinitioner. Därmed kan ett lokalt appbygge inte i tysthet använda gammal privilegierad kod.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mäta kontrollpanelens prestanda från en dator

Panelens egen statussida räcker för att följa prestanda i vardagen. Se [Prestanda](/sv/manage/performance/). Kodförrådet har ett insamlingsskript för att jämföra samma kontrollpanel med och utan entitetsfilter, mätt utanför panelen.

När en ofiltrerad kontrollpanel överbelastar sin WebView kan siffrorna på sidan sluta uppdateras. Ett insamlingsskript som körs från en dator läser i stället av panelappens prestandagränssnitt, som tillhör det äldre REST API ([styrreferensen](/sv/reference/api/#the-rest-api-is-deprecated)). Då går det fortfarande att mäta hela panelens processoranvändning och, om root eller hjälptjänsten är tillgänglig, göra en nativ avläsning av Chromiums renderingstråd. Skriptet registrerar också åldern på den senaste uppsättningen webbläsarmätningar. Allt som är äldre än 15 sekunder rapporteras som avstannat.

Skriptet ändrar inte din konfiguration. Det aktiverar, inaktiverar eller ändrar aldrig entitetsfiltret. Den första begäran kan skapa en privat installationsnyckel i panelappens interna tillstånd. Välj samma vy och arbetsbelastning för båda körningarna. Ändra filtret i panelens webbgränssnitt, vänta tills kontrollpanelen har lästs in igen och kör ett kommando från en lokal kopia av [ha-panelds kodförråd](https://github.com/panel-assistant/android) för varje läge:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Jämför de två resultaten:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

En körning tar som standard tre minuter, med 30 sekunders uppvärmning och en avläsning var tionde sekund. `--pair-with` återanvänder ett ogenomskinligt jämförelse-id från det första resultatet. Skriptet kan då avvisa en annan fysisk panel, en annan konfigurerad Home Assistant-instans eller kontrollpanel, eller en ändring av en inställning som påverkar mätningen, utan att spara dessa privata värden. Det kan inte upptäcka att du manuellt har valt en annan vy på samma kontrollpanel. Håll därför den synliga vyn och arbetsbelastningen lika.

Skriptet avvisar körningen om det förväntade läget inte är aktivt, om filterrevisionen eller renderarens generation ändras, om bygget eller konfigurationen ändras under mätningen, om filtreringen går tillbaka till reservläget eller om resultatet innehåller färre än tre mätvärden, färre än tre värden för hela panelens processoranvändning eller färre än tre värden för den nativa renderarens processoranvändning. Det skriver ändå det avvisade resultatet med de exakta orsakerna och skriver aldrig över en befintlig utdatafil.

JSON-filen utelämnar panelens URL och id, Home Assistants URL och sökvägen till kontrollpanelen, entitets-id:n, processnamn och filtrets hash. Panelen beräknar ogenomskinliga fingeravtryck med en privat, slumpmässig installationsnyckel på 256 bitar som aldrig lämnar panelen. Fingeravtrycken gäller endast ett jämförelsepar. De kan därför inte användas för att koppla ihop olika mätningar eller gissa panelens namn. En panel som inte kan spara nyckeln avvisar mätningen. Antalet ofiltrerade entiteter är det senast synkroniserade antalet i katalogen. Det kan inte läsas ut i realtid ur en överbelastad WebView och rapporteras som otillgängligt när katalogen är tom. Räknarna för nätverk och webbläsartrafik normaliseras efter de faktiska mätintervallen, så att en utebliven avläsning inte snedvrider jämförelsen. Gamla webbläsartider och trafikvärden utelämnas ur sammanfattningarna, medan mätvärden för processor, minne, nätverk och renderare från panelappen fortsätter att samlas in.

<a id="signing"></a>

## Signering

Du behöver inte ställa in signering för att bygga och köra ha-paneld. En lokal kopia utan signerarkonfiguration använder den incheckade `debug.keystore` för felsökningsbyggen. Om `keystore.properties` innehåller signeringsinställningar använder felsökningsbyggen den nyckeln i stället. Officiella versioner signeras med projektets privata utgivningsnyckel, som aldrig finns i kodförrådet.

Android vägrar att uppdatera en installerad app med en APK signerad med en annan nyckel. När du växlar mellan en officiell version, en version signerad med egen utgivningsnyckel och ett felsökningsbygge måste du därför avinstallera först. Innan dess tar du en fullständig krypterad `.hpb`-kopia via **Installera → Backup och återställning → Hämta säkerhetskopian** i utvecklingsversion 1.1 (<span lang="en">**Install → Backup & restore → Download backup**</span> i den utgivna panelappen 1.0) och kontrollerar att filen sparades. Annars försvinner profiler, inlärt tillstånd och historik vid avinstallationen.

I utvecklingsversionerna av 1.1 kontrollerar Panel Assistant hur panelen stänger av skärmen. Om Panel Assistant kan identifiera metoden aktiveras panelappen som enhetsadministratör bara om metoden kan använda Androids skärmlås, även som reservlösning.

Android blockerar avinstallationen så länge appen är aktiv som enhetsadministratör. I äldre installationer kan appen ha kvar behörigheten även om panelen inte behöver den.

Välj **Konfigurera → Ta bort från den här panelen** i Home Assistant. Om du hellre vill avinstallera via ADB kör du det första kommandot för att ta bort behörigheten som enhetsadministratör och sedan det andra för att avinstallera appen. Hoppa över det första kommandot om appen inte är aktiv som enhetsadministratör.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Om `pm uninstall` returnerar `DELETE_FAILED_DEVICE_POLICY_MANAGER` kör du det första kommandot om du hoppade över det. Vänta en sekund efter att meddelandet har sänts ut och försök sedan med `pm uninstall` igen. Installera det andra bygget och återställ sedan säkerhetskopian via **Installera → Backup och återställning → Återställning** i utvecklingsversion 1.1 (<span lang="en">**Install → Backup & restore → Restore**</span> i den utgivna panelappen 1.0). Se [Uppdateringar och återställning](/sv/manage/updates-and-recovery/).

För att alltid signera dina egna byggen med samma nyckel kopierar du [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) till `keystore.properties` och fyller i den. När filen finns signerar `assembleRelease` med utgivningsnyckeln. En avknoppning som publicerar taggade versioner via GitHub Actions använder i stället kodförrådets hemligheter för samma nyckel.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Checka aldrig in `keystore.properties` eller `.jks`-filen. Båda undantas av Git. Säkerhetskopiera nyckellagret och lösenordet. Om du förlorar dem kan du inte längre publicera en uppdatering som installeras ovanpå något av dina egna byggen.
:::
