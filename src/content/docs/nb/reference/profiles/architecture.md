---
title: Arkitekturen bak panelprofiler
description: Slik velger panelappen én uforanderlig profil per tjenesteoppstart, finner profiler som passer, og holder maskinvareopplysninger adskilt fra kompilerte drivere.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Hvert støttet panel har én autoritativ profil som angir alt ha-paneld gjør særskilt for maskinvaren. Felles funksjonsmoduler bruker den valgte profilen, slik at det finnes ett sted å finne ut hvilke særregler og maskinvarebaner som gjelder for et panel.

Profiler er versjonerte YAML-dokumenter som lastes inn under kjøring. ha-paneld leverer uforanderlige profiler for maskinvaren prosjektet vedlikeholder støtte for. Administratorer kan se gjennom profiler, lage egne kopier og importere og aktivere lokale revisjoner uten å bygge Android-appen på nytt. Begge kildene bruker samme YAML-tolk, validering, samsvarslogikk og katalog over kompilerte drivere. YAML-filene samler kunnskapen om panelets maskinvare og gjør den uavhengig av appens utgivelsessyklus. Kompilerte drivere implementerer fortsatt de enkelte funksjonene.

Se [Panelprofiler i drift](/nb/reference/profiles/) for fremgangsmåten for å lage en profil og [Profilformat og kompatibilitet](/nb/reference/profiles/format/) for dokumentmodellen.

<a id="profile-versus-driver"></a>

## Profilens og driverens roller

En profil beskriver maskinvaren og velger mekanismer. En driver implementerer en mekanisme.

- **Profil** – panelidentitet, regler for fingeravtrykk, navngitte strategier for fastvare og modeller, mulige funksjoner, driverparametere med definerte typer, metadata om skjerm, sensorer og SoC, referanselenker til visning, oppdateringsanbefalinger og veiledning om tilgang.
- **Driver** – kompilert kode som undersøker eller bruker et Android-API, en enhetsnode, en sysfs-klasse, en kommando til hjelpetjenesten eller en annen avgrenset mekanisme.

Denne avgrensningen er viktig for sikkerhet og vedlikehold. En importert profil kan bare velge drivere som den kjørende kjernen kjenner. Profilen kan ikke inneholde kjørbar kode, skallkommandoer, kommandoer for hjelpetjenesten, plattformbiblioteker, nyttelast for ioctl-kall eller en ny protokoll. Produkt- og referanselenker over HTTPS er bare til visning. Lenkeinnholdet hentes aldri eller tolkes som grunnlag for klargjøring. Nye mekanismer må fortsatt implementeres og utgis på vanlig måte i ha-paneld. Når mekanismen finnes i katalogen, kan nye paneler velge den i YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Én profil fra tjenesten starter til den stopper

Forgrunnstjenesten velger en profil ved oppstart og gir det samme uforanderlige resultatet til sensorer, maskinvarekontrollere, HTTP-grensesnittet og Panel Assistant-entiteter. Aktivering krever derfor omstart. Hvis enkeltfelt kunne byttes under kjøring, kunne kontrollere, evdev-lyttere og Home Assistant-entiteter som lever lenge, få ulike opplysninger om panelet.

På den frittstående <span lang="en">**Profile**</span>-siden i den utgitte 1.0-appen foregår panelaktiveringen slik.

1. Tolk og valider YAML fra en uklarert kilde uten å endre kjøretilstanden.
2. Vis kandidatens nøyaktige hash, resultatet av kompatibilitets- og samsvarskontrollen, risikoer og forskjeller fra aktiv revisjon.
3. Lagre en uforanderlig, inaktiv revisjon. Lagring eller import alene endrer aldri profilvalget.
4. Ved uttrykkelig aktivering registreres nøyaktig ønsket revisjon og generasjon. Tjenesten returnerer HTTP-svaret og starter deretter på nytt.
5. Bruk denne revisjonen til å bestemme oppsettet og opprette alle kontrollerne.
6. Merk aktiveringen som vellykket først når oppstarten har nådd det påkrevde kontrollpunktet for driftsstatus.
7. Hvis profilvalget eller oppstarten mislykkes, eller tjenesten uteblir, velger panelet den siste fungerende revisjonen og starter tjenesten på nytt på en forsiktig måte.

Rekkefølgen i trinn 4 gjør at klienten får vite resultatet. HTTP-svaret kommer _før_ omstarten, mens forbindelsen fortsatt er åpen.

Panelappen holder lokal administrasjon tilgjengelig ved profilfeil. Når ingen installert panelspesifikk profil kan brukes, velger ha-paneld normalt den medfølgende reserveprofilen `generic.yaml`. Hvis også denne filen mangler eller er skadet, holder et nødoppsett uten maskinvarefunksjoner lokal administrasjon tilgjengelig.

