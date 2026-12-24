---
title: Utviklingsmiljø
description: Verktøyene for å bygge panelappen, bruk av Docker og utviklingscontainere og signering av en egen variant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Du trenger ikke bygge ha-paneld for å bruke appen. Når du installerer på et panel, hentes en signert utgivelse. Denne siden er for bidragsytere og dem som vedlikeholder en egen variant av repositoriet. For en omvisning i kildekoden, se [kodegjennomgangen på DeepWiki](https://deepwiki.com/panel-assistant/android).

<a id="toolchain"></a>

## Byggeverktøy

Panelappen er en Android-app skrevet i Kotlin og bygd med Gradle. Den krever **JDK 17** og et Android SDK med **plattform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 og CMake 3.22.1**. CMake og NDK bygger den plattformspesifikke LED-driveren. Gradle-wrapperen låser Gradle-versjonen. Versjonene til avhengighetene står i [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Når verktøyene er installert lokalt:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Hvis du bare vil installere Docker, bygger [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) et Docker-bilde og kjører Gradle i det. Dockerfile-filen viser hvilke SDK-pakker som følger med. APK-filen havner i arbeidskopien. Bildet mellomlagres etter første bygging, og Gradles mellomlagrede data beholdes i et navngitt Docker-volum.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Hvis du kjører skriptet fra en container som snakker med en ekstern Docker-tjeneste, kan du lese merknaden om `HOST_WORKDIR` i `build.sh`.

<a id="devcontainer"></a>

## Utviklingscontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) låser de samme Android-verktøyversjonene for VS Code, slik at SDK og NDK ikke installeres på din egen maskin. Åpne repositoriet i VS Code, velg <span lang="en">**Reopen in Container**</span> og kjør Gradle-kommandoene ovenfor. Utviklingscontaineren på hovedgrenen for den publiserte appen bruker JDK 23. På 1.1-utviklingsgrenen bruker utviklingscontaineren JDK 17, samme versjon som CI bruker der.

<a id="the-root-helper"></a>

## Root-hjelperen

Gradle bygger og verifiserer begge de ABI-spesifikke root-hjelperne automatisk før appen bygges. Appen og hjelperne bygger inn samme identitet, beregnet ut fra alle hjelperens kildefiler, deklarasjonsfiler og kommandodefinisjoner. Dermed kan et lokalt appbygg ikke bli avhengig av utdatert privilegert kode uten at det blir oppdaget.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mål dashbordytelsen fra en datamaskin

Panelets egen statusside viser ytelse i daglig bruk. Se [Ytelse](/nb/manage/performance/). Repositoriet inneholder et innsamlingsskript som registrerer målinger utenfra for å sammenligne dashbordet med og uten entitetsfilter.

Hvis dashbordet uten filter overbelaster sin egen WebView, kan tallene på siden slutte å endre seg. Innsamlingsskriptet kjører fra en datamaskin og henter jevnlig tall fra panelappens eget ytelsesgrensesnitt, som tilhører REST API-et som fases ut (se [betjeningsreferansen](/nb/reference/api/#the-rest-api-is-deprecated)). Du kan dermed fortsatt følge prosessorbruken for hele panelet og, der root eller hjelperen er tilgjengelig, en plattformspesifikk måling av Chromium-tråden for gjengivelse. Skriptet registrerer også hvor gamle de siste nettlesermålingene er. Målinger som er mer enn 15 sekunder gamle, merkes som stanset selv om de sist registrerte verdiene fortsatt finnes.

Innsamleren endrer ikke konfigurasjonen. Den slår aldri entitetsfilteret av eller på og skriver det ikke om. Den første forespørselen kan opprette én privat installasjonsnøkkel i panelappens interne tilstand. Bruk samme dashbordvisning og belastning i begge forsøkene. Endre filteret i panelets nettgrensesnitt, vent til dashbordet er lastet på nytt og kjør deretter én kommando fra en arbeidskopi av [ha-paneld-repositoriet](https://github.com/panel-assistant/android) for hver tilstand:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Sammenlign resultatene:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Hvert forsøk varer som standard i tre minutter, med 30 sekunders oppvarming og måling hvert 10. sekund. `--pair-with` gjenbruker en ugjennomsiktig sammenlignings-ID fra det første resultatet. Slik kan sammenligningen avvise et annet fysisk panel, en annen konfigurert Home Assistant-instans eller et annet dashbord, eller en endret innstilling som påvirker målingen, uten å registrere de private verdiene. Den kan ikke oppdage at du manuelt bytter visning innen samme dashbord. Behold derfor samme synlige visning og belastning.

Innsamleren avviser et forsøk hvis forventet modus ikke er aktiv, hvis filterrevisjonen, gjengivelsesgenerasjonen, bygget eller konfigurasjonen endres under innsamlingen, hvis filtreringen går over til reserveoppførsel, eller hvis den ender med færre enn tre målinger, færre enn tre prosessormålinger for hele panelet eller færre enn tre plattformspesifikke prosessormålinger for gjengivelsen. Det avviste resultatet lagres likevel med nøyaktige grunner. En eksisterende resultatfil overskrives aldri.

JSON-filen utelater panelets URL og ID, Home Assistant-adressen og dashbordstien, entitets-ID-er, prosessnavn og filterets hashverdi. Panelet beregner de ugjennomsiktige fingeravtrykkene med en privat, tilfeldig 256-bits installasjonsnøkkel som aldri forlater panelet. Hvert sammenligningspar har egne fingeravtrykk, slik at de ikke kan brukes til å koble sammen separate målinger eller gjette panelets navn. Et panel som ikke kan lagre nøkkelen, avviser målingen. Antallet entiteter uten filter kommer fra den sist synkroniserte katalogen. Det hentes ikke direkte fra en overbelastet WebView og rapporteres som utilgjengelig når katalogen er tom. Tellerne for nettverks- og nettlesertrafikk normaliseres etter de faktisk observerte intervallene, slik at en uteblitt avlesning ikke forvrenger sammenligningen. Når nettleserens tids- og trafikkmålinger er utdaterte, utelates de fra sammendragene. Panelappen fortsetter å samle inn sine egne målinger av prosessor, minne, nettverk og gjengivelse.

<a id="signing"></a>

## Signering

Du kan bygge og kjøre ha-paneld uten å konfigurere signering. En arbeidskopi uten signeringskonfigurasjon bruker `debug.keystore` fra repositoriet til feilsøkingsbygg. Hvis `keystore.properties` angir signering, bruker feilsøkingsbyggene den nøkkelen i stedet. Offisielle utgivelser er signert med prosjektets private utgivelsesnøkkel, som aldri ligger i repositoriet.

Android nekter å oppdatere en installert app med en APK som er signert med en annen nøkkel. Skal du bytte mellom en offisiell utgivelse, din egen utgivelsesnøkkel og et feilsøkingsbygg, må du avinstallere først. Ta en fullstendig kryptert `.hpb`-sikkerhetskopi under **Installer** → **Sikkerhetskopi og gjenoppretting** (<span lang="en">**Install** → **Backup & restore**</span> i 1.0), og kontroller at filen er lagret. Ellers fjernes profiler, innlært tilstand og historikk ved avinstallering.

I utviklingsversjonene av 1.1 sjekker Panel Assistant hvordan panelet slår av skjermen. Hvis Panel Assistant kan identifisere metoden, aktiveres panelappen som enhetsadministrator bare hvis metoden kan bruke skjermlåsen i Android, også som reserveløsning.

Android hindrer avinstallering så lenge appen er aktiv som enhetsadministrator. På eldre installasjoner kan appen fortsatt ha denne tilgangen selv om panelet ikke trenger den.

Velg **Konfigurer → Fjern fra dette panelet** i Home Assistant. Hvis du heller vil avinstallere via ADB, kjører du den første kommandoen for å fjerne tilgangen som enhetsadministrator og deretter den andre for å avinstallere appen. Hopp over den første kommandoen hvis appen ikke er aktiv som enhetsadministrator.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Hvis `pm uninstall` returnerer `DELETE_FAILED_DEVICE_POLICY_MANAGER`, kjører du den første kommandoen hvis du hoppet over den. Vent ett sekund etter kringkastingen, og prøv deretter `pm uninstall` på nytt. Installer det andre bygget og gjenopprett sikkerhetskopien under **Installer** → **Sikkerhetskopi og gjenoppretting** → **Gjenoppretting** (<span lang="en">**Install** → **Backup & restore** → **Restore**</span> i 1.0). Se [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/).

Hvis du vil signere dine egne bygg konsekvent, kopierer du [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) til `keystore.properties` og fyller den ut. Når filen finnes, signeres `assembleRelease` med utgivelsesnøkkelen. En egen variant av repositoriet som publiserer taggede utgivelser via GitHub Actions, leverer i stedet samme nøkkel som hemmeligheter i repositoriet.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Legg aldri `keystore.properties` eller `.jks`-filen inn i Git. Begge er utelatt med gitignore. Ta sikkerhetskopi av nøkkellageret og passordet. Hvis de går tapt, kan du aldri publisere en oppdatering som installeres over dine tidligere bygg.
:::
