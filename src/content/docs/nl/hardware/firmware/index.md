---
title: Firmware
description: Bekijk geïndexeerde firmwarebuilds van Sonoff, Shelly en Meta Portal per model en versie, met vastgelegde beschikbaarheid en archieflinks.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Overzicht
  order: 0
---

[Zoek een firmwarebuild op model en versie](/nl/hardware/firmware/builds/). Als de link van de fabrikant niet meer werkt, gebruik dan de archiefkopie als die vermeld staat. Lees [Firmware back-uppen en herstellen](/nl/hardware/guides/firmware-backup-and-restore/) voordat je de firmware op een paneel wijzigt.

:::danger[Shelly Wall Display: blijf op firmware 2.8.5 of eerder]
**Werk een X2i, XL, X1i, U1 of D1 nog niet bij naar firmware 2.8.6 of 2.8.7.** In beide versies vervangt het eigen startscherm van Shelly je gekozen startscherm telkens als het wordt gestart of de startscherm-app verandert. Je kunt geen van beide upgrades ongedaan maken via het instellingenmenu van Shelly, omdat de optie **Alle updates verwijderen** in versie 2.8.6 is verwijderd.

De oorspronkelijke Wall Display en de X2 (Gen 1, `WallDisplay`) hebben dit probleem met het startscherm niet. Zie de [firmwarewaarschuwing voor Shelly](/nl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware per fabrikant

- **Sonoff NSPanel Pro:** [downloadadressen, updatepad en stappen om te flashen](/nl/hardware/firmware/nspanel-pro/). De 86P en 120P staan apart in de buildindex.
- **Shelly Wall Display:** [een build kiezen en installeren](/nl/hardware/panels/shelly/#firmware-ota-mechanism). De buildindex laat zien welke updatebestanden elk gedocumenteerd model gebruikt.
- **Meta Portal:** [builds per model](/nl/hardware/panels/meta/#firmware), met gearchiveerde downloads van de fabrikant.
- **Smatek S9E:** [de twee versies van de fabrikant die we hebben geanalyseerd](/nl/hardware/panels/smatek/s9e/#firmware-versions). De oorspronkelijke downloads werken niet meer.

Staat je paneel er nog niet bij? [Stuur ons een kopie van de firmware](/nl/hardware/firmware/submit/) zodat we ondersteuning voor je paneel kunnen toevoegen.

De index bevat alleen builds die zijn gevonden. Een ontbrekende build kan dus wel bestaan. Een vermelding in de index betekent niet dat we de build hebben beoordeeld.

<a id="firmware-updates-and-capabilities"></a>

## Firmware-updates en functies

Een update kan een beveiligingslek dichten en tegelijk de toegang blokkeren die functies van Panel Assistant nodig hebben. Controleer vóór de update je exacte model en build op [de pagina van je paneel](/nl/hardware/#panels). Als je een update uitstelt, mis je ook de beveiligingsoplossingen van die update. Weeg die af tegen de toegang die je zou verliezen.

Het advies om één update uit te stellen is geen advies om te downgraden of alle oude firmware te behouden.

Als je build niet op de pagina van je paneel staat, beschouw het dan als onbekend of je toegang verliest en of het beveiligingslek is gedicht. Aan [de kernelversie alleen](/nl/hardware/guides/root-access/#potential-routes-on-other-firmware) kun je niet zien of een lek is gedicht.
