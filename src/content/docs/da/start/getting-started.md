---
title: Kom i gang
description: Fra et tomt Android-vægpanel til dit betjeningspanel i Home Assistant på få minutter. Home Assistant guider dig gennem alle trin.
---

Har du før sat et vægpanel eller en kiosk op, husker du sikkert, hvordan det foregik. Du installerede apps uden om appbutikken, ledte efter en browsermotor, der kunne vise et betjeningspanel, gættede dig frem til indstillingerne og frygtede altid den næste genstart. Med Panel Assistant får du dig en positiv overraskelse. Du kan være færdig på få minutter, og selv med panelet på væggen slipper du for at rejse dig. Okay, måske én gang ;-)

Den første time er den sværeste med et nyt panel. Panel Assistant klarer den for dig fra Home Assistant. Er panelet allerede på netværket, giver du integrationen adressen, så klarer den resten. Er panelet stadig i æsken, kan du slutte det til din bærbare med et USB-kabel og installere direkte fra browseren, før du monterer det på væggen. Beder panelet om tilladelse til fejlretning, skal du godkende på dets skærm og følge installationen til ende.

## 1. Installér integrationen

I Home Assistant **2026.11 eller nyere** installerer du Panel Assistant under **Indstillinger** → **Marketplace**. På de understøttede ældre versioner, **2026.8.3 til og med 2026.10**, installerer du integrationen via HACS og genstarter Home Assistant. Marketplace kan muligvis lade dig konfigurere integrationen med det samme. Bliver du bedt om at genstarte, skal du gøre det først. Det er det eneste, du selv skal installere. Se [Installér integrationen](/da/home-assistant/custom-integration/) for begge fremgangsmåder og oplysninger om opdateringer.

## 2. Slå fejlretning til på panelet

Åbn udviklerindstillingerne på panelet. På de fleste paneler åbner du **Indstillinger** og derefter **Om** og trykker syv gange på **Buildnummer**. Slå så **USB-fejlretning** til, hvis du bruger et kabel, eller **ADB via netværk på TCP-port 5555**, hvis du installerer via netværket. Ikke alle paneler har en indstilling til ADB via netværk. [Hardwaresiderne](/da/hardware/) viser de kendte fremgangsmåder og angiver, hvor den indledende adgang ikke er bekræftet. Hvis du ikke kan få adgang via netværket, kan du bruge USB, når USB-fejlretning og en USB-dataport er bekræftet for din model. Se [Klargør panelet](/da/install/prepare-a-panel/) for flere oplysninger.

## 3. Tilføj panelet

Gå til **Indstillinger** → **Enheder & tjenester** → **Tilføj integration** i Home Assistant, og vælg **Panel Assistant**. Vælg derefter, hvordan panelet er tilsluttet.

### Tilsluttet din computer

Et helt nyt panel kan konfigureres, før det kommer op på væggen. Slut panelet til din computer med et USB-kabel, og installér direkte fra browseren. Du skal bruge Chrome eller Edge. Vælg **Installér via USB på denne computer** og derefter **Åbn USB-installationsprogrammet**. Behold den anbefalede version, og tryk på **Fortsæt**. Installationsprogrammet åbner i et nyt vindue. Panelet skal stadig have Wi-Fi for at fuldføre opsætningen. Slut det til dit netværk i panelets egen app Indstillinger før eller efter installationen.

<div class="pa-steps" role="region" aria-label="Installation via USB, trin for trin" tabindex="0">
<figure>
<figcaption><span>1</span> Vælg Installér via USB på denne computer</figcaption>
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
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-installationsprogrammet venter på, at du trykker på Allow (Tillad) på panelets skærm">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-installationsprogrammet venter på, at du trykker på Allow (Tillad) på panelets skærm">
</figure>
<figure>
<figcaption><span>4</span> Tryk på Installér</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-installationsprogrammet er klar med én knap, Installér">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-installationsprogrammet er klar med én knap, Installér">
</figure>
<figure>
<figcaption><span>5</span> Følg installationen</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Statuslinjen i USB-installationsprogrammet, mens appen installeres">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Statuslinjen i USB-installationsprogrammet, mens appen installeres">
</figure>
<figure>
<figcaption><span>6</span> Færdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-installationsprogrammet bekræfter installationen og åbner panelets opsætning">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-installationsprogrammet bekræfter installationen og åbner panelets opsætning">
</figure>
</div>

### På dit netværk

