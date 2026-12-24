---
title: Installare tramite USB
description: Metti in funzione un pannello nuovo dal browser con un cavo USB, prima di montarlo a parete.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

L'installazione via USB è pensata per un pannello ancora nella scatola o il cui software del produttore rende difficile l'accesso alla rete. Collega il pannello al computer che stai usando e il browser installa l'app del pannello direttamente attraverso il cavo. Il pannello non necessita di ADB di rete. Il browser deve rimanere connesso a Home Assistant, che fornisce la versione verificata. La maggior parte delle persone usa questa procedura una sola volta, prima di montare il pannello.

## Si comincia dentro Home Assistant

Il programma di installazione USB viene avviato da un amministratore da Home Assistant: vai su **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione**, scegli **Panel Assistant**, poi **Installa tramite USB su questo computer**. Il link **Aggiungi pannello** nella pagina Panel Assistant della barra laterale apre la stessa scelta. Home Assistant verifica la versione rilasciata e la passa all’installatore, che si apre in una propria finestra sicura. Per questo non c'è un pulsante di installazione su questo sito: la pagina che esegue l'installazione accetta soltanto una versione rilasciata proveniente dal tuo Home Assistant, quindi sul pannello non arriva nulla che Home Assistant non abbia verificato.

## Cosa serve

- L'[integrazione](/it/home-assistant/custom-integration/) installata e un account amministratore.
- Un browser basato su Chromium, come Chrome o Edge. Firefox e Safari non possono comunicare con i dispositivi USB.
- Un cavo USB per il trasferimento dei dati dal pannello al computer su cui è in esecuzione quel browser. Non collegarlo al server Home Assistant.
- Accesso alla porta USB del pannello. Su un pannello a parete la porta può trovarsi sul retro o all’interno dell’involucro. Consulta prima la [pagina hardware](/it/hardware/) del tuo modello. Se non indica dove si trova la porta, chiedi al venditore. Se il pannello è cablato direttamente alla rete elettrica, disattiva l’interruttore automatico del circuito prima di staccare il pannello dalla parete e lascialo disattivato finché il pannello è collegato a un computer.
- Il debug USB attivato nelle opzioni sviluppatore del pannello. Se il pannello mostra una richiesta di autorizzazione quando lo colleghi, qualcuno davanti al pannello deve accettarla; alcuni pannelli non la mostrano mai. Le [pagine sull'hardware](/it/hardware/) indicano le procedure di debug note e identificano i modelli il cui accesso USB iniziale non è ancora verificato.

## Come funziona

1. Seleziona **Apri il programma di installazione USB**. Nella pagina che si apre, mantieni la versione consigliata e premi **Continua**. Home Assistant offre le versioni compatibili più recenti che riesce a verificare. Le versioni di prova sono contrassegnate e vengono offerte quando l'integrazione in esecuzione le consente.
2. Il programma di installazione si apre in una nuova finestra e verifica la versione rilasciata. Premi **Trova il mio pannello** e scegli il pannello nell’elenco del browser.
3. Se il pannello chiede di consentire il debug USB, seleziona **Consenti sempre da questo computer** e approva sullo schermo del pannello. Alcuni pannelli non lo chiedono e il programma di installazione prosegue direttamente.
4. Per una nuova installazione, conferma prima che l'app venga copiata o installata. Se è già installata esattamente la build selezionata, Continua ne completa la configurazione. Se è già installata un'altra build dell'app, l'installer la riconnette a Panel Assistant abilitando ADB di rete quando necessario; non installa un aggiornamento.
5. Lascia collegato il cavo e tieni aperta la finestra del programma di installazione finché non segnala che l’installazione è completa. Se il pannello non è ancora connesso al Wi-Fi, il programma di installazione apre le impostazioni Wi-Fi sul pannello tramite USB, attende mentre lo colleghi lì e prosegue poi con la configurazione nella stessa scheda non appena il pannello riceve un indirizzo sulla tua rete. Puoi anche saltare questo passaggio e collegare il Wi-Fi più tardi dallo schermo del pannello. Quando il computer è sulla stessa rete, il programma apre automaticamente la procedura guidata del pannello; se ti chiede di terminare sullo schermo del pannello o segnala che sul pannello è già attivo l’accesso a un’altra istanza di Home Assistant, segui le istruzioni che mostra.

Se il pannello non compare nell’elenco del browser, verifica che il debug USB sia attivo, poi prova un altro cavo. Alcuni cavi alimentano il pannello senza trasmettere dati. Su Windows anche la mancanza di un driver USB può impedire al pannello di comparire nell’elenco. Di norma i computer Mac e Linux non richiedono driver aggiuntivi.

Se il cavo si scollega durante l’installazione, ricollegalo e attendi che il pannello si avvii. Se il messaggio di errore ti invita a riprovare, premi **Riprova** e poi **Trova il mio pannello**. Se la finestra del programma di installazione è stata chiusa, riaprila da Home Assistant nello stesso browser e scegli la stessa versione. Il programma di installazione tramite USB può riprendere dal punto salvato per lo stesso pannello e la stessa versione, se i controlli vanno a buon fine. Se si interrompe, segui le istruzioni sullo schermo.

## Dopo l'installazione

Il pannello sta eseguendo l’app. Se hai saltato la connessione al Wi-Fi durante l’installazione, usa **Impostazioni di rete** sullo schermo del pannello (o l’app Impostazioni del pannello) per collegarlo alla tua rete: sia la procedura guidata di configurazione sia la connessione a Home Assistant ne hanno bisogno. Se il pannello non appare in Home Assistant dopo aver completato la configurazione, vai su **Impostazioni**, **Dispositivi e servizi**, **Aggiungi integrazione**, scegli **Panel Assistant**, poi **Aggiungi un pannello della tua rete** e inserisci l’indirizzo del pannello. Il programma di installazione USB non aggiorna un pannello su cui l'app è già presente; per questo, vedi [Aggiornamenti e ripristino](/it/manage/updates-and-recovery/).
