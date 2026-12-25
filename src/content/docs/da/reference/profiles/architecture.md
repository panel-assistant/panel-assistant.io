---
title: Enhedsprofilernes arkitektur
description: Sådan vælger panelappen en profil, hvad en profil kan og ikke kan, og hvad der sker, hvis den svigter.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Følg vejledningen i [Panelprofiler under kørsel](/da/reference/profiles/) for at skrive, teste eller ændre en profil.

En profil er en YAML-fil med oplysninger om én type panel. Et panel bruger én profil ad gangen. Appen vælger den i denne rækkefølge:

1. Den nøjagtige profilrevision, der er valgt til panelet. Det kaldes en fastlåst profil.
2. Den medfølgende profil, der passer bedst til panelet.
3. Den medfølgende `generic.yaml`, hvis intet matcher, eller de bedste match står helt lige.
4. En nødtilstand uden hardwarefunktioner, hvis `generic.yaml` mangler eller er ugyldig. Du kan stadig administrere panelet lokalt.

Hvis panelet bruger den forkerte profil, eller en ny profil fungerer dårligt, kan du vælge en anden:

- **Panel Assistant 1.1 med panelapp 1.1:** Åbn **Alle paneler** → **Profiler** i Home Assistant. Find panelet under **Dine paneler**, og vælg **Automatisk** eller [en anden profil](/da/reference/profiles/#panel-assistant-11).
- **Panelapp 1.0:** Åbn [siden **Profil**](/da/reference/profiles/#panel-app-10) på panelet, vælg en anden profil, og vælg **Aktivér**. **Rul tilbage** gendanner den senest fungerende profil.

<a id="before-you-save-or-activate"></a>

## Før du gemmer eller aktiverer

I Panel Assistant 1.1 viser **Kontrollér** valideringsproblemer og forskelle fra det valgte panels aktive profil. Funktionen advarer ikke om de risikable indstillinger nedenfor. Se efter dem i YAML, før du gemmer, da det kan opdatere de paneler, der følger profilen:

- stier, der styres af root;
- skrivning til relæer eller GPIO;
- læsning og eksklusiv overtagelse via evdev;
- anbefalede intents til deaktivering af pakker;
- metadata for ældre WebView-artefakter;
- en lokal profil, der genbruger en medfølgende profils id.

Forhåndsvisningen på siden **Profil** i 1.0 fremhæver disse forhold.

<a id="profile-versus-driver"></a>

## Profil og driver

- **Profil**: Indeholder panelets identitet, matchregler, navngivne strategier, mulige funktioner, driverindstillinger og [andre felter](/da/reference/profiles/format/).
- **Driver**: Kode, der er indbygget i appen og kontrollerer eller betjener én hardwaremekanisme.

En profil kan kun vælge drivere, der allerede findes i den kørende app. Den kan ikke indeholde kode, scripts, udtryk, betingede ændringer, shellkommandoer, kommandoer til hjælpeprocessen, native biblioteker, ioctl-data eller en ny protokol. En ny mekanisme skal først tilføjes i en udgivelse af appen.

På siden **Profil** i 1.0 giver **Validér YAML** besked, hvis appen mangler en driver. I editoren i 1.1 validerer det valgte panel YAML.

Produkt- og referencelinks bruger HTTPS og vises kun. Appen henter aldrig indholdet af dem.

<a id="activation"></a>

## Aktivering

Når du skifter profil, genstartes appens tjeneste. På siden **Profil** i 1.0 foregår det sådan:

1. Appen validerer YAML uden at ændre panelets aktuelle drift.
2. Den viser kandidatens hash, kompatibilitet, matchresultat, risici og forskelle fra den aktive revision.
3. Når du gemmer eller importerer, gemmes en inaktiv revision, som ikke kan redigeres.
4. Når du aktiverer netop den revision, registrerer appen dit valg og genstarter tjenesten.
5. Appen markerer først aktiveringen som vellykket, når opstarten når det krævede kontrolpunkt.
6. Hvis profilen ikke kan indlæses, eller opstarten mislykkes, vælger appen den senest fungerende revision og genstarter.

### Panel Assistant 1.1

Med panelapp 1.1 ligger profilbiblioteket i Home Assistant:

- **Gem profil** gemmer en revision i biblioteket og kan opdatere de paneler, der har fået tildelt profilen.
- En profil, der er valgt til et bestemt panel, har forrang frem for standardprofilen for paneltypen.
- Panelet validerer stadig profilen og genstarter for at aktivere den.
- **Gendannelse** er adskilt fra biblioteket. En central tildeling eller standardindstilling kan tilsidesætte eller forhindre en gendannelse.

<a id="sources"></a>

## Kilder

[Medfølgende profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) ligger i APK'en og kan ikke redigeres eller slettes. Hvis du redigerer en af dem, oprettes en lokal kopi.

Panelet gemmer hver importeret revision efter profil-id og SHA-256-hashen af den nøjagtige YAML-tekst. Hashen skrives med små bogstaver. Ved import på panelet gemmes kun den nøjagtige YAML-tekst, du så i forhåndsvisningen.

<a id="matching"></a>

## Matchning

Matchningen læser Androids buildmodel og buildenhed, producentens produktversion og buildets visnings-id. `ro.build.display.id` hedder `build_display` i YAML. Panelapp 1.1 bruger flere oplysninger, bl.a. kort, hardware og OEM-mærke. Se [hele listen](/da/reference/profiles/format/#match).

Flere kort rapporterer `px30_evb`, så 1.1 kontrollerer også installerede pakker, bestemte systemfiler samt skærmens størrelse og pixeltæthed. Matchningen skriver ikke til hardware og kører ingen privilegerede kommandoer.

Eksakte produktmatch har forrang frem for medfølgende reserveprofiler til platforme som `px30`, `rk3326`, `rk3566` og `rk3576`. Appen sammenligner først den højeste prioritet blandt de matchende grupper og derefter profilernes prioritet.

Du skal aktivere eller tildele lokale profiler og fællesskabsprofiler. Panelet afviser sådanne profiler, hvis deres regler ikke matcher panelet. I 1.1 kan panelet acceptere en medfølgende profil til en anden model, så kontrollér modellen først. Et panel med en fastlåst profil beholder den nøjagtige revision, når du importerer en nyere.

Navngivne strategier, der er indbygget i appen, kan bruge disse oplysninger til at fastsætte enkelte værdier, f.eks. modelnavn eller pixeltæthed.

<a id="live-checks"></a>

## Kontrol under kørsel

Når Android tilbyder en pålidelig kontrol, bekræfter driveren, at hardwaren findes og er tilgængelig.

- **Generic er forsigtig.** Profilen kan f.eks. bruge Androids standardsensorer og tilgængelige CPU-regulatorer. Den udelader relæer, evdev-knapper, producentspecifikke radioer, klimachips og opdateringsfiler.
- **Generic kan bruge root.** Hvis panelet tilbyder den almindelige Android-kommando `su`, forsøger Generic at bruge den til f.eks. at tage skærmbilleder og styre CPU-hastigheden.
- **En profil giver ikke root-adgang.** En root-driver er utilgængelig, hvis kontrollen af `su` eller hjælpeprocessen mislykkes under kørsel.
- **Manglende funktioner rapporteres.** Brugerfladen og diagnostikken viser, hvad der fungerer, og hvornår der mangler adgang.

Nogle oplysninger kan ikke registreres automatisk og skal derfor stå i profilen:

- SoC-model og CPU-kernetype;
- et særskilt knudepunkt til knappernes bagbelysning;
- tilknytning af evdev-knapper;
- firmwareafhængig sensoradfærd;
- skærmens fysiske pixeltæthed i PPI;
- id'et på en opdateringsfil, der vides at fungere. Filens URL, version og hash for underskriveren er indbygget i appen.

En profil kan også indeholde kalibreringsdata fra målinger med nærhedssensoren. Appen kontrollerer sensoren under kørsel, før den bruger dataene.

<a id="generic-passive-draft"></a>

## Passiv Generic-kladde

På siden **Profil** i 1.0 på et panel, der bruger Generic, opretter **Generér enhedskladde** en profil, du kan arbejde videre med. Funktionen skriver ikke til hardwaren og undersøger den ikke aktivt. Den ændrer heller ikke indstillinger, kører `su` eller kalder hjælpeprocessen.

Ukendte værdier er markeret. Se [Begynd med Generic](/da/reference/profiles/#starting-from-generic).

Editoren i Panel Assistant 1.1 har ingen tilsvarende knap. Tag udgangspunkt i [det minimale eksempel på en fællesskabsprofil](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Skema og kompatibilitet

- Kun skema 2 accepteres som format. Gemte revisioner med skema 1 kan identificeres, eksporteres og slettes, men de kan ikke aktiveres eller bruges til tilbagerulning.
- Ukendte felter giver valideringsfejl. Krævede id'er for drivere og opskrifter skal findes i den kørende app.
- Appen validerer installerede profiler igen efter en opdatering. En inkompatibel lokal revision kan ikke erstatte en fungerende aktiv profil.

Læs om root, hjælpeprocessen og netværksadgang i [Sikkerhed](/da/reference/security/).
