---
title: Testing og feilsøking av profiler
description: Test en panelprofil trinnvis på fysisk maskinvare, dokumenter resultatene og gjenopprett panelet hvis en kandidatprofil ikke fungerer.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

En gyldig YAML-fil er ennå ikke en verifisert maskinvareprofil. Validering viser at ha-paneld kan tolke dokumentets struktur på en sikker måte. Trinnvis testing viser om opplysningene og drivervalgene stemmer med det fysiske panelet.

<a id="before-activation"></a>

## Før aktivering

Sørg for at noen på stedet kan se og berøre panelet når en kandidat påvirker skjermstrøm, inndatafangst, LED-er, reléer, appstartere, pakker eller maskinvare som krever privilegier. Ikke start et eksternt panel på nytt, avinstaller appen eller installer ny fastvare som del av profiltestingen. Ikke start et eksternt, PIN-låst panel på nytt. Androids filbaserte kryptering kan hindre ha-paneld i å starte før panelet låses opp.

Bekreft at den aktive revisjonen fungerer, og sjekk hvilken revisjon du kan gjenopprette før du gjør klar en endring. I den utgitte panelappen 1.0 bruker du den frittstående siden <span lang="en">**Profile**</span>. Med en kompatibel utviklingsversjon av Panel Assistant 1.1 og panelappen åpner du **Alle paneler** → **Profiler**, velger panelet under **Panelverktøy** og åpner **Gjenoppretting**. Eksporter eller behold nøyaktig YAML for både aktiv revisjon og den nye kandidaten. Kontroller at panelet fortsatt kan nås i det lokale administrasjonsgrensesnittet, og at et vanlig dashbord er konfigurert før du tester skjermoppførsel.

<a id="staged-test-sequence"></a>

## Test trinn for trinn

<a id="stage-1-identity-and-matching-only"></a>

### Trinn 1: Bare identitet og samsvar

Begynn med metadata, krav og presise samsvarsregler. Utelat valgfri maskinvare. På <span lang="en">**Profile**</span>-siden i 1.0 importerer og validerer du uten å aktivere. I profilredigeringen i utviklingsversjonen av 1.1 velger du målpanelet under **Kontroller på** og deretter **Kontroller** for å validere og sammenligne ulagret YAML på panelet. Sjekk at riktig fingeravtrykk gir treff, og at nesten like enheter ikke gjør det. Dette er særlig viktig for paneler som deler en Rockchip-referansemodell. Hvis en profil også har et bredt reservevalg, gir du den gruppen lavere grenprioritet. Test et sammenfall mellom profiler der en annen enhets eksakte regel skal vinne.

Aktiver denne minimale revisjonen først. I 1.0 lagrer du en inaktiv lokal revisjon før du aktiverer den. I den administrerte arbeidsflyten i utviklingsversjonen av 1.1 lagrer du en uavhengig profil før du tilordner den til testpanelet. Hvis du lagrer endringer i en delt profil, kan panelene den er tilordnet, oppdateres. Sjekk at tjenesten kommer tilbake, riktig revisjon kjører, funksjonene som er trygge med Generic fortsatt virker, og tilbakerulling gjenoppretter forrige revisjon. Kontroller den gjeldende sentrale tilordningen eller standarden før du stoler på at et administrert panel fortsetter å bruke den gjenopprettede revisjonen.

<a id="stage-2-standard-android-capabilities"></a>

### Trinn 2: Standard Android-funksjoner

Legg til beskrivende skjerm- og sensoropplysninger og vanlige Android-mekanismer. Kontroller lysstyrke, lyd, navigasjon, visning av dashbord, lys- og nærhetssensorer som Android gjør tilgjengelige, og funksjonsrapporten. Profilen skal fortsatt fungere med de gjenværende funksjonene om Android ikke gjør en valgfri sensor tilgjengelig.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Trinn 3: Kandidater fra passiv kartlegging og funn fra kontroller uten skrivetilgang

Legg til mulige tilgangsbaner eller fastvarevarianter som støttes av passiv diagnostikk. Bruk diagnostikken til å kontrollere det som er deklarert, mot det som finnes i drift. Det er ikke nok at fastvaren har en kompilert driver eller et bestemt nodenavn. Målpanelet må faktisk gjøre grensesnittet tilgjengelig under kjøring og tillate tilgang til det.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Trinn 4: Én synlig maskinvarekontroll om gangen