Hvis panelet allerede hænger på væggen, skal Home Assistant blot bruge dets adresse.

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
<figcaption><span>3</span> Vælg en version, hvis der vises flere</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Trinnet Vælg en version med den anbefalede udgivelse øverst på listen">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Trinnet Vælg en version med den anbefalede udgivelse øverst på listen">
</figure>
<figure>
<figcaption><span>4</span> Tillad fejlretning på panelet, hvis du bliver spurgt</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant venter på, at du markerer Always allow from this computer (Tillad altid fra denne computer) og trykker på Allow (Tillad) på panelet. Derefter fortsætter forløbet automatisk">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant venter på, at du markerer Always allow from this computer (Tillad altid fra denne computer) og trykker på Allow (Tillad) på panelet. Derefter fortsætter forløbet automatisk">
</figure>
</div>

Hvis panelet spørger, om fejlretning skal tillades, skal du markere **Always allow from this computer** (Tillad altid fra denne computer) og trykke på **Allow** (Tillad) på panelet. Home Assistant fortsætter af sig selv. Bekræft derefter installationen.

Begge installationsprogrammer kontrollerer, hvad der allerede ligger på panelet. Ved en ny installation installerer programmet den valgte udgivelse, starter appen og kontrollerer, at den svarer. Installationsprogrammet til netværk kan tilslutte et panel, hvor appen allerede kører, uden at installere den igen. Når appen genkender modellen, kan den indlæse en passende hardwareprofil. Se [Tilføj et panel](/da/install/installing-ha-paneld/).

## 4. Gør opsætningen færdig i panelets guide

Skal panelet stadig konfigureres, kan du gøre det færdigt på panelets egen skærm eller åbne opsætningssiden i en browser på samme netværk som panelet. Efter installation via netværket viser Home Assistant et link til opsætningen og fortsætter normalt, når panelet melder, at opsætningen er færdig. Beder Home Assistant dig om at kontrollere igen, skal du vælge **Indsend** (**Send** i nogle ældre versioner) dér, når du er færdig. Efter installation via USB følger du opsætningsanvisningerne i installationsvinduet.

Guiden beder dig give panelet et navn, logger panelet ind i Home Assistant og spørger, hvilket betjeningspanel der skal vises, og hvilket område panelet er i. Panelet bruger den Home Assistant-konto, du logger ind med. Hvis du allerede er logget ind med din egen konto i browseren, kan panelet derfor komme til at bruge den. Hvis panelet skal bruge sin egen konto, skal du logge ind med den. Når entitetsfilteret er slået til, indlæser panelet kun de entiteter, betjeningspanelet bruger. Det er med til at holde det hurtigt. Se [Forbind et panel](/da/home-assistant/connect-a-panel/).

Opsætningen kan godt blive færdig, selv om panelets browsermotor er for gammel til at vise et aktuelt Home Assistant-betjeningspanel med den indbyggede visningsmotor. Guiden advarer dig, hvis det kræver handling. Følg [WebView-vejledningen](/da/hardware/guides/update-the-webview/), før du regner med, at betjeningspanelet virker. En gennemført opsætning er i sig selv ingen bekræftelse på, at betjeningspanelet kan indlæses.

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
<figcaption><span>5</span> Næsten færdig</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="Guiden venter, mens panelet samler de filtrerede entiteter og indlæser betjeningspanelet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="Guiden venter, mens panelet samler de filtrerede entiteter og indlæser betjeningspanelet">
</figure>
<figure>
<figcaption><span>6</span> Alt er klart</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Guiden bekræfter, at panelet er konfigureret, og viser betjeningspanelet">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Guiden bekræfter, at panelet er konfigureret, og viser betjeningspanelet">
</figure>
</div>

## Det skal du bruge

- Home Assistant 2026.8.3 eller nyere. Brug det indbyggede Marketplace fra 2026.11, eller brug HACS på understøttede ældre versioner.
- Et ARM-vægpanel med Android 8.0 eller nyere og adgang til fejlretning. [Panelvejledningen](/da/install/supported-panels/) viser firmwarekravene og den tilgængelige dokumentation for hver model.
- Til installation via USB skal du bruge en Chromium-baseret browser som Chrome eller Edge.

## Her finder du flere oplysninger

Under **Hold panelerne kørende** finder du en gennemgang af hver funktion i panelappen. Opslagsværket dokumenterer [API’et](/da/reference/api/), [hardwareprofilerne](/da/reference/profiles/) og [sikkerhedsmodellen](/da/reference/security/), og [hardwaresiderne](/da/hardware/) beskriver hvert understøttet panel.
