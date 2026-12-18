---
title: Innebygd visning
description: Slik viser panelappen Home Assistant-dashbordet selv, gjenoppretter visningen ved feil og filtrerer entitetene den mottar.
---

Panelappen viser Home Assistant-dashbordet i sin egen WebView. Etter en omstart av appen kan den raskt åpne det siste dashbordet Home Assistant bekreftet for samme server, konto og innstilling for hjemmedashbord. Samtidig oppdaterer appen dashbordlisten i bakgrunnen. Hvis Home Assistant melder at dashbordet er fjernet, eller at kontoens standardvalg er endret, går panelet over til det gjeldende valget.

Når dashbordet kjører, kan appen oppdage at tilkoblingen har stoppet opp, frigjøre minne som WebView har tatt i bruk, og begrense følgene av krasj i visningen. Den innebygde tilkoblingen gjør det også mulig å filtrere entitetene i dashbordet. Panelet har fortsatt bare én app å installere og oppdatere.

Innebygd visning er det anbefalte valget for dashbordet, og det som brukes i veiledet oppsett. En separat dashbordapp støttes også, for eksempel hvis panelet trenger flere Home Assistant-servere eller Android-pushvarsler fra Companion-appen (se [Begrensninger](#limits)). På paneler med mikrofon håndterer panelets egen [taleassistent](/nb/manage/voice-assistant/) talestyring med Assist uavhengig av hvilken app som viser dashbordet.

<a id="startup-and-recovery"></a>

## Oppstart og gjenoppretting

Den innebygde visningen bruker det dokumenterte grensesnittet `?external_auth=1` i Home Assistant. Slik kan panelappen se når dashbordet faktisk har koblet til. Den gjør følgende:

- Åpner det sist bekreftede dashbordet igjen etter omstart av appen, samtidig som den oppdaterer listen over dashbord i Home Assistant i bakgrunnen. Først kjører en kort kompatibilitetssjekk. Det lagrede dashbordet er knyttet til serveren, kontoen og dashbordinnstillingen. Panelet bruker et eksplisitt valgt dashbord eller en valgt fane når valget er tilgjengelig.
- Setter dashbordet på pause mens skjermen er av, og fortsetter når skjermen våkner. Hvis siden fortsatt lastes inn når skjermen slås av, får den fortsette en kort stund før pausen.
- Laster inn på nytt hvis dashbordet åpnes, men aldri får kontakt. Ventetiden øker etter gjentatte feil. Panelet viser **Kobler til Home Assistant på nytt …**, fremfor å vise en feilmelding fra nettleseren.
- Gjentar kontroller som kan lykkes igjen, med økende ventetid. Ved permanent avvist pålogging stopper forsøkene, og panelet viser hvordan du logger på i nettleseren. Hvis Home Assistant-versjonen er for gammel eller WebView ikke er kompatibel, forteller panelet hva som må oppdateres, og venter på oppdateringen.
- Frigjør minne ved å laste siden inn på nytt mens skjermen er av.
- Håndterer krasj i visningen og begrenser antallet nye forsøk. Hvis siden fortsetter å krasje, går panelet tilbake til administrasjonsmenyen.
- Viser et varsel direkte i panelappen når Home Assistant melder at det stopper eller blir utilgjengelig. Varselet forsvinner først når panelet har bekreftet at Home Assistant er tilbake.

Med standardbevegelsen kan du dra ned helt fra toppen av skjermen for å oppdatere visningen. Dra ned to ganger raskt etter hverandre for å laste inn hele siden på nytt. Innebygd visning kan også gå tilbake til hjemmedashbordet etter en periode uten aktivitet, spille av kamerafeeder automatisk og bruke HTTPS med en privat sertifikatutsteder som brukeren har installert. Med **Skjul systemlinjer i Android** fyller dashbordet skjermen. Sveip inn fra en skjermkant for å vise linjene igjen. På paneler som bruker navigasjonslinjen i appen, henter **Dashbord** frem visningen uten å laste inn siden på nytt. **Last inn dashbordet på nytt** er en egen handling ved feil.

I Panel Assistant 1.1 med panelapp 1.1 velger du på kortet **Bevegelser** under **Alle paneler → Innstillinger** hva hver bevegelse gjør på alle paneler. Du kan dra ned fra øvre kant, sveipe inn fra venstre eller høyre kant, sveipe i en hvilken som helst retning med to fingre, dobbelttrykke med to fingre, holde i et hjørne eller vinke. Du kan blant annet gå tilbake, gå til neste eller forrige dashbordvisning, åpne et dashbord, laste inn på nytt, vekke eller slå av skjermen, endre lysstyrken og starte Assist. Andre handlinger kjøres i Home Assistant: slå av eller på lysene i panelets område, kjør et skript eller en automatisering, eller send en bevegelseshendelse. Panel Assistant bruker panelets navn og område, slik at samme valg fungerer i alle rom. En bevegelse med en slik handling vises også på panelets hendelsesentitet **Bevegelse**, slik at en automatisering kan reagere på den. Som standard er bare nedtrekket fra øvre kant tilordnet en handling. Under **Bevegelser på dette panelet** på siden **Konfigurer** kan panelet ha egne handlinger. Andre bevegelser følger **Alle paneler**. Sveip opp fra nedre kant, sju trykk i øvre venstre hjørne og berøring for å vekke skjermen fungerer likt på alle paneler.

**Zoom (%)** justerer størrelsen på dashbordet i den innebygde visningen. Standardverdien er 100 %. Den innebygde visningen legger til et valg (**App-innstillinger**) i sidemenyen til Home Assistant som åpner panelets konfigurasjonsside. Første gang skjuler den den festede sidemenyen og holder tilkoblingen åpen også når panelet ikke er i bruk. Du kan åpne sidemenyen eller endre disse standardinnstillingene senere. Med det separate valget **Skjul navigasjonen i Home Assistant (innebygd)** ber panelet Home Assistant om å fjerne sin egen navigasjon mens innebygd kioskmodus er aktiv. Hvis dashbordet bare har feil størrelse, se [skalering og tekststørrelse](/nb/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Krav og kompatibilitet

Innebygd visning krever begge deler:

- **Home Assistant 2026.4.2 eller nyere**.
- Android System WebView med støtte for WebMessage-lyttere og skript ved dokumentstart for det innebygde vertsgrensesnittet til Home Assistant.

For de fleste holder det med en oppdatert Android System WebView. Panelappen sjekker at WebView har disse funksjonene, og undersøker Home Assistant-versjonen før den laster inn dashbordet. Hvis Home Assistant er midlertidig utilgjengelig, kan appen gjenbruke en kompatibel versjon som den tidligere bekreftet på samme Home Assistant-adresse.

Hvis panelet viser **Home Assistant må oppdateres**, må du oppgradere Home Assistant og velge **Prøv igjen**. Dette kan bare løses ved å oppgradere Home Assistant.

Hvis panelet viser at nettvisningen er for gammel (<span lang="en">**This panel’s web viewer is too old**</span>), følger du veiledningen for å [oppdatere WebView](/nb/hardware/guides/update-the-webview/). Når du starter en oppdatering av panelappen fra Home Assistant, kan den også installere en verifisert og kompatibel WebView hvis panelet tillater det. Andre paneler trenger fremgangsmåten i veiledningen. Velg **Prøv igjen** etter at du har oppdatert WebView.

Innebygd visning beholder den samme isolerte forbindelsen mellom appen og nettsiden når en kompatibilitetssjekk mislykkes. En annen dashbordapp kan hjelpe hvis Home Assistant ikke kan oppgraderes. Apper som bruker den samme WebView-systemkomponenten, avhenger fortsatt av funksjonene den støtter.

<a id="setting-it-up"></a>

## Oppsett

Velg **Sett opp** på et nytt eller nullstilt panel, eller åpne oppsettsiden fra en datamaskin eller telefon (for eksempel `http://<panel>:8888/setup` med standardporten). Det veiledede oppsettet velger innebygd visning, logger på Home Assistant og velger standarden for kontoen, et dashbord eller en bestemt dashbordfane. På paneler med lokale innstillinger for entitetsfiltrering spør oppsettet også om filtrering før det første dashbordet lastes inn. Godkjenningen skjer i administratorens nettleser, slik at du slipper å skrive inn påloggingsopplysninger på panelet.

På et panel som allerede er satt opp, velger du **Besøk** på enhetssiden for panelet i Home Assistant og åpner **Konfigurer**. Skriv inn Home Assistant-adressen under **Tilkobling til Home Assistant**, velg **Logg på i nettleseren** og velg deretter **Innebygd visning (Panel Assistant)** under **Dashbordapp**.

I panelapp 1.0.7 vises de aktuelle valgene i nettgrensesnittet på engelsk, blant annet <span lang="en">**Configure**, **Home Assistant connection**, **Browser sign-in**, **Dashboard app**, **Built-in renderer (Panel Assistant)**, **Dashboard**, **Entity filtering**, **Entities**, **Scan dashboard now**, **Apply policy set** og **Reset learned data**</span>.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Hvordan dashbordet ser ut og hvordan Android-låsen virker

De avanserte innstillingene på siden **Konfigurer** har tre uavhengige valg:

| Innstilling                                                          | Hva den endrer                                                                                                                                                                                                                                                                                                                                        | Hva den ikke endrer                                                                                                                                                                                |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Skjul navigasjonen i Home Assistant (innebygd)** (av som standard) | Ber Home Assistant om å skjule sin egen navigasjon når tilkoblingen er opprettet. Gjelder bare innebygd visning.                                                                                                                                                                                                                                      | Låser ikke Android, skjuler ikke systemlinjene i Android og legger ikke til eller endrer CSS på dashbordet. Hvis Home Assistant avviser eller ikke støtter forespørselen, blir dashbordet uendret. |
| **Skjul systemlinjer i Android** (på som standard)                   | Skjuler statuslinjen og navigasjonslinjen i Android, slik at dashbordet fyller skjermen. Sveip inn fra en kant for å vise linjene igjen. Gjelder bare innebygd visning.                                                                                                                                                                               | Hindrer ikke noen i å forlate appen og skjuler ikke menyene eller navigasjonen i Home Assistant.                                                                                                   |
| **Lås Android til dashbord** (av som standard)                       | Når root og feilsøking over nettverk er tilgjengelig, skjuler valget systemlinjene i Android. Panelet går tilbake til det valgte dashbordet innen omtrent tre sekunder hvis en annen app eller oversikten over nylige apper åpnes. Dette gjør det vanskeligere å forlate appen ved et uhell, men hindrer ikke noen som med vilje prøver å omgå låsen. | Endrer ikke hvordan dashbordet ser ut og har ingen virkning uten root. Etter omstart er panelet ulåst i 60 sekunder for gjenoppretting før den lagrede låsen trer i kraft igjen.                   |

Hvis ingen trenger navigasjonen i Home Assistant på panelet, kan du slå på **Skjul navigasjonen i Home Assistant (innebygd)** for å gjøre visningen enklere. **Skjul systemlinjer i Android** er allerede slått på. Bruk Android-låsen bare hvis det skal bli vanskeligere å forlate appen ved et uhell. Prøv først hvordan du slår av låsen, enten fra **Konfigurer**, bryteren i Home Assistant, `adb`, med sju raske trykk øverst til venstre eller i de 60 sekundene etter en omstart.

Med panelappen og integrasjonen i versjon 1.1 kan du velge felles verdier for dashbordtema, retur til hjemmedashbordet ved inaktivitet, systemlinjene i Android og navigasjonen i Home Assistant under **Alle paneler → Innstillinger → Innebygd visning** i Panel Assistant. Hvert panel kan beholde sin egen verdi for hver innstilling og tilbakestille den til den felles verdien. I Panel Assistant 1.1 finnes **Skjul systemlinjer i Android** også som en konfigurasjonsentitet på panelets enhet i Home Assistant. Den er deaktivert når den opprettes.

<a id="entity-filter"></a>

## Entitetsfilter

:::caution
Automatisk innlæring kan ikke fastslå alle avhengighetene til et egendefinert kort eller en dynamisk mal. Hvis entiteter mangler, kan kort bli borte eller vise utdatert informasjon. Se over de innlærte entitetene etter at du har endret dashbordet, og sørg for at du vet hvordan du slår av filteret.
:::

Filteret gjelder bare innebygd visning. Det endrer abonnementet til brukergrensesnittet, slik at Home Assistant filtrerer tilstandene før de pakkes og sendes til panelet. Andre dashbordapper påvirkes ikke. [Ytelse](/nb/manage/performance/) forklarer hvorfor dette som regel gir den største forbedringen på et tregt panel.

<a id="automatic-workflow"></a>

### Automatisk innlæring

På paneler der entitetsfiltreringen styres lokalt, gjør du følgende:

1. Velg **Besøk** på enhetssiden for panelet i Home Assistant. Åpne **Konfigurer** og så **Dashbord**, velg **Innebygd visning (Panel Assistant)** og slå på **Entitetsfiltrering**.
2. Åpne fanen **Entiteter** og velg **Skann dashbordet nå**.
3. Åpne hver dashbordfane og bruk kontroller, popupvinduer og betinget innhold, slik at panelet kan registrere avhengighetene mens de er i bruk.
4. Se over listene over gjeldende, foreslåtte og utelatte entiteter. Fest entiteter som egendefinerte kort eller maler bruker indirekte, og avklar eventuelle filterkontroller som vises over tabellene.
5. Velg **Bruk utvalget fra reglene** når forslaget er klart. Panelet viser det gamle og det nye antallet entiteter før det ber om bekreftelse. Deretter laster det inn dashbordet på nytt med det filtrerte abonnementet.

![Fanen Entiteter i panelets nettgrensesnitt med abonnementsfilteret, gjeldende entiteter og foreslåtte entiteter](/screenshots/ui-entities-dark.png)

Siden **Entiteter** forklarer hvorfor hver entitet ble funnet, og lagrer det du har festet og utelatt manuelt. Brede eller dynamiske regler som panelet gjenkjenner, vises til du retter dem eller velger hvordan de skal håndteres. Det kan fortsatt finnes atferd som panelet ikke gjenkjenner. Prøv derfor alle dashbordfanene etter at du har slått på filteret. Hvis noe mangler, slår du av **Entitetsfiltrering** på **Konfigurer** og laster dashbordet inn på nytt før du endrer forslaget.

<a id="when-the-panel-holds-the-dashboard"></a>

### Når panelet venter med å åpne dashbordet

Hvis automatisk filtrering er på og filteret ikke er klart, kan innebygd visning vise et venteskjermbilde i appen før dashbordet åpnes. Hvis panelet fortsatt venter etter omtrent 90 sekunder, kan det åpne dashbordet uten filter mens det sjekker filteret i bakgrunnen. Kravene til pålogging i Home Assistant og kompatibilitet gjelder fortsatt. På paneler med lokal entitetsfiltrering prøver panelet igjen med økende ventetid hvis den første skanningen mislyktes eller ikke ble fullført. Avviser Home Assistant påloggingsopplysningene, viser panelet instruksjoner for pålogging. Hvis skanningen finner en regel den ikke kan avgrense, for eksempel et dashbord generert av en strategi eller en velger uten avgrensning, kan panelet be deg ignorere reglene som kan ignoreres, og fortsette, slå av filtreringen eller gå gjennom reglene på siden **Entiteter**. Du kan velge fra panelet eller en annen enhet på nettverket. Velg **Besøk** på enhetssiden for panelet i Home Assistant, og åpne deretter **Entiteter** (for eksempel `http://<panel>:8888/entities` med standardporten). Venteskjermbildet viser også adressen.

Mens skanningen venter på et valg, unngår panelet å skanne katalogen gjentatte ganger. Den første sjekken for endringer i dashbordet skjer etter fem minutter. Deretter øker intervallet opptil én time. Panelet kan skanne på nytt hvis dashbordoppsettet, kontoens standardvalg eller panelets Home Assistant-innstillinger endres, eller når du tar valget.

En oppdatering av panelappen kan kreve ny skanning av et dashbord som allerede har et filter. Hvis skanningen finner regler som kan ignoreres, kan panelet registrere dem som ignorert og fortsette med filtrert visning dersom alle tidligere godkjente entiteter kan beholdes og ingen blokkerende regler gjenstår. De ignorerte reglene vises fortsatt på siden **Entiteter** og kan slås på igjen der. Dette gjelder bare når oppdateringen krever ny skanning. Regler som ikke kan ignoreres, for eksempel hvis dashbordet er for stort til å analysere, kan fortsatt føre til at panelet venter som beskrevet ovenfor.

<a id="templates-and-manual-pins"></a>

### Maler og manuelt festede entiteter

Panelappen kjører ikke dashbordmalene som Home Assistant behandler på serveren. Den vet derfor ikke hvilke entiteter en mal returnerer, og gjetter heller ikke. Appen behandler de to måtene en mal bruker entiteter på, forskjellig.

Entiteter som en mal bare **leser**, for eksempel en tilstand som sjekkes i en betingelse, krever ingen handling. Home Assistant kjører malen selv og sender resultatet til panelet gjennom et eget abonnement som filteret ikke påvirker. Disse entitetene skal derfor ikke vises i listene på siden **Entiteter**. Å legge dem til gjør bare abonnementet større.

Entiteter som en mal **returnerer**, blir til kort på dashbordet. Kortene leser tilstanden gjennom det filtrerte abonnementet, så det må omfatte disse entitetene. Panelet kan ikke finne dem uten å kjøre malen. Hvis du velger å fortsette forbi en kontroll av entitetsregistreringen, blir de heller ikke lagt til. Valget lar bare automatiske oppdateringer fortsette uten dem.

For å legge til en entitet skriver du inn en del av navnet eller ID-en i søkefeltet øverst på siden **Entiteter**. Søket dekker hele Home Assistant-katalogen som er synkronisert til panelet, også entiteter som ikke er funnet automatisk. Du får se hvor mange treff hver tabell har. Velg **Festet** for hver entitet du trenger. En manuell festing beholdes til du fjerner den, også ved endring og ny skanning av dashbordet.

<a id="reset-learned-data"></a>

### Slett innlærte data

Bruk **Slett innlærte data** på siden **Entiteter** hvis gamle observasjoner eller manuelle valg gir et misvisende forslag. Når du bekrefter, slettes de innlærte opplysningene om hvilke entiteter dashbordet bruker, og grunnlaget for dem. Manuelt festede og utelatte entiteter og valg om å ignorere sikkerhetskontroller slettes også. Panelet beholder det aktive filteret som er bekreftet å fungere, og Home Assistant-katalogen som brukes til å navngi foreslåtte entiteter. En ny skanning starter hvis innlæring er aktiv. Forslaget bygges dermed opp på nytt, mens det aktive filteret fortsatt begrenser hvilke tilstander Home Assistant sender.

<a id="theming"></a>

## Tema

**Dashbordtema** under **Konfigurer** og innebygd visning bestemmer hvem som velger lys eller mørk modus:

- **Følg Home Assistant** (standard) lar Home Assistant velge. Panelet angir bare et utgangspunkt. På Android 13 og nyere følger det systeminnstillingen fortløpende. På Android 10 til 12 brukes systeminnstillingen når dashbordet lastes inn. På Android 9 og eldre angis den av **Mørk modus** under **Skjerm** på **Konfigurer**. Et tema valgt i Home Assistant har forrang.
- **Omgivelseslys** velger lys eller mørk modus ut fra rommodellen som automatisk lysstyrke bruker. Automatisk lysstyrke må være slått på. Før panelet får brukbare målinger, følger temaet Home Assistant. Et bytte krever et helt minutt med vedvarende lys eller mørke.
- **Mørkt** og **Lyst** lar panelet velge en fast visning.

Når panelet overstyrer temaet, endrer det lys eller mørk modus og beholder temanavnet og egendefinerte farger. Bytter du tilbake til **Følg Home Assistant**, gjenopprettes forrige modus, eller automatisk modus hvis ingen var valgt. Panelets overstyring lagres aldri på Home Assistant-kontoen.

Et navngitt Home Assistant-tema som bare har én modus, kan fortsatt bestemme hvordan dashbordet ser ut. Hvis Home Assistant overstyrer modusen panelet har bedt om, vises dette på kortet **Diagnostikk under kjøring** i panelets nettgrensesnitt. Linjen `[renderer]` i rapporten `/diag` inneholder også `theme_overridden=true`.

Panelets nettgrensesnitt har egne temainnstillinger og følger alltid nettleseren du bruker til å åpne det.

<a id="using-a-separate-dashboard-app-instead"></a>

## Bruk en separat dashbordapp

Hvis panelet trenger en av funksjonene under [Begrensninger](#limits), åpner du **Konfigurer** og velger den andre installerte appen under **Dashbordapp**. Lagre endringen for å bytte app. Velg den andre appen direkte, siden **auto** bruker innebygd visning når den er klar.

<a id="limits"></a>

## Begrensninger

- **Én Home Assistant-server per dashbord.** Innebygd visning mottar ikke Android-pushvarsler fra Companion-appen. Med panelappen og integrasjonen i versjon 1.1 støtter den [varselkort på panelet](/nb/manage/notifications/), med en lokal varsellyd på støttede paneler. Bruk en separat dashbordapp med støtte for flere servere eller Companion-pushvarsler hvis du trenger det. På paneler med mikrofon kommer Assist fra panelets egen [taleassistent](/nb/manage/voice-assistant/) uansett hvilken dashbordapp som er aktiv.
- **Ingen filvelger eller avspilling via casting.** Innebygd visning støtter fullskjermvideo på dashbordet.
- Visning av Home Assistant krever en **kompatibel WebView-systemkomponent**. En foreldet WebView utløser et varsel i panelets nettgrensesnitt. Oppdater den med [metoden for panelet ditt](/nb/hardware/guides/update-the-webview/).
- Både pålogging i nettleseren og avansert installasjon uten brukerinndata fungerer uten root.
