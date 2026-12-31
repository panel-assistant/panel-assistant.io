---
title: Installer via USB
description: Installer panelappen fra nettleseren med en USB-kabel før du henger panelet på veggen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installer panelappen fra nettleseren med en USB-kabel. Du trenger ikke å slå på feilsøking over nettverket (ADB) på panelet.

Hvis panelet er fast tilkoblet strømnettet, må du slå av sikringen før du tar panelet ned fra veggen. La sikringen være av så lenge panelet er koblet til en datamaskin.

På en Sonoff NSPanel Pro 120P kan installasjon via USB slette appene og innstillingene på panelet, så [prøv via nettverket først](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Dette trenger du

- [Panel Assistant-integrasjonen](/nb/home-assistant/custom-integration/) og en administratorkonto i Home Assistant.
- Chrome, Edge eller en annen Chromium-basert nettleser. Firefox og Safari fungerer ikke.
- En USB-kabel som kan overføre data. Noen kabler gir bare strøm.
- [**USB-feilsøking** slått på](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) i utvikleralternativene på panelet.
- Tilgang til USB-porten, som kan sitte inne i kabinettet. Sjekk [maskinvaresiden](/nb/hardware/) for modellen din eller spør selgeren. Hvis det står på siden at USB-tilgangen ikke er bekreftet, ber du leverandøren om veiledning før du installerer.

<a id="it-starts-inside-home-assistant"></a>

## Start i Home Assistant

1. Hvis panelet er fast tilkoblet strømnettet, sjekker du at sikringen er av. Koble panelet til datamaskinen som kjører nettleseren, ikke til Home Assistant-serveren.
2. I Home Assistant går du til **Innstillinger**, **Enheter og tjenester**, **Legg til integrasjon** og velger **Panel Assistant**.
3. Velg **Installer via USB på denne datamaskinen** og deretter **Åpne USB-installasjonsprogrammet**.
4. Behold den anbefalte versjonen og trykk på **Fortsett**.
5. Et nytt vindu åpnes. Hold vinduet åpent, la kabelen være tilkoblet og sørg for at Home Assistant er tilgjengelig til installasjonsprogrammet melder at installasjonen er fullført.
6. Trykk på **Finn panelet mitt** og velg panelet fra listen.
7. Hvis panelet spør om du vil tillate USB-feilsøking, merker du av for **Tillat alltid fra denne datamaskinen** og godkjenner.
8. Bekreft installasjonen når du blir bedt om det.
9. Hvis panelet ikke er koblet til Wi-Fi, velger du nettverket ditt i installasjonsprogrammet. Hvis installasjonsprogrammet i stedet åpner panelets Wi-Fi-innstillinger, kobler du til der. Du kan hoppe over dette og koble til senere, men du trenger Wi-Fi for å fullføre oppsettet.

Når datamaskinen og panelet er på samme nettverk, åpner installasjonsprogrammet automatisk panelets oppsettsveiviser. Hvis installasjonsprogrammet stopper eller melder at panelet er logget på en annen Home Assistant-instans, følger du instruksjonene som vises. Fullfør oppsettet på skjermen til panelet hvis du blir bedt om det.

<a id="if-something-goes-wrong"></a>

## Hvis noe går galt

- **Panelet vises ikke i listen:** Sjekk at USB-feilsøking er slått på, og prøv deretter en annen kabel. Trykk på **Finn panelet mitt** igjen.
  - I Windows kan også en manglende USB-driver føre til at panelet ikke vises i listen. Mac- og Linux-maskiner trenger normalt ingen slik driver.
- **Kabelen løsnet:** Koble den til igjen og vent til panelet har startet. Hvis du blir bedt om å prøve på nytt, trykker du på **Prøv igjen** og deretter på **Finn panelet mitt**.
- **Installasjonsvinduet ble lukket:** Åpne det på nytt fra Home Assistant i samme nettleser og velg samme versjon. Hvis alle kontrollene går gjennom, fortsetter installasjonsprogrammet der det slapp.

<a id="afterwards"></a>

## Etter installasjonen

Hvis du hoppet over Wi-Fi, åpner du **Nettverksinnstillinger** på skjermen til panelet eller panelets egen Innstillinger-app. Koble til nettverket ditt der.

Hvis panelet ikke vises i Home Assistant etter oppsettet, velger du **Legg til integrasjon** og **Panel Assistant** på nytt. Velg deretter **Legg til et panel på nettverket ditt** og oppgi [adressen til panelet](/nb/install/installing-ha-paneld/#over-the-network).

Du kan kjøre USB-installasjonsprogrammet på nytt på et panel som allerede har appen, men det oppdaterer ikke appen. Se [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/) for å oppdatere.
