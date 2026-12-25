---
title: Før du fjerner ha-paneld
description: Hvad der sker, når du fjerner ha-paneld fra et panel, hvilke paneler og firmwareversioner der kan miste adgangen til Android-indstillingerne, og hvad du skal kontrollere først.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Dit panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Du fjerner ha-paneld ved at åbne panelets menu **Konfigurér** i Home Assistant. Vælg <span lang="en">**Remove from this panel**</span> i Panel Assistant 1.0.7 eller **Fjern fra dette panel** i 1.1-prøveversionen, og læs advarslen, før du indsender formularen. Panel Assistant 0.9 kalder indstillingen <span lang="en">**Remove ha-paneld from this panel**</span>. På nogle paneler kan du efter fjernelsen ikke længere åbne Android-indstillingerne eller slå netværksfejlfinding til fra panelets startskærm. For at geninstallere Panel Assistant kan det være nødvendigt først at bruge producentens gendannelsesmetode, f.eks. at logge ind på en konto hos producenten eller at tilslutte en computer via USB.

En vellykket fjernelse sletter panelet fra Home Assistant. Panelets enhedsside har også knappen <span lang="en">**Remove from this panel**</span> (**Fjern fra dette panel** i 1.1-prøveversionen). Når du trykker på den, oprettes en afventende anmodning om fjernelse under **Indstillinger → System → Reparationer**. Panelet bliver, som det er. I Panel Assistant 1.0.7 hedder reparationen <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>. I 1.1-prøveversionen hedder den **Bekræft fjernelse af Panel Assistant fra &lt;panel&gt;**. Vælg <span lang="en">**Keep Panel Assistant**</span> (**Behold Panel Assistant**) i reparationens menu for at trække anmodningen tilbage. Vælg <span lang="en">**Remove Panel Assistant**</span> (**Fjern Panel Assistant**) for at fortsætte. Læs advarslen, og vælg **Indsend** (eller **Send** i nogle versioner af Home Assistant). Hvis reparationen beder dig om at give Home Assistant tilladelse på panelet, skal du følge vejledningen og bekræfte fjernelsen igen, når bekræftelsesformularen vises igen.

Hvis du sletter panelets post i Home Assistant, forbliver ha-paneld installeret. Brug funktionen ovenfor til at fjerne appen, før du sletter posten.

Har du allerede slettet posten, skal du tilføje panelet igen i Home Assistant og derefter bruge funktionen ovenfor til at fjerne appen.

Læs afsnittet for dit panel, før du bekræfter.

<a id="what-removal-does"></a>

## Hvad der sker ved fjernelse

1. Panel Assistant forsøger at give startskærmen tilbage til panelets egen launcher og genaktivere de producentapps, som den har slået fra.
2. Før afinstallationen kontrollerer Panel Assistant, at en anden launcher styrer startskærmen. Hvis overdragelsen mislykkes, stopper Panel Assistant før afinstallationen. Nogle af producentens apps eller indstillinger kan allerede være ændret.
3. Panel Assistant forsøger at gendanne de indstillinger for producentens funktioner og for skærmen, som den ændrede under installationen. Hvis indstillingerne ikke kan gendannes, logger den en advarsel og kan stadig afinstallere ha-paneld. Umiddelbart før afinstallationen kontrollerer Panel Assistant igen, at en anden launcher styrer startskærmen. Afinstallationen sletter ha-paneld-indstillingerne fra panelet.
4. En vellykket fjernelse sletter også panelets post fra Home Assistant.

