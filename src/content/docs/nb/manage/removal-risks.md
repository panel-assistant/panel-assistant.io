---
title: Før du fjerner ha-paneld
description: Hva som skjer når du fjerner ha-paneld fra et panel, hvilke paneler og fastvareversjoner som kan miste tilgangen til Android-innstillingene, og hva du bør sjekke først.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Panelet ditt:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

For å fjerne ha-paneld åpner du menyen **Konfigurer** for panelet i Home Assistant, velger <span lang="en">**Remove from this panel**</span> i Panel Assistant 1.0.7 eller **Fjern fra dette panelet** i 1.1-forhåndsversjonen, og leser advarselen før du sender inn skjemaet. Panel Assistant 0.9 kaller valget <span lang="en">**Remove ha-paneld from this panel**</span>. På noen paneler kan du etter fjerningen verken åpne Android-innstillingene eller slå på nettverksfeilsøking fra panelets startskjerm. Du kan måtte bruke produsentens gjenopprettingsmetode før du kan installere Panel Assistant på nytt. Det kan for eksempel kreve at du logger på en konto hos produsenten eller kobler til en datamaskin via USB.

Når fjerningen er fullført, blir panelet slettet fra Home Assistant. På panelets enhetsside finnes også knappen <span lang="en">**Remove from this panel**</span> i 1.0.7 eller **Fjern fra dette panelet** i 1.1-forhåndsversjonen. Knappen oppretter en forespørsel om fjerning under **Innstillinger → System → Reparasjoner** som venter på bekreftelse. Panelet forblir som det er. I Panel Assistant 1.0.7 heter reparasjonen <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>. I 1.1-forhåndsversjonen heter den **Bekreft fjerning av Panel Assistant fra &lt;panel&gt;**. For å trekke tilbake forespørselen velger du <span lang="en">**Keep Panel Assistant**</span> i 1.0.7 eller **Behold Panel Assistant** i 1.1-forhåndsversjonen i reparasjonsmenyen. For å fortsette velger du <span lang="en">**Remove Panel Assistant**</span> i 1.0.7 eller **Fjern Panel Assistant** i 1.1-forhåndsversjonen, leser advarselen og velger **Send inn**. Hvis reparasjonen ber deg om å godkjenne Home Assistant på panelet, følger du anvisningene og bekrefter fjerningen på nytt når bekreftelsesskjemaet kommer tilbake.

Hvis du sletter oppføringen for panelet i Home Assistant, blir ha-paneld værende på panelet. Bruk valget for fjerning som er beskrevet ovenfor før du sletter oppføringen, slik at appen blir avinstallert.

Hvis du allerede har slettet oppføringen, legger du til panelet i Home Assistant igjen og bruker valget for fjerning som er beskrevet ovenfor.

Les avsnittet for panelet ditt før du bekrefter.

<a id="what-removal-does"></a>

## Dette skjer når du fjerner ha-paneld

1. Panel Assistant prøver å gi startskjermen tilbake til panelets egen startapp og slå på igjen produsentappene som ble slått av.
2. Før avinstalleringen sjekker Panel Assistant at en annen startapp har overtatt startskjermen. Hvis overføringen mislykkes, stopper Panel Assistant før avinstallering. Noen av produsentens apper eller innstillinger kan allerede være endret.
3. Panel Assistant prøver å gjenopprette produsent- og skjerminnstillingene den endret under installeringen. Hvis innstillingene ikke kan gjenopprettes, logger Panel Assistant en advarsel og kan likevel avinstallere ha-paneld. Rett før avinstalleringen sjekker Panel Assistant på nytt at en annen startapp har overtatt startskjermen. Avinstalleringen sletter innstillingene til ha-paneld fra panelet.
4. Når fjerningen er fullført, slettes også oppføringen for panelet i Home Assistant.

Hvis fjerningen stopper underveis, følger du anvisningene i feilmeldingen før du prøver igjen. Panel Assistant sjekker panelets gjeldende tilstand ved neste forsøk.

<a id="reinstalling-this-panel"></a>

## Installer på nytt på dette panelet

