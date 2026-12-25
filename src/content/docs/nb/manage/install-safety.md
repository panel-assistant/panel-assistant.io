---
title: Sikker installasjon
description: Slik sikkerhetskopierer du et panel. Se hva som sikkerhetskopieres før en oppdatering, og hva du gjør hvis en installasjon blir avbrutt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Sikkerhetskopi før appoppdateringer

Ta alltid en full sikkerhetskopi før du fjerner appen eller sletter appdataene. Gjør det også før du oppdaterer appen, fordi den automatiske sikkerhetskopieringen kan mislykkes.

1. I Home Assistant velger du panelet i sidepanelet til Panel Assistant.
2. Åpne **Installer**. Under **Sikkerhetskopi og gjenoppretting** velger du **Last ned sikkerhetskopi**.
3. Angi en passfrase for å få en kryptert `.hpb`-fil. En tapt passfrase kan ikke gjenopprettes. En ukryptert sikkerhetskopi er en `.zip`-fil.
4. Kontroller at filen du lastet ned, ikke er tom, og oppbevar den trygt. Begge formatene kan inneholde påloggingsopplysninger.

For å gjenopprette sikkerhetskopien åpner du **Installer** og deretter **Gjenopprett**. Resultatet vises på samme kort.

I Panel Assistant 1.1 kan du også gjenopprette en automatisk sikkerhetskopi fra **Alle paneler → Sikkerhetskopier** i sidepanelet.

Sikkerhetskopien inneholder innstillingene, panelets lagrede tilstand og profilkatalogen. Hvis **Inkluder pålogging til Home Assistant Companion** er tilgjengelig og avmerket, følger også påloggingen til Home Assistant Companion med. Etter en gjenoppretting lærer panelet entitetskatalogen og historikken for nærhet og omgivelser på nytt.

Panel Assistant prøver å sikkerhetskopiere innstillingene før hver appoppdatering fra Home Assistant. Hvis sikkerhetskopieringen mislykkes:

- **Panel Assistant 1.0** stopper oppdateringen. Den beholder opptil fem sikkerhetskopier per panel.
- **Panel Assistant 1.1** stopper oppdateringen hvis panelet fortsetter å være opptatt. I de fleste andre tilfeller oppdaterer den appen uten en ny sikkerhetskopi og viser varselet **Sikkerhetskopiering før oppdatering mislyktes**. Den beholder sikkerhetskopier etter alder og i tillegg opptil fem av de nyeste øyeblikksbildene fra før oppdateringer per panel.

<a id="if-an-install-stops-part-way"></a>

## Hvis en installasjon blir avbrutt

Du kan kjøre installasjonen på nytt, men sjekk først om det vises en melding.

- **Over nettverket:** Hvis Home Assistant viser en melding, [finner du den under Feilsøking](/nb/manage/troubleshooting/#a-network-install-stopped-partway) og følger trinnene der. Ellers legger du til panelet på nytt med samme adresse. Home Assistant kontrollerer panelet før den endrer noe.
- **Via USB:** Følg eventuelle instruksjoner i installasjonsprogrammet. Hvis du har lukket det, åpner du det på nytt fra Home Assistant i samme nettleser. Installasjonsprogrammet kontrollerer trinnet der avbruddet skjedde, og fortsetter derfra.

<a id="if-the-panel-app-is-already-installed"></a>

## Hvis panelappen allerede er installert

- **Over nettverket:** Home Assistant kobler til panelet uten å installere noe.
- **Via USB:** Hvis panelet har nøyaktig den versjonen du valgte, fullfører installasjonsprogrammet oppsettet. Hvis panelet har en annen versjon, kobler installasjonsprogrammet til panelet på nytt uten å [oppdatere appen](/nb/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Dette endrer ikke Panel Assistant

Installasjonen gjør appen til panelets startskjerm og endrer noen Android-innstillinger. Les om [hva oppsettet endrer](/nb/install/installing-ha-paneld/#on-the-panel) før du begynner.

Panel Assistant gir aldri et panel root-tilgang og endrer aldri fastvaren på panelet. På noen paneler med root-tilgang kan du [sikkerhetskopiere fastvaren selv](/nb/hardware/guides/firmware-backup-and-restore/).