Test én LED, knapp, ett relé eller én skjermmekanisme per revisjon. Sørg for at det fysiske resultatet kan observeres, og at det finnes en gjenopprettingsvei som er uavhengig av den nye kontrollen. Hvis kandidaten kan slå av skjermen, må du bekrefte at panelet kan vekkes lokalt, for eksempel ved berøring eller med en fysisk knapp, før du stoler på Home Assistant eller nærhetssensoren. ha-paneld må aldri etterlate panelet mørkt og uten respons.

For inndataenheter kontrollerer du hendelsesnode, type, kode, oppførsel ved trykk og slipp, og om eksklusiv tilgang blokkerer en nødvendig Android-handling. Ikke overta en strøm- eller navigasjonsknapp bare fordi hendelsesnummeret virker plausibelt.

Bruk en elektrisk sikker testlast under tilsyn for reléer og maskinvare som er koblet til strømnettet. Sjekk at den kan slås av og på. Ikke anta at et fysisk relé finnes ut fra sysfs-noder alene.

<a id="stage-5-authority-dependent-behaviour"></a>

### Trinn 5: Oppførsel som avhenger av rettigheter

Test en deklarert privilegert tilgangsvei først etter at standardtilgangen fungerer. Sjekk de faktiske rettighetene uavhengig av hva profilen deklarerer.

En driver som bruker root eller hjelperen, må holde seg til den kompilerte operasjonen og validerte parametere. Test manglende hjelper, avvist `su`, utilgjengelig node og ugyldig avlest verdi som vanlige feiltilfeller.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Trinn 6: Omstart, oppgradering og gjenoppretting

Start ha-paneld på nytt gjennom profilaktiveringen. Test deretter en vanlig omstart av enheten bare når noen er fysisk til stede og omstart ellers er trygt. Bekreft at den valgte revisjonen kommer tilbake, at tap av rettigheter rapporteres, og at administrasjonsgrensesnittet fortsatt fungerer hvis en driversjekk mislykkes.

Forhåndsvis en bevisst ugyldig eller inkompatibel kandidat, og bekreft at den vanlige arbeidsflyten ikke kan aktivere den. I det innebygde 1.0-grensesnittet må valideringen i forhåndsvisningen lykkes før <span lang="en">**Save revision**</span>. I profilredigeringen i utviklingsversjonen av 1.1 bruker du **Kontroller** på målpanelet før du lagrer eller tilordner. Test også i et utviklingsmiljø at en allerede installert revisjon som blir inkompatibel etter en kjerneoppgradering, automatisk rulles tilbake til den sist fungerende revisjonen. Kontroller at endrede funksjoner både fjerner utdaterte entiteter fra Home Assistants automatiske oppdagelse og legger til nye.

<a id="what-to-record"></a>

## Hva du bør dokumentere

Dokumenter følgende for hver funksjon du tester:

- panelprodusent og modell samt den nøyaktige produktversjonsstrengen fra Android
- profil-ID, versjon, revisjon og innholdets hashverdi
- ha-paneld-versjon
- Android-versjon og ABI
- tilgangsveien som faktisk fungerer: standard Android, hjelper, leverandørens `su` eller det eksplisitt deklarerte alternativet
- passive diagnostikkopplysninger som støtter drivervalget
- observert fysisk resultat og resultatet av gjenopprettingen
- fastvareversjoner som er testet, og viktige versjoner som ikke er testet
- eventuelle funksjoner som mangler, blir avvist eller fungerer med begrensninger

Ikke publiser paneladresser, panel-ID-er, Wi-Fi-opplysninger, MQTT-legitimasjon, Home Assistant-adresser eller -tokener, dashbordinnhold eller private pakke- eller appdata.

<a id="troubleshooting"></a>

## Feilsøking

<a id="the-yaml-will-not-import"></a>

### YAML-filen kan ikke importeres

Bruk feltbanen og linje- og kolonnenummeret i feilmeldingen. Vanlige årsaker er duplikatnøkler, feil innrykk, ukjente felt, en skalar med feil type, en enumverdi eller driver-ID uten støtte, eller et dokument som er skrevet for et nyere skjema. Ikke omgå et ukjent felt ved å flytte det til en annen del. Valider mot skjemaet og driverkatalogen for målpanelet.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Valideringen melder at profilen krever en nyere kjerne eller en driver som mangler

Det gjeldende ha-paneld-bygget kan ikke tolke den forespurte oppførselen på en sikker måte. Oppdater ha-paneld til en kompatibel utgivelse, eller endre profilen slik at den bare bruker mekanismene den faktisk trenger. Installasjon av en hjelper eller tildeling av root-tilgang kan ikke legge til en driver som ikke ble kompilert inn i appen.

