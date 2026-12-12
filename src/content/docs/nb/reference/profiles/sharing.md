---
title: Dele og bidra med profiler
description: Slik pakker, gjennomgår og utveksler du en fellesskapsprofil på en trygg måte, og dette kreves før en profil kan følge med panelappen.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofiler som lastes inn under kjøring, gjør det mulig å dele støtte for paneler uten at hver bruker må bygge ha-paneld. Offisiell støtte krever en egen vurdering. Det skal være enkelt for fellesskapet å prøve ut profiler, samtidig som opphav, dokumentasjon og modenhet er synlige.

<a id="community-and-curated-profiles"></a>

## Fellesskapsprofiler og medfølgende profiler

En **fellesskapsprofil** lages og deles uavhengig av prosjektet. Paneladministratoren velger selv å installere den. Profilen kan bruke hele det offentlige profilskjemaet og katalogen over kompilerte drivere. En profil i en sak, et foruminnlegg eller et tredjepartsrepositorium har ingen støtte eller sikkerhetsgodkjenning fra prosjektet av den grunn.

En **medfølgende, kvalitetsvurdert profil** leveres med ha-paneld. Den kan ikke endres i den installerte appen, og den følger prosjektets krav til utgivelse, gjennomgang, testing og dokumentasjon. Brukere kan eksportere profilen eller lage en selvstendig lokal kopi. Endringer i den lokale kopien påvirker ikke kilden som følger med appen.

Om en fellesskapsprofil skal følge med appen, avgjøres ved en egen vurdering av bidraget. Popularitet eller et gyldig skjema er ikke tilstrekkelig. Samsvar, maskinvareopplysninger som ikke kan undersøkes automatisk, privilegerte tilgangsveier, fastvaredekning og trygg begrensning av funksjoner ved feil må alle underbygges med dokumentasjon som kan etterprøves.

<a id="metadata-and-provenance"></a>

## Metadata og opphav

Fyll ut profilens metadata før du deler den.

- Stabil profil-ID og versjon for profilinnholdet.
- Panelfamilie eller modell med et navn som er lett å lese.
- Opphavsperson eller ansvarlig organisasjon.
- Kilde eller hjemmeside med oppdateringer og dokumentasjon.
- Eventuelle lenker til produkt, leverandør, fellesskap eller referansemateriale, vist med vertsnavnet de går til.
- En lisens som tillater videre distribusjon.
- Modenhet, for eksempel utkast, eksperimentell eller verifisert.
- Nøyaktige modeller, Android-bygg og fastvareversjoner som er testet.
- Viktige varianter som ikke er testet.
- Begrensninger, redusert funksjonalitet og merknader om gjenoppretting.
- Kilder til maskinvareopplysninger som ikke kan kontrolleres under kjøring.

Bruk <span lang="en">**draft**</span> (utkast) når filen hovedsakelig er generert fra Generic eller bygger på opplysninger fra fastvare eller forhandlere. Bruk <span lang="en">**experimental**</span> (eksperimentell) når profilen har vært aktivert på maskinvaren, men viktige kontroller eller fastvarevarianter fortsatt ikke er verifisert. Bruk <span lang="en">**verified**</span> (verifisert) bare når den oppgitte virkemåten er testet på den angitte maskinvaren og tilbakerulling eller gjenoppretting er dokumentert. Betegnelsene beskriver hvor godt profilen er utprøvd. De angir ingen tillit basert på kodesignering.

Før antakelser opp som begrensninger. En kjernekonfigurasjon som inneholder en sensordriver, gir for eksempel ingen garanti for at sensoren er montert, tilkoblet, tilgjengelig via Android eller tilgjengelig for ha-paneld.

Profillenker gjør det lettere å finne frem til kilder. De inngår ikke i kjørbar konfigurasjon og innebærer ingen godkjenning. De må bruke HTTPS og åpnes bare når administratoren velger dem. ha-paneld henter ingen bilder, metadata, skript eller profiloppdateringer fra disse adressene. Bruk `metadata.source` for profilens offisielle kildeside og `metadata.links` for andre produkt-, leverandør-, Wikipedia-, repositorie- eller tekniske referansesider.

<a id="what-to-share"></a>

## Hva du bør dele

En fellesskapsprofil trenger vanligvis bare dette følgematerialet.

1. Den eksporterte YAML-revisjonen.
2. En kort README eller et innlegg som angir testet maskinvare og fastvare.
3. Passiv diagnostikk der følsomme opplysninger er fjernet.
4. Resultater fra de trinnvise testene i [Testing og feilsøking](/nb/reference/profiles/testing/).
5. Kildelenker for opplysninger som trenger dokumentasjon.
6. Kjente trinn for gjenoppretting og kjente begrensninger.

En profil skal ikke inneholde APK-er, plattformbiblioteker, skallskript, fastvarefiler, påloggingsopplysninger eller private diagnostikkarkiver. Hvis profilen trenger en ny driver, bidra med den separat til ha-paneld. Profilen kan kreve driveren når den er tilgjengelig i en utgitt kjerne.

<a id="safe-exchange"></a>

## Trygg utveksling

Gå gjennom profilen som en konfigurasjon som kan påvirke maskinvaren.

