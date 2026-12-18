---
title: Test og fejlfinding af profiler
description: Afprøv en panelprofil trin for trin på fysisk hardware, dokumentér resultaterne, og gendan en fungerende revision, hvis kandidaten fejler.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

En gyldig YAML-fil er ikke i sig selv en verificeret hardwareprofil. Validering viser, at ha-paneld kan fortolke dokumentets struktur sikkert. Test i trin afgør, om oplysningerne og de valgte drivere passer til det fysiske panel.

<a id="before-activation"></a>

## Før aktivering

Sørg for, at nogen fysisk kan se og røre panelet, når en kandidat påvirker skærmens strømstyring, inputregistrering, LED'er, relæer, startapps, pakker eller hardware med krav om forhøjede rettigheder. Genstart ikke et fjernpanel, afinstallér ikke panelappen, og flash ikke panelet som led i profiltesten. Genstart aldrig et fjernpanel, der er låst med pinkode. Androids filbaserede kryptering kan forhindre ha-paneld i at starte, før panelet er låst op.

Kontrollér, at den aktive revision fungerer, og bekræft målet for gendannelse, før du gør ændringen klar. Brug den selvstændige side <span lang="en">**Profile**</span> i den udgivne panelapp 1.0. Åbn **Alle paneler** → **Profiler** i Panel Assistant 1.1 med panelapp 1.1. Vælg panelet under **Panelværktøjer**, og åbn **Gendannelse**. Eksportér eller behold den nøjagtige YAML for både aktiv revision og ny kandidat. Sørg for, at panelet fortsat kan nås via den lokale administrationsgrænseflade, og at et normalt betjeningspanel er konfigureret, før du tester skærmens adfærd.

<a id="staged-test-sequence"></a>

## Testforløb i trin

<a id="stage-1-identity-and-matching-only"></a>

### Trin 1: Kun identitet og matchning

Begynd med metadata, krav og eksakte matchregler. Udelad valgfri hardware. På siden <span lang="en">**Profile**</span> i 1.0 importerer og validerer du uden at aktivere. I editoren i Panel Assistant 1.1 vælger du målpanelet under **Kontrollér på** og vælger **Kontrollér** for at validere og sammenligne ugemt YAML på panelet. Kontrollér, at det tilsigtede fingeraftryk matcher, og at lignende enheder ikke gør, især paneler med samme Rockchip-referencemodel. Hvis en profil også har et bredt reservevalg, skal gruppen have lavere grenprioritet. Test en kollision på tværs af profiler, hvor et andet produkts eksakte regel skal vinde.

Aktivér denne minimale revision først. Gem en inaktiv lokal revision i 1.0, før du aktiverer den. I den administrerede arbejdsgang i Panel Assistant 1.1 skal du gemme en selvstændig profil, før du tildeler den til testpanelet. Ændringer af en delt profil kan ved gemning opdatere de paneler, der følger den. Bekræft, at tjenesten kommer tilbage, den tilsigtede revision kører, de funktioner, der virker sikkert i Generic, stadig virker, og tilbagerulning genaktiverer den tidligere revision. Undersøg den gældende centrale tildeling eller standardregel, før du regner med, at et administreret panel bliver på den gendannede revision.

<a id="stage-2-standard-android-capabilities"></a>

### Trin 2: Standardfunktioner i Android

Tilføj oplysninger om skærm og sensorer samt almindelige Android-mekanismer. Kontrollér lysstyrke, lyd, navigation, visning af betjeningspanelet, lys- og nærhedssensorer stillet til rådighed af Android samt funktionsrapporten. En profil skal fortsat fungere med færre funktioner, hvis Android ikke stiller en valgfri sensor til rådighed.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Trin 3: Passive kandidater og dokumentation uden skrivning

Tilføj mulige stier eller firmwarevarianter med belæg i passiv diagnostik. Sammenlign erklæringen med det aktuelle resultat i diagnostikken. En kompileret driver eller et enhedsnavn fundet i firmwaren er ikke nok. Målpanelet skal faktisk stille grænsefladen til rådighed og give adgang til den under kørsel.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Trin 4: Én synlig hardwarefunktion ad gangen

