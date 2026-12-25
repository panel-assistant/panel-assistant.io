---
title: Kom i gang
description: Fra et Android-veggpanel uten oppsett til Home Assistant-dashbordet ditt på få minutter. Home Assistant veileder deg gjennom hvert trinn.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Du trenger Home Assistant 2026.8.3 eller nyere og et ARM-veggpanel med Android 8.0 eller nyere og tilgang til feilsøking. Sjekk modellen din i [panelveiledningen](/nb/install/supported-panels/) først.

<a id="1-install-the-integration"></a>

## 1. Installer integrasjonen

- **2026.11 eller nyere:** Åpne **Innstillinger**, velg **Markedsplass** og installer Panel Assistant. Start på nytt hvis du blir bedt om det.
- **2026.8.3 til og med 2026.10:** [Installer integrasjonen via HACS](/nb/home-assistant/custom-integration/), og start deretter Home Assistant på nytt.

<a id="2-switch-on-debugging"></a>

## 2. Slå på feilsøking

1. På de fleste paneler åpner du **Innstillinger**, deretter **Om**, og trykker sju ganger på **Byggnummer**.
2. Åpne **Utvikleralternativer** under **Innstillinger**.
3. Hvis du bruker USB, slår du på **USB-feilsøking**. Hvis du installerer via nettverket, slår du i stedet på **ADB over nettverket på TCP-port 5555**.
4. På en ny Sonoff NSPanel Pro må du åpne den innebygde eWeLink-appen på panelet minst én gang før du installerer.

Ikke alle paneler har en bryter for ADB over nettverket. Du finner alternative fremgangsmåter på [maskinvaresiden](/nb/hardware/) for modellen din. Hvis du ikke har nettverkstilgang, bruker du USB når du har fått bekreftet at modellen har USB-feilsøking og en USB-port for data. Se [Klargjør panelet](/nb/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Legg til panelet

I Home Assistant går du til **Innstillinger**, **Enheter og tjenester**, **Legg til integrasjon** og velger **Panel Assistant**.

<a id="over-usb"></a>

### Via USB

Du kan sette opp et nytt panel før du henger det på veggen. Hvis panelet er koblet til strømnettet, må du slå av sikringen før du tar det av veggen. La sikringen være av så lenge panelet er koblet til en datamaskin.

Bruk en datamaskin med Chrome, Edge eller en annen Chromium-basert nettleser og en USB-datakabel. På en Sonoff NSPanel Pro 120P kan bruk av USB slette appene og innstillingene på panelet, så [prøv nettverket først](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access).

Koble panelet til Wi-Fi i Innstillinger-appen på panelet før eller etter installasjonen. Se [Installer via USB](/nb/install/install-over-usb/) for hjelp.

Velg **Installer via USB på denne datamaskinen** og deretter **Åpne USB-installasjonsprogrammet**. Behold den anbefalte versjonen og trykk på **Fortsett**.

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
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installasjonsprogrammet venter mens du trykker på Tillat på skjermen til panelet">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installasjonsprogrammet venter mens du trykker på Tillat på skjermen til panelet">
</figure>
<figure>
<figcaption><span>4</span> Trykk på Installer</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installasjonsprogrammet er klart til å installere og viser én Installer-knapp">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installasjonsprogrammet er klart til å installere og viser én Installer-knapp">
</figure>
<figure>
<figcaption><span>5</span> Ferdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installasjonsprogrammet bekrefter installasjonen og åpner oppsettet for panelet">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installasjonsprogrammet bekrefter installasjonen og åpner oppsettet for panelet">
</figure>
</div>

<a id="on-your-network"></a>

### På nettverket ditt

Bruk denne metoden hvis panelet allerede henger på veggen. Koble det til nettverket ditt i Innstillinger-appen på panelet. Finn adressen til panelet der hvis den vises, eller i listen over tilkoblede enheter på ruteren.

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
<figcaption><span>3</span> Velg en versjon hvis du blir spurt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Trinnet Velg en versjon, med den anbefalte utgivelsen øverst på listen">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Trinnet Velg en versjon, med den anbefalte utgivelsen øverst på listen">
</figure>
<figure>
<figcaption><span>4</span> Tillat feilsøking hvis du blir spurt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant venter mens du merker av for Tillat alltid fra denne datamaskinen og trykker på Tillat på panelet, og fortsetter deretter automatisk">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant venter mens du merker av for Tillat alltid fra denne datamaskinen og trykker på Tillat på panelet, og fortsetter deretter automatisk">
</figure>
</div>

Hvis panelet spør om du vil tillate feilsøking, merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**. Bekreft deretter installasjonen.

<a id="4-finish-the-setup-wizard"></a>

## 4. Fullfør oppsettsveiviseren

Etter en nettverksinstallasjon fullfører du oppsettet på panelet eller åpner lenken til oppsettet som Home Assistant viser. Åpne lenken i en nettleser på samme nettverk som panelet. Hvis Home Assistant ber deg sjekke på nytt, fullfører du oppsettet og velger deretter **Send inn** i Home Assistant.

Etter en USB-installasjon følger du instruksjonene i installasjonsvinduet.

Panelet kobler seg til med den Home Assistant-kontoen du logger på med. Hvis du er logget på med din egen konto i nettleseren, kan panelet også koble seg til med den. Hvis du vil gi panelet en egen konto, logger du på med den kontoen i stedet.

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
<figcaption><span>5</span> Alt er klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Veiviseren bekrefter at panelet er satt opp og viser dashbordet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Veiviseren bekrefter at panelet er satt opp og viser dashbordet">
</figure>
</div>

Hvis veiviseren varsler om nettlesermotoren på panelet, følger du [WebView-veiledningen](/nb/hardware/guides/update-the-webview/). Du kan fullføre oppsettet selv om nettlesermotoren er for gammel til å vise dashbordet ditt.
