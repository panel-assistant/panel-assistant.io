---
title: Prima di rimuovere ha-paneld
description: Cosa comporta rimuovere ha-paneld da un pannello, con quali pannelli e firmware potresti perdere l’accesso alle Impostazioni Android e cosa controllare prima.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Il pannello non funziona più? Questa procedura di rimozione richiede un pannello funzionante. Consulta [Sostituire un pannello guasto](/it/manage/replace-a-panel/) prima di eliminarne la voce.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Il tuo pannello:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Su alcuni pannelli, dopo la rimozione non puoi più accedere alle Impostazioni Android o al debug di rete dalla schermata iniziale. Per reinstallare ha-paneld potrebbe quindi servire una procedura di ripristino, per esempio con un account del produttore o un computer collegato via USB.
:::

1. Leggi la sezione relativa al tuo pannello: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) o [altri pannelli](#other-panels).
2. [Scarica un backup](/it/manage/install-safety/#backed-up-before-app-updates). La disinstallazione elimina le impostazioni di ha-paneld dal pannello.
3. In Home Assistant, apri **Impostazioni → Dispositivi e servizi → Panel Assistant** e seleziona **Configura** per il pannello. Scegli **Rimuovi da questo pannello** (**Rimuovi ha-paneld da questo pannello** nella versione 0.9).
4. Leggi l’avviso, poi invia il modulo.

Se la rimozione riesce, il pannello viene eliminato da Home Assistant. Per rimuovere anche Panel Assistant, consulta [Rimuovere l’integrazione](#removing-the-integration).

Dopo la rimozione, non riavviare il pannello finché ti serve ancora il debug, per esempio per reinstallare ha-paneld. Il firmware del pannello potrebbe disattivarlo.

Nella pagina del pannello in Home Assistant trovi anche il pulsante **Rimuovi da questo pannello**. Non cambia nulla finché non [confermi la Riparazione](/it/home-assistant/repairs/#rimuovi-panel-assistant-da-pannello) in **Impostazioni → Sistema → Riparazioni**.

In Panel Assistant 1.0.7 la Riparazione si intitola **Rimuovi Panel Assistant da &lt;panel&gt;**. Nella versione preliminare 1.1 si intitola **Conferma la rimozione di Panel Assistant da &lt;panel&gt;**.

Eliminare la voce del pannello in Home Assistant lascia ha-paneld installato. Prima di eliminare la voce, usa l’opzione di rimozione descritta sopra per rimuovere l’app.

Se hai già eliminato la voce, aggiungi di nuovo il pannello in Home Assistant, poi usa l’opzione di rimozione descritta sopra.

<a id="find-your-firmware-version"></a>

## Trovare la versione del firmware

Seleziona **Visita** nella pagina del pannello in Home Assistant, poi apri **Dashboard** e cerca _Firmware_. Su un Sonoff, usa quel numero, per esempio 4.0.12, non _Versione del prodotto_.

Su uno Shelly Wall Display, a partire dalla versione 1.1.0-rc2 dell’app del pannello, _Firmware_ indica il numero di versione di Shelly. Nelle versioni precedenti non lo indica. Su un X2i, apri **Impostazioni → Generali → Informazioni sul dispositivo** nell’app Impostazioni di Shelly e leggi **Versione FW**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

La schermata iniziale di eWeLink non permette di aprire le Impostazioni Android. La procedura dipende dalla [versione del firmware](/it/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 e successivi**

1. Apri F-Droid dal menu del pannello e installa un launcher di app, cioè un’app che elenca le altre app del pannello.
2. Apri il launcher dallo stesso menu e verifica che apra le Impostazioni Android. Se non ci riesci, prova un altro launcher prima di rimuovere ha-paneld.

**Firmware precedenti a 4.0.0**

Il pannello non dispone di uno store di app e non permette di aprire le Impostazioni Android.

- **Pannello associato a eWeLink:** prima della rimozione, aggiorna il pannello in eWeLink alla versione 4.0.0 o successiva, poi segui i passaggi indicati sopra. Se hai rimosso ha-paneld senza aggiornare il pannello, usa l’app eWeLink sul telefono per riattivare il debug. Tocca _ID dispositivo_ nelle impostazioni del pannello finché non compare _Modalità sviluppatore_, poi attiva ADB da lì.
- **Se il pannello non è associato o se _Modalità sviluppatore_ non compare mai:** resta solo l’avvio in modalità di ripristino con un computer collegato via USB. **Questa operazione cancella le app e le impostazioni del pannello.** Reinstalla anche il firmware della partizione di ripristino, spesso una versione precedente.

Associare un pannello a un account in seguito potrebbe non funzionare. Per la procedura di ripristino, consulta [Ottenere l’accesso adb e root](/it/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

La schermata iniziale di Shelly non permette di aprire le Impostazioni Android.

- **X2i:** con le versioni precedenti del firmware, le opzioni sviluppatore si sbloccavano dall’app Impostazioni di Shelly. Un proprietario segnala che con la versione 2.8.4 questo metodo non funziona più. Vedi [Sbloccare la modalità sviluppatore](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Altri modelli Wall Display:** non è stato confermato un metodo analogo. Considera la rimozione irreversibile a meno che tu non sappia come riattivare il debug.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Per aprire le opzioni sviluppatore, tocca sette volte il numero di versione nell’app Impostazioni del pannello. Il debug tramite USB funziona attraverso l’app di diagnostica. Vedi [Ottenere l’accesso adb e root](/it/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Se il debug di rete è stato disattivato, per riattivarlo devi ripetere quel passaggio tramite USB.

</div>

<a id="other-panels"></a>

## Altri pannelli

<div class="removal-make" data-make="other">

Prima di rimuovere ha-paneld, verifica come riattivare il debug. Se la procedura richiede le Impostazioni Android, assicurati di poterle aprire dalla schermata iniziale del pannello o da un altro launcher.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Aprire le Impostazioni Android da ha-paneld

Finché è installato, ha-paneld può aprire le Impostazioni Android anche se la schermata iniziale del produttore non lo consente. Dopo la rimozione di ha-paneld, questa possibilità viene meno.

1. Se la barra di navigazione di ha-paneld è nascosta, scorri verso l’alto dal bordo inferiore per visualizzarla.
2. Se manca la barra o il pulsante **Launcher**, apri **Configura** nella pagina di ha-paneld. Imposta **Modalità barra di navigazione** su **Sempre attiva**.
3. Tocca **Launcher**, il pulsante con il robot Android.
4. Tocca **Impostazioni**. Se si è aperto un altro launcher, cerca lì le Impostazioni.

Se si apre la schermata iniziale del produttore, torna in **Configura** e ripristina la selezione automatica per **App launcher**.

Se la dashboard ricompare da sola, apri le impostazioni avanzate in **Configura**. Disattiva **Blocca Android sulla dashboard** (**Blocco chiosco** prima della versione 0.9.6).

Su uno Shelly Wall Display questa procedura richiede ha-paneld 0.9.9 o successivo. È stata verificata solo su un X2i.

Se non riesci ad accedere alle Impostazioni Android in questo modo, non disinstallare ha-paneld manualmente.

<a id="what-removal-does"></a>

## Cosa succede durante la rimozione

1. Panel Assistant prova a ripristinare il launcher del pannello e a riattivare le app del produttore che aveva disattivato.
2. Se la schermata iniziale non è tornata sotto il controllo di un altro launcher, Panel Assistant si ferma prima della disinstallazione. Alcune app o impostazioni del produttore potrebbero essere già cambiate.
3. Prova a ripristinare le impostazioni del produttore e dello schermo che ha modificato durante l’installazione. Se non ci riesce, può comunque disinstallare ha-paneld.
4. Controlla di nuovo la schermata iniziale, poi disinstalla ha-paneld.

Dalla versione 1.1.0-rc2, la rimozione annulla anche l’eventuale aggiornamento del motore del browser installato con la versione 1.1.0-rc2 o successiva dell’app del pannello. Gli altri aggiornamenti rimangono sul pannello. Il firmware del pannello potrebbe disattivare il debug di rete in seguito, anche dopo un riavvio.

Se la rimozione si interrompe a metà, segui le indicazioni del messaggio di errore prima di riprovare.

<a id="reinstalling-this-panel"></a>

## Reinstallare ha-paneld su questo pannello

1. Riattiva il debug. Consulta la sezione dedicata al tuo pannello qui sopra e la guida [Preparare un pannello](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Segui le istruzioni in [Aggiungere un pannello](/it/install/installing-ha-paneld/).
3. [Ripristina le impostazioni](/it/manage/install-safety/#backed-up-before-app-updates) dal backup che hai scaricato.

Panel Assistant 1.0 elimina i suoi backup alla rimozione del pannello. Panel Assistant 1.1 conserva i backup di un pannello rimosso per 30 giorni.

Nella versione 1.1, un amministratore può ripristinare un backup dopo che hai aggiunto di nuovo il pannello. Nella barra laterale di Panel Assistant, apri **Tutti i pannelli**, **Backup**, **Ripristina da un altro pannello**.

<a id="removing-the-integration"></a>

## Rimuovere l’integrazione

1. Per prima cosa rimuovi ha-paneld da tutti i pannelli. Disinstallare l’integrazione non rimuove l’app dai pannelli.
2. In Panel Assistant 1.1, apri **Backup** nella barra laterale di Panel Assistant ed elimina i backup che non vuoi conservare. Se non ci sono più pannelli, questa voce scompare dalla barra laterale dopo un riavvio.
3. In Home Assistant 2026.11 o versioni successive, apri Panel Assistant in **Impostazioni**, **Marketplace** e scegli **Disinstalla** dal menu con i tre puntini. Nelle versioni precedenti, apri Panel Assistant in HACS e scegli **Rimuovi** dallo stesso menu.
4. Riavvia Home Assistant.

Alcuni file delle impostazioni rimangono nella cartella di configurazione di Home Assistant insieme ai backup che hai conservato. Puoi eliminare l’utente **Panel Assistant** che la versione 1.1 potrebbe aver creato.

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
          ? 'Il menu di questo firmware include F-Droid. Prima di rimuovere ha-paneld, installa da lì un launcher di app e verifica che apra le Impostazioni Android.'
          : 'Questo firmware non offre un modo per aprire le Impostazioni Android dal pannello. Per ripristinare il debug serve l’app eWeLink sul telefono con il pannello già associato a un account, oppure un avvio in modalità di ripristino con un computer. L’avvio in modalità di ripristino cancella tutti i dati del pannello. Se il pannello è già associato, aggiornalo prima alla versione 4.0.0 o successiva.';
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