- Les samsvarsreglene og forsikre deg om at de identifiserer produktet, også når andre produkter bruker samme SoC.
- Gjennomgå alle drivere og rettighetskrav.
- Kontroller filsystem- og enhetsbaner, pakkeanbefalinger og ID-er for oppdateringsartefakter som kjernen forvalter.
- Verifiser opphavsperson, kilde, lisens og filhashen som utgiveren oppgir.
- Forhåndsvis, valider og sammenlign med den aktive revisjonen på målpanelet før du lagrer eller tilordner profilen.
- På <span lang="en">**Profile**</span>-siden i den utgitte 1.0-appen lagrer du lokalt og aktiverer bare den nøyaktige revisjonen du har undersøkt.
- Med en kompatibel utviklingsversjon av Panel Assistant 1.1 åpner du **Alle paneler** → **Profiler**, velger målpanelet under **Kontroller på** og velger deretter **Kontroller**. **Lagre profil** lagrer innholdet i biblioteket. Når du lagrer en oppdatering av en delt profil, kan panelene den er tilordnet, oppdateres automatisk. Dette omfatter også frakoblede paneler når de kobler til igjen. Bruk en selvstendig profil og tilordne den uttrykkelig til ett panel for første test, mens noen er fysisk til stede.
- Behold en fungerende revisjon for tilbakerulling og sørg for at en administrert tilordning eller standardregel tillater den ønskede gjenopprettingen.

En separat signatur fra opphavspersonen kan bidra til å bekrefte opphavet. ha-paneld gir ingen rettigheter på grunnlag av signaturen, og krever fortsatt validering, kontroll av rettigheter under kjøring og bekreftelse av aktivering. En usignert profil kan være legitim, og en signert profil kan være uegnet for akkurat din maskinvare.

<a id="privacy-and-redaction"></a>

## Personvern og fjerning av følsomme opplysninger

Fjern følgende før du legger ved en profil eller diagnostikkrapport offentlig.

- Panelnavn, panel-ID-er og romnavn.
- IP-adresser, MAC-adresser og globalt rutbare IPv6-adresser.
- Wi-Fi-SSID-er og påloggingsopplysninger.
- MQTT-vertsnavn, brukernavn og passord.
- Home Assistant-URL-er, tokener, entitetstilstander og dashbordinnhold.
- Private pakke- eller appdata.
- Serienumre og leverandøridentifikatorer som er unike for én enhet, med mindre de er strengt nødvendige og deles med viten og vilje.

Byggmodell, byggenhet, Android-versjon, ABI, leverandørens produktversjon og avgrensede maskinvarebaner er som regel de nyttige opplysningene for å avgjøre samsvar. Se også gjennom en automatisk generert rapport der følsomme opplysninger er fjernet, før du publiserer den.

<a id="requirements-for-a-bundled-contribution"></a>

## Krav til en profil som skal følge med appen

Et forslag om å la en profil følge med appen bør inneholde alt følgemateriale for en fellesskapsprofil, og i tillegg følgende.

- Et testdatasett med positive tilfeller og nesten-treff som viser at eksakte samsvarsregler går foran brede regler.
- Tester av skjemaet og av krav til funksjoner som skal holde på tvers av profiler.
- Dokumentasjon for hver privilegerte tilgangsvei, hvert valgt oppdateringsartefakt som kjernen forvalter, og hver maskinvareopplysning som ikke kan kontrolleres under kjøring.
- Validering på hver oppgitt fastvarefamilie, eller uttrykkelige varianter og begrensninger der dekningen er ufullstendig.
- Testing av brukersynlig maskinvare mens noen er fysisk til stede, samt test av tilbakerulling og at skjermen ikke blir permanent blank.
- En offentlig maskinvareside som dekker SoC og ABI, skjerm, sensorer, LED-er, reléer, knapper, radioer, rettigheter og installasjonsmetode.
- Oppdateringer av oversikten over støttet maskinvare og begge listene i saksmalene for panelmaskinvare.
- Offentlig informasjon om hvor fastvaren kan skaffes og finnes i arkiv når den lovlig kan videreformidles, uten å legge fastvarefiler i repositoriet.
- Utgivelsesnotater som beskriver konsekvenser for oppsett, og om brukere med eksisterende installasjoner må gjøre noe.

Prosjektet kan beholde en nyttig profil som fellesskapsprofil eller som eksperimentell inntil det finnes dokumentasjon fra fysisk testing. Bruk den forsiktige Generic-oppførselen når maskinvaren ennå ikke er tilstrekkelig bekreftet.

<a id="maintaining-a-shared-profile"></a>

## Vedlikeholde en delt profil

Utgitte versjoner skal forbli uforanderlige. Publiser en ny innholdsversjon når profilen endres, og behold gamle filer og hasher slik at brukere kan gjenskape en fungerende installasjon. Fremhev endringer i samsvar, drivere, rettigheter og standardverdier. Rettelser som bare gjelder metadata, bør være lette å skille fra endringer i virkemåten.

Test mot den eldste ha-paneld-versjonen du oppgir som kompatibel, og valider på nytt når kjernens skjema eller drivere endres. Hvis vedlikeholdet opphører, oppgir du det i kildemetadataene og avgrenser den testede fastvaren til versjonene som faktisk er testet.