<a id="the-profile-does-not-match"></a>

### Profilen gir ikke treff

Sammenlign utkastets fingeravtrykk nøyaktig med regelen, inkludert leverandørens tegnsetting og produktversjonens format. Korriger helst en snever regel fremfor å legge til et bredt SoC-alias. Hvis medfølgende profiler står likt, brukes Generic som sikker standard. Korriger grunnlaget og grenrekkefølgen slik at eksakte treff bevisst kommer før reservevalg, fremfor å heve prioriteten uten grunn. En lokal revisjon eller fellesskapsrevisjon må fortsatt velges eksplisitt, uansett samsvarsprioritet.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profilen valideres, men en funksjon er utilgjengelig

Validering bekrefter deklarasjonen og parameterne. Kontroller den fysiske maskinvaren ved å se på resultatet fra den aktive sonderingen og rettighetene ved kjøring. Noden kan mangle i denne fastvaren, SELinux kan nekte appen tilgang, en deklarert privilegert tilgangsvei kan være utilgjengelig, eller modellen i handelen kan mangle maskinvare som finnes i en beslektet modellvariant.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktiveringen står som ventende og siden mister forbindelsen

Det er normalt at forbindelsen brytes kortvarig når tjenesten starter på nytt. Den utgitte <span lang="en">**Profile**</span>-siden i 1.0 henter jevnlig status og katalogen. Koble til samme panel på nytt og sjekk om kandidaten ble aktiv, forble ventende en kort stund eller ble rullet tilbake automatisk. I profilredigeringen i utviklingsversjonen av 1.1 kontrollerer du den rapporterte kjørende versjonen etter at panelet er tilkoblet igjen. En lagret tilordning alene bekrefter ikke at aktivering har skjedd.

<a id="the-candidate-auto-rolled-back"></a>

### Kandidaten ble rullet tilbake automatisk

Behold den sist fungerende revisjonen aktiv. På et sentralt administrert panel sjekker du om en tilordning eller en delt standard kan overstyre gjenopprettingen eller hindre at en gjenopprettingshandling kan utføres. Eksporter eller behold kandidaten som mislyktes, og undersøk aktiveringsdiagnostikken før du redigerer den til en ny revisjon. Ikke aktiver nøyaktig samme innhold flere ganger. Begrens endringen til én funksjon, bekreft krav og rettigheter og test igjen.

<a id="a-save-preview-or-activation-is-stale"></a>

### Forhåndsvisningen for lagring eller aktiveringen er utdatert

Hvis forhåndsvisningen er utdatert i <span lang="en">**Profile**</span>-siden i 1.0, validerer du den uendrede YAML-koden på nytt og prøver <span lang="en">**Save revision**</span> igjen. Lagringen på panelet bruker et kortvarig engangstoken bundet til de nøyaktige YAML-bytene. Hvis aktiveringen melder om en utdatert katalogrevisjon, laster du katalogen på nytt, sammenligner igjen og prøver å aktivere den nøyaktige revisjonen du kontrollerte. Hvis en annen har oppdatert den delte revisjonen i profilredigeringen i utviklingsversjonen av 1.1, laster du den på nytt og sammenligner igjen, eller bruker **Rediger en kopi** for å beholde et uavhengig utkast.

<a id="the-local-profile-catalogue-is-full"></a>

### Den lokale profilkatalogen er full

Eksporter revisjonene du fortsatt trenger, og slett deretter utdaterte, inaktive lokale revisjoner. Katalogen begrenser det totale antallet revisjoner, antallet revisjoner per profil-ID og størrelsen på alle YAML-filene til sammen. Aktive, ventende og sist fungerende revisjoner kan ikke slettes. Aktiver og verifiser en erstatning før du tar bort den beskyttede revisjonen for tilbakerulling.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant viser fortsatt en fjernet entitet

La panelappen koble til på nytt etter omstart, slik at oppryddingen når Home Assistant. Oppryddingen når ikke Home Assistant mens panelet er frakoblet. Kontroller at panelet er tilkoblet før du sletter entiteter manuelt.

<a id="the-panel-is-dark-or-unresponsive"></a>

### Panelet er mørkt eller svarer ikke

Bruk den etablerte lokale gjenopprettingsveien umiddelbart. Stans videre profileksperimenter. Gjenopprett lysstyrken eller bakgrunnslyset og den sist fungerende profilen. En kandidat som kan etterlate skjermen mørk uten mulighet for å vekke den, kan ikke godtas, selv om fjernvekking fra Home Assistant vanligvis fungerer.
