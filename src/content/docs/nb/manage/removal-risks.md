---
title: Før du fjerner ha-paneld
description: Hva som skjer når du fjerner ha-paneld fra et panel, hvilke paneler og fastvareversjoner som kan miste tilgangen til Android-innstillingene, og hva du bør sjekke først.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Har panelet sluttet å virke? Denne fremgangsmåten krever at panelet fungerer. Se [Bytt ut et ødelagt panel](/nb/manage/replace-a-panel/) før du sletter oppføringen for panelet.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Panelet ditt:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
På noen paneler kan du etter fjerningen verken åpne Android-innstillingene eller slå på nettverksfeilsøking fra panelets startskjerm. For å installere på nytt kan du da trenge en gjenopprettingsmetode, for eksempel en konto hos produsenten eller en datamaskin tilkoblet via USB.
:::

1. Les avsnittet for panelet ditt: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) eller [andre paneler](#other-panels).
2. [Last ned en sikkerhetskopi](/nb/manage/install-safety/#backed-up-before-app-updates). Avinstalleringen sletter innstillingene til ha-paneld fra panelet.
3. I Home Assistant åpner du **Innstillinger → Enheter og tjenester → Panel Assistant** og velger **Konfigurer** for panelet. Velg **Fjern fra dette panelet** (**Fjern ha-paneld fra dette panelet** i 0.9).
4. Les advarselen og send inn skjemaet.

Når fjerningen er fullført, blir panelet slettet fra Home Assistant. Hvis du også vil fjerne Panel Assistant, se [Fjerne integrasjonen](#removing-the-integration).

Ikke start panelet på nytt etter fjerningen så lenge du fortsatt trenger feilsøking, for eksempel for å installere på nytt. Fastvaren på panelet kan slå av feilsøking.

På panelets enhetsside finnes også knappen **Fjern fra dette panelet**. Ingenting endres før du [bekrefter reparasjonen](/nb/home-assistant/repairs/#remove-panel-assistant-from-panel) under **Innstillinger → System → Reparasjoner**.

I 1.0.7 heter reparasjonen **Fjern Panel Assistant fra &lt;panel&gt;**. I 1.1-forhåndsversjonen heter den **Bekreft fjerning av Panel Assistant fra &lt;panel&gt;**.

Hvis du sletter oppføringen for panelet i Home Assistant, blir ha-paneld værende på panelet. Bruk valget for fjerning som er beskrevet ovenfor før du sletter oppføringen, slik at appen blir avinstallert.

Hvis du allerede har slettet oppføringen, legger du til panelet i Home Assistant igjen og bruker valget for fjerning som er beskrevet ovenfor.

<a id="find-your-firmware-version"></a>

## Finn fastvareversjonen

Velg **Besøk** på panelets enhetsside i Home Assistant, åpne **Dashbord** og se etter _Fastvare_. På et Sonoff-panel bruker du dette nummeret, for eksempel 4.0.12, ikke _Produktversjon_.

På en Shelly Wall Display viser _Fastvare_ Shellys versjonsnummer fra og med panelappen 1.1.0-rc2. I eldre versjoner viser feltet ikke Shellys versjonsnummer. På en X2i åpner du **Innstillinger → Generelt → Om enheten** i Shellys egen innstillingsapp og leser av **Fastvareversjon**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Du kommer ikke inn i Android-innstillingene fra startskjermen til eWeLink. Hva du må gjøre, avhenger av [fastvareversjonen](/nb/hardware/panels/sonoff/#firmware-quirks-by-version).

**Fastvare 4.0.0 og nyere**

1. Åpne F-Droid fra panelmenyen og installer en startapp. Det er en app som viser de andre appene på panelet.
2. Åpne startappen fra den samme menyen og kontroller at den kan åpne Android-innstillingene. Hvis det ikke går, må du prøve en annen startapp før du fjerner ha-paneld.

**Fastvare eldre enn 4.0.0**

Det finnes ingen appbutikk, og du kommer ikke inn i Android-innstillingene fra panelet.

- **Knyttet til eWeLink:** Oppdater panelet i eWeLink til 4.0.0 eller nyere før du fjerner ha-paneld, og følg deretter trinnene ovenfor. Hvis du fjernet ha-paneld uten å oppdatere, bruker du eWeLink-appen på telefonen til å slå på feilsøking igjen. Trykk på _Enhets-ID_ i enhetsinnstillingene for panelet til _Utviklermodus_ vises, og slå på ADB der.
- **Ikke knyttet til eWeLink, eller _Utviklermodus_ vises aldri:** Eneste mulighet er å starte panelet i gjenopprettingsmodus med en datamaskin tilkoblet via USB. **Dette sletter appene og innstillingene på panelet.** Det installerer også fastvaren fra gjenopprettingspartisjonen på nytt. Det er ofte en eldre versjon.

Det er ikke sikkert at du får knyttet panelet til en konto senere. Se [Få adb- og root-tilgang](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access) for å finne ut hvordan du gjenoppretter panelet.

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Du kommer ikke inn i Android-innstillingene fra startskjermen til Shelly.

- **X2i:** Med eldre fastvare kunne du låse opp utvikleralternativene fra innstillingsappen til Shelly. En eier melder at dette ikke lenger fungerer i 2.8.4. Se [Lås opp utviklermodus](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Andre Wall Display-modeller:** Ingen slik fremgangsmåte er bekreftet. Regn med at du ikke kan installere appen på nytt med mindre du vet hvordan du slår på feilsøking igjen.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Du åpner utvikleralternativene fra panelets innstillingsapp ved å trykke sju ganger på versjonsnummeret. USB-feilsøking fungerer via diagnostikkappen. Se [Få adb- og root-tilgang](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Hvis nettverksfeilsøking er slått av, må du gjenta trinnet med USB.

</div>

<a id="other-panels"></a>

## Andre paneler

<div class="removal-make" data-make="other">

Før du fjerner ha-paneld, må du sjekke hvordan du slår på feilsøking igjen. Hvis fremgangsmåten krever Android-innstillingene, må du sjekke at du kan åpne dem fra panelets egen startskjerm eller fra en annen startapp.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Åpne Android-innstillingene fra ha-paneld

Så lenge ha-paneld er installert, kan du åpne Android-innstillingene derfra selv om det ikke går fra produsentens startskjerm. Denne muligheten forsvinner når du fjerner ha-paneld.

1. Sveip opp fra nederste kant av skjermen for å vise navigasjonslinjen til ha-paneld hvis den er skjult.
2. Hvis du ikke ser navigasjonslinjen eller knappen **Startapp**, åpner du **Konfigurer** på ha-panelds egen side. Sett **Modus for navigasjonslinjen** til **Alltid på**.
3. Trykk på **Startapp**, knappen med Android-roboten.
4. Trykk på **Innstillinger**. Hvis en annen startapp åpnet seg, ser du etter Innstillinger der.

Hvis produsentens startskjerm åpnes, setter du **Startapp** under **Konfigurer** tilbake til automatisk valg.

Hvis dashbordet kommer tilbake av seg selv, åpner du de avanserte innstillingene under **Konfigurer**. Slå av **Lås Android til dashbordet** (**Kiosklås** før 0.9.6).

På en Shelly Wall Display krever dette ha-paneld 0.9.9 eller nyere. Det er bare testet på en X2i.

Hvis du ikke kommer inn i Android-innstillingene på denne måten, må du ikke avinstallere ha-paneld manuelt.

<a id="what-removal-does"></a>

## Dette skjer når du fjerner ha-paneld

1. Panel Assistant prøver å gjenopprette panelets egen startapp og aktivere produsentappene som Panel Assistant deaktiverte, på nytt.
2. Hvis en annen startapp ikke har overtatt startskjermen, stopper Panel Assistant før avinstalleringen. Noen av produsentens apper eller innstillinger kan allerede være endret.
3. Panel Assistant prøver å gjenopprette produsent- og skjerminnstillingene den endret under installeringen. Hvis det mislykkes, kan Panel Assistant likevel avinstallere ha-paneld.
4. Panel Assistant sjekker startskjermen på nytt og avinstallerer deretter ha-paneld.

Fra og med 1.1.0-rc2 tilbakestilles også en eventuell oppdatering av nettlesermotoren som ble installert med panelappen 1.1.0-rc2 eller nyere, når du fjerner appen. Andre oppdateringer blir værende på panelet. Panelets egen fastvare kan slå av nettverksfeilsøking senere, også etter en omstart.

Hvis fjerningen stopper underveis, følger du anvisningene i feilmeldingen før du prøver igjen.

<a id="reinstalling-this-panel"></a>

## Installer på nytt på dette panelet

1. Slå på feilsøking igjen. Se avsnittet for panelet ditt ovenfor og [Klargjør et panel](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Følg [Legg til et panel](/nb/install/installing-ha-paneld/).
3. [Gjenopprett innstillingene](/nb/manage/install-safety/#backed-up-before-app-updates) fra sikkerhetskopien du lastet ned.

Panel Assistant 1.0 sletter sikkerhetskopiene sine når panelet fjernes. Panel Assistant 1.1 beholder sikkerhetskopiene av panelet i 30 dager etter at det er fjernet.

I 1.1 kan en administrator gjenopprette en sikkerhetskopi når du har lagt til panelet igjen. I sidepanelet i Panel Assistant åpner du **Alle paneler**, **Sikkerhetskopier**, **Gjenopprett fra et annet panel**.

<a id="removing-the-integration"></a>

## Fjerne integrasjonen

1. Fjern først ha-paneld fra alle panelene. Når du avinstallerer integrasjonen, blir appen værende på panelene.
2. I Panel Assistant 1.1 åpner du **Sikkerhetskopier** i sidepanelet i Panel Assistant og sletter kopiene du ikke vil beholde. Når det ikke er noen paneler igjen, forsvinner denne oppføringen fra sidepanelet etter en omstart.
3. I Home Assistant 2026.11 eller nyere åpner du Panel Assistant under **Innstillinger**, **Markedsplass** og velger **Avinstaller** i menyen med tre prikker. I eldre versjoner åpner du Panel Assistant i HACS og velger **Fjern** i den samme menyen.
4. Start Home Assistant på nytt.

Noen av innstillingsfilene blir liggende i konfigurasjonsmappen til Home Assistant sammen med sikkerhetskopiene du har beholdt. Du kan slette brukeren **Panel Assistant** som versjon 1.1 kan ha opprettet.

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
    const name = [make, model].filter(Boolean).join(' ') || 'Ukjent panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, fastvare ${fw}` : name;
    let verdict = 'Se avsnittet for panelet ditt nedenfor.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Denne fastvaren har F-Droid i menyen. Før du fjerner ha-paneld, må du installere en startapp derfra og kontrollere at den kan åpne Android-innstillingene.'
          : 'Med denne fastvaren kommer du ikke inn i Android-innstillingene fra panelet. For å få feilsøking til å virke igjen må panelet allerede være knyttet til en eWeLink-konto slik at du kan bruke telefonappen, eller du må starte panelet i gjenopprettingsmodus med en datamaskin. Oppstart i gjenopprettingsmodus sletter alt på panelet. Hvis panelet er knyttet til eWeLink, oppdaterer du det til 4.0.0 eller nyere først.';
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
