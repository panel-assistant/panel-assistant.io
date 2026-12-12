---
title: Deling af profiler og profilbidrag
description: Sådan klargør, gennemgår og udveksler du en panelprofil sikkert, og kravene for at lade den følge med panelappen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Med profiler, der indlæses under kørsel, kan brugere dele panelunderstøttelse uden hver især at bygge ha-paneld. En delt fil er ikke nødvendigvis officielt understøttet. Gør det let for fællesskabet at afprøve profiler, og gør samtidig kilde, dokumentation og modenhed synlige.

<a id="community-and-curated-profiles"></a>

## Fællesskabsprofiler og medfølgende profiler

En **fællesskabsprofil** udarbejdes og udveksles uafhængigt af projektet og installeres bevidst af en paneladministrator. Den kan bruge hele det offentlige profilskema og kataloget over kompilerede drivere. At den er nævnt i en sag, på et forum eller i et tredjepartsrepository, betyder ikke, at projektet yder support eller godkender den sikkerhedsmæssigt.

En **medfølgende profil** leveres med ha-paneld. Den kan ikke ændres i den installerede app og følger projektets standarder for udgivelse, gennemgang, test og dokumentation. Brugere kan eksportere den eller oprette en lokal kopi. Lokale ændringer ændrer ikke den medfølgende kilde.

Om en fællesskabsprofil kan følge med appen, afgøres særskilt som et bidrag. Popularitet og gyldigt skema er utilstrækkeligt. Matchregler, hardwareoplysninger, som appen ikke kan kontrollere, privilegerede stier, firmwaredækning og sikker adfærd ved manglende funktioner skal alle have dokumentation, der kan gennemgås.

<a id="metadata-and-provenance"></a>

## Metadata og oprindelse

Udfyld profilens metadata, før du deler den:

- Stabilt profil-id og profilens indholdsversion.
- Læsbart navn på panelfamilie og model.
- Forfatter eller organisation med vedligeholdelsesansvar.
- Kilde eller hjemmeside til opdateringer og dokumentation.
- Valgfrie links til produkt, producent, fællesskab eller referencer, vist med destinationsværtsnavnet.
- Licens, der tillader videre distribution.
- Modenhed, f.eks. kladde, eksperimentel eller verificeret.
- Nøjagtige modeller, Android-builds og firmwareversioner, der er testet.
- Væsentlige varianter, der ikke er testet.
- Begrænsninger, reduceret funktionalitet og bemærkninger om gendannelse.
- Kildecitater for hardwareoplysninger, som ikke kan kontrolleres under kørsel.

Brug stadiet **kladde** for en fil, der hovedsagelig er genereret fra Generic eller dokumentation fra firmware eller salgsmateriale. Brug **eksperimentel**, hvis den har været aktiveret på hardware, men væsentlige betjeninger eller firmwarevarianter stadig mangler verificering. Brug kun **verificeret**, når den angivne adfærd er afprøvet på den oplyste hardware med dokumenteret tilbagerulning eller gendannelse. Mærkerne beskriver dokumentationen og siger intet om tillid baseret på kodesignering.

Registrér formodninger som begrænsninger. En sensordriver i en kernekonfiguration beviser f.eks. ikke, at sensoren er monteret, tilsluttet, synlig for Android eller tilgængelig for ha-paneld.

Profillinks bruges til at navigere videre. De er hverken eksekverbar konfiguration eller en anbefaling. De skal bruge HTTPS og åbnes kun, hvis administratoren vælger dem. ha-paneld henter ikke billeder, metadata, scripts eller profilopdateringer fra adresserne. Brug `metadata.source` til profilens primære hjemmeside og `metadata.links` til yderligere produkt-, producent-, Wikipedia-, repository- eller tekniske referencelinks.

<a id="what-to-share"></a>

## Hvad skal deles?

En pakke med en fællesskabsprofil indeholder normalt:

1. Den eksporterede YAML-revision.
2. En kort README eller et opslag, der angiver testet hardware og firmware.
3. Passive diagnostikoplysninger med private data fjernet.
4. Resultater fra trinnene i [Test og fejlfinding](/da/reference/profiles/testing/).
5. Kilder til hardwareoplysninger, der ikke er indlysende.
6. Kendte gendannelsestrin og begrænsninger.

Læg aldrig APK'er, native biblioteker, shellscripts, firmwarefiler, loginoplysninger eller private diagnostikarkiver i en profil. Bidrag særskilt til ha-paneld, hvis der mangler en driver. Profilen kan kræve den, når implementeringen er tilgængelig i en udgivet kerne.

<a id="safe-exchange"></a>

## Sikker udveksling

Gennemgå profilen som konfiguration, der har konsekvenser for hardwaren:

- Læs matchreglerne, og kontrollér, at de identificerer dit produkt frem for kun dets SoC.
- Undersøg hver driver og dens krav til rettigheder.
- Gennemgå stier i filsystemet og til enheder, pakkeanbefalinger og id'er for opdateringsfiler, der styres af kernen.
- Kontrollér forfatter, kilde, licens og filens hash fra udgiveren.
- Forhåndsvis, validér og sammenlign med den aktive revision på målpanelet, før du gemmer eller tildeler.
- Gem lokalt på siden <span lang="en">**Profile**</span> i den udgivne 1.0-app, og aktivér kun den nøjagtige revision, du har gennemgået.
- Åbn **Alle paneler** → **Profiler** i det kompatible udviklingsmiljø med Panel Assistant 1.1. Vælg målet under **Kontrollér på**, og vælg **Kontrollér**. **Gem profil** gemmer indholdet i biblioteket. Gemmer du en opdatering til en delt profil, kan dens tildelte paneler automatisk blive opdateret, også offlinepaneler, når de får forbindelse igen. Brug en selvstændig profil og en udtrykkelig tildeling til ét panel ved den første afprøvning under opsyn.
- Behold en kendt fungerende revision til tilbagerulning, og sørg for, at en administreret tildeling eller standardindstilling tillader den ønskede gendannelse.

En separat signatur fra forfatteren kan hjælpe med at fastslå oprindelsen. ha-paneld bruger den ikke som adgangsgrundlag, og den omgår hverken validering, kontrol af aktuelle rettigheder eller bekræftelse før aktivering. Manglende signatur er ikke i sig selv tegn på skadeligt indhold. En signatur viser heller ikke, om profilen passer til din specifikke hardware.

<a id="privacy-and-redaction"></a>

## Privatliv og fjernelse af oplysninger

Fjern følgende, før du vedhæfter en profil eller diagnostikrapport offentligt:

- Panelnavne, panel-id'er og rumnavne.
- IP-adresser, MAC-adresser og globalt routbare IPv6-adresser.
- Wi-Fi-SSID'er og loginoplysninger.
- MQTT-værtsnavne, brugernavne og adgangskoder.
- Home Assistant-URL'er, tokens, entitetstilstand og indhold fra betjeningspaneler.
- Private pakke- eller appdata.
- Serienumre og producent-id'er, der er unikke for en enhed, medmindre de er strengt nødvendige og deles bevidst.

Buildmodel, buildenhed, Android-version, ABI, producentens produktversion og afgrænsede hardwarestier er normalt det nyttige grundlag for matchning. Gennemgå også automatisk rensede rapporter, før du offentliggør dem.

<a id="requirements-for-a-bundled-contribution"></a>

## Krav til en profil, der skal følge med appen

Et forslag om at lade en profil følge med appen skal indeholde alt materialet til en fællesskabsprofil samt:

- Et testkorpus, der viser eksakt match før brede regler, med data for både forventede match og produkter, der næsten matcher.
- Testdækning af skemaet og de funktionskrav, der skal gælde på tværs af profiler.
- Dokumentation for hver privilegeret sti, hver valgt opdateringsfil styret af kernen og hvert hardwareforhold, som appen ikke kan kontrollere.
- Validering på hver angivet firmwarefamilie eller udtrykkelige varianter og begrænsninger, hvor dækningen er ufuldstændig.
- Test under opsyn af synlig hardwareadfærd samt tilbagerulning og sikring mod, at skærmen forbliver mørk.
- En offentlig hardwareside om SoC, ABI, skærm, sensorer, LED'er, relæer, knapper, radioer, rettigheder og installationsmetode.
- Opdateringer til indekset over understøttet hardware og begge lister i hardwareskabelonerne til sager.
- Offentlig information om, hvordan firmwaren kan skaffes eller er arkiveret, hvor videre distribution er lovlig, uden at lægge firmwarefiler i repositoryet.
- Udgivelsesnoter om, hvad ændringen betyder for opsætningen, og om eksisterende installationer kræver handling.

Projektet kan lade en nyttig profil forblive på fællesskabs- eller forsøgsstadiet, indtil der findes fysisk dokumentation. Generics forsigtige adfærd er bedre end at lade tilsyneladende sikre gæt følge med appen.

<a id="maintaining-a-shared-profile"></a>

## Vedligeholdelse af en delt profil

Behold hver udgivelses indhold uændret. Udgiv en ny indholdsversion ved ændringer, og bevar gamle filer og hashes, så brugere kan genskabe en fungerende installation. Gør ændringer i matchning, drivere, rettigheder og standarder tydelige. Rettelser udelukkende i metadata skal kunne skelnes fra revisioner, der ændrer adfærd.

Test med den ældste kompatible version af ha-paneld, som du angiver, og validér på ny efter ændringer i kernens skema eller drivere. Hvis vedligeholdelsen ophører, skal det fremgå af kildens metadata. Indsnævr også det testede firmwareinterval, så profilen ikke fremstår løbende kompatibel.
