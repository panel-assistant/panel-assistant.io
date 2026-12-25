---
title: Prima di rimuovere ha-paneld
description: Cosa comporta rimuovere ha-paneld da un pannello, quali pannelli e firmware possono rimanere senza un modo per tornare alle impostazioni Android e cosa controllare prima.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Il tuo pannello:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Per rimuovere ha-paneld, apri il menu **Configura** del pannello in Home Assistant, scegli **Rimuovi da questo pannello** e leggi l’avviso prima di inviare il modulo. In Panel Assistant 0.9 l’opzione si chiama **Rimuovi ha-paneld da questo pannello**. Su alcuni pannelli, dopo la rimozione non puoi più accedere alle Impostazioni Android o al debug di rete dalla schermata iniziale. Per reinstallare Panel Assistant può servire la procedura di ripristino del produttore, per esempio accedendo con un account del produttore o collegando un computer via USB.

Se la rimozione riesce, il pannello viene eliminato anche da Home Assistant. La pagina del dispositivo del pannello ha anche il pulsante **Rimuovi da questo pannello**. Il pulsante crea una richiesta di rimozione in sospeso in **Impostazioni → Sistema → Riparazioni** e lascia il pannello com’è. In Panel Assistant 1.0.7 la Riparazione si intitola **Rimuovi Panel Assistant da &lt;panel&gt;**. Nella versione preliminare 1.1 si intitola **Conferma la rimozione di Panel Assistant da &lt;panel&gt;**. Per annullare la richiesta, scegli **Mantieni Panel Assistant** dal menu della Riparazione. Per proseguire, scegli **Rimuovi Panel Assistant**, leggi l’avviso e seleziona **Invia**. Se la Riparazione ti chiede di autorizzare Home Assistant sul pannello, segui le indicazioni e conferma di nuovo la rimozione quando ricompare il modulo di conferma.

Eliminare la voce del pannello in Home Assistant lascia ha-paneld installato. Prima di eliminare la voce, usa l'opzione di rimozione descritta sopra per rimuovere l'app.

Se hai già eliminato la voce, aggiungi di nuovo il pannello in Home Assistant, poi usa l'opzione di rimozione descritta sopra.

Leggi la sezione relativa al tuo pannello prima di confermare.

## Cosa fa la rimozione

1. Panel Assistant prova a restituire la schermata iniziale al launcher del pannello e a riattivare le app del produttore che aveva disattivato.
2. Prima della disinstallazione, Panel Assistant verifica che un altro launcher gestisca la schermata iniziale. Se la restituzione non riesce, Panel Assistant si ferma prima di disinstallare l’app. Alcune app o impostazioni del produttore potrebbero essere già cambiate.
3. Panel Assistant prova a ripristinare le impostazioni del produttore e dello schermo che ha applicato durante l’installazione. Se non riesce a ripristinarle, registra un avviso e può comunque disinstallare ha-paneld. Subito prima della disinstallazione verifica di nuovo che un altro launcher gestisca la schermata iniziale. La disinstallazione elimina le impostazioni di ha-paneld dal pannello.
4. Una rimozione riuscita elimina anche la voce del pannello da Home Assistant.

