---
title: 'Adaptiv lysstyrke'
description: 'Lad panelet lære lysforholdene i rummet at kende og selv justere skærmens lysstyrke uden en automatisering i Home Assistant.'
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Adaptiv lysstyrke er en valgfri funktion på panelet. Den lærer det normale mønster for det omgivende lys og justerer skærmen uden en automatisering i Home Assistant. Funktionen er slået fra som standard. Du kan altid styre lysstyrken manuelt eller fra Home Assistant.

![Fanen Konfigurér i panelets webgrænseflade. Kortet Skærm viser kilden til måling af lys, automatisk lysstyrke, minimumniveau, følsomhed og diagrammet over det lærte lysmønster i løbet af dagen](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Vælg lyskilde

Åbn **Konfigurér**, vælg **Skærm**, og vælg **Kilde til måling af lys**.

- Lad feltet stå tomt for at bruge panelets egen lyssensor, hvis både den aktive hardwareprofil og panelets aktuelle kontrol af tilgængelige funktioner viser, at sensoren er tilgængelig.
- Vælg én belysningsstyrkeentitet i Home Assistant, hvis panelet mangler en egnet sensor, eller hvis en sensor et andet sted i rummet bedre afspejler det lys, folk oplever.

Panelet abonnerer kun på den valgte entitet i Home Assistant frem for på hele strømmen af tilstandsopdateringer. Hvis ingen af kilderne er tilgængelige, forbliver den adaptive regulering utilgængelig. Panelappen gætter ikke ud fra tidspunktet på dagen.

Når kilden er en belysningsstyrkeentitet i Home Assistant, kan panelet bruge op til syv dages eksisterende historik for entiteten som udgangspunkt for lysmønstret. Det giver den automatiske lysstyrke et udgangspunkt, mens panelet samler nye målinger. Det kræver, at entitetens tilstande registreres, og at historiktjenesten i Home Assistant er tilgængelig. Hvis den ikke leverer brugbar historik, begynder panelet at lære ud fra nye målinger.

<a id="turn-it-on-and-tune-it"></a>

## Slå funktionen til, og tilpas den

Slå **Automatisk lysstyrke** til på samme kort. Panelet gemmer op til syv dages historik over det omgivende lys og lærer det normale mønster for hvert tidspunkt på dagen. En kort stigning over det normale niveau, f.eks. når nogen tænder lyset i rummet, kan få panelet til at foreslå en lysstyrke over det lærte grundniveau.

**Minimumniveau** angiver den laveste lysstyrke, som den automatiske regulering kan foreslå. Det lærte interval skaleres mellem **Minimumniveau** og **Maksimumniveau**. Minimum kan sættes fra 4 % til 99 %. Ved 4 % er bagbelysningen allerede på sit laveste niveau uden at slukke. En lavere grænse ville derfor ændre reguleringens værdi uden at ændre skærmen. Du kan stadig indstille et lavere niveau manuelt.

**Maksimumniveau** sætter den øvre grænse for den automatiske lysstyrke fra 5 % til 100 %. Det skal ligge over det valgte minimum. Grænsen gælder kun automatisk regulering.

**Følsomhed** bestemmer, hvor meget en afvigelse fra det lærte mønster skal påvirke skærmen, når panelet har vurderet, at afvigelsen er reel. Ved 0 % bruger panelet kun det lærte mønster. Lavere værdier giver roligere regulering. Standardværdien på 50 % giver lige meget plads til at justere i begge retninger. Panelet reagerer først på en kort stigning i lyset, når den har varet længe nok eller er steget kraftigt nok. I den indledende periode følger skærmen de udjævnede lysmålinger uanset følsomheden. Derefter træder indstillingen i kraft, mens modellen fortsat lærer.

Diagrammet for de seneste syv dage viser det observerede interval, det lærte grundniveau og det foreslåede niveau, både før og mens reguleringen er aktiv. Du kan se virkningen af ændringer i minimumniveau, maksimumniveau og følsomhed, inden du gemmer. Den gemte historik ændres ikke.

Historikken er knyttet til den valgte kilde og til en overordnet rum- og tidskontekst, der bygger på placeringen og tidszonen i Home Assistant. En væsentlig ændring af placeringen, tidszonen eller kilden starter en særskilt historik, så panelet ikke bruger det mønster, det har lært under andre forhold.

<a id="manual-changes-and-recovery"></a>

## Manuelle ændringer og nulstilling

En manuel ændring af lysstyrken gælder som en midlertidig præference i fire timer, så panelet ikke straks modarbejder ændringen. Automatisk regulering starter med 20 % indflydelse og overtager gradvist helt i løbet af de fire timer. Vælg **Genoptag fuld automatik** for at ophæve præferencen med det samme.

Vælg **Nulstil indlært historik**, hvis du har flyttet panelet eller skiftet lyskilden, eller hvis den seneste uge ikke længere afspejler lyset i rummet. Når du bekræfter, sletter panelet de syv dages historik for den aktuelle kilde og kontekst og begynder at lære på ny. Den valgte kilde og indstillingen for automatisk lysstyrke bevares.

Adaptiv lysstyrke bruger Androids almindelige indstilling for skærmens lysstyrke og kræver ikke root. Adgangen til et bestemt panels lyssensor kan stadig afhænge af hardwaren. Den aktive profil og panelets aktuelle kontrol afgør, om sensoren er tilgængelig.

<a id="home-assistant-control"></a>

## Styring fra Home Assistant

Hvis panelet stiller `switch.<panel>_auto_brightness` til rådighed, kan du slå samme regulering til og fra der. Skærmens lysstyrke styres stadig via `light.<panel>_screen`. En ændring fra Home Assistant giver derfor samme midlertidige præference som en ændring på panelet. Brug **Genoptag fuld automatik** på siden Konfigurér for straks at vende tilbage til det lærte niveau.
