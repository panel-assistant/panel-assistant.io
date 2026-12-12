---
title: Enhedsprofilernes arkitektur
description: Sådan finder panelappen én uforanderlig profil pr. tjenestekørsel, matcher paneler og holder hardwareoplysninger adskilt fra kompilerede drivere.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Hvert understøttet panel har én kanonisk profil, der erklærer alt det, ha-paneld gør særligt for netop den hardware. De fælles funktionsmoduler bruger den valgte profil frem for at hardkode stier og særlige tilfælde. Derfor findes der ét svar på, hvad ha-paneld gør for panelet.

Profiler er versionerede YAML-dokumenter, der indlæses under kørsel. ha-paneld leverer uforanderlige, medfølgende profiler til projektets vedligeholdte hardware. Administratorer kan undersøge, kopiere, importere og aktivere lokale revisioner uden at genbygge Android-appen. Begge kilder bruger samme parser, validator, matchning og katalog over kompilerede drivere. YAML, der indlæses under kørsel, samler hardwarens oplysninger ét sted uafhængigt af appens udgivelser. De enkelte funktioner implementeres fortsat i kompilerede drivere.

Se [Panelprofiler under kørsel](/da/reference/profiles/) for arbejdsgangen og [Profilformat og kompatibilitet](/da/reference/profiles/format/) for dokumentmodellen.

<a id="profile-versus-driver"></a>

## Profil og driver

En profil beskriver hardwareegenskaber og vælger mekanismer. En driver implementerer en mekanisme.

- **Profil**: Panelidentitet, regler for fingeraftryk, navngivne firmware- og modelstrategier, mulige funktioner, typebestemte driverparametre, metadata for skærm, sensorer og SoC, passive referencelinks, anbefalede opdateringer og adgangsvejledning.
- **Driver**: Kompileret kode, der undersøger eller betjener en Android-API, en enhedsknude, en sysfs-klasse, en hjælpekommando eller en anden afgrænset mekanisme.

Adskillelsen sætter en sikkerheds- og vedligeholdelsesgrænse. En importeret profil kan kun vælge drivere, den kørende kerne kender. Den kan ikke indeholde eksekverbar kode, shellkommandoer, kommandoer til hjælpeprocessen, native biblioteker, ioctl-data eller en ny protokol. HTTPS-links til produkter og referencer vises kun. De hentes aldrig og fortolkes aldrig som input ved klargøring. En ny mekanisme kræver almindelig implementering og udgivelse af ha-paneld. Når den er i kataloget, kan senere paneler vælge den i YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Én fastlagt profil, så længe tjenesten kører

Forgrundstjenesten finder profilen én gang under opstart og giver samme uforanderlige resultat til sensorer, hardwarestyring, HTTP-grænsefladen og Panel Assistant-entiteter. Aktivering kræver derfor genstart. Ændrede man enkelte felter under kørsel, kunne eksisterende styreenheder, evdev-lyttere og Home Assistant-entiteter ende med forskellige opfattelser af panelet.

Den lokale aktivering på den selvstændige <span lang="en">**Profile**</span>-side i den udgivne 1.0-app foregår sådan:

1. Fortolk og validér ikke-betroet YAML uden at ændre kørselstilstanden.
2. Vis kandidatens nøjagtige hash, kompatibilitetsresultat, match, risici og forskelle fra den aktive revision.
3. Gem en uforanderlig, inaktiv revision. At gemme eller importere en revision ændrer aldrig i sig selv valget af aktiv profil.
4. Ved udtrykkelig aktivering registreres den nøjagtige ønskede revision og generation. HTTP-svaret sendes, og derefter genstartes tjenesten.
5. Find revisionen og opret alle styreenheder ud fra den.
6. Markér først aktiveringen som funktionsdygtig, når opstarten når det krævede kontrolpunkt.
7. Hvis revisionen ikke kan fastlægges, opstarten fejler, eller tjenesten ikke kommer op, vælges den senest fungerende revision, og tjenesten genstartes forsigtigt.

Rækkefølgen i trin 4 betyder, at HTTP-svaret sendes _før_ genstarten, så kalderen får resultatet, før forbindelsen afbrydes.

