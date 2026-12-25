---
title: Deling av og bidrag med profiler
description: Slik deler du en panelprofil, kontrollerer den før bruk og foreslår en profil for panelappen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Del profilen din

1. Hent hele YAML-teksten for versjonen du deler:
   - I 1.0 bruker du **Eksporter** på siden **Profil**.
   - I Panel Assistant 1.1 åpner du profilen under **Alle paneler** → **Profiler** og kopierer all teksten.
2. [Fyll ut metadataene](#metadata-to-fill-in).
3. Skriv en kort README eller et innlegg som angir hvilken maskinvare og fastvare som er testet.
4. Legg ved [resultatene fra de trinnvise testene](/nb/reference/profiles/testing/) og passiv diagnostikk der følsomme opplysninger er fjernet. Se [hva du bør registrere](/nb/reference/profiles/testing/#what-to-record).
5. [Fjern private opplysninger](#privacy-and-redaction) fra alle filer før du publiserer dem.

En profil skal ikke inneholde APK-er, biblioteker med maskinkode, skallskript, fastvarefiler, påloggingsopplysninger eller private diagnostikkarkiver. Send inn nye drivere til panelappen ha-paneld separat. En profil kan kreve driveren når den er med i en utgitt versjon.

<a id="privacy-and-redaction"></a>

## Personvern og fjerning av følsomme opplysninger

Fjern følgende:

- panelnavn, panel-ID-er og romnavn
- IP-adresser, inkludert offentlige IPv6-adresser, og MAC-adresser
- Wi-Fi-SSID-er eller påloggingsopplysninger
- MQTT-vertsnavn, brukernavn og passord
- Home Assistant-URL-er, tokener, entitetstilstander og dashbordinnhold
- private pakke- eller appdata
- serienumre eller leverandøridentifikatorer som er unike for én enhet, med mindre de er strengt nødvendige og deles med viten og vilje.

Behold modell- og enhetsnavnet fra Android-bygget, Android-versjonen, ABI, leverandørens produktversjon og maskinvarebanene. Disse opplysningene gjør det som regel lettere å finne riktig profil. Se gjennom rapporten før du publiserer den, selv om følsomme opplysninger er fjernet.

<a id="check-a-profile-before-you-use-it"></a>

## Kontroller en profil før du bruker den

Prosjektet støtter eller anbefaler ikke en profil bare fordi noen har publisert den. En signatur viser ikke at profilen passer til panelet ditt. En modenhetsbetegnelse som `verified` beskriver testgrunnlaget og betyr ikke at profilen har en pålitelig signatur.

1. Kontroller at [samsvarsreglene](/nb/reference/profiles/format/#match) identifiserer produktet ditt, ikke bare brikken (SoC).
2. Kontroller [drivere](/nb/reference/profiles/format/#capabilities-and-compiled-drivers), rettighetskrav, filsystem- og enhetsbaner, pakkeanbefalinger og ID-er for oppdateringsartefakter som kjernen forvalter.
3. Verifiser opphavsperson, kilde, lisens og filhashen som utgiveren oppgir.
4. Behold en revisjon du vet fungerer, og sørg for at en administrert tilordning eller standardregel tillater tilbakerulling til den.
5. Forhåndsvis og valider profilen, og sammenlign den med den aktive revisjonen på målpanelet.
6. Lagre og bruk profilen som beskrevet nedenfor. Sørg for at noen er ved panelet under den første testen.

[Veiledningen for fellesskapsprofiler](/nb/reference/profiles/community/#trying-a-community-profile-safely) viser hvordan du laster inn filen og går tilbake.

**I 1.0:** På siden **Profil** lagrer du lokalt og aktiverer bare den nøyaktige revisjonen du har undersøkt.

**I Panel Assistant 1.1 med panelapp 1.1:**

1. Åpne **Alle paneler** → **Profiler**, velg målpanelet under **Kontroller på** og velg deretter **Kontroller**.
2. Bruk **Ny profil** eller **Rediger en kopi** til den første testen. Når du lagrer en oppdatering av en delt profil, kan panelene den er tilordnet, oppdateres automatisk. Dette omfatter også frakoblede paneler når de kobler til igjen.
3. Velg **Lagre profil**, og tilordne deretter profilen bare til dette ene panelet.

<a id="metadata-to-fill-in"></a>

## Metadata du må fylle ut

- stabil profil-ID og versjon for profilinnholdet
- panelfamilie og modell i klart språk
- opphavsperson eller organisasjon som vedlikeholder profilen
- `metadata.source`: profilens hjemmeside
- `metadata.links`: valgfrie lenker til produkt-, leverandør-, fellesskaps- eller referansesider
- en lisens som tillater videre distribusjon
- modenhet fra tabellen nedenfor
- nøyaktige modeller, Android-bygg og fastvareversjoner som er testet, og viktige varianter som ikke er testet
- begrensninger, redusert funksjonalitet og merknader om gjenoppretting
- kilder til maskinvareopplysninger som ikke er åpenbare eller ikke kan kontrolleres under kjøring.

Lenker må bruke HTTPS. [Formatreferansen](/nb/reference/profiles/format/#metadata-and-requires) viser nøyaktig hvilke felt som skal brukes.

| Modenhet       | Bruk betegnelsen når                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Filen bygger hovedsakelig på [Generic](/nb/reference/profiles/#starting-from-generic) eller på opplysninger fra fastvare eller forhandlere. |
| `experimental` | Profilen har kjørt på maskinvaren, men viktige kontroller eller fastvarevarianter er fortsatt ikke verifisert.                              |
| `verified`     | Den oppgitte virkemåten er testet på den angitte maskinvaren, og tilbakerulling og gjenoppretting er dokumentert.                           |

Før opp en antakelse som en begrensning, aldri som en funksjon.

<a id="propose-a-profile-for-the-panel-app"></a>

## Foreslå en profil for panelappen

En medfølgende profil leveres med ha-paneld og kan ikke endres i den installerte appen. Popularitet eller en gyldig fil er ikke nok. Ta med alt du ville [delt](#share-your-profile), og i tillegg følgende:

- Et testkorpus med både treff og nestentreff som viser at regler for eksakte treff har forrang fremfor mer generelle regler.
- Tester som dekker skjemaet og kravene til funksjonalitet som må være oppfylt på tvers av profiler.
- Dokumentasjon for hver privilegerte tilgangsvei, hvert valgt oppdateringsartefakt som kjernen forvalter, og hver maskinvareopplysning som appen ikke kan registrere selv.
- Dokumentasjon på at profilen fungerer trygt også med redusert funksjonalitet.
- Validering på hver oppgitt fastvarefamilie, eller tydelig angitte varianter eller begrensninger der dekningen er ufullstendig.
- Tester med noen fysisk til stede for å kontrollere maskinvare som er synlig for brukeren, tilbakerulling og at skjermen aldri blir blank.
- En offentlig maskinvareside som dekker SoC/ABI, skjerm, sensorer, LED-er, releer, knapper, radioer, rettigheter og installasjonsmetode.
- Oppdateringer av oversikten over støttet maskinvare og begge listene i saksmalene for panelmaskinvare.
- Offentlig informasjon om nedlasting eller arkivering av fastvare der den lovlig kan videreformidles, men ingen fastvarefiler.
- Utgivelsesnotater som beskriver konsekvenser for oppsettet og eventuelle tiltak for eksisterende installasjoner.

En profil kan bli stående med modenheten `draft` eller `experimental` til det finnes dokumentasjon fra fysisk testing.

<a id="maintain-a-shared-profile"></a>

## Vedlikehold en delt profil

- Publiser hver endring med en [ny innholdsversjon](/nb/reference/profiles/format/#identity-and-versions). Endre aldri en publisert utgivelse.
- Behold gamle filer og hasher.
- Fremhev endringer i samsvarsregler, drivere, rettigheter og standardverdier. Skill rettelser som bare gjelder metadata, fra endringer i virkemåten.
- Test med den eldste ha-paneld-versjonen du oppgir som kompatibel, og test på nytt når kjernens skjema eller drivere endres.
- Hvis du slutter å vedlikeholde profilen, oppgir du det i kildemetadataene og snevrer inn området for testede fastvareversjoner.
