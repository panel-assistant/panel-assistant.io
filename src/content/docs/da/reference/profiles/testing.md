---
title: Test og fejlfinding af profiler
description: Sådan tester du en panelprofil på fysisk hardware, registrerer resultaterne og gendanner en fungerende profil, hvis noget går galt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Test en profil trin for trin på et panel, du kan se og røre ved. Valideringen kontrollerer kun, at filen kan læses sikkert, ikke at den beskriver dit panel korrekt.

<a id="before-activation"></a>

## Før aktivering

Hvis panelet er et andet sted, må du ikke genstarte det, afinstallere panelappen eller flashe panelet som led i profiltesten. Efter en genstart starter ha-paneld muligvis ikke på et panel låst med pinkode, før nogen låser det op.

1. Åbn profilindstillingerne for din version:
   - **Panelapp 1.0:** Siden **Profil** på panelet.
   - **Panel Assistant 1.1 med panelapp 1.1:** **Alle paneler** → **Profiler**. Vælg panelet under **Panelværktøjer**, og åbn **Gendannelse**.
2. Kontrollér, at den aktuelle profil fungerer, og hvilken profil du kan vende tilbage til.
3. Gem nøjagtige YAML-kopier af både den aktive og den nye revision.
4. Kontrollér, at du kan åbne [panelets lokale side](/da/home-assistant/connect-a-panel/#open-the-status-page), og at der er konfigureret et almindeligt betjeningspanel.

<a id="staged-test-sequence"></a>

## Testforløb i trin

<a id="stage-1-identity-and-matching-only"></a>

### Trin 1: Kun identitet og matchning

1. Begynd med metadata, krav og eksakte [matchregler](/da/reference/profiles/format/#match-rules). Udelad valgfri hardware.
2. Kontrollér YAML-filen uden at aktivere den.
   - **1.0:** Importér og validér den.
   - **1.1:** Vælg panelet under **Kontrollér på**, og vælg **Kontrollér**.
3. Bekræft, at dit panel matcher, og at lignende paneler ikke gør, især paneler med samme Rockchip-referencemodel. Giv brede grupper af reserveregler en lavere grenprioritet, og test, at en eksakt regel for et andet produkt får forrang.
4. Gem profilen, og tag den derefter i brug.
   - **1.0:** Gem en inaktiv lokal revision, og aktivér den derefter.
   - **1.1:** Gem en selvstændig profil, og tildel den derefter til testpanelet. Når du gemmer ændringer i en delt profil, kan alle paneler, der følger den, blive opdateret.
5. Bekræft, at den tilsigtede revision kører, og at de grundlæggende funktioner stadig virker.
6. Kontrollér i praksis, at du kan vende tilbage til den tidligere profil.
   - **1.0:** Brug **Rul tilbage**.
   - **1.1:** Find panelet under **Dine paneler**, og vælg dets tidligere profil eller **Automatisk**.

I 1.1 er **Rul tilbage til senest fungerende profil** ikke tilgængelig, så længe panelet eller paneltypen har fået tildelt en profil. Brug i stedet punkt 6.

<a id="stage-2-standard-android-capabilities"></a>

### Trin 2: Standardfunktioner i Android

Tilføj oplysninger om skærm og sensorer samt almindelige Android-funktioner. Kontrollér lysstyrke, lyd, navigation, betjeningspanelet, lys- og nærhedssensorer samt funktionsrapporten.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Trin 3: Passive kandidater og dokumentation indsamlet med skrivebeskyttet adgang

Tilføj mulige stier eller firmwarevarianter med belæg i passiv diagnostik. Sammenlign de angivne resultater med de aktuelle. Et navn i firmwaren er ikke bevis nok. Panelet skal stille det pågældende element til rådighed og tillade brugen af det.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Trin 4: Én synlig hardwarefunktion ad gangen

Test én LED, én knap, ét relæ eller én skærmfunktion pr. revision. Sørg for, at du kan gendanne panelet uden at bruge den nye funktion.

- **Slukket skærm:** Kontrollér først i praksis, at du kan vække panelet ved berøring eller med en fysisk knap. Det er ikke nok, at du kan vække det fra Home Assistant eller via nærhedssensoren.
- **Knapper og andre input:** Bekræft hændelsesknude, type, kode og adfærd ved tryk og slip. Kontrollér, om eksklusiv adgang til inputtet blokerer en vigtig Android-handling. Overtag aldrig et strøm- eller navigationsinput alene ud fra hændelsesnummeret.
- **Relæer og hardware til netspænding:** Bliv ved panelet, og brug en elektrisk sikker testbelastning. Kontrollér både slukket og tændt tilstand. Antag aldrig, at der findes et relæ, alene ud fra sysfs-knuder.

<a id="stage-5-authority-dependent-behaviour"></a>

### Trin 5: Adfærd, der kræver særlige rettigheder

Test først adgang via root eller en hjælpeproces, når alt ovenstående fungerer. Kontrollér, at adgangsvejen er tilgængelig. Test derefter en manglende hjælpeproces, afvist `su`, en utilgængelig enhedsknude og en forkert formateret værdi ved tilbagelæsning. Hver fejl skal håndteres sikkert.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Trin 6: Genstart, opgradering og gendannelse

1. Genstart ha-paneld ved at skifte til den tidligere profil og tilbage igen. Genstart kun panelet, hvis du står ved det, og det i øvrigt er sikkert.
2. Bekræft, at den valgte revision starter igen, at tab af rettigheder rapporteres, og at panelets lokale side stadig virker, hvis en driverkontrol mislykkes.
3. Bekræft, at ændrede funktioner tilføjer nye entiteter i Home Assistant og fjerner gamle.

<a id="what-to-record"></a>

## Hvad skal registreres?

Diagnostikken på `http://<panel-ip>:8888/diag` viser panelets identitet, versioner og funktioner.

- Panelets producent og model samt Androids nøjagtige produktversionsstreng.
- Profil-id, version, revision og indholdshash.
- ha-paneld-version.
- Android-version og ABI.
- Den faktisk tilgængelige adgangsvej: standard-Android, hjælpeproces, producentens `su` eller det angivne alternativ.
- Diagnostikoplysninger, som understøtter drivervalget.
- Det fysiske resultat og resultatet af gendannelsen.
- Testede firmwareversioner og vigtige versioner, der ikke er testet.
- Funktioner, der mangler, er afvist eller virker med begrænsninger.

Offentliggør ikke paneladresser, panel-id'er, Wi-Fi-oplysninger eller MQTT-loginoplysninger. Udelad Home Assistant-URL'er, tokens, indhold fra betjeningspanelet og private appdata.

<a id="troubleshooting"></a>

## Fejlfinding

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelet er mørkt, eller det reagerer ikke

Stop testen. Gå fra en anden enhed tilbage til den senest fungerende profil ved at følge punkt 6 i [trin 1](#stage-1-identity-and-matching-only). Hvis det ikke er muligt, eller skærmen forbliver mørk, skal du følge vejledningen [Red et fastlåst panel](/da/hardware/guides/rescue-a-stuck-panel/) for at gendanne lysstyrken eller bagbelysningen.

Behold ikke en profil, der kan efterlade skærmen mørk uden mulighed for at vække den på selve panelet.

<a id="the-yaml-will-not-import"></a>

### YAML-filen kan ikke importeres

Gå til den feltsti, linje og kolonne, der er angivet i fejlmeddelelsen. Se efter dublerede nøgler, forkert indrykning, ukendte felter, forkerte værdityper, drivere eller indstillinger, der ikke understøttes, eller et nyere skema. Sammenhold felterne med [formatreferencen](/da/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen viser, at profilen kræver en nyere kerne eller en manglende driver

Opdatér ha-paneld til en kompatibel version, eller fjern det, profilen ikke har brug for. Installation af en hjælpeproces eller tildeling af root-adgang kan ikke tilføje en manglende driver.

<a id="the-profile-does-not-match"></a>

### Profilen matcher ikke

Sammenlign [kladdens fingeraftryk](/da/reference/profiles/#starting-from-generic) nøjagtigt med reglen, også producentens tegnsætning og produktversionens format. Ret den afgrænsede regel i stedet for at tilføje et bredt chipalias. Hvis to medfølgende profiler har samme prioritet, bruger panelet Generic. Ret rækkefølgen, så eksakte regler kommer før reserveregler.

Panelet vælger aldrig en lokal profil eller en fællesskabsprofil ud fra matchprioriteten. På et selvstændigt panel skal du selv aktivere profilen. Et administreret panel følger sin tildelte profil eller den fælles standardprofil, der gælder for det.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen består valideringen, men en funktion er utilgængelig

Se kortet **Funktioner** på [statussiden](/da/home-assistant/connect-a-panel/#open-the-status-page). Enhedsknuden kan mangle i firmwaren, Androids sikkerhedssystem (SELinux) kan nægte appen adgang, eller en adgangsvej med forhøjede rettigheder kan være utilgængelig. Din model har muligvis ikke den pågældende hardware.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktiveringen får status som afventende, og siden mister forbindelsen

En kort afbrydelse er normal, mens appen genstarter. Opret forbindelse igen, og kontrollér, om den nye profil er aktiv, afventer eller automatisk er blevet rullet tilbage. Kontrollér i 1.1, hvilken version panelet melder, at det kører. En gemt tildeling bekræfter ikke i sig selv aktivering.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten blev automatisk rullet tilbage

1. Behold den senest fungerende revision aktiv. Kontrollér i 1.1, om en tildeling eller fælles standardprofil kan tilsidesætte eller forhindre gendannelse.
2. Eksportér eller behold den profil, der fejlede, og læs diagnostikken for aktiveringen. Forsøg ikke gentagne gange at aktivere den samme fil.
3. Begræns ændringen til én funktion, bekræft dens krav og rettigheder, og test den derefter som en ny revision.

<a id="a-save-preview-or-activation-is-stale"></a>

### Forhåndsvisningen ved gemning eller aktiveringen er forældet

- **1.0, gemning:** Validér den uændrede YAML-fil igen, og prøv derefter **Gem revision** igen.
- **1.0, aktivering:** Opdatér kataloget, sammenlign igen, og aktivér derefter præcis den revision, du har gennemgået.
- **1.1:** Hvis en anden har ændret den delte profil, skal du genindlæse den og sammenligne igen. Vælg i stedet **Redigér en kopi**, hvis du vil beholde din egen kladde.

<a id="the-local-profile-catalogue-is-full"></a>

### Det lokale profilkatalog er fuldt

I 1.0 skal du eksportere de revisioner, du stadig skal bruge, og derefter slette gamle inaktive lokale revisioner på siden **Profil**. Aktive, afventende og senest fungerende revisioner kan ikke slettes.

Panelapp 1.1 fjerner en profils ældre importerede revisioner, når en nyere revision fra Panel Assistant kører. Den beholder de revisioner, den skal bruge til gendannelse. **Slet denne version…** fjerner kun kopien i Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant viser stadig en fjernet entitet

Vent, til panelet har genoprettet forbindelsen, før du sletter entiteter manuelt.
