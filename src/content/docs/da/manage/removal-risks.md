---
title: Før du fjerner ha-paneld
description: Hvad der sker, når du fjerner ha-paneld fra et panel, hvilke paneler og firmwareversioner der kan miste adgangen til Android-indstillingerne, og hvad du skal kontrollere først.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Er panelet gået i stykker? Denne fremgangsmåde kræver et fungerende panel. Se [Udskift et defekt panel](/da/manage/replace-a-panel/), før du sletter panelets post.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Dit panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
På nogle paneler kan du efter fjernelsen ikke længere åbne Android-indstillingerne eller slå netværksfejlfinding til fra panelets startskærm. For at geninstallere appen kan det derfor være nødvendigt at bruge en gendannelsesmetode, f.eks. en konto hos producenten eller en computer tilsluttet via USB.
:::

1. Læs afsnittet for dit panel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) eller [andre paneler](#other-panels).
2. [Hent en sikkerhedskopi](/da/manage/install-safety/#backed-up-before-app-updates). Afinstallationen sletter ha-panelds indstillinger fra panelet.
3. Åbn **Indstillinger → Enheder og tjenester → Panel Assistant** i Home Assistant, og vælg **Konfigurér** for panelet. Vælg **Fjern fra dette panel** (**Fjern ha-paneld fra dette panel** i 0.9).
4. Læs advarslen, og indsend derefter formularen.

En vellykket fjernelse sletter panelet fra Home Assistant. Hvis du også vil fjerne Panel Assistant, kan du læse [Fjern integrationen](#removing-the-integration).

Genstart ikke panelet efter fjernelsen, så længe du stadig har brug for fejlfinding, f.eks. til at geninstallere appen. Panelets firmware kan slå fejlfinding fra.

Panelets enhedsside har også knappen **Fjern fra dette panel**. Intet ændres, før du [bekræfter reparationen](/da/home-assistant/repairs/#remove-panel-assistant-from-panel) under **Indstillinger → System → Reparationer**.

I 1.0.7 hedder reparationen **Fjern Panel Assistant fra &lt;panel&gt;**. I forhåndsversionen af 1.1 hedder den **Bekræft fjernelse af Panel Assistant fra &lt;panel&gt;**.

Hvis du sletter panelets post i Home Assistant, forbliver ha-paneld installeret. Brug funktionen ovenfor til at fjerne appen, før du sletter posten.

Har du allerede slettet posten, skal du tilføje panelet igen i Home Assistant og derefter bruge funktionen ovenfor til at fjerne appen.

<a id="find-your-firmware-version"></a>

## Find din firmwareversion

Vælg **Besøg** på panelets enhedsside i Home Assistant, åbn derefter **Betjeningspanel**, og se efter _Firmware_. På et Sonoff-panel skal du bruge dette nummer, f.eks. 4.0.12, og ikke _Produktversion_.

På en Shelly Wall Display viser _Firmware_ Shellys versionsnummer fra og med panelappen 1.1.0-rc2. I ældre versioner er det ikke Shellys versionsnummer. På en X2i skal du åbne **Indstillinger → Generelt → Om enheden** i Shellys egen indstillingsapp og aflæse **FW-version**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Fra eWeLinks startskærm kan du ikke åbne Android-indstillingerne. Fremgangsmåden afhænger af [firmwareversionen](/da/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 og nyere**

1. Åbn F-Droid fra panelets menu, og installér en app-launcher. Det er en app, der viser de andre apps på panelet.
2. Åbn launcheren fra samme menu, og kontrollér, at den kan åbne Android-indstillingerne. Hvis det ikke virker, skal du prøve en anden launcher, før du fjerner ha-paneld.

**Firmware ældre end 4.0.0**

Panelet har hverken en appbutik eller en vej til Android-indstillingerne.

- **Knyttet til eWeLink:** Opdatér panelet i eWeLink til 4.0.0 eller nyere, før du fjerner ha-paneld, og følg derefter trinnene ovenfor. Hvis du har fjernet ha-paneld uden at opdatere, kan du slå fejlfinding til igen i eWeLink-appen på telefonen. Tryk på _Enheds-id_ i panelets enhedsindstillinger, indtil _Udviklertilstand_ vises, og slå derefter ADB til dér.
- **Ikke tilknyttet, eller _Udviklertilstand_ vises aldrig:** Den eneste mulighed er at starte panelet i gendannelsestilstand med en computer tilsluttet via USB. **Det sletter panelets apps og indstillinger.** Det geninstallerer også firmwaren fra gendannelsespartitionen, som ofte er en ældre version.

Det virker ikke nødvendigvis at knytte panelet til en konto bagefter. Se gendannelsestrinnene under [Sådan får du adb- og root-adgang](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Fra Shellys startskærm kan du ikke åbne Android-indstillingerne.

- **X2i:** Med tidligere firmwareversioner kunne du låse udviklerindstillingerne op fra Shellys indstillingsapp. En ejer fortæller, at det ikke længere virker i 2.8.4. Se [Sådan låser du udviklertilstanden op](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Andre Wall Display-modeller:** Denne mulighed er ikke bekræftet. Regn med, at du ikke kan fortryde fjernelsen, medmindre du ved, hvordan du slår fejlfinding til igen.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Åbn udviklerindstillingerne fra panelets indstillingsapp ved at trykke syv gange på versionsnummeret. USB-fejlfinding virker via diagnoseappen. Se [Sådan får du adb- og root-adgang](/da/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Hvis netværksfejlfinding er blevet slået fra, skal du gentage USB-trinnet.

</div>

<a id="other-panels"></a>

## Andre paneler

<div class="removal-make" data-make="other">

Find ud af, hvordan du slår fejlfinding til igen, før du fjerner ha-paneld. Hvis du skal bruge Android-indstillingerne, skal du sikre dig, at du kan åbne dem fra panelets egen startskærm eller fra en anden launcher.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Åbn Android-indstillingerne fra ha-paneld

Så længe ha-paneld er installeret, kan du åbne Android-indstillingerne derfra, selvom du ikke kan åbne dem fra producentens startskærm. Den mulighed forsvinder, når du fjerner ha-paneld.

1. Stryg op fra skærmens nederste kant for at vise ha-panelds navigationslinje, hvis den er skjult.
2. Hvis navigationslinjen eller knappen **Launcher** mangler, skal du åbne **Konfigurér** på ha-panelds egen side. Sæt **Navigationslinjens tilstand** til **Altid slået til**.
3. Tryk på **Launcher**, knappen med Android-robotten.
4. Tryk på **Indstillinger**. Hvis en anden launcher er åbnet, skal du finde Indstillinger dér.

Hvis producentens startskærm åbnes, skal du sætte **Launcher-app** under **Konfigurér** tilbage til automatisk valg.

Hvis betjeningspanelet vender tilbage af sig selv, skal du åbne de avancerede indstillinger under **Konfigurér**. Slå **Lås Android til betjeningspanelet** fra (**Kiosklås** før 0.9.6).

På en Shelly Wall Display kræver det ha-paneld 0.9.9 eller nyere. Det er kun afprøvet på en X2i.

Hvis du ikke kan åbne Android-indstillingerne på denne måde, må du ikke afinstallere ha-paneld manuelt.

<a id="what-removal-does"></a>

## Hvad der sker ved fjernelse

1. Panel Assistant forsøger at gendanne panelets egen launcher og genaktivere de producentapps, som den har slået fra.
2. Hvis en anden launcher ikke har overtaget startskærmen, stopper Panel Assistant før afinstallationen. Nogle af producentens apps eller indstillinger kan allerede være ændret.
3. Panel Assistant forsøger at gendanne de producent- og skærmindstillinger, som den ændrede under installationen. Hvis det mislykkes, kan den stadig afinstallere ha-paneld.
4. Panel Assistant kontrollerer startskærmen igen og afinstallerer derefter ha-paneld.

Fra 1.1.0-rc2 rulles en opdatering af browsermotoren også tilbage, når du fjerner appen, hvis opdateringen blev installeret med panelappen 1.1.0-rc2 eller nyere. Andre opdateringer bliver på panelet. Panelets egen firmware kan slå netværksfejlfinding fra senere, også efter en genstart.

Hvis fjernelsen stopper undervejs, skal du følge vejledningen i fejlmeddelelsen, før du prøver igen.

<a id="reinstalling-this-panel"></a>

## Geninstallér på dette panel

1. Slå fejlfinding til igen. Se afsnittet for dit panel ovenfor og [Klargør et panel](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Følg [Tilføj et panel](/da/install/installing-ha-paneld/).
3. [Gendan dine indstillinger](/da/manage/install-safety/#backed-up-before-app-updates) fra den sikkerhedskopi, du hentede.

Panel Assistant 1.0 sletter sine sikkerhedskopier, når panelet fjernes. Panel Assistant 1.1 gemmer sikkerhedskopierne af et fjernet panel i 30 dage.

I 1.1 kan en administrator gendanne en sikkerhedskopi, når du har tilføjet panelet igen. Åbn **Alle paneler**, **Sikkerhedskopier**, **Gendan fra et andet panel** i sidepanelet i Panel Assistant.

<a id="removing-the-integration"></a>

## Fjern integrationen

1. Fjern først ha-paneld fra alle paneler. Afinstallation af integrationen fjerner ikke appen fra panelerne.
2. I Panel Assistant 1.1 skal du åbne **Sikkerhedskopier** i sidepanelet i Panel Assistant og slette de sikkerhedskopier, du ikke vil beholde. Når der ikke er flere paneler, forsvinder menupunktet efter en genstart.
3. I Home Assistant 2026.11 eller nyere skal du åbne Panel Assistant under **Indstillinger**, **Markedsplads** og vælge **Afinstaller** i menuen med de tre prikker. I ældre versioner skal du åbne Panel Assistant i HACS og vælge **Fjern** i samme menu.
4. Genstart Home Assistant.

Nogle af indstillingsfilerne bliver liggende i Home Assistants konfigurationsmappe sammen med de sikkerhedskopier, du har beholdt. Du kan slette brugeren **Panel Assistant**, som version 1.1 kan have oprettet.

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
          : 'Med denne firmware kan du ikke åbne Android-indstillingerne fra panelet. For at slå fejlfinding til igen skal du enten bruge eWeLink-appen på telefonen, hvis panelet allerede er knyttet til en konto, eller starte panelet i gendannelsestilstand med en computer. Det sletter alt på panelet. Hvis panelet er knyttet til en konto, skal du først opdatere det til 4.0.0 eller nyere.';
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
