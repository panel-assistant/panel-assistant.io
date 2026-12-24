---
title: Ontwikkelomgeving
description: De toolchain voor de paneel-app, de Docker- en devcontainerroutes en wat een fork moet weten over ondertekenen.
sourceCommit: 396e908e6370b88a9fd555abcb67b0816c4cd6f4
---

Je hoeft ha-paneld niet te bouwen om het te gebruiken: bij het installeren van een paneel wordt een ondertekende release opgehaald. Deze pagina is voor bijdragers en iedereen die een fork onderhoudt. Zie de [codeverkenning op DeepWiki](https://deepwiki.com/panel-assistant/android) voor een rondleiding door de broncode.

## Toolchain

De paneel-app is een Android-app, geschreven in Kotlin en gebouwd met Gradle. Hij vereist **JDK 17** en een Android SDK met **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 en CMake 3.22.1** (CMake en de NDK bouwen het native ledstuurprogramma). De Gradle-wrapper legt de Gradle-versie vast en afhankelijkheidsversies staan in [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Met die toolchain lokaal geïnstalleerd:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Wil je alleen Docker installeren, dan bouwt [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) een image met vastgelegde versies van dezelfde toolchain en voert Gradle daarin uit. De APK komt in je werkboom terecht, het image wordt na de eerste build gecachet en Gradle-caches blijven in een benoemd Docker-volume bewaard.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Voer je het script uit vanuit een container die met een buitenliggende Docker-daemon communiceert, lees dan de opmerking over `HOST_WORKDIR` in `build.sh`.

## Devcontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) legt dezelfde Android-toolchain vast voor VS Code, zodat de SDK en NDK je eigen machine niet raken. Open de repository in VS Code, kies **Reopen in Container** en voer de bovenstaande Gradle-opdrachten uit. De devcontainer op de main-branch van de gepubliceerde app gebruikt JDK 23. Op de 1.1-ontwikkelbranch gebruikt de devcontainer JDK 17, dezelfde versie als CI op die branch.

## De root-helper

Gradle bouwt en verifieert automatisch beide ABI-specifieke root-helpers voordat het de app bouwt. De app en helpers bevatten dezelfde identiteit, afgeleid van elk helperbronbestand, elke header en elke opdrachtdefinitie. Zo kan een lokale app-build niet ongemerkt afhankelijk zijn van verouderde bevoorrechte code.

## Dashboardprestaties meten vanaf een computer

De eigen statuspagina van het paneel behandelt prestaties voor dagelijks gebruik; zie [Prestaties](/nl/manage/performance/). Voor een vastgelegde vergelijking van een dashboard met en zonder entiteitsfilter, gemeten van buiten het paneel, heeft de repository een verzamelscript.

Overbelast het ongefilterde dashboard zijn eigen WebView, dan kunnen de cijfers op de pagina stoppen. Een verzamelscript op een computer bevraagt in plaats daarvan de eigen prestatie-interface van de paneel-app, onderdeel van de verouderde REST-API (zie de [bedieningsreferentie](/nl/reference/api/#de-rest-api-wordt-uitgefaseerd)). Daardoor blijft de totale paneel-CPU zichtbaar en, met root of helper, een native meting van de Chromium-renderthread. Het registreert ook hoe oud de laatste browsermetingen zijn; boven 15 seconden gelden ze als vastgelopen in plaats van actueel.

Het verzamelscript verandert je configuratie niet. Het zet het entiteitsfilter nooit aan of uit en herschrijft het niet; het eerste verzoek kan één private installatiesleutel in de interne toestand aanmaken. Kies voor beide runs dezelfde dashboardweergave en belasting, wijzig het filter op de webinterface, wacht op herladen en voer vanuit een checkout van de [ha-paneld-repository](https://github.com/panel-assistant/android) voor elke toestand één opdracht uit:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Vergelijk de twee resultaten:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Elke run duurt standaard drie minuten, met 30 seconden opwarmen en elke 10 seconden een meting. `--pair-with` hergebruikt een ondoorzichtige vergelijkings-ID uit het eerste resultaat. Zo kan de vergelijking een ander fysiek paneel, een andere ingestelde Home Assistant of dashboard, of een gewijzigde relevante instelling weigeren zonder die private waarden vast te leggen. Een handmatig gekozen andere weergave binnen hetzelfde dashboard wordt niet ontdekt, dus houd zichtbare weergave en belasting gelijk.

Het script weigert een run als de verwachte modus niet actief is, de filterrevisie of renderergeneratie wijzigt, de build of configuratie tijdens verzamelen verandert, filtering terugvalt of minder dan drie monsters, drie totale paneel-CPU-monsters of drie native renderer-CPU-monsters overblijven. Het schrijft het geweigerde resultaat met de exacte redenen toch en overschrijft nooit een bestaand uitvoerbestand.

De JSON laat paneel-URL en -ID, Home Assistant-URL en dashboardpad, entiteits-ID’s, procesnamen en filterhash weg. Het paneel berekent ondoorzichtige vingerafdrukken met een private willekeurige 256-bits installatiesleutel die het nooit verlaat. De vingerafdrukken zijn uniek per vergelijkingspaar, zodat afzonderlijke metingen niet kunnen worden gekoppeld of gebruikt om een paneelnaam te raden. Kan het paneel de sleutel niet opslaan, dan weigert het de meting. Het ongefilterde entiteitsaantal is het laatst gesynchroniseerde catalogusaantal, geen live aantal uit de overbelaste WebView, en geldt als niet beschikbaar bij een lege catalogus. Netwerk- en browserverkeertellers worden genormaliseerd naar werkelijk waargenomen intervallen, zodat een gemiste meting de vergelijking niet vertekent. Verouderde browsertijden en verkeerssnelheden worden uit samenvattingen weggelaten, terwijl CPU-, geheugen-, netwerk- en renderercijfers uit de paneel-app wel verzameld blijven worden.

## Ondertekenen

Je hoeft ondertekening niet in te stellen om ha-paneld te bouwen en uit te voeren. Een checkout zonder ondertekeningsconfiguratie gebruikt de meegeleverde `debug.keystore` voor debugbuilds. Levert `keystore.properties` een ondertekeningsconfiguratie, dan gebruiken debugbuilds die sleutel. Officiële releases worden ondertekend met de privésleutel voor releases van het project, die nooit in de repository staat.

Android weigert een geïnstalleerde app bij te werken met een APK die met een andere sleutel is ondertekend. Wisselen tussen een officiële release, je eigen releasesleutel en een debugbuild vereist daarom eerst verwijderen. Maak daarvoor een volledige versleutelde `.hpb`-back-up via **Installeren → Back-up** en controleer of het bestand is opgeslagen; anders verwijdert het de profielen, geleerde toestand en geschiedenis.

In de ontwikkelversies van 1.1 controleert Panel Assistant hoe het paneel het scherm uitschakelt. Als Panel Assistant de methode kan bepalen, wordt de paneel-app alleen als apparaatbeheerder geactiveerd als die methode de schermvergrendeling van Android kan gebruiken, ook als terugvaloptie.

Android blokkeert de verwijdering zolang de app actief is als apparaatbeheerder. Bij oudere installaties kan de app die rechten nog hebben, ook als het paneel ze niet nodig heeft.

Kies in Home Assistant **Configureren → Van dit paneel verwijderen**. Als je de app liever via ADB verwijdert, trek je met de eerste opdracht de rechten als apparaatbeheerder in en verwijder je de app met de tweede. Sla de eerste opdracht over als de app geen actieve apparaatbeheerder is.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Als `pm uninstall` de fout `DELETE_FAILED_DEVICE_POLICY_MANAGER` geeft, voer je de eerste opdracht uit als je die hebt overgeslagen. Wacht na de broadcast één seconde en probeer dan `pm uninstall` opnieuw. Installeer de andere build en herstel daarna de back-up via **Installeren → Herstellen**. Zie [Updates en herstel](/nl/manage/updates-and-recovery/).

Om je eigen builds consequent te ondertekenen, kopieer je [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) naar `keystore.properties` en vul je het in; als het bestand aanwezig is, wordt `assembleRelease` met de releasesleutel ondertekend. Een fork die getagde releases via GitHub Actions publiceert, levert dezelfde sleutel in plaats daarvan als repositorysecrets aan.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Commit nooit `keystore.properties` of het `.jks`-bestand (beide staan in gitignore). Maak een back-up van de keystore en het wachtwoord: raak je ze kwijt, dan kun je nooit meer een update over je eigen builds heen publiceren.
:::