Panel Assistant ændrer hverken netværksfejlfinding eller eventuelle opdateringer af browsermotoren. Panelets firmware kan dog slå fejlfinding fra senere. Hvis du også vil fjerne Panel Assistant fra Home Assistant, kan du læse [Fjern integrationen](#fjern-integrationen).

Hvis fjernelsen stopper undervejs, skal du følge vejledningen i fejlmeddelelsen, før du prøver igen. Ved næste forsøg kontrollerer Panel Assistant panelets aktuelle tilstand.

<a id="reinstalling-this-panel"></a>

## Geninstallér på dette panel

Slå først fejlfinding til igen ved hjælp af afsnittet for dit panel nedenfor og [Klargør et panel](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Følg derefter [Tilføj et panel](/da/install/installing-ha-paneld/) for at installere Panel Assistant igen. Når du fjerner appen, slettes dens indstillinger. De gendannes ikke automatisk, når du installerer appen igen. [Hent selv en sikkerhedskopi](/da/manage/install-safety/#backed-up-before-app-updates) inden fjernelsen.

Panel Assistant 1.1 gemmer desuden de sikkerhedskopier, der allerede findes for panelet, i 30 dage efter fjernelsen. Når du har tilføjet panelet igen, kan en administrator åbne **Alle paneler** → **Sikkerhedskopier** i sidepanelet i Panel Assistant og vælge en kopi under **Gendan fra et andet panel**. Panel Assistant 1.0 sletter sine sikkerhedskopier, når panelet fjernes.

<a id="why-a-panel-can-get-stuck"></a>

## Hvorfor adgangen til et panel kan gå tabt

Hvis panelet understøtter og har aktiveret bevarelse af netværks-ADB, kan ha-paneld slå det til igen efter en genstart. Efter fjernelsen bortfalder den mulighed, og producentens firmware kan slå fejlfinding fra, også efter en genstart.

Hvis netværksfejlfinding slås fra, afhænger det af panelet og firmwaren, hvordan du slår det til igen. Adgang til Android-indstillingerne kan være en del af fremgangsmåden. Nogle paneler kræver en producentapp eller en USB-forbindelse.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Fra eWeLinks startskærm kan du ikke åbne Android-indstillingerne. Firmwareversionen afgør derfor, hvor svært det er at slå fejlfinding til igen.

- **Firmware 4.0.0 og nyere:** Sonoff har tilføjet F-Droid til panelets menu. Apps, du installerer derfra, kan åbnes fra menuen. Før du fjerner ha-paneld, skal du installere en app-launcher fra F-Droid. Det er en app, der viser de andre apps på panelet. Åbn den, og kontrollér, at du kan åbne Android-indstillingerne derfra, så du kan slå fejlfinding til igen senere. Hvis det ikke virker, skal du prøve en anden launcher, før du fjerner ha-paneld.
- **Firmware ældre end 4.0.0:** Panelet har hverken en appbutik eller en vej til Android-indstillingerne. Hvis panelet allerede er knyttet til en eWeLink-konto, kan du slå fejlfinding til igen i eWeLink-appen på telefonen. Tryk på <span lang="en">_Device ID_</span> i panelets enhedsindstillinger, indtil <span lang="en">_Developer mode_</span> vises, og slå derefter ADB til dér. Det virker ikke nødvendigvis at knytte panelet til en konto bagefter. På ét panel forblev parringskoden nedtonet, mens panelet ventede. Hvis panelet ikke er knyttet til en konto, eller hvis <span lang="en">_Developer mode_</span> aldrig vises, er den eneste mulighed at starte panelet i gendannelsestilstand med en computer tilsluttet via USB. **Det sletter panelets apps og indstillinger** og geninstallerer firmwaren fra panelets gendannelsespartition. Det er ofte den ældre version, som panelet blev leveret med. Se [Sådan får du ADB- og root-adgang](/da/hardware/panels/sonoff/#gaining-adb-and-root-access). Hvis panelet er knyttet til eWeLink, skal du opdatere det dér til 4.0.0 eller nyere, før du fjerner ha-paneld.

Sammenlign det firmwarenummer, som eWeLink-appen og Panel Assistant viser, f.eks. 4.0.12. Det interne `ro.product.version` bruges ikke til sammenligningen. Se [særlige forhold for hver firmwareversion](/da/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Fra Shellys startskærm kan du ikke åbne Android-indstillingerne. På X2i kan du låse udviklerindstillingerne op fra Shellys egen indstillingsapp. Se [Sådan låser du udviklertilstanden op](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Den mulighed er ikke bekræftet for andre Wall Display-modeller. Regn derfor med, at du ikke kan fortryde fjernelsen, medmindre du ved, hvordan du slår fejlfinding til igen.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Åbn udviklerindstillingerne fra panelets indstillingsapp ved at trykke syv gange på versionsnummeret. USB-fejlfinding virker via diagnoseappen. Se [Sådan får du ADB- og root-adgang](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Hvis netværksfejlfinding er blevet slået fra, skal du gentage USB-trinnet.

</div>

<a id="other-panels"></a>

## Andre paneler

<div class="removal-make" data-make="other">

Find ud af, hvordan du slår fejlfinding til igen på dit panel med den pågældende firmware, før du fjerner ha-paneld. Hvis du skal bruge Android-indstillingerne, skal du sikre dig, at du stadig kan åbne dem fra panelets egen startskærm eller fra en anden launcher.

</div>

<a id="check-before-you-remove"></a>

## Kontrollér dette før fjernelse

- **Find din firmwareversion.** Panel Assistant viser den øverst på denne side, når den linker hertil. Vælg **Besøg** på panelets enhedsside i Home Assistant for at åbne ha-panelds egen side, f.eks. på `http://<panel>:8888` med standardporten. Her står den under _Firmware_.
- **Find ud af, hvordan du slår fejlfinding til igen** på dit panel med den pågældende firmware. Se det relevante afsnit ovenfor.
- **Behold en launcher, der kan åbne Android-indstillingerne**, hvis producentens startskærm ikke kan det.
- **Genstart ikke panelet** mellem fjernelsen af ha-paneld og det, du stadig skal bruge fejlfinding til.

## Fjern integrationen

1. Fjern først ha-paneld fra alle paneler som beskrevet øverst på siden. Afinstallation af integrationen fjerner ikke appen fra panelerne.
2. I Panel Assistant 1.1 skal du åbne **Sikkerhedskopier** i sidepanelet i Panel Assistant og slette de sikkerhedskopier, du ikke vil beholde. Gør det, før du genstarter Home Assistant. Når der ikke er flere paneler, vises menupunktet ikke igen efter en genstart. Efter afinstallationen kan integrationen ikke længere slette gamle sikkerhedskopier for dig.
3. I Home Assistant 2026.11 eller nyere skal du åbne Panel Assistant under **Indstillinger** → **Marketplace** og vælge **Afinstaller** i menuen med de tre prikker. I ældre versioner skal du åbne HACS og vælge **Fjern** i menuen med de tre prikker ved Panel Assistant.
4. Genstart Home Assistant.

Nogle af indstillingsfilerne til Panel Assistant bliver liggende i Home Assistants konfigurationsmappe sammen med de sikkerhedskopier, du har beholdt. Panel Assistant 1.1 kan også have oprettet en bruger i Home Assistant med navnet **Panel Assistant**. Brugeren bliver ikke fjernet, men du kan slette den.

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
    const name = [make, model].filter(Boolean).join(' ') || 'Ukendt panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Se afsnittet for dit panel nedenfor.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Denne firmware har F-Droid i menuen. Før du fjerner ha-paneld, skal du installere en app-launcher derfra og kontrollere, at den kan åbne Android-indstillingerne.'
          : 'Med denne firmware kan du ikke åbne Android-indstillingerne fra panelet. For at slå fejlfinding til igen skal du enten bruge eWeLink-appen på telefonen, hvis panelet allerede er knyttet til en konto, eller starte panelet i gendannelsestilstand med en computer. En start i gendannelsestilstand sletter panelets apps og indstillinger. Hvis panelet er knyttet til en konto, skal du først opdatere det til 4.0.0 eller nyere.';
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
