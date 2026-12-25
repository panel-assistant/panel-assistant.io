---
title: Fastvare
description: Finn fastvareutgaver for Sonoff, Shelly og Meta Portal i indeksen etter modell og versjon, med opplysninger om tilgjengelighet og lenker til arkiverte kopier.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Finn en fastvareutgave etter modell og versjon](/nb/hardware/firmware/builds/). Hvis produsentens lenke ikke lenger virker, kan du bruke den arkiverte kopien dersom den er registrert. Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) før du endrer fastvaren på et panel.

:::danger[Shelly Wall Display – behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader X2i, XL, X1i, U1 eller D1 til fastvare 2.8.6 eller 2.8.7 ennå.** I begge versjonene erstatter Shellys egen startskjerm den du har valgt, hver gang den kjøres eller startappen endres. Du kan ikke angre noen av oppgraderingene fra Shellys innstillingsmeny, fordi valget **Avinstaller alle oppdateringer** ble fjernet i versjon 2.8.6.

Den opprinnelige Wall Display og X2 (Gen 1, `WallDisplay`) har ikke dette problemet med startskjermen. Se [fastvareadvarselen for Shelly](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Fastvare etter produsent

- **Sonoff NSPanel Pro:** [nedlastingsadresser, oppdateringsvei og fremgangsmåte for flashing](/nb/hardware/firmware/nspanel-pro/). Versjonsindeksen viser 86P og 120P hver for seg.
- **Shelly Wall Display:** [slik velger og installerer du en fastvareutgave](/nb/hardware/panels/shelly/#firmware-ota-mechanism). Versjonsindeksen viser hvilke oppdateringsfiler hver dokumenterte modell bruker.
- **Meta Portal:** [fastvareutgaver for hver modell](/nb/hardware/panels/meta/#firmware), med arkiverte nedlastinger fra produsenten.
- **Smatek S9E:** [de to versjonene fra produsenten som vi har analysert](/nb/hardware/panels/smatek/s9e/#firmware-versions). De opprinnelige nedlastingslenkene virker ikke lenger.

Hvis panelet ditt ennå ikke er omtalt, kan du [sende oss en kopi av fastvaren](/nb/hardware/firmware/submit/) for å hjelpe oss med å legge til støtte for panelet.

Indeksen viser bare utgaver som er funnet, så en utgave kan finnes selv om den mangler i indeksen. At en utgave er oppført, betyr ikke at vi har vurdert den.

<a id="firmware-updates-and-capabilities"></a>

## Fastvareoppdateringer og funksjoner

En oppdatering kan rette en sikkerhetsfeil og samtidig fjerne tilgangen som funksjoner i Panel Assistant trenger. Sjekk den nøyaktige modellen og fastvareutgaven din på [siden for panelet](/nb/hardware/#panels) før du oppdaterer. Utsetter du en oppdatering, må du også vente på sikkerhetsrettelsene den inneholder. Vei derfor disse opp mot tilgangen du vil miste.

Et råd om å utsette én oppdatering er ikke et råd om å nedgradere eller beholde alle gamle fastvareversjoner.

Hvis fastvareutgaven din ikke er omtalt på siden for panelet, må du regne det som uavklart både om du mister tilgang og om sikkerhetsfeilen er rettet. [Kjerneversjonen alene](/nb/hardware/guides/root-access/#potential-routes-on-other-firmware) viser ikke om en feil er rettet.
