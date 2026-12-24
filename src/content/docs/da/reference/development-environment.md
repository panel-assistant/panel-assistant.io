---
title: Udviklingsmiljø
description: Værktøjerne til at bygge panelappen, brug af Docker eller devcontainer og det, du skal vide om signering i en fork.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Du behøver ikke bygge ha-paneld for at bruge det. Når du installerer et panel, hentes en signeret udgivelse. Denne side er til bidragydere og dem, der vedligeholder en fork. Se [gennemgangen af kildekoden på DeepWiki](https://deepwiki.com/panel-assistant/android) for at få et overblik.

<a id="toolchain"></a>

## Byggeværktøjer

Panelappen er en Android-app skrevet i Kotlin og bygget med Gradle. Den kræver **JDK 17** og et Android SDK med **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 og CMake 3.22.1**. CMake og NDK bruges til at bygge den native LED-driver. Gradle-wrapperen fastlægger Gradle-versionen. Afhængighedernes versioner findes i [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Når værktøjerne er installeret lokalt:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Hvis du helst kun vil installere Docker, bygger [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) et Docker-image og kører Gradle i det. Dockerfilen viser de SDK-pakker, der følger med. APK-filen placeres i dit arbejdstræ. Docker gemmer imaget efter det første build, og Gradles cache bevares i en navngiven Docker-diskenhed.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Hvis du kører scriptet i en container, der kommunikerer med en ekstern Docker-daemon, skal du læse bemærkningen om `HOST_WORKDIR` i `build.sh`.

## Devcontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) fastlægger samme Android-værktøjer til VS Code, så hverken SDK eller NDK skal installeres på værtsmaskinen. Åbn repositoryet i VS Code, vælg <span lang="en">**Reopen in Container**</span>, og kør Gradle-kommandoerne ovenfor. Devcontaineren på hovedgrenen for den udgivne app bruger JDK 23. På udviklingsgrenen til 1.1 bruger den JDK 17, samme version som CI dér.

<a id="the-root-helper"></a>

## Root-hjælpeprocessen

Gradle bygger og kontrollerer automatisk begge ABI-specifikke root-hjælpeprocesser, før appen bygges. Appen og hjælpeprocesserne får indbygget samme identitet, afledt af samtlige kildefiler, headerfiler og kommandodefinitioner for hjælpeprocessen. Et lokalt app-build kan derfor ikke ubemærket bruge forældet kode med forhøjede rettigheder.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mål betjeningspanelets ydelse fra en computer

Panelets egen statusside viser ydelsen til daglig. Se [Ydeevne](/da/manage/performance/). Repositoryet har et indsamlingsscript til at registrere og sammenligne betjeningspanelets ydelse med og uden entitetsfilter, målt uden for panelet.

Hvis betjeningspanelet overbelaster sin WebView uden filter, kan tallene på siden holde op med at ændre sig. Kør i stedet indsamlingsscriptet fra en computer. Det aflæser panelappens egen ydelsesgrænseflade, der hører til det udfasede REST API. Se [referencen for panelstyring](/da/reference/api/#the-rest-api-is-deprecated). Dermed kan hele panelets CPU-forbrug stadig måles, og med root eller hjælpeprocessen kan Chromiums visningstråd også måles direkte. Scriptet registrerer også alderen på den seneste serie browsermålinger. Er den mere end 15 sekunder gammel, rapporteres målingen som gået i stå.

Indsamleren ændrer ikke din konfiguration. Den slår aldrig entitetsfilteret til eller fra og skriver det aldrig om. Den første forespørgsel kan oprette én privat installationsnøgle i panelappens interne tilstand. Vælg samme visning og arbejdsbelastning til begge forsøg, skift filteret i panelets webgrænseflade, og vent på, at betjeningspanelet indlæses igen. Kør så én kommando for hver tilstand fra en lokal kopi af [ha-panelds repository](https://github.com/panel-assistant/android):

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Sammenlign de to resultater:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Hvert forsøg varer som standard tre minutter, med 30 sekunders opvarmning og aflæsning hvert 10. sekund. `--pair-with` genbruger et uigennemsigtigt sammenlignings-id fra første resultat. Sammenligningen kan dermed afvise et andet fysisk panel, en anden konfigureret Home Assistant eller et andet betjeningspanel samt ændrede indstillinger med betydning for målingen, uden at gemme de private værdier. Den kan ikke registrere et manuelt skift til en anden visning på samme betjeningspanel, så behold samme synlige visning og arbejdsbelastning.

Indsamleren afviser et forsøg, hvis den forventede tilstand ikke er aktiv, hvis filterrevisionen, visningsmotorens generation, buildet eller konfigurationen ændres under indsamlingen, eller hvis filteret falder tilbage til sin reservetilstand. Det samme sker ved færre end tre bevarede målinger, tre CPU-målinger af hele panelet eller tre native CPU-målinger af visningsmotoren. Det afviste resultat gemmes stadig med de præcise årsager. Indsamleren overskriver aldrig en eksisterende outputfil.

JSON-filen udelader panelets URL og id, Home Assistants URL, betjeningspanelets sti, entitets-id'er, procesnavne og filterets hash. Panelet beregner de uigennemsigtige fingeraftryk med en privat, tilfældig installationsnøgle på 256 bit, der aldrig forlader panelet. Fingeraftrykkene er unikke for hvert sammenligningspar. Separate målinger kan derfor ikke kobles sammen gennem dem, og de kan ikke bruges til at gætte panelets navn. Et panel, som ikke kan gemme nøglen, afviser målingen. Antallet af ufiltrerede entiteter er det senest synkroniserede antal fra kataloget. Det aflæses ikke direkte fra den overbelastede WebView, og hvis kataloget er tomt, rapporteres det som utilgængeligt. Tællere for netværks- og browsertrafik normaliseres efter de faktisk observerede intervaller, så en udeblevet aflæsning ikke skævvrider sammenligningen. Forældede browsertider og trafikmålinger udelades fra oversigterne, mens panelappens egne målinger af CPU, hukommelse, netværk og visningsmotor fortsat indsamles.

<a id="signing"></a>

## Signering

Du behøver ikke konfigurere signering for at bygge og køre ha-paneld. En lokal kopi uden signeringskonfiguration bruger den medfølgende `debug.keystore` til debug-builds. Hvis `keystore.properties` angiver en signeringskonfiguration, bruges den pågældende nøgle i stedet til debug-builds. Officielle udgivelser signeres med projektets private udgivelsesnøgle, som aldrig ligger i repositoryet.

Android afviser en opdatering af en installeret app med en APK signeret med en anden nøgle. Når du skifter mellem en officiel udgivelse, en udgivelse signeret med din egen nøgle eller et debug-build, skal du derfor først afinstallere appen. Lav inden da en fuld krypteret `.hpb`-sikkerhedskopi under <span lang="en">**Install → Backup & restore → Download backup**</span> i den udgivne 1.0-app eller **Installér → Backup og gendannelse → Hent sikkerhedskopi** i udviklingsversionen 1.1, og kontrollér, at filen er gemt. Afinstallationen fjerner profiler, indlært tilstand og historik.

I udviklingsversionerne af 1.1 kontrollerer Panel Assistant, hvordan panelet slukker skærmen. Hvis Panel Assistant kan identificere metoden, aktiveres panelappen kun som enhedsadministrator, hvis metoden kan bruge Androids skærmlås, også som reserveløsning.

Android blokerer afinstallation, mens appen er aktiv som enhedsadministrator. På ældre installationer kan appen stadig have denne adgang, selv om panelet ikke har brug for den.

Vælg **Konfigurer → Fjern fra dette panel** i Home Assistant. Hvis du i stedet vil afinstallere via ADB, skal du køre den første kommando for at fjerne adgangen som enhedsadministrator og derefter den anden for at afinstallere appen. Spring den første kommando over, hvis appen ikke er aktiv som enhedsadministrator.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Hvis `pm uninstall` returnerer `DELETE_FAILED_DEVICE_POLICY_MANAGER`, skal du køre den første kommando, hvis du sprang den over. Vent et sekund efter udsendelsen, og prøv derefter `pm uninstall` igen. Installér det andet build, og gendan sikkerhedskopien under <span lang="en">**Install → Backup & restore → Restore**</span> i 1.0 eller **Installér → Backup og gendannelse → Gendannelse** i 1.1-udviklingsversionen. Se [Opdateringer og gendannelse](/da/manage/updates-and-recovery/).

Kopiér [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) til `keystore.properties`, og udfyld filen, hvis du vil signere dine builds med samme nøgle. Når filen findes, signerer `assembleRelease` buildet med udgivelsesnøglen. En fork, der offentliggør taggede udgivelser via GitHub Actions, angiver den samme nøgle som repository-hemmeligheder i stedet.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Commit aldrig `keystore.properties` eller `.jks`-filen. Begge ignoreres af Git. Sikkerhedskopiér nøglelageret og dets adgangskode. Mister du dem, kan du aldrig udgive en opdatering, der erstatter dine egne eksisterende builds på stedet.
:::