Test én LED, knap, ét relæ eller én skærmmekanisme pr. revision. Sørg for, at den fysiske virkning er synlig, og at der findes en gendannelsesvej, som ikke afhænger af den nye betjening. Ved en kandidat, der slukker skærmen, skal du bevise, at den kan vækkes lokalt, f.eks. ved berøring eller en fysisk knap, før du gør dig afhængig af Home Assistant eller en nærhedssensor. ha-paneld må aldrig efterlade panelet med sort skærm uden mulighed for at få det til at reagere.

For inputenheder skal du bekræfte hændelsessti, type, kode, hændelser ved tryk og slip, og om eksklusiv overtagelse blokerer en vigtig Android-handling. Overtag ikke en strøm- eller navigationsknap bare på grund af et tilsyneladende passende hændelsesnummer.

Ved relæer og nettilsluttet hardware skal du bruge en elektrisk sikker testbelastning under opsyn og kontrollere både tændt og slukket. Antag aldrig, at et fysisk relæ findes, alene fordi sysfs viser en tilsyneladende relæenhed.

<a id="stage-5-authority-dependent-behaviour"></a>

### Trin 5: Adfærd, der kræver særlige rettigheder

Test først en erklæret privilegeret adgangsvej, når standardvejen fungerer. Kontrollér de faktiske rettigheder uafhængigt af erklæringen i profilen.

En driver, der bruger root eller hjælpeprocessen, skal forblive afgrænset til den kompilerede handling og validerede parametre. Afprøv de almindelige fejlsituationer: manglende hjælpeproces, afvist `su`, utilgængelig enhedsknude og forkert formateret tilbagemelding.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Trin 6: Genstart, opgradering og gendannelse

Genstart ha-paneld via arbejdsforløbet for profilaktivering. Afprøv derefter kun en almindelig enhedsgenstart på hardware under opsyn, hvor genstart ellers er sikker. Bekræft, at den valgte revision kommer tilbage, at tab af rettigheder rapporteres uden at systemet gætter, og at administrationsgrænsefladen stadig virker, hvis en drivers kontrol fejler.

Forhåndsvis en bevidst ugyldig eller inkompatibel kandidat, og kontrollér, at den ikke kan aktiveres ad normal vej. En lokal forhåndsvalidering skal lykkes i 1.0, før du bruger <span lang="en">**Save revision**</span>. Brug **Kontrollér** på målpanelet i editoren i Panel Assistant 1.1, før du gemmer eller tildeler. Afprøv også i et udviklingstestmiljø, at en allerede installeret revision bliver inkompatibel efter en kerneopgradering, og bekræft, at appen automatisk ruller tilbage til den senest fungerende revision. Kontrollér, at ændrede funktioner både fjerner forældede automatiske entiteter fra Home Assistant og tilføjer de nye.

<a id="what-to-record"></a>

## Hvad skal registreres?

Registrér følgende dokumentation for hver testet funktion:

- Panelets producent og model samt Androids nøjagtige produktversionsstreng.
- Profil-id, version, revision og indholdshash.
- ha-paneld-version.
- Android-version og ABI.
- Den faktisk tilgængelige adgangsvej: standard-Android, hjælpeproces, producentens `su` eller det udtrykkeligt erklærede alternativ.
- Passive diagnostikoplysninger, som understøtter drivervalget.
- Det observerede fysiske resultat og resultatet af gendannelsen.
- Testede firmwareversioner og vigtige versioner, der ikke er testet.
- Funktioner, der mangler, er afvist eller virker med begrænsninger.

Offentliggør ikke paneladresser, panel-id'er, Wi-Fi-oplysninger, MQTT-login, Home Assistant-URL'er eller -tokens, indhold fra betjeningspanelet eller private pakke- og appdata.

<a id="troubleshooting"></a>

## Fejlfinding

<a id="the-yaml-will-not-import"></a>

### YAML-filen kan ikke importeres

Brug feltstien samt linje- og kolonnenummeret i fejlen. Hyppige årsager er dublerede nøgler, indrykning, et ukendt felt, en enkeltværdi af forkert type, en ikke-understøttet enumværdi eller et driver-id, eller et dokument til et nyere skema. Flyt ikke ukendte felter til en anden sektion for at komme uden om fejlen. Validér med målpanelets skema og driverkatalog.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen kræver en nyere kerne eller en manglende driver