Få først feilsøkingen til å virke igjen ved hjelp av avsnittet for ditt panel nedenfor og [Klargjør et panel](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Følg deretter [Legg til et panel](/nb/install/installing-ha-paneld/) for å installere Panel Assistant på nytt. Innstillingene til appen slettes når den fjernes. De blir ikke gjenopprettet ved ny installering.

<a id="why-a-panel-can-get-stuck"></a>

## Hvorfor du kan bli låst ute av panelet

Hvis funksjonen for å beholde nettverks-ADB er slått på og støttes, kan ha-paneld slå på nettverks-ADB igjen etter en omstart. Når du fjerner ha-paneld, mister du denne funksjonen, og produsentens fastvare kan slå av feilsøking, også etter en omstart.

Hvis nettverksfeilsøking slås av, avhenger gjenopprettingsmetoden av panelet og fastvaren. Å åpne Android-innstillingene kan være en del av fremgangsmåten. På noen paneler trenger du en app fra produsenten eller en USB-tilkobling.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Du kommer ikke inn i Android-innstillingene fra startskjermen til eWeLink. Fastvareversjonen avgjør hvor vanskelig det er å få feilsøking til å virke igjen.

- **Fastvare 4.0.0 og nyere:** Sonoff har lagt til F-Droid i panelmenyen, og du kan åpne appene du installerer derfra, fra den samme menyen. Installer en startapp fra F-Droid før du fjerner ha-paneld. Startappen viser Android-innstillingene blant appene på panelet, slik at du kan slå på feilsøking senere.
- **Fastvare eldre enn 4.0.0:** Det finnes ingen appbutikk, og du kommer ikke inn i Android-innstillingene fra panelet. Hvis panelet allerede er knyttet til en eWeLink-konto, kan du slå på feilsøking igjen fra eWeLink-appen på telefonen. Trykk på <span lang="en">_Device ID_</span> i enhetsinnstillingene for panelet til <span lang="en">_Developer mode_</span> vises, og slå på ADB der. Det er ikke sikkert at du får knyttet panelet til en konto senere. På ett panel forble paringskoden nedtonet mens panelet fortsatte å vente. Hvis panelet ikke er knyttet til en konto, gjenstår å starte det i gjenopprettingsmodus med en datamaskin tilkoblet via USB. Se [Få ADB- og root-tilgang](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access). Hvis panelet er knyttet til eWeLink, oppdaterer du det der til 4.0.0 eller nyere før du fjerner ha-paneld.

Sammenlign fastvarenummeret som vises i eWeLink-appen og Panel Assistant, for eksempel 4.0.12. Den interne verdien `ro.product.version` er et annet nummer. Se [fastvareavvik etter versjon](/nb/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Du kommer ikke inn i Android-innstillingene fra startskjermen til Shelly. På X2i kan du låse opp utvikleralternativene fra innstillingsappen til Shelly. Se [Lås opp utviklermodus](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Denne fremgangsmåten er ikke bekreftet for andre Wall Display-modeller. Regn derfor med at du ikke kan installere appen på nytt med mindre du vet hvordan du slår på feilsøking igjen.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Du åpner utvikleralternativene fra panelets innstillingsapp ved å trykke sju ganger på versjonsnummeret. USB-feilsøking fungerer via diagnostikkappen. Se [Få ADB- og root-tilgang](/nb/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Hvis nettverksfeilsøking er slått av, må du gjenta trinnet med USB.

</div>

<a id="other-panels"></a>

## Andre paneler

<div class="removal-make" data-make="other">

Før du fjerner ha-paneld, må du sjekke hvordan du slår på feilsøking igjen med panelet og fastvaren du har. Hvis fremgangsmåten krever Android-innstillingene, må du passe på at du fortsatt kan åpne dem fra panelets egen startskjerm eller fra en annen startapp.

</div>

<a id="check-before-you-remove"></a>

## Sjekk dette før du fjerner ha-paneld

- **Finn fastvareversjonen.** Panel Assistant viser den øverst på denne siden når du kommer hit via lenken i integrasjonen. Velg **Besøk** på panelets enhetsside i Home Assistant for å åpne ha-panelds egen side, for eksempel `http://<panel>:8888` med standardporten. Der står versjonen under <span lang="en">_Firmware_</span> i 1.0.7 eller _Fastvare_ i 1.1-forhåndsversjonen.
- **Finn ut hvordan du får feilsøkingen tilbake** for ditt panel og din fastvare ved hjelp av avsnittet ovenfor.
- **Behold en startapp som kan åpne Android-innstillingene** hvis produsentens startskjerm ikke gir tilgang til dem.
- **Vent med å starte panelet på nytt** til du er ferdig med det du fortsatt trenger feilsøking til etter at du har fjernet ha-paneld.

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
          ? 'Denne fastvaren har F-Droid i menyen. Installer en startapp derfra før du fjerner ha-paneld.'
          : 'Med denne fastvaren kommer du ikke inn i Android-innstillingene fra panelet. For å få feilsøking til å virke igjen må panelet allerede være knyttet til en eWeLink-konto slik at du kan bruke telefonappen, eller du må starte panelet i gjenopprettingsmodus med en datamaskin. Hvis panelet er knyttet til eWeLink, oppdaterer du det til 4.0.0 eller nyere først.';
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
