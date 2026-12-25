---
title: Voordat je ha-paneld verwijdert
description: Wat ha-paneld verwijderen doet, welke panelen en firmware mogelijk geen weg terug naar Android-instellingen overhouden en wat je eerst moet controleren.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Je paneel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Open in Home Assistant het menu **Configureer** (**Configureren** in Home Assistant 2026.8.3) van het paneel om ha-paneld te verwijderen. Kies **Van dit paneel verwijderen** en lees de waarschuwing voordat je het formulier verstuurt. In Panel Assistant 0.9 heet deze optie **ha-paneld van dit paneel halen**. Op sommige panelen kun je na het verwijderen via het startscherm niet meer bij de Android-instellingen of de foutopsporing via het netwerk. Mogelijk moet je de herstelprocedure van de fabrikant volgen voordat je Panel Assistant opnieuw kunt installeren, bijvoorbeeld door je aan te melden bij een account van de fabrikant of via USB een computer aan te sluiten.

Als het verwijderen slaagt, verdwijnt het paneel ook uit Home Assistant. Op de apparaatpagina van het paneel staat eveneens een knop **Van dit paneel verwijderen**. Die maakt onder **Instellingen → Systeem → Reparaties** een openstaand verwijderingsverzoek aan en laat het paneel zoals het is. In Panel Assistant 1.0.7 heet de reparatie **Panel Assistant van &lt;panel&gt; halen**. In de voorlopige versie 1.1 heet die **Bevestig het verwijderen van Panel Assistant van &lt;panel&gt;**. Kies in het reparatiemenu **Panel Assistant behouden** om het verzoek in te trekken. Wil je doorgaan, kies dan **Panel Assistant verwijderen**, lees de waarschuwing en kies **Verzend** (**Verzenden** in Home Assistant 2026.8.3). Als de reparatie je vraagt Home Assistant op het paneel toe te staan, volg dan de aanwijzingen en bevestig de verwijdering opnieuw wanneer het bevestigingsformulier terugkomt.

Als je de vermelding van het paneel in Home Assistant verwijdert, blijft ha-paneld geïnstalleerd. Gebruik de hierboven beschreven verwijderoptie om de app te verwijderen voordat je de vermelding verwijdert.

Als je de vermelding al hebt verwijderd, voeg je het paneel opnieuw toe in Home Assistant en gebruik je daarna de hierboven beschreven verwijderoptie.

Lees het gedeelte over jouw paneel voordat je bevestigt.

## Wat verwijderen doet

1. Panel Assistant probeert het startscherm terug te geven aan de eigen launcher van het paneel en de uitgeschakelde apps van de fabrikant weer in te schakelen.
2. Vóór het verwijderen controleert Panel Assistant of een andere launcher het startscherm beheert. Als de overdracht mislukt, stopt Panel Assistant vóór het verwijderen van de app. Sommige apps of instellingen van de fabrikant kunnen dan al zijn gewijzigd.
3. Panel Assistant probeert de instellingen van de fabrikant en de weergave-instellingen te herstellen die het bij de installatie heeft toegepast. Lukt het herstel niet, dan schrijft Panel Assistant een waarschuwing naar het logboek en kan het ha-paneld alsnog verwijderen. Direct vóór het verwijderen controleert Panel Assistant opnieuw of een andere launcher het startscherm beheert. Het verwijderen van ha-paneld wist de instellingen van de app op het paneel.
4. Bij een geslaagde verwijdering wordt ook de vermelding van het paneel in Home Assistant verwijderd.

