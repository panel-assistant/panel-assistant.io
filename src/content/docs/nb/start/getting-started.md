---
title: Kom i gang
description: Fra et Android-veggpanel uten oppsett til Home Assistant-dashbordet ditt på få minutter. Home Assistant veileder deg gjennom hvert trinn.
---

Har du satt opp et veggpanel eller en kiosk før, husker du kanskje hvordan det var å installere apper manuelt, lete etter en nettlesermotor som kunne vise dashbordet, gjette deg frem i innstillingene og aldri helt stole på neste omstart. Med Panel Assistant blir du kanskje overrasket over hvor enkelt det er. Du kan være ferdig på noen minutter. Selv om panelet allerede henger på veggen, slipper du å reise deg fra stolen. Bortsett fra kanskje én gang ;-)

Den første timen er den vanskeligste når du setter opp et panel. Panel Assistant tar seg av den, inne i Home Assistant. Hvis panelet allerede er på nettverket, oppgir du adressen til integrasjonen, så gjør den resten. Ligger panelet fortsatt i esken, kobler du det til den bærbare datamaskinen med en USB-kabel og installerer fra nettleseren før panelet henges på veggen. Hvis panelet ber om tillatelse til feilsøking, godkjenner du på skjermen og følger med til installasjonen er ferdig.

## 1. Installer integrasjonen

I Home Assistant **2026.11 eller nyere** installerer du Panel Assistant fra **Innstillinger**, **Marketplace**. På støttede eldre versjoner, **2026.8.3 til og med 2026.10**, bruker du HACS og starter Home Assistant på nytt. Marketplace kan la deg sette opp integrasjonen med én gang. Start Home Assistant på nytt først hvis du blir bedt om det. Dette er det eneste du installerer manuelt. Se [Installer integrasjonen](/nb/home-assistant/custom-integration/) for begge fremgangsmåtene og for oppdateringer.

## 2. Slå på feilsøking på panelet

Åpne utvikleralternativene på panelet. På de fleste paneler åpner du **Innstillinger** (Settings), deretter **Om** (About), og trykker sju ganger på **Byggnummer** (Build number). Slå på **USB-feilsøking** (USB debugging) hvis du kobler til med kabel, eller **ADB over nettverket på TCP-port 5555** hvis du installerer via nettverket. Ikke alle paneler har en bryter for ADB over nettverket. [Maskinvaresidene](/nb/hardware/) beskriver kjente fremgangsmåter og opplyser om innledende tilgang er ubekreftet. Hvis nettverkstilgang ikke er tilgjengelig, bruker du USB når USB-feilsøking og en USB-port for data er bekreftet for modellen. Se [Klargjør panelet](/nb/install/prepare-a-panel/) for detaljer.

## 3. Legg til panelet

Åpne **Innstillinger**, **Enheter og tjenester** (Devices and services), **Legg til integrasjon** (Add integration) i Home Assistant, og velg **Panel Assistant**. Velg deretter hvordan panelet er tilkoblet.

### Når panelet er koblet til datamaskinen

Du kan sette opp et nytt panel før du henger det på veggen. Koble det til datamaskinen med en USB-kabel, og installer fra nettleseren. Du trenger Chrome eller Edge. Velg **Installer via USB på denne datamaskinen** (Install using USB on this computer) og deretter **Åpne USB-installasjonsprogrammet** (Open the USB installer). Behold den anbefalte versjonen og trykk på **Fortsett** (Continue). Installasjonsprogrammet åpnes i et nytt vindu. Panelet trenger fortsatt Wi-Fi for å fullføre oppsettet. Koble det til nettverket i panelets egen Innstillinger-app, før eller etter installasjonen.