I den kompatible utviklingsversjonen av Panel Assistant 1.1 ligger det administrerte profilbiblioteket i Home Assistant. **Kontroller** forhåndsviser ulagret YAML på et valgt panel. **Lagre profil** lagrer en revisjon i biblioteket og kan oppdatere revisjonen paneler som er tilordnet profilen, følger. En overstyring for ett panel går foran en delt standard for paneltypen. Leveringen går fortsatt gjennom panelets validering og aktivering ved omstart. **Gjenoppretting** ligger adskilt fra biblioteket. En sentral tilordning eller standardregel kan overstyre eller hindre en gjenopprettingshandling.

<a id="sources-and-immutability"></a>

## Kilder og uforanderlige revisjoner

Medfølgende revisjoner ligger i APK-en og kan verken redigeres eller slettes. Når du redigerer en slik revisjon, opprettes en komplett, selvstendig lokal kopi. Den lokale filen er dermed uavhengig av skjult, foranderlig tilstand i den medfølgende kopien. De medfølgende filene ligger i ha-paneld-repositoriet under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

På panelet lagres importerte revisjoner etter stabil profil-ID og SHA-256-verdien, med små bokstaver, beregnet fra det nøyaktige YAML-innholdet. Forhåndsvisningstokener knytter import på panelet til bytene som faktisk ble kontrollert. Generasjonsnumrene i panelets katalog hindrer at en foreldet operasjon velger en annen revisjon etter at en annen administrator endrer katalogen.

Panelet bruker enten en uttrykkelig fastsatt revisjon eller automatisk profilvalg. Lagring av en inaktiv revisjon på panelet endrer ikke profilvalget.

<a id="matching"></a>

## Samsvar

Automatisk profilvalg bruker bare uforanderlige opplysninger fra Android-bygget – byggmodell, byggenhet, leverandørens egenskap for produktversjon og Android-byggets visnings-ID (`ro.build.display.id`, som sammenlignes med `build_display` i profilens YAML). Valget skjer uten sondering i sysfs eller privilegerte kommandoer.

Eksakte produktidentiteter i medfølgende profiler vurderes før reserveregler for referanseplattformer som `px30`, `rk3326`, `rk3566` og `rk3576`, fordi uavhengige leverandører kan bruke samme SoC. Utvelgelsen sammenligner først høyeste prioritet blant samsvarende regelgrupper og deretter profilprioriteten. Hvis de beste kandidatene har nøyaktig samme prioritet på begge nivåer, brukes den medfølgende Generic-profilen, eller nødoppsettet uten maskinvarefunksjoner hvis profilen er utilgjengelig. Denne rekkefølgen lar én profil ha både en eksakt identitet og en bredere kompatibilitetsregel med lavere prioritet. Den brede regelen kan dermed ikke overstyre en annen profils eksakte produktregel. Samsvarsregler i lokale profiler og fellesskapsprofiler vises som grunnlag for vurdering i forhåndsvisningen og deltar aldri i det automatiske valget. En lokal revisjon kan bare overstyre valget blant medfølgende profiler ved uttrykkelig aktivering. Panelet beholder da nøyaktig den fastsatte revisjonen, også etter senere importer.

Utvelgelsen følger denne rekkefølgen.

1. Bruk en uttrykkelig fastsatt revisjon hvis den finnes.
2. Les ellers de uforanderlige byggopplysningene og finn medfølgende profiler med samsvarende eksakt produktidentitet eller reserveregel for referanseplattformen.
3. Ranger kandidatene etter den høyeste prioriteten blant samsvarende regelgrupper og deretter etter profilprioritet.
4. Bruk medfølgende `generic.yaml` hvis ingen profiler passer eller de beste kandidatene står helt likt.
5. Bruk nødoppsettet uten maskinvarefunksjoner hvis den medfølgende Generic-profilen mangler eller er ugyldig.

Ved usikkerhet faller valget alltid tilbake til Generic og deretter til nødoppsettet.

Navngitte strategier i kjernen kan utlede et lite sett med avgrensede verdier fra de samme opplysningene, for eksempel en produktvariant som endrer den lokale modellbetegnelsen eller anbefalt skjermtetthet. Skjemaet har ingen støtte for generell skripting, vilkårlige uttrykk eller en seksjon for betingede endringer. Profiler kan inneholde målt kalibrering for nærhetssensoren, inkludert observasjoner på fri og kort avstand og et validert mønster for vinking. Appen kontrollerer fortsatt den faktiske kilden ved kjøring før den brukes.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Drivere kontrollerer den faktiske tilgangen

