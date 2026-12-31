---
title: Primi passi
description: Da un pannello Android a parete non configurato alla tua plancia di Home Assistant in pochi minuti, con Home Assistant che ti guida a ogni passaggio.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ti servono Home Assistant 2026.8.3 o successivo e un pannello a parete ARM con Android 8.0 o successivo e accesso al debug. Controlla prima il tuo modello nella [guida ai pannelli](/it/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Installa l’integrazione

- **2026.11 o successivo:** apri **Impostazioni**, poi **Marketplace** e installa Panel Assistant. Riavvia se richiesto.
- **Da 2026.8.3 a 2026.10:** [installa l’integrazione tramite HACS](/it/home-assistant/custom-integration/), poi riavvia Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Attiva il debug

1. Sulla maggior parte dei pannelli, apri **Impostazioni**, poi **Informazioni** e tocca **Numero build** sette volte.
2. In **Impostazioni**, apri **Opzioni sviluppatore**.
3. Per l’installazione tramite USB, attiva il **debug USB**. Per l’installazione via rete, attiva invece **ADB di rete sulla porta TCP 5555**.
4. Su un Sonoff NSPanel Pro nuovo, apri l’app eWeLink preinstallata sul pannello almeno una volta prima dell’installazione.

Non tutti i pannelli hanno un interruttore per ADB di rete. Consulta la [pagina hardware](/it/hardware/) del tuo modello per trovare un altro metodo. Se l’accesso tramite rete non è disponibile, usa USB dopo aver verificato che il tuo modello supporti il debug USB e disponga di una porta dati USB. Vedi [Prepara il pannello](/it/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Aggiungi il pannello

In Home Assistant, vai su **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione** e scegli **Panel Assistant**.

<a id="over-usb"></a>

### Tramite USB

Puoi configurare un pannello nuovo prima di montarlo sulla parete. Se il pannello è collegato alla rete elettrica, disattiva l’interruttore automatico prima di staccarlo dalla parete. Lascialo disattivato finché il pannello è collegato a un computer.

Usa un computer con Chrome, Edge o un altro browser basato su Chromium e un cavo dati USB. Su un Sonoff NSPanel Pro 120P, l’installazione tramite USB può cancellare le app e le impostazioni del pannello, quindi [prova prima via rete](/it/hardware/panels/sonoff/#gaining-adb-and-root-access).

Prima o dopo l’installazione, collega il pannello al Wi-Fi dall’app Impostazioni del pannello. Per assistenza, vedi [Installa tramite USB](/it/install/install-over-usb/).

Scegli **Installa tramite USB su questo computer**, poi **Apri il programma di installazione USB**. Mantieni la versione consigliata e premi **Continua**.

<div class="pa-steps" role="region" aria-label="Installazione tramite USB, passo dopo passo" tabindex="0">
<figure>
<figcaption><span>1</span> Scegli Installa tramite USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Il passaggio Configura un pannello in Home Assistant, con le opzioni Aggiungi un pannello della tua rete o Installa tramite USB su questo computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Il passaggio Configura un pannello in Home Assistant, con le opzioni Aggiungi un pannello della tua rete o Installa tramite USB su questo computer">
</figure>
<figure>
<figcaption><span>2</span> Collega il pannello, premi Trova il mio pannello e scegli il pannello nell’elenco del browser</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="Il programma di installazione USB chiede di collegare il pannello e premere Trova il mio pannello">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="Il programma di installazione USB chiede di collegare il pannello e premere Trova il mio pannello">
</figure>
<figure>
<figcaption><span>3</span> Consenti il debug sul pannello se richiesto</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="Il programma di installazione USB attende mentre tocchi Consenti sullo schermo del pannello">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="Il programma di installazione USB attende mentre tocchi Consenti sullo schermo del pannello">
</figure>
<figure>
<figcaption><span>4</span> Premi Installa</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="Il programma di installazione USB è pronto a installare, con un unico pulsante Installa">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="Il programma di installazione USB è pronto a installare, con un unico pulsante Installa">
</figure>
<figure>
<figcaption><span>5</span> Fatto</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="Il programma di installazione USB conferma l’installazione e apre la configurazione del pannello">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="Il programma di installazione USB conferma l’installazione e apre la configurazione del pannello">
</figure>
</div>

<a id="on-your-network"></a>

### Sulla tua rete

Usa questa opzione se il pannello è già sulla parete. Collegalo alla tua rete dall’app Impostazioni del pannello. Cerca il suo indirizzo nell’app, se visualizzato, oppure nell’elenco dei dispositivi connessi al router.

<div class="pa-steps" role="region" aria-label="Aggiunta di un pannello sulla tua rete, passo dopo passo" tabindex="0">
<figure>
<figcaption><span>1</span> Scegli Aggiungi un pannello della tua rete</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Il passaggio Configura un pannello in Home Assistant, con le opzioni Aggiungi un pannello della tua rete o Installa tramite USB su questo computer">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Il passaggio Configura un pannello in Home Assistant, con le opzioni Aggiungi un pannello della tua rete o Installa tramite USB su questo computer">
</figure>
<figure>
<figcaption><span>2</span> Inserisci l’indirizzo del pannello</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Il passaggio Aggiungi un pannello, con l’indirizzo IP del pannello inserito">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Il passaggio Aggiungi un pannello, con l’indirizzo IP del pannello inserito">
</figure>
<figure>
<figcaption><span>3</span> Scegli una versione, se richiesto</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Il passaggio Scegli una versione, con la versione più recente in cima all’elenco">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Il passaggio Scegli una versione, con la versione più recente in cima all’elenco">
</figure>
<figure>
<figcaption><span>4</span> Consenti il debug, se richiesto</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant attende che tu selezioni Consenti sempre da questo computer e tocchi Consenti sul pannello. Poi prosegue automaticamente">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant attende che tu selezioni Consenti sempre da questo computer e tocchi Consenti sul pannello. Poi prosegue automaticamente">
</figure>
</div>

Se il pannello chiede se consentire il debug, seleziona **Consenti sempre da questo computer** e tocca **Consenti**. Poi conferma l’installazione.

<a id="4-finish-the-setup-wizard"></a>

## 4. Completa la configurazione guidata

Dopo un’installazione via rete, completa la configurazione sul pannello oppure apri il link alla configurazione proposto da Home Assistant. Apri il link in un browser sulla stessa rete del pannello. Se Home Assistant ti chiede di verificare di nuovo, completa la configurazione, poi seleziona **Invia** in Home Assistant.

Dopo un’installazione tramite USB, segui le istruzioni nella finestra del programma di installazione.

Il pannello si connette con l’account Home Assistant con cui accedi. Se nel browser hai effettuato l’accesso con il tuo account, anche il pannello potrebbe connettersi con quello. Per usare un account dedicato al pannello, accedi invece con quell’account.

<div class="pa-steps pa-steps--panel" role="region" aria-label="La procedura guidata di configurazione del pannello, passo dopo passo" tabindex="0">
<figure>
<figcaption><span>1</span> Dai un nome al pannello</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Il passaggio Assegna un nome al pannello, con i campi ID pannello e Nome leggibile ed esempi di ID delle entità">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Il passaggio Assegna un nome al pannello, con i campi ID pannello e Nome leggibile ed esempi di ID delle entità">
</figure>
<figure>
<figcaption><span>2</span> Accedi a Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="La procedura guidata propone l’accesso da questo browser o dal pannello, usando l’account Home Assistant con cui il pannello deve connettersi">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="La procedura guidata propone l’accesso da questo browser o dal pannello, usando l’account Home Assistant con cui il pannello deve connettersi">
</figure>
<figure>
<figcaption><span>3</span> Scegli la plancia e l’area</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="La procedura guidata con una plancia e un’area di Home Assistant selezionate per il pannello">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="La procedura guidata con una plancia e un’area di Home Assistant selezionate per il pannello">
</figure>
<figure>
<figcaption><span>4</span> Attiva il filtro delle entità, se richiesto</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="La procedura guidata consiglia il filtro delle entità per questo pannello e mostra il numero di entità di Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="La procedura guidata consiglia il filtro delle entità per questo pannello e mostra il numero di entità di Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Tutto pronto</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="La procedura guidata conferma che il pannello è configurato e mostra la plancia">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="La procedura guidata conferma che il pannello è configurato e mostra la plancia">
</figure>
</div>

Se la procedura guidata mostra un avviso sul motore del browser del pannello, segui la [guida WebView](/it/hardware/guides/update-the-webview/). Puoi completare la procedura guidata, ma Home Assistant attende che il pannello sia in grado di mostrare la tua plancia.