<div class="pa-steps" role="region" aria-label="Installasjon via USB, trinn for trinn" tabindex="0">
<figure>
<figcaption><span>1</span> Velg Installer via USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Trinnet Sett opp et panel i Home Assistant, med valgene Legg til et panel på nettverket ditt og Installer via USB på denne datamaskinen">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Trinnet Sett opp et panel i Home Assistant, med valgene Legg til et panel på nettverket ditt og Installer via USB på denne datamaskinen">
</figure>
<figure>
<figcaption><span>2</span> Koble til panelet, trykk på Finn panelet mitt og velg panelet fra listen i nettleseren</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-installasjonsprogrammet ber deg koble til panelet og trykke på Finn panelet mitt">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-installasjonsprogrammet ber deg koble til panelet og trykke på Finn panelet mitt">
</figure>
<figure>
<figcaption><span>3</span> Tillat feilsøking på panelet hvis du blir spurt</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installasjonsprogrammet venter mens du trykker på Allow på skjermen til panelet">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installasjonsprogrammet venter mens du trykker på Allow på skjermen til panelet">
</figure>
<figure>
<figcaption><span>4</span> Trykk på Installer</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installasjonsprogrammet er klart til å installere og viser én Installer-knapp">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installasjonsprogrammet er klart til å installere og viser én Installer-knapp">
</figure>
<figure>
<figcaption><span>5</span> Følg med på installasjonen</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Fremdriftsindikatoren i USB-installasjonsprogrammet mens appen installeres">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Fremdriftsindikatoren i USB-installasjonsprogrammet mens appen installeres">
</figure>
<figure>
<figcaption><span>6</span> Ferdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installasjonsprogrammet bekrefter installasjonen og åpner oppsettet for panelet">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installasjonsprogrammet bekrefter installasjonen og åpner oppsettet for panelet">
</figure>
</div>

### Når panelet er på nettverket

Hvis panelet allerede henger på veggen, trenger Home Assistant bare adressen til panelet.

<div class="pa-steps" role="region" aria-label="Legg til et panel på nettverket ditt, trinn for trinn" tabindex="0">
<figure>
<figcaption><span>1</span> Velg Legg til et panel på nettverket ditt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Trinnet Sett opp et panel i Home Assistant, med valgene Legg til et panel på nettverket ditt og Installer via USB på denne datamaskinen">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Trinnet Sett opp et panel i Home Assistant, med valgene Legg til et panel på nettverket ditt og Installer via USB på denne datamaskinen">
</figure>
<figure>
<figcaption><span>2</span> Oppgi adressen til panelet</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Trinnet Legg til et panel, med IP-adressen til panelet fylt inn">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Trinnet Legg til et panel, med IP-adressen til panelet fylt inn">
</figure>
<figure>
<figcaption><span>3</span> Velg en versjon hvis du får flere valg</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Trinnet Velg en versjon, med den anbefalte utgivelsen øverst på listen">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Trinnet Velg en versjon, med den anbefalte utgivelsen øverst på listen">
</figure>
<figure>
<figcaption><span>4</span> Tillat feilsøking på panelet hvis det spør</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant venter mens du merker av for Always allow from this computer og trykker på Allow på panelet, før den fortsetter automatisk">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant venter mens du merker av for Always allow from this computer og trykker på Allow på panelet, før den fortsetter automatisk">
</figure>
</div>

Hvis panelet spør om du vil tillate feilsøking, merker du av for **Always allow from this computer** og trykker på **Allow** på panelet. Home Assistant fortsetter automatisk. Bekreft deretter installasjonen.

Begge installasjonsprogrammene sjekker hva som allerede er på panelet. Ved ny installasjon installerer programmet den valgte utgivelsen, starter appen og sjekker at den svarer. Installasjonsprogrammet for nettverk kan koble til et panel der appen allerede kjører, uten å installere den på nytt. Gjenkjenner appen modellen, kan den laste en passende maskinvareprofil. Se [Legg til et panel](/nb/install/installing-ha-paneld/).

## 4. Fullfør i oppsettsveiviseren til panelet