En profil angir **mulige funksjoner og særregler**. Driveren undersøker fortsatt maskinvaren under kjøring når plattformen tilbyr en pålitelig måte å gjøre det på. Profilen sier hvor eller hvordan driveren skal lete. Driverens kontroll viser om grensesnittet faktisk finnes og kan nås.

Enkelte opplysninger kan ikke oppdages på en generell måte og må derfor stå uttrykkelig i profilen. Det gjelder for eksempel SoC-modell og CPU-kjerneklasse, en egen node for knappelys, en evdev-knappetilordning, fastvareavhengig sensoratferd, skjermens fysiske pikseltetthet (PPI) eller ID-en til et utprøvd oppdateringsartefakt som kjernen forvalter. Artefaktets URL, versjon og signaturhash er kompilert inn i kjernen. Når en profil deles, må slike opplysninger underbygges, og kompatibiliteten må dokumenteres.

- **Generic er forsiktig.** Standard Android-sensorer, tilgjengelige mekanismer for styring av CPU-frekvens og andre trygge grensesnitt kan observeres. Reléer, evdev-knapper, leverandørspesifikke radioer, klimabrikker, oppdateringsartefakter og privilegerte tilgangsveier holdes utenfor til en gjennomgått profil angir dem.
- **Rettigheter kontrolleres i drift.** En root-driver er utilgjengelig når kontrollene av `su` eller hjelpetjenesten mislykkes under kjøring.
- **Funksjoner blir utilgjengelige når de ikke virker.** Grensesnittet og diagnostikken skiller mellom det profilen angir, det som faktisk er tilgjengelig under kjøring, og manglende tilgangsveier.
- **Hjelpeprotokollen har faste grenser.** Root-kommandoer og kommandoer til hjelpetjenesten forblir kompilerte, autentiserte, tillatelseslistede og avgrensede uavhengig av YAML.

<a id="generic-passive-draft"></a>

## Passivt utkast fra Generic

Et ukjent panel kan eksportere et utkast som bare bygger på passivt innhentede opplysninger. Genereringen leser det uforanderlige fingeravtrykket og et avgrenset sett Android-observasjoner. Den skal verken skrive til maskinvaren, endre innstillinger, kjøre `su`, bruke hjelpetjenesten eller utføre aktiv, utforskende sondering.

Utkastet inneholder bevisst verdier som markerer hva som er ukjent eller gjenstår å gjøre. Det gir bidragsytere et trygt, reproduserbart utgangspunkt og lar maskinvarefunksjoner stå uavklart der eneste grunnlag er filnavn eller opplysninger fra forhandlere. Se [Ta utgangspunkt i Generic](/nb/reference/profiles/#starting-from-generic).

<a id="schema-and-compatibility"></a>

## Skjema og kompatibilitet

Beskrivelsen av profilskjemaet og driverkatalogen er kontrakter med definerte typer som den kjørende appen forvalter og bruker til validering. Opplysningene vises på den frittstående <span lang="en">**Profile**</span>-siden i 1.0. I profilredigeringen i utviklingsversjonen av 1.1 leverer det valgte panelet skjemaet sitt og validerer YAML-koden. Vanlige ukjente felt gir valideringsfeil, påkrevde driver- og oppskrifts-ID-er må finnes i den kjørende kjernen, og bare skjema 2 godtas. Lagrede panelrevisjoner med skjema 1 kan fremdeles identifiseres, eksporteres og slettes, men de kan verken aktiveres eller brukes til tilbakerulling.

Profilens innholdsversjon er uavhengig av dokumentskjemaet. Installerte profiler valideres på nytt etter en appoppdatering. En inkompatibel lokal revisjon kan ikke erstatte en fungerende aktiv profil.

<a id="risks-highlighted-before-import"></a>

## Risikoer som vises før import

Valideringen skiller handlinger med særlig store konsekvenser fra vanlige metadata. Forhåndsvisningen fremhever baner som krever root, skriving til reléer eller GPIO, lesing og eksklusivt grep med evdev, anbefalinger om å deaktivere pakker, metadata for eldre WebView-artefakter og lokale profiler som overstyrer et treff blant medfølgende profiler. Dette er punkter for gjennomgang. Aktivering krever fortsatt en nøyaktig, bekreftet revisjon, og hver driver validerer fortsatt egne parametere og kontrollerer tilgangen under kjøring.

:::note
Se [sikkerhetsmodellen](/nb/reference/security/) for tillitsgrensene under kjøring ved profilimport, root-hjelpetjenesten, `su` og HTTP-grensesnittet på lokalnettet.
:::
