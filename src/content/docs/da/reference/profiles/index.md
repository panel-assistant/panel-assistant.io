---
title: Panelprofiler ved kørsel
description: Sådan beskriver en profil en model af et Android-vægpanel, og sådan skriver, tester og aktiverer du en profil.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofiler beskriver det særlige ved en model af et Android-vægpanel. De angiver, hvordan ha-paneld genkender den, hvilke kompilerede hardwaredrivere den kan bruge, hvad der vides om skærmen og sensorerne, og hvilke varianter der afhænger af firmwaren. Profiler er YAML-filer, der kan læses af mennesker. Du kan gennemgå, eksportere, redigere, importere og aktivere dem fra en kørende ha-paneld-installation uden at bygge Android-appen igen.

Denne side viser, hvordan du skriver en profil. Se [format og kompatibilitet](/da/reference/profiles/format/) for dokumentmodellen, [test og fejlfinding](/da/reference/profiles/testing/), før du aktiverer hardwarestyring, og [deling og bidrag](/da/reference/profiles/sharing/), før du udgiver en profil. Der findes også et særskilt katalog med [profiler fra fællesskabet](/da/reference/profiles/community/). Disse filer importeres manuelt og indgår ikke i appens medfølgende understøttelse.

Profilerne, der følger med appen, findes i ha-paneld-kodelageret under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Panelets Profile-side i version 1.0 med YAML for en medfølgende version i editoren, markeringer for anbefalinger om deaktivering af pakker, root-adgangsveje og WebView-artefaktmetadata samt observerede enhedsoplysninger nedenfor](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Hvad en profil kan gøre

En profil kan vælge mellem drivere og transformationer, som ha-paneld allerede leverer, og angive deres typebestemte parametre. Den kan beskrive hardwareoplysninger, matchregler, firmwarevarianter, skærmanbefalinger, mulige funktioner og de Android-rettigheder, der kan være relevante for panelet.

En profil kan ikke tilføje programkode, shellkommandoer, kommandoer til hjælpeprocessen, kernel-ioctl-kald, native biblioteker eller en ny hardwareprotokol. Hvis et panel skal bruge en mekanisme, der ikke findes i profileditoren eller formatreferencen, skal den først implementeres og gennemgås i selve ha-paneld. Det gør udvekslede YAML-filer gennemskuelige og forhindrer, at en profil fungerer som et vilkårligt root-script.

Profiler giver heller ingen rettigheder. En privilegeret driver er kun tilgængelig, hvis den nødvendige adgangsvej virker på panelet. Se [Rettigheder i standard-Android og via privilegerede adgangsveje](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Hurtig start uden udviklingsmiljø

Du skal bruge en ha-paneld-installation med profilunderstøttelse og en webbrowser. Du behøver hverken Android Studio, Gradle, Android SDK eller en lokal kopi af kodelageret.

**Udgivet panelapp 1.0.** Brug panelets selvstændige side <span lang="en">**Profile**</span>. Den udgivne panelapp viser nedenstående knapper på engelsk, når sproget er dansk.

1. Åbn panelets enhedsside i Home Assistant, vælg **Besøg**, og åbn så <span lang="en">**Profile**</span>. Hvis du opretter direkte forbindelse, skal du bruge den HTTP-port, panelet oplyser (`http://<panel-ip>:8888/profiles` med standardporten).
2. Hvis ha-paneld allerede genkender panelet, kan du bevare den nøjagtige aktive profilversion med <span lang="en">**Export**</span>. Medfølgende profiler er uforanderlige. <span lang="en">**Fork**</span> opretter en selvstændig lokal kopi til redigering.
3. Hvis panelet bruger **Generic**, skal du vælge <span lang="en">**Generate device draft**</span>. Kladden indeholder panelets fingeraftryk og markerer udtrykkeligt ukendte værdier og punkter, der skal udfyldes (TODO). Den gætter ikke på hardware, der kræver særlige rettigheder, og udfører ingen aktiv sondering.
4. Giv profilen et stabilt id med små bogstaver og en version. Udfyld oplysninger om oprindelse og kompatibilitet, og begynd med præcise matchregler. Brug [eksemplet nedenfor](#examples) og [formatreferencen](/da/reference/profiles/format/).
5. Brug <span lang="en">**Import**</span> og <span lang="en">**Validate YAML**</span> til at se den nye version. Gennemgå fingeraftrykket, driverne, hardwarestierne, ændringer i Home Assistant-entiteter og de nødvendige rettigheder.
6. Vælg <span lang="en">**Save revision**</span> for at gemme en uforanderlig, inaktiv version lokalt.
7. Følg [testtjeklisten](/da/reference/profiles/testing/). Sørg for, at en person er fysisk til stede ved ændringer af skærm, input, LED, relæer, pakker eller anden funktionalitet, der kræver særlige rettigheder. Vælg <span lang="en">**Activate**</span>, og bekræft den præcise version. Derefter genstarter panelappen.
8. Kontrollér efter genstart, at den forventede version og de forventede funktioner og Home Assistant-entiteter er aktive. Test <span lang="en">**Rollback**</span>. Hvis aktiveringen mislykkes, kan panelet gå tilbage til den senest fungerende version.

**Udviklingsversioner af Panel Assistant 1.1 med en kompatibel panelapp.** Åbn **Alle paneler** → **Profiler** i Home Assistant. Med en ældre integration viser den kompatible 1.1-panelapp en vejledning i den indlejrede side.

1. Indsæt YAML i editoren. Vælg målpanelet under **Kontrollér på**, og vælg derefter **Kontrollér**. Gennemgå panelets validering og sammenligning, før du gemmer. Kontrollen ændrer hverken biblioteket eller det kørende panel.
2. Vælg **Gem profil** for at gemme versionen i Home Assistant. En ny, selvstændig profil skal tildeles, før et panel bruger den. Når du gemmer en opdatering af en delt profil, kan de paneler, der bruger den, automatisk blive opdateret. Det gælder også offlinepaneler, når de opretter forbindelse igen.
3. Sørg for, at en person er fysisk til stede. Test en selvstændig profil med knappen **Prøv på …**, der viser navnet på det valgte panel. Kontrollér den aktive version og funktionerne, når appen igen er tilgængelig. Vælg panelet under **Panelværktøjer**, og åbn **Gendannelse** for at se mulighederne. En central tildeling eller standardprofilpolitik kan tilsidesætte eller forhindre en gendannelseshandling.

Gem den eksporterede YAML-fil til udveksling sammen med oplysningerne om dens oprindelse og resultaterne af de trinvise hardwaretests.

<a id="examples"></a>

## Eksempler

Eksemplet [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) bruger det offentlige profilskema. Det er undervisningsmateriale med fiktiv hardware. Det er et forsigtigt udgangspunkt baseret på standard-Android. Det aktiverer ingen producentprotokol, root-adgangsvej, hjælpeproces, relæ, evdev-input, opdateringsartefakt, ønsket pakketilstand eller klargøringsopskrift.

Ret id, oprindelsesoplysninger, det præcise fingeraftryk, de testede firmwareversioner og begrænsningerne, før du kontrollerer eksemplet på et rigtigt panel. Gem til test som inaktiv version på siden <span lang="en">**Profile**</span> i 1.0 eller som selvstændig profil i editoren **Profiler** i 1.1-udviklingsversionen. Et match alene tildeler ikke en fællesskabsprofil.

Hvis du vil se komplette profiler fra produktion, kan du eksportere en uforanderlig, medfølgende profil fra et kørende panel eller læse [de medfølgende YAML-filer](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). De bruger samme skema, men kan vælge kompilerede drivere med særlige rettighedskrav og artefakter administreret af kernen. Kopiér kun disse valg, hvis de kan underbygges på hardwaren.

<a id="the-profile-lifecycle"></a>

## Profilens livscyklus

ha-paneld behandler profilindhold som uforanderlige versioner. Livscyklussen nedenfor beskriver panelets lokale katalog og tilstand ved opstart, herunder den selvstændige arbejdsgang i den udgivne version 1.0.

- **Medfølgende.** Leveres med ha-paneld og kan ikke ændres. Profilen kan eksporteres eller kopieres til en ny profil.
- **Lokal inaktiv version.** Importeret eller oprettet på dette panel, valideret og gemt. Versionen bruges endnu ikke af de kørende controllere.
- **Afventer.** Den præcise version er godkendt til aktivering, og tjenesten genstarter.
- **Aktiv.** Versionen bruges til at oprette de aktuelle sensorer og hardwarecontrollere, bestemme hvilke funktioner brugerfladen viser, og gøre entiteter synlige for Home Assistant.
- **Senest fungerende version.** Det tidligere, gennemprøvede valg beholdes til gendannelse og manuel tilbagerulning, når opstarten med en ny version er gennemført.
- **Automatisk rullet tilbage.** Aktiveringen af en ny version mislykkedes, og panelet gik automatisk tilbage til den senest fungerende version.

Når en uforanderlig version gemmes, bindes den til det nøjagtige YAML-indhold fra forhåndsvisningen. Ved aktivering og sletning kontrollerer panelet desuden katalogets generation. Hvis en anden browser eller administrator har ændret kataloget, afvises handlinger baseret på den forældede visning. Opdatér visningen, og sammenlign igen, før du handler på den nye tilstand.

Sletning af en inaktiv, lokal version ændrer ikke det aktive panel. Slet først en aktiv eller senest fungerende version, når der er en anden brugbar gendannelsesvej.

<span lang="en">**Use automatic**</span> får et panel med en fastlåst profil til at genoptage matchning mod de medfølgende fingeraftryk ved næste kontrollerede genstart. Importerede versioner og versioner fra fællesskabet deltager aldrig i det automatiske valg. De kan kun fastlåses ved udtrykkelig aktivering.

<a id="starting-from-generic"></a>

## Begynd med Generic

`Generic` er det forsigtige standardvalg for et panel, der ikke genkendes. Profilen bruger almindelige Android-funktionskontroller og sikre undersøgelser under kørsel. Den gætter ikke på producentspecifik hardware, evdev-knapper, relæer, radioer, klimachips, opdateringsartefakter eller pakkehandlinger.

Brug derfor Generic som udgangspunkt for profiler fra fællesskabet.

1. Vælg <span lang="en">**Generate device draft**</span> på siden <span lang="en">**Profile**</span> i den udgivne version 1.0. Kladden indsamler de præcise værdier, ha-paneld kan læse fra systemets byggefelter for model, enhed og produktversion samt udvalgte, passive observationer. Gennemgå den særskilte, afgrænsede passive rapport, hvor følsomme oplysninger er maskeret, før du deler dine data.
2. Fjern følsomme oplysninger, og gennemgå rapporten, før du deler den. Rapporten er beregnet til support, men du har ansvaret for at fjerne panelnavne, adresser, Home Assistant-oplysninger, legitimationsoplysninger og indhold fra betjeningspanelet.
3. Tilføj først identitet og oprindelse. Brug et stabilt id med små bogstaver og et præfiks for forfatteren eller organisationen, f.eks. `org.example.wallpanel-x1`. Angiv en startversion, forfatter, kilde, licens, modenhed, de afprøvede firmwareversioner og kendte begrænsninger.
4. Tilføj snævre, præcise regler for fingeraftrykket. En producentmodel eller et præfiks i produktversionen er som regel sikrere end et bredt SoC-alias såsom `px30`, `rk3326`, `rk3566` eller `rk3576`, som forskellige paneler kan have til fælles.
5. Udelad ukendte funktioner, eller markér dem udtrykkeligt som ukendte. Et filnavn, en produktannonce eller en kernedriver kompileret ind i firmwaren viser ikke, om hardwaren er til stede, eller om en Android-app har adgang til den.
6. Tilføj én dokumenteret funktion ad gangen. Validér, sammenlign og test den, før du går videre.

Kladden bruger kun passiv læsning. Gør ikke undersøgende shellkommandoer eller enkeltstående root-forsøg til profilfelter. Hvis det faktisk kræver en ny aktiv undersøgelse eller driver, så foreslå en afgrænset ændring i ha-paneld med egen validering og egne tests.

<a id="matching-a-panel-safely"></a>

## Sikker matchning af paneler

Matchning er en sikkerhedsbeslutning. Et forkert match kan vælge en uegnet driver eller angive funktioner fra et andet produkt, der bruger samme referencekort.

Foretræk præcis produktidentitet i denne rækkefølge.

1. En producentmodel eller et enhedskodenavn, der er unikt for produktet.
2. Et præcist produktversionsformat eller et snævert, fast forankret præfiks.
3. En kombination af uafhængige firmwarefelter.
4. Et bredt SoC- eller referenceplatformalias udelukkende som et bevidst kompatibilitetsvalg, når intet bedre matcher.

Giv hver præcis matchgruppe en højere gruppeprioritet end det brede alternativ. ha-paneld sammenligner først den matchende gruppes prioritet og dernæst profilens. Hvis to medfølgende profiler står helt lige, vælger programmet som sikkerhedsforanstaltning Generic. Prioriteter gengiver den valgte rækkefølge, men kan ikke erstatte et snævert fingeraftryk.

Importerede profiler og profiler fra fællesskabet indgår aldrig i panelets lokale automatiske matchning, selv ved et præcist match. Et match hjælper administratoren med at bedømme, om filen passer. I den selvstændige arbejdsgang er det kun en udtrykkelig aktivering, der fastlåser den præcise lokale version og hashværdi. Et centralt administreret panel følger den tildelte biblioteksprofil eller den gældende delte standardprofil.

Brug et navngivet strategifelt, der administreres af kernen, til en understøttet forskel inden for samme hardwarefamilie, f.eks. en produktetiket eller en regel for skærmtæthed. Formatet indeholder intet generelt udtrykssprog og kan ikke ændre varianter vilkårligt. Nærhedssensorens skala, polaritet og binære eller intervalbaserede adfærd er bevidst udeladt som strategier. En profil kan gemme kalibreringsmålinger i `sensors.proximity_calibration`. Appen kontrollerer sensorkilden under kørsel. Brug særskilte profiler, hvis de navngivne strategier ikke kan beskrive en reel forskel i dataindsamling, driver, rettighedsgrænse eller gendannelse.

<a id="authority-standard-android-and-privileged-routes"></a>

## Rettigheder i standard-Android og via privilegerede adgangsveje

Profiler angiver mulige mekanismer. Kontroller under kørsel afgør, om panelet kan bruge dem.

### Standard-Android

Begynd her. Visning af betjeningspanelet, parring med Panel Assistant, almindelige Android-sensorer, lysstyrke, lyd, navigation og den lokale webbrugerflade kræver ikke root. Fastslå en ny profils identitet, og efterprøv dens funktioner med standard-Android, før du tilføjer en driver, der kræver særlige rettigheder.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Root fra producenten eller ha-panelds hjælpeproces

En kompileret driver kan kræve fungerende `su`-adgang fra producenten eller ha-panelds særskilt installerede root-hjælpeproces. At angive kravet giver ingen adgang, installerer ikke hjælpeprocessen og udvider ikke dens tilladelsesliste. Hjælpeprocessen autentificerer modparten og accepterer kun kompilerede kommandoer med afgrænset virkning. En profil leverer validerede parametre til kommandoerne og kan ikke levere kommandotekst.

Anbefal ikke at roote en enhed, der blev leveret uden root, blot for at opfylde en profils krav. Dokumentér de funktioner, der faktisk kan bruges. Se [root-adgang](/da/hardware/guides/root-access/) for hardwaresiden.

<a id="updating-an-installed-profile"></a>

## Opdatering af en installeret profil

Profilens indholdsversion og dokumentets skemaversion har forskellige formål. Hæv profilversionen, når viden om hardwaren eller profilens adfærd ændres. Skemaversionen ændres kun, når ha-paneld ændrer det sprog, dokumentet bruger.

Sammenlign en opdatering med den aktive version, og læs kompatibilitetsrapporten, før du gemmer. For en delt profil i 1.1-udviklingseditoren skal du kontrollere ændringen, før du gemmer, fordi de tildelte paneler automatisk kan følge den nye version. En opdatering af ha-paneld validerer installerede profiler igen, før de bruges. En fil kan ikke aktiveres, hvis den kræver en nyere kerne, en driver, der ikke er tilgængelig, eller et fremtidigt skema, der ikke understøttes.

Ændringer af matchning, en privilegeret driver, en sti, firmwarevariant, ønsket pakketilstand, klargøringsopskrift eller et opdateringsartefakt administreret af kernen kan ændre adfærden, selv hvis YAML-ændringen er lille. Gentag de relevante testtrin, og hæv profilversionen.

<a id="next-steps"></a>

## Næste trin

- [Profilformat og kompatibilitet](/da/reference/profiles/format/)
- [Test og fejlfinding](/da/reference/profiles/testing/)
- [Deling af og bidrag med profiler](/da/reference/profiles/sharing/)
- [Arkitektur for enhedsprofiler](/da/reference/profiles/architecture/)
- [Sikkerhedsmodel](/da/reference/security/)
- [Panelhardware](/da/hardware/)