Hvis panelet fortsatt trenger oppsett, fullfører du det på skjermen til panelet eller åpner oppsettssiden i en nettleser på samme nettverk som panelet. Etter en nettverksinstallasjon viser Home Assistant en lenke til oppsettet og fortsetter vanligvis når panelet melder at oppsettet er fullført. Hvis Home Assistant ber deg sjekke på nytt, velger du **Send inn** (Submit) der når du er ferdig. Etter en USB-installasjon følger du oppsettstrinnene i installasjonsvinduet.

I veiviseren gir du panelet et navn, logger panelet på Home Assistant, velger hvilket dashbord det skal vise, og angir området det står i. Panelet kobler seg til med den Home Assistant-kontoen du logger på med. Hvis du allerede er logget på i nettleseren, kan panelet derfor bli koblet til med din konto. Logg på med panelets egen konto hvis du vil at det skal bruke den. Med entitetsfilteret aktivert laster panelet bare entitetene dashbordet bruker. Det holder panelet raskt. Se [Koble til et panel](/nb/home-assistant/connect-a-panel/).

Du kan fullføre oppsettet selv om nettlesermotoren på panelet er for gammel til at den innebygde visningen kan vise et moderne Home Assistant-dashbord. Veiviseren varsler hvis dette krever oppmerksomhet. Følg [WebView-veiledningen](/nb/hardware/guides/update-the-webview/) før du regner med at dashbordet fungerer. Et fullført oppsett er i seg selv ingen bekreftelse på at dashbordet kan lastes.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Oppsettsveiviseren for panelet, trinn for trinn" tabindex="0">
<figure>
<figcaption><span>1</span> Gi panelet et navn</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Trinnet Gi panelet et navn, med felt for panel-ID og visningsnavn og eksempler på entitets-ID-er">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Trinnet Gi panelet et navn, med felt for panel-ID og visningsnavn og eksempler på entitets-ID-er">
</figure>
<figure>
<figcaption><span>2</span> Logg på Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Veiviseren lar deg logge på fra denne nettleseren eller på panelet, med Home Assistant-kontoen panelet skal bruke">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Veiviseren lar deg logge på fra denne nettleseren eller på panelet, med Home Assistant-kontoen panelet skal bruke">
</figure>
<figure>
<figcaption><span>3</span> Velg dashbord og område</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Veiviseren viser hvilket dashbord og Home Assistant-område som er valgt for panelet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Veiviseren viser hvilket dashbord og Home Assistant-område som er valgt for panelet">
</figure>
<figure>
<figcaption><span>4</span> Slå på entitetsfilteret hvis du blir spurt</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Veiviseren anbefaler entitetsfilteret for dette panelet og viser hvor mange entiteter Home Assistant har">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Veiviseren anbefaler entitetsfilteret for dette panelet og viser hvor mange entiteter Home Assistant har">
</figure>
<figure>
<figcaption><span>5</span> Snart ferdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="Veiviseren venter mens panelet bygger listen over filtrerte entiteter og laster dashbordet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="Veiviseren venter mens panelet bygger listen over filtrerte entiteter og laster dashbordet">
</figure>
<figure>
<figcaption><span>6</span> Alt er klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Veiviseren bekrefter at panelet er satt opp og viser dashbordet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Veiviseren bekrefter at panelet er satt opp og viser dashbordet">
</figure>
</div>

## Dette trenger du

- Home Assistant 2026.8.3 eller nyere. Bruk innebygde Marketplace i 2026.11 eller nyere, eller HACS på støttede eldre versjoner.
- Et ARM-veggpanel med Android 8.0 eller nyere og tilgang til feilsøking. [Panelveiledningen](/nb/install/supported-panels/) viser fastvarekrav og tilgjengelig dokumentasjon for hver modell.
- En Chromium-basert nettleser som Chrome eller Edge hvis du bruker USB.

## Mer om funksjonene

Sidene under **Drift og vedlikehold** går i dybden på funksjonene i panelappen. Referansedelen beskriver [API-et](/nb/reference/api/), [maskinvareprofilene](/nb/reference/profiles/) og [sikkerhetsmodellen](/nb/reference/security/). På [maskinvaresidene](/nb/hardware/) finner du mer om hvert støttede panel.
