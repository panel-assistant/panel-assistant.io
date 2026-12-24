---
title: Installer via USB
description: Få i gang et nytt panel via nettleseren med en USB-kabel før du henger det på veggen.
---

Installer via USB når panelet fortsatt ligger i esken, eller når produsentens programvare gjør nettverkstilgang vanskelig. Koble panelet til datamaskinen du sitter ved, så installerer nettleseren panelappen gjennom kabelen. Panelet trenger ikke ADB over nettverket. Nettleseren må være koblet til Home Assistant, som leverer den verifiserte utgivelsen. De fleste gjør dette bare én gang, før panelet monteres.

<a id="it-starts-inside-home-assistant"></a>

## Start i Home Assistant

En administrator starter USB-installasjonen fra Home Assistant. Åpne **Innstillinger**, **Enheter og tjenester** (Devices and services), **Legg til integrasjon** (Add integration), velg **Panel Assistant** og deretter **Installer via USB på denne datamaskinen** (Install using USB on this computer). Lenken **Legg til panel** (Add panel) på siden Panel Assistant i sidepanelet åpner de samme valgene. Home Assistant sjekker utgivelsen og sender den til installasjonsprogrammet, som åpnes i et eget sikkert vindu. Derfor har dette nettstedet ingen knapp for installasjon. Siden som utfører installasjonen, godtar bare en utgivelse fra din egen Home Assistant-instans. Bare det Home Assistant har verifisert, kommer inn på panelet.

## Dette trenger du

- [Integrasjonen](/nb/home-assistant/custom-integration/) installert og en administratorkonto.
- En Chromium-basert nettleser som Chrome eller Edge. Firefox og Safari kan ikke kommunisere med USB-enheter.
- En USB-kabel som kan overføre data fra panelet til datamaskinen som kjører nettleseren. Den skal ikke kobles til Home Assistant-serveren.
- Tilgang til USB-porten på panelet. På et veggpanel kan den sitte på baksiden eller inne i kabinettet. Sjekk først [maskinvaresiden](/nb/hardware/) for modellen din. Spør selgeren hvis siden ikke viser hvor porten er. Hvis panelet er fast tilkoblet strømnettet, må du slå av sikringen før du tar panelet ned fra veggen. La sikringen være av så lenge panelet er koblet til en datamaskin.
- USB-feilsøking aktivert i utvikleralternativene på panelet. Hvis panelet ber om tillatelse når du kobler til, må noen som er ved panelet godkjenne det. Noen paneler spør ikke. [Maskinvaresidene](/nb/hardware/) viser kjente fremgangsmåter for feilsøking og hvilke modeller som ennå mangler bekreftet innledende USB-tilgang.

## Slik går det til

1. Velg **Åpne USB-installasjonsprogrammet** (Open the USB installer). Behold den anbefalte versjonen på siden som åpnes, og trykk på **Fortsett** (Continue). Home Assistant tilbyr de nyeste kompatible versjonene den kan verifisere. Testversjoner er merket og tilbys når integrasjonen som kjører, tillater det.
2. Installasjonsprogrammet åpnes i et nytt vindu og verifiserer utgivelsen. Trykk på **Finn panelet mitt** (Find my panel), og velg panelet fra listen i nettleseren.
3. Hvis panelet spør om du vil tillate USB-feilsøking, merker du av for **Always allow from this computer** og godkjenner på skjermen til panelet. Noen paneler spør ikke. Da fortsetter installasjonsprogrammet med en gang.
4. Ved ny installasjon bekrefter du før appen kopieres eller installeres. Hvis nøyaktig det valgte bygget allerede er installert, fullfører du oppsettet med Fortsett (Continue). Hvis et annet bygg er installert, kobler installasjonsprogrammet panelet til Panel Assistant på nytt og aktiverer ADB over nettverket ved behov. Det installerer ingen oppdatering.
5. La kabelen være tilkoblet og hold installasjonsvinduet åpent til installasjonsprogrammet melder at installasjonen er fullført. Hvis panelet ikke er på Wi-Fi ennå, åpner installasjonsprogrammet Wi-Fi-innstillingene på panelet via USB og venter mens du kobler det til der, før det fortsetter videre til oppsettet i samme fane så snart panelet får en adresse på nettverket ditt. Du kan også hoppe over dette trinnet og koble til Wi-Fi senere fra skjermen til panelet. Når datamaskinen er på samme nettverk, åpner installasjonsprogrammet panelets oppsettsveiviser automatisk; hvis det ber deg om å fullføre på skjermen til panelet eller melder at panelet er pålogget en annen Home Assistant, følger du instruksjonene som vises.

Hvis panelet ikke vises i listen i nettleseren, sjekker du at USB-feilsøking er slått på, og prøver deretter en annen kabel. Noen kabler gir panelet strøm uten å overføre data. I Windows kan også en manglende USB-driver føre til at panelet ikke vises i listen. Mac- og Linux-maskiner trenger normalt ingen ekstra driver.

Hvis kabelen løsner underveis, kobler du den til igjen og venter til panelet har startet. Hvis feilmeldingen ber deg prøve på nytt, trykker du på **Prøv igjen** (Try again) og deretter på **Finn panelet mitt** (Find my panel). Hvis installasjonsvinduet ble lukket, åpner du det på nytt fra Home Assistant i samme nettleser og velger samme versjon. USB-installasjonsprogrammet kan fortsette fra lagret fremdrift for samme panel og utgivelse hvis kontrollene lykkes. Følg instruksjonene på skjermen hvis det stopper.

## Etter installasjonen

Appen kjører nå på panelet. Hvis du hoppet over Wi-Fi-tilkoblingen under installasjonen, bruker du **Nettverksinnstillinger** på skjermen til panelet (eller panelets egen Innstillinger-app) for å koble det til nettverket ditt: både oppsettsveiviseren og tilkoblingen til Home Assistant trenger det. Hvis panelet ikke vises i Home Assistant etter at oppsettet er ferdig, åpner du **Innstillinger**, **Enheter og tjenester** (Devices and services), **Legg til integrasjon** (Add integration), velger **Panel Assistant**, og deretter **Legg til et panel på nettverket ditt** (Add a panel on your network). Oppgi så adressen til panelet. USB-installasjonsprogrammet oppdaterer ikke et panel som allerede har appen. Se [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/) for det.
