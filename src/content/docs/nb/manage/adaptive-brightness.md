---
title: Adaptiv lysstyrke
description: La panelet lære lysforholdene i rommet og justere skjermens lysstyrke selv, uten en automatisering i Home Assistant.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Adaptiv lysstyrke er en valgfri funksjon på panelet som lærer det vanlige lysmønsteret rundt panelet og justerer skjermen uten en automatisering i Home Assistant. Funksjonen er av som standard. Du kan styre lysstyrken manuelt eller fra Home Assistant uansett om den er på eller av.

![Fanen Konfigurer i panelets nettgrensesnitt. Kortet Skjerm viser lyskilden, automatisk lysstyrke, minimumsnivå, følsomhet og grafen over det innlærte lysmønsteret gjennom døgnet.](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Velg lyskilde

Åpne **Konfigurer** (Configure), gå til **Skjerm** (Display) og velg **Kilde for omgivelseslys** (Ambient light source).

- La feltet stå tomt for å bruke panelets egen lyssensor, forutsatt at både den aktive maskinvareprofilen og panelets egen sjekk bekrefter at sensoren er tilgjengelig.
- Velg én entitet for belysningsstyrke i Home Assistant hvis panelet mangler en egnet sensor, eller hvis en sensor et annet sted i rommet gir et bedre bilde av lyset folk opplever.

Med Home Assistant som kilde abonnerer panelet bare på denne ene entiteten. Hvis ingen av kildene er tilgjengelige, er adaptiv styring utilgjengelig. Panelet gjetter ikke lysnivået ut fra klokkeslettet.

Når kilden er en entitet for belysningsstyrke i Home Assistant, kan panelet bruke opptil sju dager med eksisterende historikk fra entiteten som grunnlag for lysmønsteret. Da får automatisk lysstyrke et utgangspunkt med en gang. Entiteten må registreres i historikken, og historikktjenesten i Home Assistant må være tilgjengelig. Hvis panelet ikke får brukbar historikk tilbake, starter læringen med nye målinger.

<a id="turn-it-on-and-tune-it"></a>

## Slå på og tilpass

Slå på **Automatisk lysstyrke** (Auto-brightness) på det samme skjermkortet. Panelet lagrer opptil sju dager med historikk for omgivelseslyset og lærer det vanlige mønsteret for ulike tider på døgnet. Hvis lyset en kort stund blir sterkere enn vanlig, for eksempel fordi noen slår på en lampe, kan det foreslåtte nivået bli høyere enn grunnnivået.

**Laveste nivå** (Minimum level) er det laveste nivået den automatiske styringen foreslår. Det innlærte området skaleres mellom **Laveste nivå** og **Høyeste nivå** (Maximum level). Minimumsnivået kan settes fra 4 % til 99 %. Ved 4 % er bakbelysningen allerede på sitt laveste og slukkes aldri. En lavere verdi ville derfor flyttet kontrollen uten å endre skjermen. Du kan fortsatt stille inn lavere lysstyrke manuelt.

**Høyeste nivå** setter en øvre grense for automatisk lysstyrke, fra 5 % til 100 % og over det valgte minimumsnivået. Det begrenser ikke manuell lysstyrke.

**Følsomhet** (Sensitivity) bestemmer hvor mye av avviket fra det innlærte mønsteret som slår ut på skjermen, etter at styringen har avgjort at avviket er reelt. Ved 0 % brukes bare det innlærte mønsteret. Lavere verdier gir en jevnere respons, og standardverdien på 50 % gir like stort rom for justering i begge retninger. En kort økning i lyset får først utslag når den har vart en stund eller økningen er brå nok. I den første innkjøringsperioden følger skjermen de utjevnede lysmålingene uansett følsomhet. Innstillingen trer i kraft mens modellen fortsatt lærer.

Sjudagersgrafen viser det observerte området, det innlærte grunnnivået og det foreslåtte nivået, både før og mens styringen er aktiv. Ulagrede endringer i minimumsnivå, maksimumsnivå og følsomhet vises i forhåndsvisningen uten å endre den lagrede historikken.

Historikken er knyttet til den valgte kilden og til en grov rom- og tidskontekst basert på plasseringen og tidssonen i Home Assistant. En vesentlig endring i plassering, tidssone eller kilde starter en egen historikk, så panelet ikke bruker det som ble lært under andre forhold.

<a id="manual-changes-and-recovery"></a>

## Manuelle endringer og gjenoppretting

Når noen endrer lysstyrken manuelt, lagrer panelet dette som et midlertidig ønske i fire timer. Da justerer den automatiske styringen ikke straks lysstyrken tilbake. Automatiske endringer starter med 20 % innflytelse, og styringen overtar gradvis helt igjen i løpet av fire timer. Velg **Gjenoppta helautomatisk styring** (Resume full auto) for å avslutte overstyringen med en gang.

Velg **Slett innlært historikk** (Reset learned history) etter at du har flyttet panelet eller byttet lyskilde, eller hvis den siste uka ikke lenger er representativ for rommet. Når du bekrefter valget, slettes de sju dagene med lyshistorikk for gjeldende kilde og kontekst, og innlæringen begynner på nytt. Den valgte kilden og innstillingen for automatisk lysstyrke beholdes.

Adaptiv lysstyrke bruker Androids vanlige innstilling for skjermlysstyrke og krever ingen root-tilgang. Hvordan panelets egen lyssensor kan leses, avhenger likevel av maskinvaren. Den aktive profilen og panelets egen sjekk avgjør om den er tilgjengelig.

<a id="home-assistant-control"></a>

## Styring fra Home Assistant

Bruk `switch.<panel>_auto_brightness` til å slå den samme funksjonen av og på hvis panelet tilbyr entiteten. Skjermlysstyrken styres fortsatt med `light.<panel>_screen`. En lysstyrkeendring fra Home Assistant gir derfor samme midlertidige overstyring som en endring på panelet. Velg **Gjenoppta helautomatisk styring** på Konfigurer-siden for å gå rett tilbake til det innlærte nivået.
