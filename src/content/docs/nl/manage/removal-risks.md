---
title: Voordat je ha-paneld verwijdert
description: Wat er gebeurt als je ha-paneld verwijdert, bij welke panelen en firmware je daarna mogelijk niet meer bij de Android-instellingen kunt en wat je eerst moet controleren.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Werkt het paneel helemaal niet meer? Voor deze verwijderprocedure heb je een werkend paneel nodig. Zie [Een defect paneel vervangen](/nl/manage/replace-a-panel/) voordat je de vermelding verwijdert.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Je paneel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Op sommige panelen kun je na het verwijderen vanaf het startscherm niet meer bij de Android-instellingen of de instellingen voor netwerkfoutopsporing. Mogelijk heb je dan voor een nieuwe installatie een herstelmethode nodig, bijvoorbeeld een account van de fabrikant of een via USB aangesloten computer.
:::

1. Lees het gedeelte over jouw paneel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) of [andere panelen](#other-panels).
2. [Download een back-up](/nl/manage/install-safety/#backed-up-before-app-updates). Als je ha-paneld verwijdert, worden de instellingen van de app op het paneel gewist.
3. Open in Home Assistant **Instellingen → Apparaten & diensten → Panel Assistant** en kies **Configureer** bij het paneel. Kies **Van dit paneel verwijderen** (**ha-paneld van dit paneel verwijderen** in 0.9).
4. Lees de waarschuwing en verstuur daarna het formulier.

Als het verwijderen slaagt, verdwijnt het paneel ook uit Home Assistant. Wil je ook Panel Assistant verwijderen? Zie [De integratie verwijderen](#removing-the-integration).

Start het paneel na het verwijderen niet opnieuw op zolang je foutopsporing nog nodig hebt, bijvoorbeeld om ha-paneld opnieuw te installeren. De firmware van het paneel kan foutopsporing uitschakelen.

Op de apparaatpagina van het paneel staat ook een knop **Van dit paneel verwijderen**. Er verandert niets totdat je onder **Instellingen → Systeem → Reparaties** [de reparatie bevestigt](/nl/home-assistant/repairs/#panel-assistant-van-panel-halen).

In 1.0.7 heet de reparatie **Panel Assistant van &lt;panel&gt; verwijderen**. In de voorlopige versie 1.1 heet die **Bevestig het verwijderen van Panel Assistant van &lt;panel&gt;**.

Als je de vermelding van het paneel in Home Assistant verwijdert, blijft ha-paneld geïnstalleerd. Gebruik de hierboven beschreven verwijderoptie om de app te verwijderen voordat je de vermelding verwijdert.

Als je de vermelding al hebt verwijderd, voeg je het paneel opnieuw toe in Home Assistant en gebruik je daarna de hierboven beschreven verwijderoptie.

<a id="find-your-firmware-version"></a>

## Je firmwareversie opzoeken

Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant, open **Dashboard** en zoek naar _Firmware_. Gebruik op een Sonoff dat nummer, bijvoorbeeld 4.0.12, en niet _Productversie_.

Op een Shelly Wall Display geeft _Firmware_ vanaf paneelapp 1.1.0-rc2 het versienummer van Shelly aan. In oudere versies is dat niet zo. Open op een X2i in de eigen app Instellingen van Shelly **Instellingen → Algemeen → Over het apparaat** en kijk bij **FW-versie**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Vanaf het eWeLink-startscherm kun je de Android-instellingen niet openen. Wat je moet doen, hangt af van de [firmwareversie](/nl/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 en later**

1. Open F-Droid vanuit het paneelmenu en installeer een app-launcher. Dat is een app die de andere apps op het paneel weergeeft.
2. Open de launcher vanuit hetzelfde menu en controleer of je daarmee de Android-instellingen kunt openen. Lukt dat niet, probeer dan een andere launcher voordat je ha-paneld verwijdert.

**Firmware ouder dan 4.0.0**

Er is geen appwinkel en je kunt de Android-instellingen niet openen vanaf het paneel.

- **Gekoppeld aan eWeLink:** werk het paneel vóór het verwijderen in eWeLink bij naar 4.0.0 of later en volg daarna de stappen hierboven. Heb je ha-paneld verwijderd zonder de firmware bij te werken, schakel foutopsporing dan weer in via de eWeLink-app op je telefoon. Tik in de apparaatinstellingen van het paneel op _Apparaat-ID_ tot _Ontwikkelaarsmodus_ verschijnt en schakel daar ADB in.
- **Niet gekoppeld of _Ontwikkelaarsmodus_ verschijnt nooit:** je kunt alleen nog in de herstelmodus opstarten met een via USB aangesloten computer. **Hierdoor worden de apps en instellingen van het paneel gewist.** Ook wordt de firmware van de herstelpartitie teruggezet. Dit is vaak een oudere versie.

Een paneel later aan een account koppelen lukt mogelijk niet. Zie [adb- en roottoegang verkrijgen](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) voor de herstelstappen.

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Vanaf het Shelly-startscherm kun je de Android-instellingen niet openen.

- **X2i:** bij oudere firmware kon je de ontwikkelaarsopties ontgrendelen via de app Instellingen van Shelly. Een eigenaar meldt dat dit op 2.8.4 niet meer werkt. Zie [Ontwikkelaarsmodus ontgrendelen](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Andere Wall Display-modellen:** voor deze modellen is zo’n methode niet bevestigd. Ga ervan uit dat je de verwijdering niet ongedaan kunt maken, tenzij je weet hoe je foutopsporing weer inschakelt.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Tik in de app Instellingen van het paneel zeven keer op het versienummer om de ontwikkelaarsopties te openen. USB-foutopsporing werkt via de diagnoseapp. Zie [adb- en roottoegang verkrijgen](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Als netwerkfoutopsporing was uitgeschakeld, is die USB-stap opnieuw nodig.

</div>

<a id="other-panels"></a>

## Andere panelen

<div class="removal-make" data-make="other">

Controleer voordat je ha-paneld verwijdert hoe je foutopsporing weer inschakelt. Als je daarvoor de Android-instellingen nodig hebt, controleer dan of je die kunt openen vanaf het eigen startscherm van het paneel of vanuit een andere launcher.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## De Android-instellingen openen vanuit ha-paneld

Zolang ha-paneld geïnstalleerd is, kun je daarmee de Android-instellingen openen, ook als dat vanaf het startscherm van de fabrikant niet lukt. Zodra je ha-paneld verwijdert, kan dat niet meer.

1. Veeg vanaf de onderrand omhoog om de navigatiebalk van ha-paneld te tonen als die verborgen is.
2. Zie je geen balk of geen knop **Launcher**, open dan **Configureren** op de eigen pagina van ha-paneld. Stel **Navigatiebalkmodus** in op **Altijd aan**.
3. Tik op **Launcher**, de knop met de Android-robot.
4. Tik op **Instellingen**. Als er een andere launcher is geopend, zoek dan daar naar Instellingen.

Als het startscherm van de fabrikant verschijnt, zet je **Launcher-app** onder **Configureren** terug op de automatische keuze.

Als het dashboard vanzelf terugkomt, open je de geavanceerde instellingen onder **Configureren**. Schakel **Android vergrendelen op het dashboard** uit (**Kioskvergrendeling** vóór 0.9.6).

Op een Shelly Wall Display heb je hiervoor ha-paneld 0.9.9 of later nodig. Dit is alleen op een X2i getest.

Als je de Android-instellingen zo niet kunt openen, verwijder ha-paneld dan niet handmatig.

<a id="what-removal-does"></a>

## Wat er gebeurt bij het verwijderen

1. Panel Assistant probeert de eigen launcher van het paneel te herstellen en de apps van de fabrikant die het heeft uitgeschakeld weer in te schakelen.
2. Als een andere launcher het startscherm nog niet heeft overgenomen, stopt Panel Assistant voordat het de app verwijdert. Sommige apps of instellingen van de fabrikant kunnen dan al zijn gewijzigd.
3. Panel Assistant probeert de instellingen van de fabrikant en de weergave-instellingen te herstellen die het tijdens de installatie heeft gewijzigd. Lukt dat niet, dan kan het ha-paneld alsnog verwijderen.
4. Panel Assistant controleert het startscherm opnieuw en verwijdert daarna ha-paneld.

Vanaf 1.1.0-rc2 wordt bij het verwijderen ook een update van de browserengine ongedaan gemaakt als die met paneelapp 1.1.0-rc2 of later is geïnstalleerd. Andere updates blijven op het paneel staan. De eigen firmware van het paneel kan netwerkfoutopsporing later uitschakelen, ook na een herstart.

Stopt de verwijdering halverwege, volg dan de aanwijzingen in de foutmelding voordat je het opnieuw probeert.

<a id="reinstalling-this-panel"></a>

## Dit paneel opnieuw installeren

1. Schakel foutopsporing weer in. Zie het gedeelte over jouw paneel hierboven en [Een paneel voorbereiden](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Volg de stappen in [Een paneel toevoegen](/nl/install/installing-ha-paneld/).
3. [Herstel je instellingen](/nl/manage/install-safety/#backed-up-before-app-updates) vanuit de back-up die je hebt gedownload.

Panel Assistant 1.0 wist zijn back-ups zodra je het paneel verwijdert. Panel Assistant 1.1 bewaart de back-ups van een verwijderd paneel nog 30 dagen.

In 1.1 kan een beheerder een back-up herstellen nadat je het paneel opnieuw hebt toegevoegd. Open in de zijbalk van Panel Assistant **Alle panelen**, **Back-ups**, **Herstellen vanaf een ander paneel**.

<a id="removing-the-integration"></a>

## De integratie verwijderen

1. Verwijder eerst ha-paneld van alle panelen. Als je de integratie verwijdert, blijft de app op de panelen staan.
2. Open in Panel Assistant 1.1 **Back-ups** in de zijbalk van Panel Assistant en verwijder de back-ups die je niet wilt bewaren. Als er geen panelen meer zijn, verdwijnt dit item na een herstart uit de zijbalk.
3. Open in Home Assistant 2026.11 of hoger Panel Assistant onder **Instellingen**, **Marketplace** en kies **De-installeren** in het menu met de drie puntjes. Open in oudere versies Panel Assistant in HACS en kies **Verwijderen** in dat menu.
4. Start Home Assistant opnieuw.

Sommige instellingenbestanden en de back-ups die je hebt bewaard, blijven in de configuratiemap van Home Assistant staan. Je kunt de gebruiker **Panel Assistant** verwijderen die versie 1.1 mogelijk heeft aangemaakt.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Onbekend paneel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Zie hieronder het gedeelte voor jouw paneel.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'In het menu van deze firmware staat F-Droid. Installeer daaruit een app-launcher en controleer of je daarmee de Android-instellingen kunt openen voordat je ha-paneld verwijdert.'
          : 'Met deze firmware kun je de Android-instellingen niet openen vanaf het paneel. Om foutopsporing weer in te schakelen, heb je de eWeLink-app op je telefoon nodig en moet het paneel al aan een account gekoppeld zijn. Je kunt ook met een computer in de herstelmodus opstarten. Daarbij wordt het paneel gewist. Is het paneel gekoppeld, werk het dan eerst bij naar 4.0.0 of later.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
