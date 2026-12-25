---
title: Firmware
description: Gennemse indekserede firmwarebuilds til Sonoff, Shelly og Meta Portal efter model og version med registreret tilgængelighed og arkivlinks.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Find et firmwarebuild efter model og version](/da/hardware/firmware/builds/). Hvis producentens link ikke længere virker, kan du bruge den arkiverede kopi, hvis der er registreret en. Læs [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/), før du ændrer firmware på et panel.

:::danger[Shelly Wall Display – behold firmware 2.8.5 eller ældre]
**Opgrader ikke X2i, XL, X1i, U1 eller D1 til firmware 2.8.6 eller 2.8.7 endnu.** I begge versioner erstatter Shellys egen startskærm den, du har valgt, hver gang Shellys startskærm kører, eller startappen skifter. Du kan ikke fortryde nogen af opgraderingerne i Shellys indstillingsmenu, fordi **Afinstaller alle opdateringer** blev fjernet i version 2.8.6.

Det oprindelige Wall Display og X2 (Gen 1, `WallDisplay`) har ikke dette problem med startskærmen. Se [firmwareadvarslen for Shelly](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware efter producent

- **Sonoff NSPanel Pro:** [downloadadresser, opdateringsforløb og trin til flashing](/da/hardware/firmware/nspanel-pro/). I buildindekset er 86P og 120P opført hver for sig.
- **Shelly Wall Display:** [valg og installation af et build](/da/hardware/panels/shelly/#firmware-ota-mechanism). Buildindekset viser, hvilke opdateringsfiler hver dokumenteret model bruger.
- **Meta Portal:** [builds til hver model](/da/hardware/panels/meta/#firmware) med arkiverede downloads fra producenten.
- **Smatek S9E:** [de to versioner fra producenten, vi har analyseret](/da/hardware/panels/smatek/s9e/#firmware-versions). De oprindelige downloadlinks virker ikke længere.

Hvis dit panel endnu ikke er dækket, kan du [sende os en kopi af panelets firmware](/da/hardware/firmware/submit/) for at hjælpe med at tilføje understøttelse.

Indekset viser kun builds, der er fundet, så et build kan godt findes, selv om det mangler i indekset. At et build er opført, betyder ikke, at vi har vurderet det.

<a id="firmware-updates-and-capabilities"></a>

## Firmwareopdateringer og funktioner

En opdatering kan rette en sikkerhedsfejl og samtidig lukke for adgang, som funktioner i Panel Assistant kræver. Tjek din præcise model og dit build på [siden om dit panel](/da/hardware/#panels), før du opdaterer. Hvis du udskyder en opdatering, går du også glip af dens sikkerhedsrettelser, så afvej dem mod den adgang, du vil miste.

En anbefaling om at udskyde en bestemt opdatering er ikke en anbefaling om at nedgradere eller beholde alle gamle firmwareversioner.

Hvis siden om panelet ikke dækker dit build, skal du betragte det som uvist, både hvilken adgang du mister, og om sikkerhedsfejlen er rettet. [Kerneversionen alene](/da/hardware/guides/root-access/#potential-routes-on-other-firmware) viser ikke, om en fejl er rettet.
