---
title: Sikker installation
description: Sådan sikkerhedskopierer du et panel, hvad der sikkerhedskopieres før en opdatering, og hvad du gør, hvis en installation afbrydes undervejs.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Sikkerhedskopi før appopdateringer

Lav altid en fuld sikkerhedskopi, før du fjerner appen eller sletter dens data. Lav også en før en appopdatering, da den automatiske sikkerhedskopiering kan mislykkes.

1. Vælg panelet i Panel Assistants sidepanel i Home Assistant.
2. Åbn **Installér**. Vælg **Hent sikkerhedskopi** under **Sikkerhedskopiering og gendannelse**.
3. Angiv en adgangssætning for at få en krypteret `.hpb`-fil. Hvis du mister adgangssætningen, kan den ikke gendannes. En ukrypteret sikkerhedskopi er en `.zip`-fil.
4. Kontrollér, at den hentede fil ikke er tom, og opbevar den et sikkert sted. Begge formater kan indeholde loginoplysninger.

Åbn **Installér**, og vælg derefter **Gendan** for at gendanne sikkerhedskopien. Resultatet vises på samme kort.

I Panel Assistant 1.1 kan du også gendanne en automatisk sikkerhedskopi fra **Alle paneler → Sikkerhedskopier** i sidepanelet.

Sikkerhedskopien indeholder indstillingerne, panelets gemte tilstand og profilkataloget. Den indeholder også dit login til Home Assistant Companion, hvis **Medtag login til Home Assistant Companion** er tilgængelig og markeret. Efter en gendannelse genopbygger panelet sit entitetskatalog og sin historik for nærhed og omgivelser.

Panel Assistant forsøger at sikkerhedskopiere indstillingerne før hver appopdatering fra Home Assistant. Hvis sikkerhedskopieringen mislykkes:

- **Panel Assistant 1.0** stopper opdateringen. Den beholder op til fem sikkerhedskopier pr. panel.
- **Panel Assistant 1.1** stopper, hvis panelet bliver ved med at være optaget. I de fleste andre tilfælde fortsætter opdateringen uden en ny sikkerhedskopi, og du får meddelelsen **Sikkerhedskopiering før opdatering mislykkedes**. Panel Assistant beholder sikkerhedskopier efter alder og gemmer desuden op til fem af de nyeste øjebliksbilleder fra før opdateringer pr. panel.

<a id="if-an-install-stops-part-way"></a>

## Hvis en installation afbrydes undervejs

Du kan køre installationen igen, men se først efter, om der er en meddelelse.

- **Over netværket:** Hvis Home Assistant viser en meddelelse, skal du [finde den under Fejlfinding](/da/manage/troubleshooting/#a-network-install-stopped-partway) og følge vejledningen. Ellers skal du tilføje panelet igen med samme adresse. Home Assistant kontrollerer panelet, før der foretages ændringer.
- **Via USB:** Følg de anvisninger, installationsprogrammet eventuelt viser. Hvis du har lukket det, skal du åbne det igen fra Home Assistant i samme browser. Det kontrollerer det trin, hvor afbrydelsen skete, og fortsætter derfra.

<a id="if-the-panel-app-is-already-installed"></a>

## Hvis panelappen allerede er installeret

- **Over netværket:** Home Assistant forbinder panelet uden at installere noget.
- **Via USB:** Hvis panelet har præcis den version, du valgte, færdiggør installationsprogrammet opsætningen. Hvis panelet har en anden version, forbinder programmet panelet igen uden at [opdatere appen](/da/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Det ændrer Panel Assistant ikke

Installationen gør appen til panelets startskærm og ændrer nogle Android-indstillinger. Læs [hvad opsætningen ændrer](/da/install/installing-ha-paneld/#on-the-panel), før du går i gang.

Panel Assistant rooter aldrig et panel og ændrer aldrig panelets firmware. På nogle rootede paneler kan du [selv sikkerhedskopiere firmwaren](/da/hardware/guides/firmware-backup-and-restore/).