Panel Assistant laat netwerkfoutopsporing en eventuele updates van de browserengine ongemoeid. De firmware van het paneel kan foutopsporing later wel uitschakelen. Wil je ook Panel Assistant uit Home Assistant verwijderen? Zie [De integratie verwijderen](#de-integratie-verwijderen).

Stopt de verwijdering halverwege, volg dan eerst de aanwijzingen in de foutmelding. Bij de volgende poging controleert Panel Assistant de huidige toestand van het paneel.

## Dit paneel opnieuw installeren

Zorg eerst dat foutopsporing weer beschikbaar is met behulp van het onderstaande gedeelte voor jouw paneel en [Een paneel voorbereiden](/nl/install/prepare-a-panel/#1-ontwikkelaarsopties-en-foutopsporing-staan-aan). Volg daarna [Een paneel toevoegen](/nl/install/installing-ha-paneld/) om Panel Assistant opnieuw te installeren. Als je de app verwijdert, worden de instellingen gewist. Opnieuw installeren herstelt ze niet automatisch. [Download zelf een back-up](/nl/manage/install-safety/#backed-up-before-app-updates) voordat je de app verwijdert.

Panel Assistant 1.1 bewaart de bestaande back-ups van het paneel ook nog 30 dagen nadat je het paneel hebt verwijderd. Zodra je het paneel opnieuw hebt toegevoegd, kan een beheerder in de zijbalk van Panel Assistant **Alle panelen** → **Back-ups** openen en onder **Herstellen vanuit de back-up van een ander paneel** een back-up kiezen. Panel Assistant 1.0 wist zijn back-ups zodra je het paneel verwijdert.

## Waarom een paneel kan vastlopen

Als blijvende netwerk-ADB is ingeschakeld en wordt ondersteund, kan ha-paneld die na een herstart herstellen. Na verwijdering ontbreekt die ondersteuning en kan de fabrieksfirmware foutopsporing uitschakelen, ook na een herstart.

Als foutopsporing via het netwerk uitgaat, hangt de manier om die opnieuw in te schakelen af van het paneel en de firmware. Het openen van de Android-instellingen kan daar deel van uitmaken. Sommige panelen hebben een app van de fabrikant of een USB-verbinding nodig.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Het eWeLink-startscherm heeft geen route naar Android-instellingen, dus de firmwareversie bepaalt hoe lastig foutopsporing terug te krijgen is.

- **Firmware 4.0.0 en later:** Sonoff heeft F-Droid aan het paneelmenu toegevoegd; daaruit geïnstalleerde apps openen vanuit dat menu. Installeer voordat je ha-paneld verwijdert een app-launcher uit F-Droid. Dit is een app die de andere apps op het paneel weergeeft. Open de launcher en controleer of je daarmee de Android-instellingen kunt openen om later foutopsporing weer in te schakelen. Lukt dat niet, probeer dan een andere launcher voordat je ha-paneld verwijdert.
- **Firmware onder 4.0.0:** er is geen appwinkel en geen route naar Android-instellingen op het paneel. Is het paneel al aan een eWeLink-account gekoppeld, dan schakel je foutopsporing weer in vanuit de eWeLink-telefoonapp: tik op _Device ID_ in de apparaatinstellingen tot _Developer mode_ verschijnt en schakel daar ADB in. Een paneel later koppelen lukt mogelijk niet: op één paneel bleef de koppelcode grijs en wachten. Als er geen account is gekoppeld of als _Developer mode_ nooit verschijnt, kun je alleen nog in de herstelmodus opstarten met een via USB aangesloten computer. **Hierdoor worden de apps en instellingen van het paneel gewist** en wordt de firmware van de herstelpartitie van het paneel opnieuw geïnstalleerd. Dit is vaak de oudere versie waarmee het paneel is geleverd. Zie [adb- en roottoegang verkrijgen](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access). Is het paneel aan eWeLink gekoppeld, werk het daar dan bij naar 4.0.0 of later voordat je ha-paneld verwijdert.

Vergelijk het firmwarenummer dat de eWeLink-app en Panel Assistant tonen, zoals 4.0.12, niet de interne `ro.product.version`. Zie [Firmware-eigenaardigheden per versie](/nl/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Het Shelly-startscherm heeft geen route naar Android-instellingen. Op de X2i ontgrendel je ontwikkelaarsopties via de Shelly-app Instellingen: zie [Ontwikkelaarsmodus ontgrendelen](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Voor andere Wall Display-modellen is zo’n route niet bevestigd. Beschouw verwijdering dus als eenrichtingsverkeer tenzij je weet hoe je foutopsporing weer inschakelt.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Ontwikkelaarsopties openen vanuit de app Instellingen van het paneel (tik zevenmaal op het versienummer), en USB-foutopsporing werkt via de diagnoseapp: zie [adb- en roottoegang verkrijgen](/nl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Als netwerkfoutopsporing was uitgeschakeld, is die USB-stap opnieuw nodig.

</div>

## Andere panelen

<div class="removal-make" data-make="other">

Controleer vóór het verwijderen van ha-paneld hoe je foutopsporing weer inschakelt op je paneel met de firmware die je gebruikt. Als je daarvoor de Android-instellingen nodig hebt, zorg dan dat je die nog kunt openen vanaf het startscherm van het paneel of vanuit een andere launcher.

</div>

## Controleer vóór verwijdering

- **Zoek je firmwareversie.** Panel Assistant toont deze bovenaan wanneer het hierheen linkt. Kies **Bezoeken** op de apparaatpagina in Home Assistant om de eigen ha-paneld-pagina te openen (bijvoorbeeld `http://<panel>:8888` met de standaardpoort), waar deze onder _Firmware_ staat.
- **Ken je weg terug naar foutopsporing** voor je paneel en firmware via het bovenstaande gedeelte.
- **Bewaar een launcher die Android-instellingen opent** als het fabrieksstartscherm die niet heeft.
- **Herstart het paneel niet** tussen het verwijderen van ha-paneld en alles waarvoor je nog foutopsporing nodig hebt.

## De integratie verwijderen

1. Verwijder eerst ha-paneld van alle panelen zoals bovenaan deze pagina staat beschreven. Als je de integratie verwijdert, blijft de app op de panelen staan.
2. Open in Panel Assistant 1.1 **Back-ups** in de zijbalk van Panel Assistant en verwijder de back-ups die je niet wilt bewaren. Doe dit voordat je Home Assistant opnieuw start. Als er geen panelen meer zijn, komt het item in de zijbalk na een herstart niet terug. Zodra de integratie is verwijderd, kan die geen oude back-ups meer voor je wissen.
3. Open in Home Assistant 2026.11 of hoger Panel Assistant onder **Instellingen** → **Marketplace** en kies **De-installeren** in het menu met de drie puntjes. Open in oudere versies HACS en kies **Verwijderen** in het menu met de drie puntjes bij Panel Assistant.
4. Start Home Assistant opnieuw.

Sommige instellingenbestanden van Panel Assistant blijven samen met de bewaarde back-ups in de configuratiemap van Home Assistant staan. Panel Assistant 1.1 heeft mogelijk ook een Home Assistant-gebruiker met de naam **Panel Assistant** aangemaakt. Die gebruiker blijft bestaan en je kunt deze verwijderen.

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
          : 'Deze firmware heeft geen route naar Android-instellingen op het paneel. Foutopsporing herstellen vereist de eWeLink-telefoonapp met het paneel al aan een account gekoppeld, of opstarten in herstelmodus met een computer. Opstarten in de herstelmodus wist de apps en instellingen van het paneel. Is het gekoppeld, werk het dan eerst bij naar 4.0.0 of later.';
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
