---
title: Del og bidrag med profiler
description: Sådan deler du en panelprofil, kontrollerer en profil før brug og foreslår en profil til panelappen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Del din profil

1. Hent hele YAML-teksten til den version, du deler:
   - I 1.0 skal du vælge **Eksportér** på siden **Profil**.
   - I Panel Assistant 1.1 skal du åbne profilen under **Alle paneler** → **Profiler** og kopiere hele teksten.
2. [Udfyld metadata](#metadata-to-fill-in).
3. Skriv en kort README eller et opslag, der angiver, hvilken hardware og firmware du har testet.
4. Tilføj dine [resultater fra de enkelte testtrin](/da/reference/profiles/testing/) og passive diagnostikoplysninger med private data fjernet. Se [hvad du skal registrere](/da/reference/profiles/testing/#what-to-record).
5. [Fjern private oplysninger](#privacy-and-redaction) fra alle filer, før du offentliggør dem.

Læg aldrig APK'er, native biblioteker, shellscripts, binære firmwaredata, loginoplysninger eller private diagnostikarkiver i en profil. Bidrag med en ny driver særskilt til panelappen ha-paneld. Profilen kan kræve driveren, når den indgår i en udgivet version.

<a id="privacy-and-redaction"></a>

## Privatliv og fjernelse af oplysninger

Fjern følgende:

- Panelnavne, panel-id'er og rumnavne.
- IP-adresser, herunder offentlige IPv6-adresser, og MAC-adresser.
- Wi-Fi-SSID'er eller loginoplysninger.
- MQTT-værtsnavne, brugernavne og adgangskoder.
- Home Assistant-URL'er, tokens, entitetstilstand og indhold fra betjeningspaneler.
- Private pakke- eller appdata.
- Serienumre eller producent-id'er, der er unikke for en enhed, medmindre de er strengt nødvendige og deles bevidst.

Behold model- og enhedsoplysningerne fra buildet, Android-versionen, ABI, producentens produktversion og hardwarestierne. De hjælper normalt med matchningen. Gennemgå rapporten, før du offentliggør den, også selvom private oplysninger allerede er fjernet.

<a id="check-a-profile-before-you-use-it"></a>

## Kontrollér en profil før brug

At nogen har offentliggjort en profil, betyder ikke, at projektet understøtter eller anbefaler den. En signatur viser ikke, om profilen passer til dit panel. En modenhedsbetegnelse som `verified` beskriver testdokumentationen og siger intet om, hvorvidt en signatur er pålidelig.

1. Kontrollér, at [matchreglerne](/da/reference/profiles/format/#match) identificerer dit produkt og ikke kun dets chip (SoC).
2. Gennemgå [drivere](/da/reference/profiles/format/#capabilities-and-compiled-drivers), krav til rettigheder, stier i filsystemet og til enheder, pakkeanbefalinger og id'er for opdateringsfiler, der styres af kernen.
3. Kontrollér forfatter, kilde, licens og filens hash fra udgiveren.
4. Behold en revision, som du ved fungerer, og sørg for, at en administreret tildeling eller standardindstilling tillader tilbagerulning til den.
5. Forhåndsvis og validér profilen, og sammenlign den med den aktive revision på målpanelet.
6. Gem og brug profilen som beskrevet nedenfor. Sørg for, at der er nogen ved panelet under den første test.

[Vejledningen til fællesskabsprofiler](/da/reference/profiles/community/#trying-a-community-profile-safely) viser, hvordan du indlæser filen og vender tilbage til den tidligere revision.

**I 1.0:** På siden **Profil** skal du gemme lokalt og kun aktivere den nøjagtige revision, du har gennemgået.

**I Panel Assistant 1.1 med panelapp 1.1:**

1. Åbn **Alle paneler** → **Profiler**, vælg målpanelet under **Kontrollér på**, og vælg **Kontrollér**.
2. Brug **Ny profil** eller **Rediger en kopi** til den første test. Gemmer du en opdatering til en delt profil, kan de paneler, den er tildelt, automatisk blive opdateret, også offlinepaneler, når de får forbindelse igen.
3. Vælg **Gem profil**, og tildel derefter profilen til det ene panel.

<a id="metadata-to-fill-in"></a>

## Metadata, du skal udfylde

- Stabilt profil-id og profilens indholdsversion.
- Panelfamilie og model i almindeligt sprog.
- Forfatter eller organisation med vedligeholdelsesansvar.
- `metadata.source`: profilens hjemmeside.
- `metadata.links`: valgfrie links til produkt-, producent-, fællesskabs- eller referencesider.
- Licens, der tillader videre distribution.
- Modenhed ifølge tabellen nedenfor.
- Nøjagtige modeller, Android-builds og firmwareversioner, der er testet, samt væsentlige varianter, der ikke er testet.
- Begrænsninger, reduceret funktionalitet og bemærkninger om gendannelse.
- Kilder til hardwareoplysninger, der ikke er indlysende eller ikke kan kontrolleres under kørsel.

Links skal bruge HTTPS. [Formatreferencen](/da/reference/profiles/format/#metadata-and-requires) angiver de nøjagtige felter.

| Modenhed       | Brug betegnelsen, når                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `draft`        | Filen hovedsagelig bygger på [Generic](/da/reference/profiles/#starting-from-generic) eller oplysninger fra firmware eller salgsmateriale. |
| `experimental` | Profilen har kørt på hardware, men væsentlige betjeningsfunktioner eller firmwarevarianter er endnu ikke verificeret.                      |
| `verified`     | Den angivne adfærd er afprøvet på den oplyste hardware, og både tilbagerulning og gendannelse er dokumenteret.                             |

Registrér en formodning som en begrænsning, aldrig som en funktion.

<a id="propose-a-profile-for-the-panel-app"></a>

## Foreslå en profil til panelappen

En medfølgende profil leveres med ha-paneld og kan ikke ændres i den installerede app. Popularitet eller en gyldig fil er ikke nok. Medtag alt, hvad du ville [dele](#share-your-profile), samt følgende:

- Et testsæt, der viser, at eksakte match har forrang for brede match, med testdata for både forventede match og produkter, der næsten matcher.
- Testdækning af skemaet og de funktionskrav, der skal gælde på tværs af profiler.
- Dokumentation for hver privilegeret sti, hver valgt opdateringsfil styret af kernen og hvert hardwareforhold, som appen ikke kan registrere.
- Dokumentation for, at profilen fungerer sikkert, når funktioner falder bort.
- Validering på hver angivet firmwarefamilie eller udtrykkelig angivelse af varianter eller begrænsninger, hvor dækningen er ufuldstændig.
- Test under opsyn af den hardware, brugeren kan se, af tilbagerulning og af, at skærmen aldrig bliver blank.
- En offentlig hardwareside om SoC/ABI, skærm, sensorer, LED'er, relæer, knapper, radioer, rettigheder og installationsmetode.
- Opdateringer til indekset over understøttet hardware og begge lister i sagsskabelonerne for panelhardware.
- Offentlige oplysninger om download af firmware eller om firmwarearkiver, hvor videre distribution er lovlig, men ingen binære firmwaredata.
- Udgivelsesnoter om, hvad ændringen betyder for opsætningen, og hvad der eventuelt skal gøres på eksisterende installationer.

En profil kan blive på modenhedsstadiet `draft` eller `experimental`, indtil der foreligger dokumentation fra fysisk hardware.

<a id="maintain-a-shared-profile"></a>

## Vedligehold en delt profil

- Udgiv hver ændring som en [ny indholdsversion](/da/reference/profiles/format/#identity-and-versions). Rediger aldrig en offentliggjort udgivelse.
- Behold gamle filer og hashes.
- Gør ændringer i matchning, drivere, rettigheder og standardindstillinger tydelige. Hold rene metadatarettelser adskilt fra ændringer i adfærd.
- Test med den ældste version af ha-paneld, som du angiver kompatibilitet med, og test igen efter ændringer i kernens skema eller drivere.
- Hvis du stopper med at vedligeholde profilen, skal du angive det i kildens metadata og indsnævre intervallet af testede firmwareversioner.