Det nuværende ha-paneld-build kan ikke fortolke den ønskede adfærd sikkert. Opdatér til en kompatibel udgivelse, eller begræns profilen til de mekanismer, den faktisk behøver. Installation af en hjælpeproces eller tildeling af root kan ikke tilføje en driver, som ikke er kompileret ind i appen.

<a id="the-profile-does-not-match"></a>

### Profilen matcher ikke

Sammenlign kladdens fingeraftryk nøjagtigt med reglen, også producentens tegnsætning og produktversionens format. Ret hellere en afgrænset regel end at tilføje et bredt SoC-alias. Ved lige prioritet blandt medfølgende profiler vælges Generic. Ret dokumentationen og rækkefølgen, så eksakte regler kommer før reservevalg, frem for blindt at hæve prioriteterne. Lokale profiler og fællesskabsprofiler kræver stadig udtrykkeligt valg, uanset deres matchprioritet.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen validerer, men en funktion er utilgængelig

Valideringen bekræfter erklæringen og parametrene. Den kontrollerer ikke fysisk hardware. Se resultatet af den aktuelle kontrol og de aktuelle rettigheder. Enhedsknuden kan mangle i den pågældende firmware, SELinux kan afvise appen, en erklæret privilegeret adgangsvej kan være utilgængelig, eller den solgte model kan mangle hardware fra en beslægtet variant.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktivering afventer, og siden mister forbindelsen

En kort afbrydelse under genstart af tjenesten er forventet. Siden <span lang="en">**Profile**</span> i den udgivne 1.0-app aflæser løbende opstartstilstand og katalog. Forbind til det samme panel igen. Kontrollér, om kandidaten blev aktiv, afventede kortvarigt eller automatisk blev rullet tilbage. Kontrollér den rapporterede, kørende revision i editoren i Panel Assistant 1.1, når panelet har forbindelse igen. En gemt tildeling bekræfter ikke i sig selv aktivering.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten blev automatisk rullet tilbage

Behold den senest fungerende revision aktiv. Kontrollér på et centralt administreret panel, om en tildeling eller fælles standard kan tilsidesætte eller forhindre gendannelse. Eksportér eller behold den mislykkede kandidat, og undersøg dens aktiveringsdiagnostik, før du redigerer den til en ny revision. Forsøg ikke gentagne gange at aktivere de samme byte. Begræns ændringen til én funktion, bekræft krav og rettigheder, og test igen.

<a id="a-save-preview-or-activation-is-stale"></a>

### Forhåndsvisningen ved gemning eller aktiveringen er forældet

Validér den uændrede YAML igen på siden <span lang="en">**Profile**</span> i 1.0, hvis forhåndsvisningen er forældet. Prøv derefter <span lang="en">**Save revision**</span> igen. Ved lokal gemning bruges et kortlivet engangstoken, der er bundet til de nøjagtige YAML-byte. Hvis aktiveringen melder en forældet katalogrevision, skal du opdatere kataloget, sammenligne igen og forsøge at aktivere den nøjagtige revision, du har gennemgået. Hvis en anden har opdateret den delte revision i editoren i Panel Assistant 1.1, skal du genindlæse og sammenligne igen eller vælge **Redigér en kopi** for at bevare din kladde som selvstændig profil.

<a id="the-local-profile-catalogue-is-full"></a>

### Det lokale profilkatalog er fuldt

Eksportér revisioner, du stadig skal bruge, og slet derefter forældede inaktive lokale revisioner. Kataloget begrænser bevidst det samlede antal revisioner, antallet under ét profil-id og den samlede mængde YAML-byte. Aktive, afventende og senest fungerende revisioner kan ikke slettes. Aktivér og afprøv en erstatning, før du fjerner en beskyttet revision beregnet til tilbagerulning.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant viser stadig en fjernet entitet

Lad den genstartede panelapp genoprette forbindelsen, så oprydningen når Home Assistant. Oprydningen kommer ikke frem, når panelet er offline. Kontrollér, at panelet har forbindelse, før du sletter entiteter manuelt.

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelet er mørkt, eller det reagerer ikke

Brug straks den etablerede lokale gendannelsesvej, og stop profilforsøgene. Gendan lysstyrke eller bagbelysning samt den senest fungerende profil. En profilkandidat er uacceptabel, hvis den kan efterlade skærmen mørk uden mulighed for at vække den, også selv om fjernvækkelse fra Home Assistant normalt virker.
