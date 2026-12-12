---
title: Sikker installation
description: Det kontrollerer Panel Assistant, før den ændrer noget på et panel. Se også, hvorfor du kan genoptage en afbrudt installation, og hvad der sikkerhedskopieres før en opdatering.
---

Panel Assistant installerer og opdaterer paneler fra Home Assistant. Installationen giver samme resultat, hvad enten den køres én gang eller gentages efter en afbrydelse. Her kan du se, hvad Panel Assistant kontrollerer og gemmer.

<a id="checked-before-anything-changes"></a>

## Kontrol før ændringer

Begge installationsprogrammer undersøger panelet, før de ændrer noget. Ved installation over netværket kontrollerer programmet, hvad der allerede er på panelet, og beder dig bekræfte installationen. Hvis panelappen allerede kører, tilføjes den eksisterende installation til Panel Assistant uden at geninstallere appen. USB-installationsprogrammet lader en anden eksisterende installation være intakt. Hvis netop det valgte build allerede er installeret, færdiggør det opsætningen af det. Hvis der er installeret et andet build, forbinder programmet det igen med Panel Assistant uden at installere en opdatering.

Udgivelsen kommer fra din egen Home Assistant. Home Assistant kontrollerer den, før den sendes til installationsprogrammet. Dermed når kun indhold, som Home Assistant har verificeret, frem til panelet. Se [Installér via USB](/da/install/install-over-usb/) og [Tilføj et panel](/da/install/installing-ha-paneld/) for de to fremgangsmåder.

<a id="safe-to-run-again"></a>

## Du kan trygt køre installationen igen

Du kan køre installationen igen, hvis den bliver afbrudt. Ved installation via USB gemmer installationsprogrammet, hvor langt det er nået, i din browser. Det kontrollerer først det trin, hvor afbrydelsen skete, og fortsætter derfra. Hvis du tilføjer panelet over netværket igen med samme adresse, kontrollerer Home Assistant panelet på ny, før den ændrer noget. Hvis panelappen allerede er installeret, forbinder Home Assistant panelet uden at installere noget.

Hvis Home Assistant ikke kan afgøre, hvor langt installationen nåede, stopper den og forklarer det i en meddelelse. [Fejlfinding](/da/manage/troubleshooting/#a-network-install-stopped-partway) forklarer hver meddelelse, og hvad du skal gøre.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Sikkerhedskopi før appopdateringer

Før Panel Assistant opdaterer panelappen fra Home Assistant, verificerer den en sikkerhedskopi af panelets indstillinger. Panel Assistant 1.0.3 beholder op til fem sikkerhedskopier pr. panel. Panel Assistant 1.1 beholder sikkerhedskopier efter alder og gemmer desuden op til fem af de nyeste øjebliksbilleder fra før opdateringer pr. panel. Efter appopdateringen kontrollerer den, at panelet fungerer igen.

Lav selv en fuld sikkerhedskopi inden en ændring, du er usikker på, og altid inden du fjerner appen eller sletter dens data. Åbn **Installér** (**Install**) i panelets webgrænseflade, og vælg **Hent sikkerhedskopi** (**Download backup**) under **Backup og gendannelse** (**Backup & restore**). Kontrollér, at den hentede fil ikke er tom. Med en adgangssætning oprettes en krypteret `.hpb`-fil. Hvis du udtrykkeligt vælger en ukrypteret sikkerhedskopi, får du en `.zip`-fil. Sikkerhedskopien indeholder indstillingerne, panelets vedvarende tilstand og profilkataloget. Hvis **Medtag login til Home Assistant Companion** (**Include Home Assistant Companion login**) er tilgængelig og markeret, medtages også det login. Begge formater kan indeholde loginoplysninger, så opbevar sikkerhedskopien et sikkert sted. Panelet lærer entitetskataloget og historikken for nærhed og omgivelser igen. De gendannes ikke fra sikkerhedskopien. Brug **Gendannelse** (**Restore**) på samme **Installér**-side til at gendanne sikkerhedskopien.

<a id="what-panel-assistant-leaves-alone"></a>

## Det lader Panel Assistant være urørt

Panel Assistant flasher ikke panelet igen, giver det ikke root-adgang og ændrer aldrig panelets firmware. På nogle rootede paneler kan du særskilt sikkerhedskopiere og gendanne firmwaren manuelt. Se [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/). [Opdateringer og gendannelse](/da/manage/updates-and-recovery/) beskriver, hvad der kan gendannes, hvis noget går galt.
