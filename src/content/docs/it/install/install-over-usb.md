---
title: Installare tramite USB
description: Installa l'app del pannello dal browser con un cavo USB, prima di montare il pannello a parete.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installa l'app del pannello dal browser con un cavo USB. Non serve attivare il debug di rete (ADB) sul pannello.

Se il pannello è cablato direttamente alla rete elettrica, disattiva l’interruttore automatico del circuito prima di staccare il pannello dalla parete. Lascialo disattivato finché il pannello è collegato a un computer.

Su un Sonoff NSPanel Pro 120P, l’uso della porta USB può cancellare le app e le impostazioni del pannello, quindi [prova prima tramite rete](/it/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Cosa serve

- L'[integrazione Panel Assistant](/it/home-assistant/custom-integration/) e un account amministratore di Home Assistant.
- Chrome, Edge o un altro browser basato su Chromium. Firefox e Safari non funzionano.
- Un cavo USB per il trasferimento dei dati. Alcuni cavi forniscono solo alimentazione.
- Il [**debug USB** attivato](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) nelle opzioni sviluppatore del pannello.
- Accesso alla porta USB, che può trovarsi all’interno dell’involucro. Consulta la [pagina hardware](/it/hardware/) del tuo modello o chiedi al venditore. Se la pagina indica che l’accesso USB non è stato verificato, chiedi istruzioni al fornitore prima di procedere all’installazione.

<a id="it-starts-inside-home-assistant"></a>

## Si comincia dentro Home Assistant

1. Se il pannello è cablato direttamente alla rete elettrica, verifica che l’interruttore automatico del circuito sia disattivato. Collega il pannello al computer su cui usi il browser, non al server Home Assistant.
2. In Home Assistant, vai su **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione** e scegli **Panel Assistant**.
3. Scegli **Installa tramite USB su questo computer**, poi **Apri il programma di installazione USB**.
4. Mantieni la versione consigliata e premi **Continua**.
5. Si apre una nuova finestra. Tienila aperta, lascia il cavo collegato e assicurati che Home Assistant resti raggiungibile finché il programma non segnala che l’installazione è completa.
6. Premi **Trova il mio pannello** e scegli il pannello nell’elenco.
7. Se il pannello chiede di consentire il debug USB, seleziona **Consenti sempre da questo computer** e approva la richiesta.
8. Conferma l’installazione quando richiesto.
9. Se il pannello non è connesso al Wi-Fi, scegli la tua rete nel programma di installazione. Se invece il programma di installazione apre le impostazioni Wi-Fi del pannello, connettiti da lì. Puoi saltare questo passaggio e connetterti più tardi, ma la connessione è necessaria per la configurazione.

Quando il computer e il pannello sono sulla stessa rete, il programma di installazione apre automaticamente la procedura guidata di configurazione del pannello. Se il programma si interrompe o segnala che sul pannello è già attivo l’accesso a un’altra istanza di Home Assistant, segui le sue istruzioni. Se te lo chiede, completa la configurazione sullo schermo del pannello.

<a id="if-something-goes-wrong"></a>

## Se qualcosa va storto

- **Il pannello non compare nell’elenco:** verifica che il debug USB sia attivo, poi prova un altro cavo. Premi di nuovo **Trova il mio pannello**.
  - Su Windows anche la mancanza di un driver USB può impedire al pannello di comparire nell’elenco. Di norma i computer Mac e Linux non ne hanno bisogno.
- **Il cavo si è scollegato:** ricollegalo e attendi che il pannello si avvii. Se ti viene chiesto di riprovare, premi **Riprova**, poi **Trova il mio pannello**.
- **La finestra del programma di installazione si è chiusa:** riaprila da Home Assistant nello stesso browser e scegli la stessa versione. Se i controlli vanno a buon fine, il programma riprende dal punto salvato.

<a id="afterwards"></a>

## Dopo l'installazione

Se hai saltato la connessione Wi-Fi, apri **Impostazioni di rete** sullo schermo del pannello oppure l’app Impostazioni del pannello. Da lì, collegati alla tua rete.

Se il pannello non appare in Home Assistant dopo la configurazione, scegli di nuovo **Aggiungi integrazione** e **Panel Assistant**. Poi scegli **Aggiungi un pannello della tua rete** e inserisci l’[indirizzo del pannello](/it/install/installing-ha-paneld/#over-the-network).

Puoi eseguire di nuovo il programma di installazione USB su un pannello su cui l’app è già presente, ma il programma non la aggiorna. Per aggiornarla, vedi [Aggiornamenti e ripristino](/it/manage/updates-and-recovery/).
