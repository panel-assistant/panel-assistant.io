---
title: Sikker installasjon
description: Dette kontrollerer Panel Assistant før panelet endres. Se også hvorfor du trygt kan kjøre en avbrutt installasjon på nytt, og hva som sikkerhetskopieres før en oppdatering.
---

Panel Assistant installerer og oppdaterer paneler fra Home Assistant. Installasjonen gir samme resultat enten den kjøres én gang eller gjentas etter et avbrudd. Her ser du hva Panel Assistant kontrollerer og tar vare på.

<a id="checked-before-anything-changes"></a>

## Kontroll før endringer

Begge installasjonsprogrammene undersøker panelet før de endrer noe. Nettverksinstallasjonsprogrammet sjekker hva som allerede finnes på panelet, og ber deg bekrefte installasjonen. Hvis panelappen allerede kjører, kobles den eksisterende installasjonen til Panel Assistant uten å installere appen på nytt. USB-installasjonsprogrammet lar en annen eksisterende installasjon være intakt. Hvis nøyaktig det valgte bygget allerede er installert, fullfører det oppsettet av det. Hvis et annet bygg er installert, kobler programmet det til Panel Assistant på nytt uten å installere en oppdatering.

Utgivelsen kommer fra din egen Home Assistant. Home Assistant kontrollerer utgivelsen før den sendes til installasjonsprogrammet. Dermed kommer bare innhold som Home Assistant har verifisert, fram til panelet. [Installer via USB](/nb/install/install-over-usb/) og [Legg til et panel](/nb/install/installing-ha-paneld/) beskriver de to fremgangsmåtene.

<a id="safe-to-run-again"></a>

## Du kan trygt kjøre installasjonen på nytt

Du kan kjøre installasjonen på nytt hvis den blir avbrutt. Ved installasjon via USB lagrer installasjonsprogrammet fremdriften i nettleseren. Det kontrollerer først trinnet der avbruddet skjedde, og fortsetter derfra. Hvis du legger til panelet over nettverket på nytt med samme adresse, kontrollerer Home Assistant panelet på nytt før den endrer noe. Hvis panelappen allerede er installert, kobler Home Assistant til panelet uten å installere noe.

Hvis Home Assistant ikke kan fastslå hvor langt installasjonen kom, stopper den og forklarer det i en melding. [Feilsøking](/nb/manage/troubleshooting/#a-network-install-stopped-partway) forklarer hver melding og hva du skal gjøre videre.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Sikkerhetskopi før appoppdateringer

Før Panel Assistant oppdaterer panelappen fra Home Assistant, kontrollerer den at sikkerhetskopien av panelinnstillingene er gyldig. Panel Assistant 1.0.3 beholder opptil fem sikkerhetskopier per panel. Panel Assistant 1.1 beholder sikkerhetskopier etter alder og beholder i tillegg opptil fem av de nyeste øyeblikksbildene fra før oppdateringer per panel. Etter appoppdateringen sjekker den at panelet fungerer som det skal igjen.

Ta en full sikkerhetskopi før en endring du er usikker på, og alltid før du fjerner appen eller sletter appdataene. Åpne **Installer** (**Install**) i panelets nettgrensesnitt og velg **Last ned sikkerhetskopi** (**Download backup**) under **Sikkerhetskopi og gjenoppretting** (**Backup & restore**). Kontroller at filen du lastet ned, ikke er tom. Med en passfrase opprettes en kryptert `.hpb`-fil. Hvis du uttrykkelig velger en ukryptert sikkerhetskopi, får du en `.zip`-fil. Sikkerhetskopien inneholder innstillingene, panelets varige tilstand og profilkatalogen. Hvis **Med Home Assistant Companion-pålogging** (**Include Home Assistant Companion login**) er tilgjengelig og avmerket, følger også den påloggingen med. Begge formatene kan inneholde påloggingsopplysninger, så oppbevar sikkerhetskopien trygt. Panelet lærer entitetskatalogen og historikken for nærhet og omgivelsene på nytt. De gjenopprettes ikke fra sikkerhetskopien. Bruk **Gjenoppretting** (**Restore**) på samme **Installer**-side for å gjenopprette sikkerhetskopien.

<a id="what-panel-assistant-leaves-alone"></a>

## Dette lar Panel Assistant være urørt

Panel Assistant flasher ikke panelet på nytt, gir det ikke root-tilgang og endrer aldri fastvaren på panelet. På noen paneler med root-tilgang kan du sikkerhetskopiere og gjenopprette fastvaren manuelt som en egen prosess. Se [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/). [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/) beskriver hva som kan gjenopprettes hvis noe går galt.