Panel Assistant lascia invariati il debug di rete e gli eventuali aggiornamenti del motore del browser. Il firmware del pannello potrebbe però disattivare il debug in seguito. Per rimuovere anche Panel Assistant da Home Assistant, consulta [Rimuovere l’integrazione](#rimuovere-lintegrazione).

Se la rimozione si interrompe a metà, segui le indicazioni del messaggio di errore prima di riprovare. Al tentativo successivo Panel Assistant verifica lo stato attuale del pannello.

## Reinstallazione di questo pannello

Per prima cosa ripristina il debug seguendo la sezione dedicata al tuo pannello più sotto e [Preparare un pannello](/it/install/prepare-a-panel/#1-opzioni-sviluppatore-e-debug-sono-attivi). Poi segui [Aggiungere un pannello](/it/install/installing-ha-paneld/) per installare di nuovo Panel Assistant. La rimozione elimina le impostazioni dell’app. La sola reinstallazione non le ripristina. [Scarica personalmente un backup](/it/manage/install-safety/#backed-up-before-app-updates) prima di rimuovere l’app.

Panel Assistant 1.1 conserva anche i backup del pannello già in suo possesso per 30 giorni dopo la rimozione del pannello. Una volta aggiunto di nuovo il pannello, un amministratore può aprire **Tutti i pannelli** → **Backup** nella barra laterale di Panel Assistant e scegliere un backup in **Ripristina da un altro pannello**. Panel Assistant 1.0 elimina i suoi backup alla rimozione del pannello.

## Perché un pannello può rimanere bloccato

Se la persistenza di ADB di rete è abilitata e supportata, ha-paneld può ripristinarla dopo un riavvio. Dopo la rimozione quel supporto non c'è più e il firmware del produttore potrebbe disattivare il debug, anche dopo un riavvio.

Se il debug di rete si disattiva, il modo per riattivarlo dipende dal pannello e dal firmware. La procedura può prevedere l’apertura delle Impostazioni Android. Per alcuni pannelli serve un’app del produttore o una connessione USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

La schermata iniziale eWeLink non offre un modo per aprire le Impostazioni Android, quindi la versione del firmware determina quanto sia difficile ripristinare il debug.

- **Firmware 4.0.0 e successivi:** Sonoff ha aggiunto una voce F-Droid al menu del pannello, e le app installate da lì si aprono da quel menu. Prima di rimuovere ha-paneld, installa da F-Droid un launcher di app, cioè un’app che elenca le altre app del pannello. Aprilo e verifica che ti permetta di aprire le Impostazioni di Android, così potrai riattivare il debug in seguito. Se non ci riesci, prova un altro launcher prima di rimuovere ha-paneld.
- **Firmware precedenti a 4.0.0:** non c'è un negozio di app né un modo per aprire le Impostazioni Android dal pannello. Se il pannello è già associato a un account eWeLink, il debug si riattiva dall'app eWeLink sul telefono: tocca _ID dispositivo_ nelle impostazioni del dispositivo del pannello finché non compare _Modalità sviluppatore_, poi attiva ADB lì. Associare un pannello a un account in seguito potrebbe non funzionare: su un pannello il codice di associazione è rimasto grigio, in attesa. Se non c’è un account associato o se _Modalità sviluppatore_ non compare mai, resta solo l’avvio in recovery con un computer collegato tramite USB. **Questa operazione cancella le app e le impostazioni del pannello** e reinstalla il firmware presente nella partizione di ripristino del pannello. Spesso si tratta della versione più vecchia con cui il pannello è stato fornito. Vedi [Ottenere l'accesso adb e root](/it/hardware/panels/sonoff/#ottenere-accesso-adb-e-root). Se il pannello è associato a eWeLink, aggiornalo da lì alla versione 4.0.0 o successiva prima di rimuovere ha-paneld.

Il numero di firmware da confrontare è quello mostrato dall'app eWeLink e da Panel Assistant, come 4.0.12, non il valore interno `ro.product.version`. Vedi [Particolarità del firmware per versione](/it/hardware/panels/sonoff/#particolarità-del-firmware-per-versione).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

La schermata iniziale Shelly non offre un modo per aprire le Impostazioni Android. Su X2i, le opzioni sviluppatore si sbloccano dall'app Impostazioni di Shelly: vedi [Sbloccare la modalità sviluppatore](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Sugli altri modelli Wall Display non è stato confermato un percorso del genere: considera quindi la rimozione irreversibile a meno che tu non sappia come riattivare il debug.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Le opzioni sviluppatore si aprono dall'app Impostazioni del pannello (tocca il numero di versione sette volte), e il debug tramite USB funziona attraverso l'app diagnostica: vedi [Ottenere l'accesso adb e root](/it/hardware/panels/tuya/tpa10/#ottenere-accesso-adb-e-root). Il debug di rete richiede nuovamente quel passaggio USB se è stato disattivato.

</div>

## Altri pannelli

<div class="removal-make" data-make="other">

Prima di rimuovere ha-paneld, verifica come riattivare il debug sul tuo pannello con la versione del firmware in uso. Se la procedura richiede le Impostazioni Android, assicurati di poterle ancora aprire dalla schermata iniziale del pannello o da un altro launcher.

</div>

## Controlla prima di rimuovere

- **Trova la versione del firmware.** Panel Assistant la mostra in cima a questa pagina quando vi rimanda. Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant per aprire la pagina di ha-paneld (ad esempio, `http://<panel>:8888` con la porta predefinita), che la elenca come _Firmware_.
- **Conosci il percorso per tornare al debug** per il tuo pannello e firmware, dalla sezione sopra.
- **Conserva un launcher che apra le Impostazioni Android** se la schermata iniziale del produttore non lo consente.
- **Non riavviare il pannello** tra la rimozione di ha-paneld e qualsiasi operazione per cui ti serva ancora il debug.

## Rimuovere l’integrazione

1. Per prima cosa rimuovi ha-paneld da tutti i pannelli come descritto all’inizio di questa pagina. Disinstallare l’integrazione non rimuove l’app dai pannelli.
2. In Panel Assistant 1.1, apri **Backup** nella barra laterale di Panel Assistant ed elimina i backup che non vuoi conservare. Fallo prima di riavviare Home Assistant. Se non ci sono più pannelli, la voce nella barra laterale non ricompare dopo il riavvio. Una volta disinstallata, l’integrazione non può più eliminare i vecchi backup per te.
3. In Home Assistant 2026.11 o versioni successive, apri Panel Assistant in **Impostazioni** → **Marketplace** e scegli **Disinstalla** dal menu con i tre puntini. Nelle versioni precedenti apri HACS e scegli **Rimuovi** dal menu con i tre puntini di Panel Assistant.
4. Riavvia Home Assistant.

Alcuni file delle impostazioni di Panel Assistant rimangono nella cartella di configurazione di Home Assistant insieme ai backup che hai conservato. Panel Assistant 1.1 potrebbe anche aver creato un utente di Home Assistant chiamato **Panel Assistant**. L’utente rimane e puoi eliminarlo.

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
    const name = [make, model].filter(Boolean).join(' ') || 'Pannello sconosciuto';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Consulta la sezione relativa al tuo pannello qui sotto.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Il menu di questo firmware include F-Droid. Prima di rimuovere ha-paneld, installa da lì un launcher di app e verifica che apra le Impostazioni di Android.'
          : 'Questo firmware non offre un modo per aprire le Impostazioni Android dal pannello. Per ripristinare il debug serve l’app eWeLink sul telefono con il pannello già associato a un account, oppure un avvio in recovery con un computer. L’avvio in recovery cancella le app e le impostazioni del pannello. Se è associato, aggiornalo prima alla versione 4.0.0 o successiva.';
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
