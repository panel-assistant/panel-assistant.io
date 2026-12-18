---
title: Fastvare
description: Bla gjennom indekserte fastvareversjoner for Sonoff, Shelly og Meta Portal etter modell og versjon, med registrert tilgjengelighet og arkivlenker.
sidebar:
  label: Oversikt
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

Produsenter av veggpaneler publiserer nesten ingen informasjon om fastvaren sin. Nedlastingsadresser er ikke offentlig oppført, endres uten varsel og forsvinner når en nyere versjon kommer, og versjonsmerknader mangler ofte. Fastvareindeksen registrerer det som er funnet, slik at en kjent versjon fortsatt kan finnes, verifiseres og, dersom den er arkivert, hentes etter at produsenten har fjernet den.

Hvis du vil bidra til støtte for et panel som ennå ikke er dekket, kan du følge [veiledningen for å sende inn en fastvaredump](/nb/hardware/firmware/submit/) for å samle inn og dele en skrivebeskyttet ADB-dump med personlige identifikatorer fjernet som beskrevet i veiledningen.

<a id="what-the-index-records"></a>

## Hva indeksen registrerer

Indeksen registrerer modell, versjon, nedlastingsadresse og størrelse for hver fastvarefil, med tilgjengelighetskontroller og Wayback-kopier der slike er registrert. [Bla gjennom alle indekserte utgaver etter modell og versjon](/nb/hardware/firmware/builds/). [Kildedatafilene](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) kombinerer katalogdata fra Sonoff og Shelly med manuelt kontrollerte pakkemetadata for Meta Portal. Den daglige URL-overvåkingen gir tilgjengelighetshistorikk for Sonoff og Shelly.

:::note
Indeksen viser bare versjoner som er funnet. En manglende oppføring fastslår ikke om produsenten har gitt ut den versjonen.
:::

<a id="firmware-by-vendor"></a>

## Fastvare etter produsent

:::danger[Shelly Wall Display – behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader nyere Shelly Wall Display-modeller (X2i, XL, X1i, U1 eller D1) til fastvare 2.8.6 eller 2.8.7 før kompatibiliteten er verifisert.** På WallDisplayV2-modeller fjerner fastvare 2.8.6 kontrollen som kunne unnta enkelte modeller fra enhetseierens låsing av startappen, og legger til overvåking av `ACTION_PREFERRED_ACTIVITY_CHANGED` som uten vilkår setter Shellys Stargate tilbake som vedvarende foretrukket HOME-app hver gang Stargates hovedaktivitet kjører eller HOME-appen endres (Gen 1 `WallDisplay` kompilerer en no-op `DeviceAdminBridge`-stub og utelater `ShellyDeviceAdminReceiver` og `PreferredActivityReceiver`, så den håndhever ikke denne HOME-låsingen); fastvare 2.8.6 fjerner også **Uninstall all updates**. Fastvare 2.8.7 beholder den samme låsingen. Se [fastvareadvarselen for Shelly Wall Display](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/nb/hardware/firmware/nspanel-pro/): URL-mønsteret for CoolKit CDN, hvordan en adresse verifiseres, oppdateringsveien og fremgangsmåten for flashing som er verifisert på maskinvaren. [86P- og 120P-utgaver](/nb/hardware/firmware/builds/) er oppført hver for seg.
- Shelly Wall Display: OTA-sporene, oppdateringsadressene og filformatet beskrives på [siden for Shelly Wall Display-familien](/nb/hardware/panels/shelly/#firmware-ota-mechanism). [Versjonsindeksen](/nb/hardware/firmware/builds/) knytter delte OTA-spor til hver dokumenterte modell.
- [Meta Portal](/nb/hardware/panels/meta/): [versjonsindeksen](/nb/hardware/firmware/builds/) viser manuelt kontrollerte pakkemetadata og lenker til arkiverte nedlastinger fra produsenten.
- Smatek S9E: de to analyserte originalavbildningene og forskjellene mellom dem er beskrevet på siden [Smatek S9E](/nb/hardware/panels/smatek/s9e/#firmware-versions).

Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) før du endrer fastvaren på et panel.

<a id="firmware-updates-and-capabilities"></a>

## Fastvareoppdateringer og funksjoner

Panel Assistants vurderinger av nye panelfamilier og produsentenes fastvareutgaver tar hensyn til både sikkerhetsrettelser og nyttig tilgang for eieren, blant annet mulige [veier via CVE-2026-43499](/nb/hardware/guides/root-access/#potential-routes-on-other-firmware). En indeksert nedlasting er ikke bevis på at versjonen er vurdert.

Når det er verifisert at en oppdatering stenger tilgang som gir nyttige Panel Assistant-funksjoner, bør modellens veiledning angi nøyaktig hvilke versjoner som fungerer og hvilke som rammes, funksjonen som går tapt, sikkerhetskonsekvensen av å beholde den eldre versjonen og den tilgjengelige gjenopprettingsveien. Da kan det anbefales å utsette akkurat den oppdateringen dersom funksjonsnytten forsvarer sikkerhetsavveiningen for det aktuelle oppsettet. Dette er ingen anbefaling om å beholde all sårbar fastvare eller nedgradere et panel.

Sjekk den nøyaktige modellen og versjonen din mot veiledningen før du bestemmer deg. En rettelse i oppstrøms Linux beviser ikke at produsenten har levert den; en uendret kjerneversjon beviser ikke at den mangler. Uten verifiserte bevis for den spesifikke versjonen må både bevaring av funksjoner og sårbarhetsstatus regnes som ukjent.