Lokal administration forbliver tilgængelig, hvis en profil svigter. Hvis ingen installeret panelspecifik profil kan køre, vælger ha-paneld normalt den medfølgende reserveprofil `generic.yaml`. Hvis den mangler eller er beskadiget, bevarer en nødkontrakt uden funktionserklæringer den lokale administration uden at antage hardwareunderstøttelse.

I det kompatible udviklingsmiljø med Panel Assistant 1.1 ligger det administrerede profilbibliotek i Home Assistant. **Kontrollér** forhåndsviser ugemt YAML på det valgte panel. **Gem profil** opretter en revision i biblioteket og kan opdatere den revision, som tildelte paneler følger. En tilsidesættelse for et bestemt panel har forrang frem for fælles standard for typen. Levering går stadig via panelets validering og aktivering ved genstart. **Gendannelse** er adskilt fra biblioteket, og en central tildeling eller standardregel kan tilsidesætte eller forhindre gendannelse.

<a id="sources-and-immutability"></a>

## Kilder og uforanderlighed

Medfølgende revisioner ligger i APK'en og kan ikke redigeres eller slettes. Redigering opretter en komplet lokal kopi, så den lokale fil aldrig afhænger af skjult tilstand, der kan ændres i den medfølgende kopi. De medfølgende filer findes i ha-paneld under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

På panelet gemmes importerede revisioner efter stabilt profil-id og SHA-256 med små bogstaver beregnet over deres nøjagtige YAML. Forhåndsvisningens token binder den lokale import til de kontrollerede byte. Det lokale katalogs generationsnumre forhindrer, at en forældet handling vælger en anden revision, efter at en anden administrator har ændret kataloget.

Panelet vælger en udtrykkeligt fastlåst revision eller et automatisk match. Når en inaktiv revision gemmes på panelet, ændres valget ikke.

<a id="matching"></a>

## Matchning

Automatisk matchning bruger kun uforanderlige buildoplysninger: Androids buildmodel og buildenhed, producentens egenskab for produktversion og Androids buildvisnings-id (`ro.build.display.id`, der matches som `build_display` i YAML). Matchningen undersøger aldrig sysfs og kører ingen privilegerede kommandoer.

Eksakte medfølgende produktidentiteter vurderes før medfølgende reservevalg for referenceplatforme som `px30`, `rk3326`, `rk3566` og `rk3576`, da flere producenter kan bruge samme SoC. Profilvalget sammenligner den højeste prioritet for en matchende gruppe og derefter profilprioriteten. Ved fuldstændig lighed vælges den medfølgende Generic-profil, eller nødkontrakten uden funktioner, hvis den medfølgende fil ikke er tilgængelig. Med de to prioritetsniveauer kan én profil have både en eksakt identitet og et reservevalg med lavere prioritet, uden at den brede regel slår et andet produkts eksakte regel. Lokale profiler og fællesskabsprofiler bruger kun deres matchregler som del af forhåndsvisningen. Reglerne deltager aldrig i automatisk valg. En lokal revision kan kun tilsidesætte den automatiske registrering ved udtrykkelig aktivering. Når revisionen er fastlåst, beholdes netop den revision uanset senere import.

I rækkefølge gør profilvalget følgende:

1. Bruger en udtrykkeligt fastlåst revision, hvis den findes.
2. Læser ellers uforanderlige buildoplysninger og finder de medfølgende profiler, hvor produktidentiteten eller et reservevalg for en referenceplatform matcher.
3. Sorterer kandidater efter den højeste prioritet for en matchende gruppe og derefter efter profilprioritet.
4. Vælger den medfølgende `generic.yaml`, hvis intet matcher, eller de bedste kandidater har helt samme prioritet.
5. Vælger nødkontrakten uden funktioner, hvis den medfølgende Generic-profil mangler eller er ugyldig.

Ved usikkerhed vælges Generic og derefter nødkontrakten frem for at gætte på hardwaren.

Navngivne strategier i kernen kan udlede et lille sæt afgrænsede værdier af samme oplysninger, f.eks. en produktvariant der ændrer det lokale modelnavn eller anbefalet skærmtæthed. Skemaet har ingen generel scriptingfunktion, vilkårlige udtryk eller en sektion til betingede ændringer. Profiler kan indeholde målt nærhedskalibrering, herunder observationer på afstand og tæt på samt et valideret vinkemønster. Appen kontrollerer stadig den aktuelle kilde under kørsel, før den bruges.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Sådan tåler profiler variationer

