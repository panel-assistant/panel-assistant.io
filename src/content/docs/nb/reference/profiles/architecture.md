---
title: Arkitekturen bak panelprofiler
description: Slik velger panelappen en profil, hva en profil kan og ikke kan gjøre, og hva som skjer hvis den svikter.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Følg veiledningen i [Panelprofiler i drift](/nb/reference/profiles/) for å lage, teste eller endre en profil.

En profil er en YAML-fil med opplysninger om én paneltype. Et panel bruker én profil om gangen. Appen velger profil i denne rekkefølgen:

1. Den nøyaktige profilrevisjonen som er valgt for panelet. Dette er en låst profil.
2. Den medfølgende profilen som passer best til panelet.
3. Medfølgende `generic.yaml` hvis ingen profiler passer eller de beste kandidatene står helt likt.
4. En nødmodus uten maskinvarefunksjoner hvis `generic.yaml` mangler eller er ugyldig. Du kan fortsatt administrere panelet lokalt.

Hvis panelet bruker feil profil eller en ny profil fungerer dårlig, kan du velge en annen:

- **Panel Assistant 1.1 med panelapp 1.1:** Åpne **Alle paneler** → **Profiler** i Home Assistant. Finn panelet under **Dine paneler**, og velg **Automatisk** eller [en annen profil](/nb/reference/profiles/#panel-assistant-11).
- **Panelapp 1.0:** Åpne [**Profil**-siden](/nb/reference/profiles/#panel-app-10) på panelet, velg en annen profil og trykk på **Aktiver**. **Rull tilbake** gjenoppretter den forrige fungerende profilen.

<a id="before-you-save-or-activate"></a>

## Før du lagrer eller aktiverer

I Panel Assistant 1.1 viser **Kontroller** valideringsfeil og forskjeller fra den aktive profilen på det valgte panelet. Funksjonen varsler ikke om de risikable innstillingene nedenfor. Se etter dem i YAML-filen før du lagrer, siden lagring kan oppdatere panelene som følger profilen:

- baner som styres av root;
- skriving til releer eller GPIO;
- lesing og eksklusiv tilgang med evdev;
- anbefalte Android-intenter for å deaktivere pakker;
- metadata for eldre WebView-artefakter;
- en lokal profil som gjenbruker ID-en til en medfølgende profil.

Forhåndsvisningen på **Profil**-siden i 1.0 fremhever disse punktene.

<a id="profile-versus-driver"></a>

## Profilens og driverens roller

- **Profil**: Inneholder panelidentitet, samsvarsregler, navngitte strategier, mulige funksjoner, driverinnstillinger og [andre felt](/nb/reference/profiles/format/).
- **Driver**: Kode som er innebygd i appen og kontrollerer eller betjener én maskinvaremekanisme.

En profil kan bare velge drivere som allerede finnes i appen som kjører. Den kan ikke inneholde kode, skript, uttrykk, betingede endringer, skallkommandoer, kommandoer til hjelpetjenesten, plattformspesifikke biblioteker, nyttelast for ioctl-kall eller en ny protokoll. En ny mekanisme må først legges til i en ny versjon av appen.

På **Profil**-siden i 1.0 gir **Valider YAML** beskjed hvis appen mangler en driver. I redigeringsverktøyet i 1.1 validerer det valgte panelet YAML-innholdet.

Produkt- og referanselenker bruker HTTPS og er bare til visning. Appen henter aldri innholdet i lenkene.

<a id="activation"></a>

## Aktivering

Når du bytter profil, starter appens tjeneste på nytt. På **Profil**-siden i 1.0 skjer dette:

1. Appen validerer YAML-innholdet uten å endre driften av panelet.
2. Den viser kandidatens hashverdi, kompatibilitet, resultatet av samsvarskontrollen, risikoer og forskjeller fra den aktive revisjonen.
3. Lagring eller import oppretter en inaktiv revisjon som ikke kan redigeres.
4. Når du aktiverer den nøyaktige revisjonen, registrerer appen valget ditt og starter tjenesten på nytt.
5. Appen merker aktiveringen som vellykket først når oppstarten har nådd det påkrevde kontrollpunktet for driftsstatus.
6. Hvis profilen ikke kan lastes inn eller oppstarten mislykkes, velger appen den siste kjente fungerende revisjonen og starter på nytt.

### Panel Assistant 1.1

Med panelapp 1.1 ligger profilbiblioteket i Home Assistant:

- **Lagre profil** lagrer en revisjon i biblioteket og kan oppdatere panelene som er tilordnet profilen.
- En profil som er valgt for ett panel, går foran standardprofilen for paneltypen.
- Panelet validerer fortsatt profilen og starter på nytt for å aktivere den.
- **Gjenoppretting** er adskilt fra biblioteket. En sentral tilordning eller standardprofil kan overstyre eller hindre en gjenopprettingshandling.

<a id="sources"></a>

## Kilder

[Medfølgende profiler](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) ligger i APK-en og kan verken redigeres eller slettes. Når du redigerer en slik profil, opprettes en lokal kopi.

Panelet lagrer hver importerte revisjon etter profil-ID og SHA-256-verdien med små bokstaver beregnet fra det nøyaktige YAML-innholdet. Ved import på panelet lagres bare det nøyaktige YAML-innholdet du forhåndsviste.

<a id="matching"></a>

## Samsvar

Samsvarskontrollen leser modell, enhetsnavn og visnings-ID fra Android-bygget samt leverandørens produktversjon. `ro.build.display.id` heter `build_display` i YAML. Panelapp 1.1 leser flere opplysninger, blant annet kort, maskinvare og OEM-merke. Se [hele listen](/nb/reference/profiles/format/#match).

Flere kort rapporterer `px30_evb`, så 1.1 kontrollerer også installerte pakker, enkelte systemfiler samt skjermens størrelse og pikseltetthet. Samsvarskontrollen skriver ikke til maskinvaren og kjører ikke privilegerte kommandoer.

Eksakte produkttreff går foran medfølgende reserveregler for plattformer som `px30`, `rk3326`, `rk3566` og `rk3576`. Appen sammenligner først høyeste prioritet blant samsvarende regelgrupper og deretter profilprioriteten.

Du må aktivere eller tilordne lokale profiler og fellesskapsprofiler. Panelet avviser profiler med regler som ikke passer til panelet. I 1.1 kan panelet godta en medfølgende profil for en annen modell, så kontroller modellen først. Et panel med en låst profil beholder nøyaktig samme revisjon når du importerer en nyere.

Navngitte strategier som er innebygd i appen, kan bruke disse opplysningene til å angi enkelte verdier, som modellbetegnelse eller pikseltetthet.

<a id="live-checks"></a>

## Kontroller under kjøring

Når Android tilbyr en pålitelig kontroll, bekrefter driveren at maskinvaren finnes og er tilgjengelig.

- **Generic er forsiktig.** Profilen kan for eksempel bruke standard Android-sensorer og tilgjengelige mekanismer for styring av CPU-frekvens. Den utelater releer, evdev-knapper, leverandørspesifikke radioer, klimabrikker og oppdateringsartefakter.
- **Generic kan bruke root.** Hvis panelet tilbyr vanlig Android-`su`, prøver Generic å bruke det blant annet til å ta skjermbilder og styre CPU-hastigheten.
- **En profil gir ikke root-tilgang.** En root-driver er utilgjengelig når kontrollene av `su` eller hjelpetjenesten mislykkes under kjøring.
- **Manglende funksjoner rapporteres.** Brukergrensesnittet og diagnostikken viser hva som fungerer, og når tilgang mangler.

Enkelte opplysninger kan ikke registreres automatisk og må derfor komme fra profilen:

- SoC-modell og CPU-kjerneklasse;
- en egen node for bakgrunnsbelysning av knapper;
- tilordning av evdev-knapper;
- fastvarespesifikk sensoratferd;
- skjermens fysiske pikseltetthet (PPI);
- ID-en til en oppdateringsartefakt som er kjent for å fungere. Nettadressen, versjonen og signatarens hashverdi er innebygd i appen.

En profil kan også inneholde målte kalibreringsdata for nærhetssensoren. Appen kontrollerer sensoren under kjøring før den bruker dataene.

<a id="generic-passive-draft"></a>

## Passivt utkast fra Generic

På **Profil**-siden i 1.0 på et panel som bruker Generic, oppretter **Generer enhetsutkast** en profil du kan ta utgangspunkt i. Funksjonen skriver ikke til maskinvaren og undersøker den ikke aktivt. Den endrer heller ikke innstillinger, kjører `su` eller kaller opp hjelpetjenesten.

Ukjente verdier er merket. Se [Ta utgangspunkt i Generic](/nb/reference/profiles/#starting-from-generic).

Redigeringsverktøyet i Panel Assistant 1.1 har ingen slik knapp. Ta utgangspunkt i [det minimale eksemplet på en fellesskapsprofil](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Skjema og kompatibilitet

- Bare skjema 2 godtas. Lagrede revisjoner med skjema 1 kan identifiseres, eksporteres og slettes, men de kan verken aktiveres eller brukes til tilbakerulling.
- Ukjente felt gir valideringsfeil. Påkrevde driver- og oppskrifts-ID-er må finnes i appen som kjører.
- Appen validerer installerte profiler på nytt etter en oppdatering. En inkompatibel lokal revisjon kan ikke erstatte en fungerende aktiv profil.

Se [sikkerhetsmodellen](/nb/reference/security/) for informasjon om root-tilgang, tilgang til hjelpetjenesten og nettverkstilgang.
