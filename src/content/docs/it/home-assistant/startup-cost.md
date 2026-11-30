---
title: Tempo aggiunto all'avvio
description: Quanto tempo aggiunge Panel Assistant all'avvio di Home Assistant, come viene contenuto e come è stato misurato.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant attende che tutte le integrazioni completino la configurazione prima di segnalare che l'avvio è terminato. Le misurazioni di questa pagina mostrano quale parte dell'attesa è dovuta a Panel Assistant 1.1 e come viene contenuta.

## Quanto tempo si aggiunge

| Pannelli | Tutti i pannelli rispondono | Pannelli spenti | Pannelli che accettano una connessione e non rispondono mai |
| -------- | --------------------------- | --------------- | ----------------------------------------------------------- |
| 1        | 0.3 s                       | 0.1 s           | 2.6 s (11.7 s nella versione 1.0)                           |
| 10       | 0.3 s                       | 0.1 s           | 2.6 s (11.7 s nella versione 1.0)                           |
| 30       | 0.4 s                       | 0.2 s           | 2.6 s (11.7 s nella versione 1.0)                           |

Ogni valore è il tempo totale di configurazione di Panel Assistant riportato da Home Assistant, calcolato come mediana di tre avvii di una nuova installazione. Circa 0,14 s sono dovuti a operazioni comuni svolte una sola volta, a prescindere dal numero di pannelli. Il resto dipende dal pannello più lento, perché i pannelli vengono configurati in parallelo. Con pannelli che rispondono, quasi tutto il tempo rimanente è dovuto al tempo di risposta del pannello stesso. Aggiungere pannelli incide quindi pochissimo. Con 30 pannelli la configurazione ha richiesto 0,06 s in più rispetto a un solo pannello.

Nelle stesse misurazioni, nessuna operazione propria di Panel Assistant ha bloccato il ciclo degli eventi di Home Assistant per più di 0,03 s consecutivi durante la configurazione. Le altre integrazioni che si avviano nello stesso momento non devono quindi aspettare.

Su una grande installazione Home Assistant in produzione, con circa 200 integrazioni e dieci pannelli, Home Assistant ha riportato 8,3 s per una build di sviluppo di Panel Assistant 1.1 precedente a queste modifiche. In quell'avvio uno dei pannelli si stava a sua volta riavviando. In 29 riavvii nel corso di una settimana, Panel Assistant ha superato una volta la soglia di avviso di Home Assistant di 10 secondi.

## Come si riduce l'attesa

- **I pannelli vengono interrogati in parallelo.** Le prime letture dello stato di funzionamento e degli aggiornamenti di ogni pannello avvengono contemporaneamente a quelle di tutti gli altri pannelli. Anche le due letture di uno stesso pannello vengono eseguite in parallelo.
- **Un pannello che non risponde non può bloccare l'avvio.** La configurazione attende al massimo 2,5 s la prima risposta di un pannello, circa il doppio del maggior tempo di prima risposta misurato da un host Home Assistant verso un pannello reale. Nella versione 1.0, un pannello che accettava la connessione senza mai rispondere ritardava l'avvio di Home Assistant di 11,7 s. La lettura prosegue in background e le entità del pannello si aggiornano appena risponde.
- **Un pannello connesso non viene mai mostrato come non disponibile.** Se un pannello apre la connessione a Home Assistant mentre la prima lettura è ancora in attesa di risposta, risulta subito connesso.
- **La ricerca di nuove versioni non ritarda l'avvio.** Si svolge in background, fuori dalla configurazione.
- **Un test garantisce che il comportamento resti invariato.** La suite di test di Panel Assistant configura 30 pannelli. Il test fallisce se un pannello che non risponde mai blocca la configurazione o se la configurazione raggiunge la soglia di 10 secondi oltre la quale Home Assistant segnala una configurazione lenta. La soglia viene verificata sia con pannelli che rispondono sia con pannelli che non rispondono mai.

A ogni avvio di Home Assistant, Panel Assistant scrive nel log una riga di livello info con il proprio tempo di configurazione, il numero di pannelli, il pannello più lento e il numero di pannelli che non avevano risposto entro il tempo di attesa. Per impostazione predefinita Home Assistant nasconde le righe di questo livello. Per vederla, aggiungi questo blocco a `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Come è stato misurato

- **Produzione, in sola lettura.** I tempi di configurazione riportati da Home Assistant sono stati letti tramite la sua API WebSocket (`integration/setup_info`). La misurazione ha incluso il log di Core di 29 riavvii nell'arco di una settimana. Il tempo di risposta dell'API locale di ogni pannello è stato misurato tre volte dall'host di Home Assistant.
- **Sviluppo.** Una nuova installazione di Home Assistant, della stessa versione usata dalla suite di test, è stata avviata tre volte per ciascun numero di voci di Panel Assistant (1, 10 e 30), con pannelli simulati sulla stessa macchina. I pannelli simulati rispondevano dopo il tempo di risposta misurato dall'host di produzione, rifiutavano la connessione (pannello spento) oppure l'accettavano senza mai rispondere (pannello bloccato). Una piccola integrazione di supporto ha registrato le fasi di configurazione di Panel Assistant, i ritardi del ciclo degli eventi e ogni richiesta ricevuta dai pannelli simulati. Un'esecuzione di debug ha segnalato ogni callback del ciclo degli eventi che ha richiesto più di 0,02 s.
- **Importazioni.** Il caricamento del codice di Panel Assistant richiede circa 0,45 s. La maggior parte del tempo serve per la libreria di streaming audio usata dalle funzioni vocali. Home Assistant carica il codice in un thread di lavoro, fuori dal ciclo degli eventi. Il caricamento avviene comunque durante la configurazione. Home Assistant accetta connessioni dai pannelli prima che l'avvio termini. Per un pannello che si connette prima che il server vocale sia disponibile, lo streaming vocale resta indisponibile su quella connessione.
