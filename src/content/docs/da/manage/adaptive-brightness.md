---
title: Adaptiv lysstyrke
description: Lad panelet lære lysforholdene i rummet at kende og selv justere skærmens lysstyrke uden en automatisering i Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Adaptiv lysstyrke lærer de normale lysforhold omkring panelet at kende og tilpasser skærmens lysstyrke efter dem. Funktionen er slået fra som standard.

<a id="turn-it-on"></a>

## Slå funktionen til

1. Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn derefter **Konfigurér**.
2. Find kortet **Skærm**. Hvis du ikke kan se **Kilde til måling af lys**, skal du vælge **Avanceret** øverst på siden.
3. Lad **Kilde til måling af lys** stå tomt for at bruge panelets egen lyssensor. Hvis sensoren mangler eller er uegnet, eller hvis en anden sensor er bedre placeret, skal du vælge en anden sensors entitet for belysningsstyrke i Home Assistant.
4. Slå **Automatisk lysstyrke** til.

Uden en fungerende kilde til lysmålinger er adaptiv lysstyrke ikke tilgængelig. Det kræver ikke root at ændre skærmens lysstyrke, men det kan afhænge af modellen, om panelets egen lyssensor kan aflæses.

![Fanen Konfigurér i panelets webgrænseflade. Kortet Skærm viser kilden til måling af lys, automatisk lysstyrke, minimumniveau, maksimumniveau, følsomhed og diagrammet over det lærte lysmønster i løbet af dagen](/screenshots/ui-configure-dark.png)

Panelet bruger op til syv dages målinger til at lære de normale lysforhold på hvert tidspunkt af dagen at kende. Med en entitet fra Home Assistant kan panelet tage udgangspunkt i op til syv dages registreret historik for entiteten.

<a id="tune-it"></a>

## Tilpas funktionen

Disse avancerede indstillinger vises, når **Automatisk lysstyrke** er slået til. Hvis de mangler, skal du vælge **Avanceret** øverst på siden.

- **Minimumniveau** er den laveste lysstyrke, som den automatiske regulering kan vælge. Du kan indstille den fra 4 % til 99 %. Hæv niveauet, hvis skærmen bliver for mørk.
- **Maksimumniveau** sætter den øvre grænse for den automatiske lysstyrke fra 5 % til 100 %. Det skal ligge over det valgte minimum. Sænk niveauet, hvis skærmen bliver for lys.
- **Følsomhed** bestemmer, hvor kraftigt skærmen reagerer på en vedvarende eller markant afvigelse fra de normale lysforhold. Standardværdien er 50 %. Sænk følsomheden, hvis skærmens lysstyrke ændrer sig brat, når en lampe tændes. Ved 0 % følger skærmen kun det lærte mønster.

Ingen af niveauerne begrænser den manuelle indstilling af lysstyrken. I den indledende periode følger skærmen det målte lys uanset indstillingen for **Følsomhed**.

Diagrammet for de seneste syv dage viser det observerede interval, det lærte grundniveau og det foreslåede niveau.

<a id="change-brightness-by-hand"></a>

## Juster lysstyrken manuelt

Efter en manuel ændring har den automatiske regulering kun lidt indflydelse i starten og overtager gradvist helt i løbet af fire timer. Vælg **Genoptag fuld automatik** under **Konfigurér** for at vende tilbage til fuld automatisk regulering med det samme.

<a id="start-learning-again"></a>

## Start indlæringen forfra

Vælg **Nulstil indlært historik** ved siden af **Genoptag fuld automatik**, når du har flyttet panelet. Gør det samme, hvis den seneste uge ikke længere afspejler lysforholdene i rummet.

Når du bekræfter, sletter panelet de syv dages lysmålinger for den aktuelle kilde, placering og tidszone. Den valgte kilde og indstillingen for **Automatisk lysstyrke** bevares.

Hvis du skifter kilde til lysmålingerne, starter panelet en særskilt historik. Det samme sker ved en væsentlig ændring af placeringen eller tidszonen i Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Styring fra Home Assistant

Hvis panelet stiller `switch.<panel>_auto_brightness` til rådighed, kan du bruge den til at slå adaptiv lysstyrke til og fra. En ændring af `light.<panel>_screen` tæller som en manuel ændring.