En profil erklærer **mulige funktioner og særlige hardwareforhold**. Driveren undersøger stadig den aktuelle enhed, hvis platformen tilbyder en pålidelig kontrol. Profilen siger, hvor og hvordan driveren skal lede. Kontrollen afgør, om grænsefladen faktisk findes og kan tilgås.

Nogle forhold kan ikke opdages generelt og skal derfor stå i profilen: SoC-model og CPU-kernetype, en særskilt knude til knappernes bagbelysning, en evdev-knaptilknytning, firmwareafhængig sensoradfærd, skærmens fysiske PPI eller et kendt fungerende id for en opdateringsfil, der styres af kernen. Filens URL, version og signeringshash er indbygget i kernen og kommer ikke fra YAML. Ved deling af profilen skal der være belæg for disse oplysninger og deres kompatibilitet.

Det betyder:

- **Generic er konservativ.** Standard-Android-sensorer, tilgængelige CPU-regulatorer og andre sikre veje kan observeres. Relæer, evdev-knapper, producentradioer, klimachips, opdateringsfiler og privilegerede stier er udeladt, indtil en gennemgået profil erklærer dem.
- **Erklæringer giver ingen adgang.** En root-driver er utilgængelig, når livekontrol af `su` eller hjælpeprocessen fejler.
- **Funktionerne begrænses ved fejl.** Grænsefladen og diagnostikken skelner mellem en erklæret funktion, faktisk tilgængelighed og manglende rettigheder.
- **En profil udvider aldrig hjælpeprotokollen.** Kommandoer til root eller hjælpeprocessen forbliver kompilerede, autentificerede, afgrænset af en tilladelsesliste og begrænset uafhængigt af YAML.

<a id="generic-passive-draft"></a>

## Passiv Generic-kladde

Et ukendt panel kan eksportere en kladde udelukkende ud fra passive oplysninger. Ved oprettelse læses det uforanderlige fingeraftryk og et afgrænset sæt Android-observationer. Processen må ikke skrive til hardware, ændre indstillinger, køre `su`, kalde hjælpeprocessen eller aktivt afsøge ukendte grænseflader.

Kladden indeholder bevidst ukendte værdier og TODO-punkter. En bidragyder får dermed et sikkert, reproducerbart udgangspunkt uden at behandle filnavne og salgsoplysninger som dokumentation for en funktion. Se [Begynd med Generic](/da/reference/profiles/#starting-from-generic).

<a id="schema-and-compatibility"></a>

## Skema og kompatibilitet

Profilskemaets beskrivelse og driverkataloget er typebestemte kontrakter, som den kørende app bruger ved validering. Den selvstændige <span lang="en">**Profile**</span>-side i 1.0 viser oplysningerne. I udviklingseditoren til 1.1 leverer det valgte panel skemaet og validerer YAML. Almindelige ukendte felter giver valideringsfejl. Krævede id'er for drivere og opskrifter skal findes i den kørende kerne. Kun skema 2 accepteres som dokumentformat. Panelet kan stadig identificere, eksportere og slette gemte revisioner med skema 1. De kan ikke aktiveres eller bruges til tilbagerulning.

Profilens indholdsversion er uafhængig af dokumentskemaet. Installerede profiler valideres igen efter en appopdatering, og en inkompatibel lokal revision kan ikke erstatte en fungerende aktiv profil.

<a id="risks-highlighted-before-import"></a>

## Risici, som vises før import

Validering markerer adfærd med særligt store konsekvenser adskilt fra almindelige metadata. Forhåndsvisningen fremhæver stier, der kræver root, skrivning til relæer og GPIO, læsning og eksklusiv overtagelse via evdev, anbefalinger om at deaktivere pakker, metadata for ældre WebView-opdateringer og lokale profiler, der tilsidesætter et medfølgende match. Markeringerne peger på forhold, der skal gennemgås, og giver ingen tilladelse. Aktivering kræver stadig en nøjagtig, bekræftet revision, og hver driver håndhæver sin egen parametervalidering og sine livekontroller.

:::note
Læs om tillidsgrænserne for profilimport, root-hjælpeprocessen, `su` og HTTP-grænsefladen på lokalnettet i [Sikkerhed](/da/reference/security/).
:::
