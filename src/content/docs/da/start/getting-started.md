---
title: Kom i gang
description: Fra et tomt Android-vægpanel til dit betjeningspanel i Home Assistant på få minutter. Home Assistant guider dig gennem alle trin.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Du skal bruge Home Assistant 2026.8.3 eller nyere og et ARM-vægpanel med Android 8.0 eller nyere og adgang til fejlretning. Tjek først din model i [panelvejledningen](/da/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Installér integrationen

- **2026.11 eller nyere:** Åbn **Indstillinger**, vælg **Markedsplads**, og installér Panel Assistant. Genstart, hvis du bliver bedt om det.
- **2026.8.3 til og med 2026.10:** [Installér integrationen via HACS](/da/home-assistant/custom-integration/), og genstart derefter Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Slå fejlretning til

1. På de fleste paneler åbner du **Indstillinger** og derefter **Om** og trykker syv gange på **Buildnummer**.
2. Åbn **Udviklerindstillinger** under **Indstillinger**.
3. Hvis du bruger USB, skal du slå **USB-fejlretning** til. Hvis du installerer via netværket, skal du i stedet slå **ADB via netværk på TCP-port 5555** til.
4. På en ny Sonoff NSPanel Pro skal du åbne den indbyggede eWeLink-app på panelet mindst én gang før installationen.

Ikke alle paneler har en indstilling til ADB via netværk. Find en anden fremgangsmåde på din models [hardwareside](/da/hardware/). Hvis du ikke kan få adgang via netværket, kan du bruge USB, når USB-fejlretning og en USB-dataport er bekræftet for din model. Se [Klargør panelet](/da/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Tilføj panelet

Gå til **Indstillinger** → **Enheder & tjenester** → **Tilføj integration** i Home Assistant, og vælg **Panel Assistant**.

<a id="over-usb"></a>

### Via USB

Du kan konfigurere et nyt panel, før det kommer op på væggen. Hvis panelet er fast tilsluttet elnettet, skal du slå gruppeafbryderen fra, før du tager panelet ned fra væggen. Lad gruppeafbryderen være slået fra, mens panelet er tilsluttet en computer.

Brug en computer med Chrome, Edge eller en anden Chromium-baseret browser og et USB-datakabel. På en Sonoff NSPanel Pro 120P kan brug af USB slette panelets apps og indstillinger, så [prøv først via netværket](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).

Slut panelet til Wi-Fi i appen Indstillinger på panelet før eller efter installationen. Se [Installér via USB](/da/install/install-over-usb/) for at få hjælp.

Vælg **Installér via USB på denne computer** og derefter **Åbn USB-installationsprogrammet**. Behold den anbefalede version, og tryk på **Fortsæt**.

<div class="pa-steps" role="region" aria-label="Installation via USB, trin for trin" tabindex="0">
<figure>
<figcaption><span>1</span> Vælg Installér via USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Trinnet Konfigurér et panel i Home Assistant giver valget mellem Tilføj et panel på dit netværk og Installér via USB på denne computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Trinnet Konfigurér et panel i Home Assistant giver valget mellem Tilføj et panel på dit netværk og Installér via USB på denne computer">
</figure>
<figure>
<figcaption><span>2</span> Tilslut panelet, tryk på Find mit panel, og vælg panelet på listen i browseren</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-installationsprogrammet beder dig om at tilslutte panelet og trykke på Find mit panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-installationsprogrammet beder dig om at tilslutte panelet og trykke på Find mit panel">
</figure>
<figure>
<figcaption><span>3</span> Tillad fejlretning på panelet, hvis du bliver spurgt</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installationsprogrammet venter på, at du trykker på Tillad på panelets skærm">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installationsprogrammet venter på, at du trykker på Tillad på panelets skærm">
</figure>
<figure>
<figcaption><span>4</span> Tryk på Installér</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installationsprogrammet er klar med én knap, Installér">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installationsprogrammet er klar med én knap, Installér">
</figure>
<figure>
<figcaption><span>5</span> Færdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installationsprogrammet bekræfter installationen og åbner panelets opsætning">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installationsprogrammet bekræfter installationen og åbner panelets opsætning">
</figure>
</div>

<a id="on-your-network"></a>

### På dit netværk

Brug denne metode, hvis panelet allerede hænger på væggen. Slut det til dit netværk i appen Indstillinger på panelet. Find panelets adresse dér, hvis den vises, eller på routerens liste over tilsluttede enheder.

<div class="pa-steps" role="region" aria-label="Sådan tilføjer du et panel på dit netværk, trin for trin" tabindex="0">
<figure>
<figcaption><span>1</span> Vælg Tilføj et panel på dit netværk</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Trinnet Konfigurér et panel i Home Assistant giver valget mellem Tilføj et panel på dit netværk og Installér via USB på denne computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Trinnet Konfigurér et panel i Home Assistant giver valget mellem Tilføj et panel på dit netværk og Installér via USB på denne computer">
</figure>
<figure>
<figcaption><span>2</span> Indtast panelets adresse</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Trinnet Tilføj et panel med panelets IP-adresse udfyldt">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Trinnet Tilføj et panel med panelets IP-adresse udfyldt">
</figure>
<figure>
<figcaption><span>3</span> Vælg en version, hvis du bliver bedt om det</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Trinnet Vælg en version med den anbefalede udgivelse øverst på listen">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Trinnet Vælg en version med den anbefalede udgivelse øverst på listen">
</figure>
<figure>
<figcaption><span>4</span> Tillad fejlretning, hvis du bliver spurgt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant venter på, at du markerer Tillad altid fra denne computer og trykker på Tillad på panelet. Derefter fortsætter forløbet automatisk">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant venter på, at du markerer Tillad altid fra denne computer og trykker på Tillad på panelet. Derefter fortsætter forløbet automatisk">
</figure>
</div>

Hvis panelet spørger, om fejlretning skal tillades, skal du markere **Tillad altid fra denne computer** og trykke på **Tillad**. Bekræft derefter installationen.

<a id="4-finish-the-setup-wizard"></a>

## 4. Gør opsætningen færdig i guiden

Efter installation via netværket kan du gøre opsætningen færdig på panelet eller åbne det link til opsætningen, som Home Assistant viser. Åbn linket i en browser på samme netværk som panelet. Beder Home Assistant dig om at kontrollere igen, skal du gøre opsætningen færdig og derefter vælge **Indsend** i Home Assistant.

Efter installation via USB følger du anvisningerne i installationsvinduet.

Panelet bruger den Home Assistant-konto, du logger ind med. Hvis du allerede er logget ind med din egen konto i browseren, kan panelet derfor komme til at bruge den. Hvis panelet skal bruge sin egen konto, skal du logge ind med den i stedet.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Panelets opsætningsguide, trin for trin" tabindex="0">
<figure>
<figcaption><span>1</span> Giv panelet et navn</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Trinnet Giv panelet et navn med felterne Panel-id og Visningsnavn samt eksempler på entitets-id’er">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Trinnet Giv panelet et navn med felterne Panel-id og Visningsnavn samt eksempler på entitets-id’er">
</figure>
<figure>
<figcaption><span>2</span> Log ind i Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Guiden lader dig logge ind i denne browser eller på panelet med den Home Assistant-konto, panelet skal bruge">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Guiden lader dig logge ind i denne browser eller på panelet med den Home Assistant-konto, panelet skal bruge">
</figure>
<figure>
<figcaption><span>3</span> Vælg betjeningspanel og område</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Guiden med et betjeningspanel og et Home Assistant-område valgt til panelet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Guiden med et betjeningspanel og et Home Assistant-område valgt til panelet">
</figure>
<figure>
<figcaption><span>4</span> Slå entitetsfilteret til, hvis guiden beder om det</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Guiden anbefaler entitetsfilteret til panelet og viser antallet af entiteter i Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Guiden anbefaler entitetsfilteret til panelet og viser antallet af entiteter i Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Alt er klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Guiden bekræfter, at panelet er konfigureret, og viser betjeningspanelet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Guiden bekræfter, at panelet er konfigureret, og viser betjeningspanelet">
</figure>
</div>

Hvis guiden advarer om panelets browsermotor, skal du følge [WebView-vejledningen](/da/hardware/guides/update-the-webview/). Opsætningen kan godt blive færdig, selv om browsermotoren er for gammel til at vise dit betjeningspanel.
