---
title: Panelprofiler i drift
description: Slik beskriver panelprofiler en modell av Android-veggpanel, og slik skriver, tester og aktiverer du en profil.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Panelprofiler beskriver det som er spesielt for en bestemt modell av Android-veggpanel: hvordan ha-paneld gjenkjenner modellen, hvilke kompilerte maskinvaredrivere den kan bruke, kjente skjerm- og sensoregenskaper og eventuelle fastvareavhengige varianter. Profiler er YAML-filer som kan leses av mennesker. Du kan se gjennom, eksportere, redigere, importere og aktivere dem fra en kjørende ha-paneld-installasjon uten å bygge Android-appen på nytt.

Denne siden viser hvordan du lager en profil. Se [referansen for format og kompatibilitet](/nb/reference/profiles/format/) (på engelsk) for dokumentmodellen, [testing og feilsøking](/nb/reference/profiles/testing/) (på engelsk) før du aktiverer maskinvarekontroller, og [veiledningen for deling og bidrag](/nb/reference/profiles/sharing/) (på engelsk) før du publiserer en profil. Det finnes også en egen katalog med [fellesskapsprofiler](/nb/reference/profiles/community/) (på engelsk). Du importerer disse filene manuelt, og de er ikke en del av den innebygde støtten.

Profilene som følger med appen, ligger i ha-paneld-repositoriet under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Panelets Profile-side i 1.0 med YAML for en medfølgende revisjon i redigeringsfeltet, merker for gjennomgang av anbefalinger om å deaktivere pakker, root-baner og metadata for WebView-artefakter, samt observerte enhetsopplysninger nedenfor](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Hva en profil kan gjøre

En profil kan velge blant drivere og transformasjoner som ha-paneld allerede leverer, og angi parametere med definerte typer. Den kan beskrive maskinvareopplysninger, samsvarsregler, fastvarevarianter, skjermanbefalinger, mulige funksjoner og hvilket nivå av Android-rettigheter som kan være nyttig på panelet.

En profil kan ikke legge til kjørbar kode, skallkommandoer, kommandoer for hjelpetjenesten, ioctl-kall til kjernen, native biblioteker eller en ny maskinvareprotokoll. Hvis et panel trenger en mekanisme som ikke finnes i profilredigeringen eller formatreferansen, må den først implementeres og gjennomgås i selve ha-paneld. Denne avgrensningen gjør at en delt YAML-fil kan gjennomgås, og hindrer at profilen fungerer som et vilkårlig root-skript.

Profiler gir heller ingen rettigheter. En privilegert driver forblir utilgjengelig med mindre tilgangsveien den krever, faktisk fungerer. Se [Rettigheter: standard Android og privilegerte tilgangsveier](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Kom i gang uten et utviklingsmiljø

Du trenger en ha-paneld-installasjon med profilstøtte og en nettleser. Android Studio, Gradle, Android SDK og en lokal kopi av repositoriet er ikke nødvendig.

**Utgitt panelapp 1.0:** Bruk panelets frittstående side <span lang="en">**Profile**</span>.

1. Åpne panelets enhetsside i Home Assistant, velg **Besøk** (<span lang="en">**Visit**</span> på engelsk), og åpne deretter <span lang="en">**Profile**</span>. Hvis du kobler til direkte, bruker du HTTP-porten som panelet rapporterer (`http://<panel-ip>:8888/profiles` med standardporten).
2. Hvis ha-paneld allerede gjenkjenner panelet, bruker du <span lang="en">**Export**</span> til å ta vare på den nøyaktige aktive profilrevisjonen. Medfølgende profiler kan ikke endres. <span lang="en">**Fork**</span> lager en selvstendig lokal kopi for redigering.
3. Hvis panelet bruker **Generic**, velger du <span lang="en">**Generate device draft**</span>. Utkastet inneholder panelets fingeravtrykk og eksplisitte verdier for det som er ukjent eller gjenstår å gjøre. Det gjetter ikke hvilken maskinvare som trenger privilegier, og kjører ingen aktiv sondering.
4. Gi profilen en stabil ID med små bokstaver og en versjon, fyll ut opphavs- og kompatibilitetsmetadataene, og begynn med presise samsvarsregler. Bruk [eksemplet nedenfor](#examples) og [formatreferansen](/nb/reference/profiles/format/) (på engelsk).
5. Bruk <span lang="en">**Import**</span> og <span lang="en">**Validate YAML**</span> til å forhåndsvise kandidaten. Gå gjennom fingeravtrykket, driverne og maskinvarebanene, endringene i Home Assistant-entiteter og rettighetskravene.
6. Velg <span lang="en">**Save revision**</span> for å lagre en uforanderlig, inaktiv lokal revisjon.
7. Følg [sjekklisten for testing](/nb/reference/profiles/testing/) (på engelsk). Sørg for at noen er fysisk til stede ved endringer i skjerm, inndata, LED, reléer, pakker eller annen privilegert funksjonalitet. <span lang="en">**Activate**</span> krever at du bekrefter den nøyaktige revisjonen, og starter panelappen på nytt.
8. Etter omstart kontrollerer du at forventet revisjon, funksjoner og Home Assistant-entiteter er aktive, og tester <span lang="en">**Rollback**</span>. Hvis en aktivering mislykkes, kan panelet gå tilbake til den siste fungerende revisjonen.

**Utviklingsversjoner av Panel Assistant 1.1 med en kompatibel panelapp:** Åpne **Alle paneler** → **Profiler** i Home Assistant. Ved bruk av eldre integrasjoner viser den kompatible 1.1-panelappen til veiledning på den innebygde siden.

1. Lim inn YAML-koden i redigeringsfeltet. Under **Kontroller på** velger du målpanelet og deretter **Kontroller**. Gå gjennom panelets validering og sammenligning før du lagrer. Kontrollen endrer verken biblioteket eller det kjørende panelet.
2. Velg **Lagre profil** for å lagre revisjonen i Home Assistant. Du må tilordne en ny, uavhengig profil før et panel bruker den. Når du lagrer en oppdatering av en delt profil, kan panelene den er tilordnet, oppdateres automatisk. Dette gjelder også frakoblede paneler når de kobler seg til igjen.
3. Sørg for at noen er fysisk til stede, og bruk knappen **Prøv på…** med navnet på det valgte panelet for å teste en uavhengig profil. Kontroller den kjørende revisjonen og funksjonene når appen er tilbake. Velg panelet under **Panelverktøy**, og åpne **Gjenoppretting** for å se hvilke handlinger som er tilgjengelige. En sentral tilordning eller standardregel kan overstyre eller hindre en gjenopprettingshandling.

Behold den eksporterte YAML-filen som kilde for utveksling, sammen med opphavsopplysningene og resultatene fra de ulike fasene i maskinvaretestingen.

<a id="examples"></a>

## Eksempler

Eksemplet [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) bruker det offentlige profilskjemaet. Det er et læreeksempel med fiktiv maskinvare. Eksemplet er et forsiktig utgangspunkt for standard Android uten aktivering av leverandørprotokoller, root- eller hjelpetilgang, reléer, evdev-inndata, oppdateringsartefakter, ønsket pakketilstand eller klargjøringsoppskrifter.

Endre ID, opphav, nøyaktig fingeravtrykk, testet fastvare og begrensninger før du kontrollerer profilen på et virkelig panel. For testing kan du lagre den som en inaktiv revisjon på <span lang="en">**Profile**</span>-siden i 1.0, eller som en uavhengig profil i **Profiler**-redigeringen i utviklingsversjonen av 1.1. Samsvar alene tilordner ingen fellesskapsprofil.

Hvis du vil se komplette eksempler fra produksjon, kan du eksportere en uforanderlig, medfølgende profil fra et kjørende panel eller lese [de medfølgende YAML-filene](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Disse profilene bruker det samme skjemaet, men kan velge kompilerte, privilegerte drivere og artefakter som ha-paneld-kjernen forvalter. Kopier slike valg bare når du har dokumentasjon fra maskinvaren.

<a id="the-profile-lifecycle"></a>

## Profilens livsløp

ha-paneld behandler profilinnhold som uforanderlige revisjoner. Livsløpet nedenfor beskriver panelets egen katalog og oppstartstilstand, inkludert den frittstående arbeidsflyten i den utgitte versjonen 1.0.

- **Medfølgende (Bundled):** Leveres med ha-paneld og kan ikke endres. Du kan eksportere profilen eller lage en egen kopi.
- **Inaktiv lokal revisjon (Local inactive revision):** Importert eller opprettet på dette panelet, validert og lagret, men ubrukt av kjørende kontrollere.
- **Venter (Pending):** Den nøyaktige revisjonen er godkjent for aktivering, og tjenesten starter på nytt.
- **Aktiv (Active):** Revisjonen som brukes til å opprette gjeldende sensorer, maskinvarekontrollere, funksjonsmodell for brukergrensesnittet og det som gjøres tilgjengelig for automatisk oppdagelse i Home Assistant.
- **Sist fungerende (Last-known-good):** Det forrige, fungerende valget som beholdes for gjenoppretting og manuell tilbakerulling etter at en ny revisjon har fullført oppstarten.
- **Automatisk rullet tilbake (Auto-rolled-back):** Kandidaten kunne ikke aktiveres og ble automatisk erstattet av den sist fungerende revisjonen.

Lagringen binder en uforanderlig revisjon til den nøyaktige YAML-koden fra forhåndsvisningen av valideringen. Både aktivering og sletting kontrollerer også katalogens versjon. Hvis en annen nettleser eller administrator har endret katalogen, blir handlinger som bygger på en utdatert versjon, avvist. Last inn på nytt og sammenlign før du gjør noe med den nye tilstanden.

Hvis du sletter en inaktiv lokal revisjon, endres ikke det aktive panelet. En aktiv eller sist fungerende revisjon må bli liggende til en annen gyldig gjenopprettingsvei er tilgjengelig.

<span lang="en">**Use automatic**</span> lar et panel som er låst til en revisjon, gå tilbake til automatisk valg blant medfølgende profiler ut fra fingeravtrykket ved neste kontrollerte omstart. Importerte revisjoner og fellesskapsrevisjoner deltar aldri i dette automatiske valget. De kan bare aktiveres ved et eksplisitt valg av revisjon.

<a id="starting-from-generic"></a>

## Begynn med Generic

`Generic` er det forsiktige reservevalget for et ukjent panel. Det bruker vanlige kontroller av Android-funksjoner og sikre sonderinger mens appen kjører. Det antar aldri at det finnes leverandørspesifikk maskinvare, evdev-knapper, reléer, radioer, klimakretser, oppdateringsartefakter eller pakkehandlinger.

Derfor er Generic et godt utgangspunkt for fellesskapsprofiler:

1. Bruk <span lang="en">**Generate device draft**</span> på <span lang="en">**Profile**</span>-siden i den utgitte versjonen 1.0 for å hente nøyaktig byggmodell, byggenhet og opplysninger om produktversjon som er tilgjengelige for ha-paneld, samt utvalgte passive observasjoner. Gå gjennom den separate, avgrensede og rensede passive rapporten før du deler dokumentasjonen.
2. Fjern følsomme opplysninger og gjennomgå rapporten før du deler den. Rapporten er beregnet på brukerstøtte. Forfatteren er fortsatt ansvarlig for å fjerne panelnavn, adresser, opplysninger om Home Assistant, innloggingsopplysninger og dashbordinnhold.
3. Legg først til identitet og opphav. Bruk en stabil ID med små bokstaver og et prefiks for forfatteren eller organisasjonen, for eksempel `org.example.wallpanel-x1`. Angi også en første profilversjon, opplysninger om forfatter, kilde og lisens, modenhetsnivå, testet fastvareområde og kjente begrensninger.
4. Legg til snevre, presise fingeravtrykksregler. En leverandørmodell eller et produktversjonsprefiks er som regel sikrere enn et bredt SoC-alias som `px30`, `rk3326`, `rk3566` eller `rk3576`, som også kan brukes av helt andre paneler.
5. Utelat ukjente funksjonsdeler, eller merk dem eksplisitt som ukjente. Et filnavn, en produktannonse eller en kjernedriver som er kompilert inn i fastvaren, beviser verken at maskinvaren finnes, eller at en Android-app får tilgang til den.
6. Legg til én dokumentert funksjon om gangen. Valider, sammenlign og test før du går videre.

Utkastet er bevisst skrivebeskyttet og passivt. Ikke gjør utforskende skallkommandoer eller enkeltstående root-eksperimenter om til profilfelt. Hvis du faktisk trenger en ny aktiv sondering eller driver, foreslår du en avgrenset implementasjon i ha-paneld med egen validering og egne tester.

<a id="matching-a-panel-safely"></a>

## Finn riktig panel på en sikker måte

Samsvar påvirker sikkerheten. Et feilaktig treff kan velge en uegnet driver eller oppgi funksjoner som tilhører et annet produkt med samme referansekort.

Foretrekk presis produktidentitet i denne rekkefølgen:

1. en leverandørmodell eller et enhetskodenavn som er unikt for produktet
2. et eksakt format for produktversjonen eller et snevert, forankret prefiks
3. en kombinasjon av uavhengige byggfelt
4. et bredt SoC- eller referanseplattformalias som et bevisst reservevalg for kompatibilitet

Gi hver presise gruppe høyere grenprioritet enn det brede reservevalget. ha-paneld sammenligner først prioriteten til gruppen med treff og deretter profilprioriteten. Hvis to medfølgende profiler står helt likt, går ha-paneld tilbake til Generic som sikker standard. Prioriteter gjengir en bevisst grenrekkefølge. Et snevert fingeravtrykk er fortsatt nødvendig.

Fellesskapsrevisjoner og importerte revisjoner deltar aldri i panelets egen automatiske samsvarskontroll, selv ved et eksakt treff. Et treff hjelper administratoren med å vurdere filen. I den frittstående arbeidsflyten må du aktivere profilen eksplisitt for å låse panelet til den nøyaktige lokale revisjonen og hashverdien. Et administrert panel følger bibliotekprofilen det er tilordnet, eller den delte standardprofilen som gjelder.

Bruk et navngitt strategifelt som ha-paneld-kjernen forvalter, for en støttet forskjell innen samme maskinvarefamilie, for eksempel en produktetikett eller en regel for pikseltetthet. Formatet har ikke et generelt uttrykksspråk og tillater ikke vilkårlig endring av varianter. Skala, polaritet og binær oppførsel eller målinger over et verdiområde for nærhetssensorer er bevisst utelatt fra profilstrategiene. En profil kan inneholde målt kalibrering i `sensors.proximity_calibration`, med forbehold om kontrollene av den aktive kilden mens appen kjører. Bruk separate profiler når de tilgjengelige navngitte strategiene ikke kan beskrive en reell forskjell i datainnhenting, driver, rettighetsgrense eller gjenoppretting.

<a id="authority-standard-android-and-privileged-routes"></a>

## Rettigheter: standard Android og privilegerte tilgangsveier

Profiler beskriver mulige mekanismer. Kontroller mens appen kjører, avgjør om panelet faktisk kan bruke dem.

<a id="standard-android"></a>

### Standard Android

Begynn her. Visning av dashbord, sammenkobling med Panel Assistant, vanlige Android-sensorer, lysstyrke, lyd, navigasjon og det lokale webgrensesnittet krever ikke root. En ny profil bør bekrefte identiteten og oppførselen under standard Android før en privilegert driver legges til.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Leverandørens root-tilgang eller ha-paneld-hjelperen

En kompilert driver kan kreve en fungerende `su`-tilgang fra leverandøren eller den separat installerte root-hjelperen til ha-paneld. Å deklarere kravet oppretter ingen tilgangsvei, installerer ingen hjelper og utvider ikke listen over tillatte handlinger. Hjelperen autentiserer motparten og godtar bare kompilerte, avgrensede kommandoer. En profil gir disse kommandoene validerte parametere og kan ikke gi dem kommandotekst.

Ikke anbefal root på en enhet som ble levert uten root, bare for å oppfylle et profilkrav. Dokumenter funksjonene som faktisk er tilgjengelige. Se [Root-tilgang](/nb/hardware/guides/root-access/) (på engelsk) for maskinvaredelen.

<a id="updating-an-installed-profile"></a>

## Oppdater en installert profil

Profilversjonen og dokumentets skjemaversjon har ulike formål. Øk profilversjonen når kunnskapen om maskinvaren eller oppførselen endres. Skjemaversjonen endres bare når ha-paneld endrer dokumentspråket.

Før du lagrer en oppdatering, sammenligner du den med den aktive revisjonen og leser kompatibilitetsrapporten. Kontroller endringen før lagring av en delt profil i redigeringen i utviklingsversjonen av 1.1, fordi tilordnede paneler kan følge den nye revisjonen automatisk. En ha-paneld-oppdatering validerer installerte profiler på nytt før bruk. En fil som krever en nyere kjerne, en utilgjengelig driver eller et framtidig skjema uten støtte, kan ikke aktiveres.

Regn endringer i samsvarsregler, privilegert driver, bane, fastvarevariant, ønsket pakketilstand, valg av oppskrift eller oppdateringsartefakt som ha-paneld-kjernen forvalter, som vesentlige for oppførselen. Dette gjelder også ved små YAML-endringer. Gjenta de relevante testfasene og øk profilversjonen.

<a id="next-steps"></a>

## Neste steg

- [Profilformat og kompatibilitet](/nb/reference/profiles/format/) (på engelsk)
- [Testing og feilsøking](/nb/reference/profiles/testing/) (på engelsk)
- [Deling og bidrag av profiler](/nb/reference/profiles/sharing/) (på engelsk)
- [Arkitektur for enhetsprofiler](/nb/reference/profiles/architecture/) (på engelsk)
- [Sikkerhetsmodell](/nb/reference/security/)
- [Panelmaskinvare](/nb/hardware/)
