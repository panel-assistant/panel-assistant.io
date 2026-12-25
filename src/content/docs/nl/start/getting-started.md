---
title: Aan de slag
description: Van een leeg Android-wandpaneel naar je Home Assistant-dashboard in een paar minuten. Home Assistant begeleidt je bij elke stap.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Je hebt Home Assistant 2026.8.3 of nieuwer nodig en een ARM-wandpaneel met Android 8.0 of nieuwer en toegang tot foutopsporing. Zoek eerst je model op in de [panelengids](/nl/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Installeer de integratie

- **2026.11 of nieuwer:** ga naar **Instellingen**, open **Marketplace** en installeer Panel Assistant. Start opnieuw op als daarom wordt gevraagd.
- **2026.8.3 tot en met 2026.10:** [installeer Panel Assistant via HACS](/nl/home-assistant/custom-integration/) en herstart daarna Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Schakel foutopsporing in

1. Open op de meeste panelen **Instellingen**, dan **Over**, en tik zeven keer op **Buildnummer**.
2. Open **Ontwikkelaarsopties** in **Instellingen**.
3. Schakel voor USB **USB-foutopsporing** in. Schakel voor een netwerkinstallatie in plaats daarvan **netwerk-ADB op TCP-poort 5555** in.
4. Open op een nieuwe Sonoff NSPanel Pro vóór de installatie minstens één keer de ingebouwde eWeLink-app op het paneel.

Niet elk paneel heeft een schakelaar voor netwerk-ADB. Kijk daarom op de [hardwarepagina](/nl/hardware/) van je model welke andere mogelijkheden er zijn. Is netwerktoegang niet beschikbaar? Gebruik dan USB zodra je hebt gecontroleerd dat je model USB-foutopsporing ondersteunt en een USB-datapoort heeft. Zie [Het paneel voorbereiden](/nl/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Voeg het paneel toe

Ga in Home Assistant naar **Instellingen**, **Apparaten en diensten**, **Integratie toevoegen** en kies **Panel Assistant**.

<a id="over-usb"></a>

### Via USB

Je kunt een nieuw paneel al instellen voordat je het aan de muur hangt. Is het paneel rechtstreeks op het lichtnet aangesloten, schakel dan de groep uit voordat je het van de muur haalt. Laat de groep uitgeschakeld zolang het paneel op een computer is aangesloten.

Gebruik een computer met Chrome, Edge of een andere op Chromium gebaseerde browser en een USB-datakabel. Op een Sonoff NSPanel Pro 120P kan een installatie via USB de apps en instellingen van het paneel wissen. [Probeer het daarom eerst via het netwerk](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access).

Verbind het paneel vóór of na de installatie met wifi via de app Instellingen op het paneel. Zie [Installeren via USB](/nl/install/install-over-usb/) voor hulp.

Kies **Installeer via USB op deze computer** en daarna **Open het USB-installatieprogramma**. Houd de aanbevolen versie aan en druk op **Doorgaan**.

<div class="pa-steps" role="region" aria-label="Stap voor stap installeren via USB" tabindex="0">
<figure>
<figcaption><span>1</span> Kies ‘Installeer via USB’</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="De stap ‘Een paneel instellen’ in Home Assistant, met de opties ‘Voeg een paneel op je netwerk toe’ en ‘Installeer via USB op deze computer’">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="De stap ‘Een paneel instellen’ in Home Assistant, met de opties ‘Voeg een paneel op je netwerk toe’ en ‘Installeer via USB op deze computer’">
</figure>
<figure>
<figcaption><span>2</span> Sluit het paneel aan, druk op Mijn paneel zoeken en kies het paneel in de lijst van je browser</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Het USB-installatieprogramma vraagt je het paneel aan te sluiten en op Mijn paneel zoeken te drukken">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Het USB-installatieprogramma vraagt je het paneel aan te sluiten en op Mijn paneel zoeken te drukken">
</figure>
<figure>
<figcaption><span>3</span> Sta foutopsporing op het paneel toe als daarom wordt gevraagd</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Het USB-installatieprogramma wacht terwijl je op het scherm van het paneel op Toestaan tikt">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Het USB-installatieprogramma wacht terwijl je op het scherm van het paneel op Toestaan tikt">
</figure>
<figure>
<figcaption><span>4</span> Druk op Installeren</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Het USB-installatieprogramma, klaar om te installeren, met één knop Installeren">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Het USB-installatieprogramma, klaar om te installeren, met één knop Installeren">
</figure>
<figure>
<figcaption><span>5</span> Klaar</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Het USB-installatieprogramma bevestigt de installatie en opent de installatiewizard van het paneel">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Het USB-installatieprogramma bevestigt de installatie en opent de installatiewizard van het paneel">
</figure>
</div>

<a id="on-your-network"></a>

### Op je netwerk

Gebruik deze optie als het paneel al aan de muur hangt. Verbind het met je netwerk via de app Instellingen op het paneel. Zoek daar het adres van het paneel op als het wordt weergegeven, of kijk in de lijst met verbonden apparaten op je router.

<div class="pa-steps" role="region" aria-label="Stap voor stap een paneel op je netwerk toevoegen" tabindex="0">
<figure>
<figcaption><span>1</span> Kies ‘Voeg een paneel op je netwerk toe’</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="De stap ‘Een paneel instellen’ in Home Assistant, met de opties ‘Voeg een paneel op je netwerk toe’ en ‘Installeer via USB op deze computer’">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="De stap ‘Een paneel instellen’ in Home Assistant, met de opties ‘Voeg een paneel op je netwerk toe’ en ‘Installeer via USB op deze computer’">
</figure>
<figure>
<figcaption><span>2</span> Geef het adres van het paneel op</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="De stap ‘Een paneel toevoegen’, met het IP-adres van het paneel ingevuld">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="De stap ‘Een paneel toevoegen’, met het IP-adres van het paneel ingevuld">
</figure>
<figure>
<figcaption><span>3</span> Kies een versie als daarom wordt gevraagd</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="De stap ‘Kies een versie’, met de aanbevolen versie bovenaan de lijst">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="De stap ‘Kies een versie’, met de aanbevolen versie bovenaan de lijst">
</figure>
<figure>
<figcaption><span>4</span> Sta foutopsporing toe als daarom wordt gevraagd</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant wacht totdat je op het paneel Altijd toestaan vanaf deze computer aanvinkt en op Toestaan tikt. Daarna gaat Home Assistant automatisch verder">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant wacht totdat je op het paneel Altijd toestaan vanaf deze computer aanvinkt en op Toestaan tikt. Daarna gaat Home Assistant automatisch verder">
</figure>
</div>

Als het paneel vraagt of je foutopsporing wilt toestaan, vink dan **Altijd toestaan vanaf deze computer** aan en tik op **Toestaan**. Bevestig daarna de installatie.

<a id="4-finish-the-setup-wizard"></a>

## 4. Rond de installatiewizard af

Rond na een netwerkinstallatie de configuratie af op het paneel of open de configuratielink die Home Assistant aanbiedt. Open de link in een browser op hetzelfde netwerk als het paneel. Als Home Assistant je vraagt opnieuw te controleren, rond dan eerst de configuratie af en kies daarna in Home Assistant **Verzenden**.

Volg na een USB-installatie de aanwijzingen in het installatievenster.

Het paneel maakt verbinding met het Home Assistant-account waarmee je je aanmeldt. Als je in je browser met je eigen account bent aangemeld, kan het paneel ook dat account gebruiken. Wil je het paneel een eigen account geven, meld je dan met dat account aan.

<div class="pa-steps pa-steps--panel" role="region" aria-label="De installatiewizard voor het paneel, stap voor stap" tabindex="0">
<figure>
<figcaption><span>1</span> Geef het paneel een naam</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="De stap ‘Geef dit paneel een naam’, met velden voor paneel-ID en weergavenaam en voorbeelden van entiteits-ID’s">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="De stap ‘Geef dit paneel een naam’, met velden voor paneel-ID en weergavenaam en voorbeelden van entiteits-ID’s">
</figure>
<figure>
<figcaption><span>2</span> Meld je aan bij Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="In de wizard kun je je via deze browser of op het paneel aanmelden met het Home Assistant-account waarmee het paneel verbinding moet maken">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="In de wizard kun je je via deze browser of op het paneel aanmelden met het Home Assistant-account waarmee het paneel verbinding moet maken">
</figure>
<figure>
<figcaption><span>3</span> Kies het dashboard en de ruimte</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="De wizard met een dashboard en een Home Assistant-ruimte geselecteerd voor het paneel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="De wizard met een dashboard en een Home Assistant-ruimte geselecteerd voor het paneel">
</figure>
<figure>
<figcaption><span>4</span> Schakel het entiteitsfilter in als daarom wordt gevraagd</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="De wizard die het entiteitsfilter aanbeveelt voor dit paneel, met het aantal entiteiten in Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="De wizard die het entiteitsfilter aanbeveelt voor dit paneel, met het aantal entiteiten in Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Alles klaar</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="De wizard die bevestigt dat het paneel is ingesteld en het dashboard weergeeft">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="De wizard die bevestigt dat het paneel is ingesteld en het dashboard weergeeft">
</figure>
</div>

Als de wizard waarschuwt voor de browser-engine van het paneel, volg dan de [WebView-handleiding](/nl/hardware/guides/update-the-webview/). Je kunt de configuratie afronden, ook als de browser-engine te oud is om je dashboard weer te geven.
