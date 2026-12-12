---
title: Pacchetti del produttore
description: Impedire a un'app invasiva del produttore di riavviarsi all'avvio e sovrapporsi alla plancia, in modo reversibile e solo per i pacchetti che scegli.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Un aggiornamento del firmware può lasciare sul pannello un'app del produttore che si riavvia all'accensione e disegna un widget mobile sopra la plancia. Sul Sonoff NSPanel Pro 120, ad esempio, un aggiornamento del firmware ha lasciato `com.eWeLinkControlPanel` in avvio automatico, con un widget di controllo sovrapposto a qualsiasi contenuto mostrato dal pannello. L'app del pannello può neutralizzare pacchetti di questo tipo, ma solo quelli che indichi.

## Cosa fa

L'app del pannello esegue tre azioni privilegiate in background. Aspetta che la prima configurazione sia completata prima di applicare le tue selezioni. All'avvio, se è disponibile l'accesso root o l'helper root, l'app riapplica le selezioni salvate ai pacchetti idonei.

| Passaggio                             | Meccanismo                                  | Effetto                                                                                    |
| ------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Arresto forzato                       | `am force-stop <pkg>`                       | Arresta l'app e rimuove eventuali widget mobili che stava mostrando.                       |
| Disabilitazione dell'avvio automatico | `pm disable-user --user 0 <pkg>`            | Impedisce il riavvio dell'app alla prossima accensione. Reversibile con `pm enable <pkg>`. |
| Blocco delle sovrapposizioni          | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Rimuove il permesso di disegnare una finestra mobile sopra la plancia.                     |

Tutte e tre sono azioni privilegiate, quindi la funzione richiede **root o l'[helper root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Sui pannelli come il [Tuya TPA10](/it/hardware/panels/tuya/tpa10/), dove l'app non può accedere direttamente a root, un helper funzionante esegue i comandi `STOP`, `DISABLE` e `OVERLAY`.

## Come usarla

Gestisci i pacchetti del produttore nella scheda **Installa** dell'interfaccia web del pannello. Può essere necessario quando configuri un pannello o dopo un aggiornamento del firmware.

Apri direttamente l'indirizzo del pannello, per esempio `http://<panel-ip>:8888/install` con la porta predefinita. **Visita**, nella pagina del dispositivo in Home Assistant, può aprire l'interfaccia web del pannello o la sua pagina nella barra laterale di Panel Assistant. Nell'interfaccia web del pannello, apri **Installa** e cerca la scheda **Pacchetti del produttore**.

Premi **Trova un pacchetto…** per aprire un elenco delle app sul pannello che potresti voler controllare, raggruppate per facilitare la scelta:

- **Consigliati per questo pannello**: app del firmware segnalate dal profilo hardware. Il profilo NSPanel Pro include `com.eWeLinkControlPanel`, che compare quando il pacchetto è installato e idoneo. Ogni voce ha **etichette** (per esempio `vendor` per le app del produttore del pannello, `chipset` per le app di fabbrica e di test del produttore del chip, `overlay` o `boot`) e una breve **nota** dal profilo che spiega perché è nell'elenco.
- **Altre app**: app sul pannello che non fanno parte dei componenti di base di Android. Su un pannello senza un profilo noto, è qui che puoi cercare i componenti aggiuntivi del produttore con una voce nel launcher o l'autorizzazione a mostrare contenuti in sovrapposizione. Se un pacchetto non è elencato, puoi inserirne direttamente il nome.
- **Maggiore utilizzo della CPU**: i pacchetti che usano più CPU al momento. I pacchetti protetti vengono mostrati come riferimento, senza pulsanti di azione. Limita solo un pacchetto che riconosci.

Scegli **Controlla** (o **Limita** nella versione 1.0.7) per un pacchetto idoneo, oppure digita il nome del pacchetto se lo conosci. Se compare **Controlla tutti i consigliati** (o **Limita tutte le app consigliate** nella versione 1.0.7), il pulsante seleziona i pacchetti consigliati, idonei e installati sul pannello. Non occorre salvare separatamente. La scheda elenca i pacchetti selezionati, ognuno con il pulsante **Riabilita**. Anche il selettore offre **Riabilita** per i pacchetti idonei che erano già disabilitati.

In una nuova configurazione non ci sono pacchetti selezionati. Senza root o l'helper root, la scheda rimane visibile ma bloccata, con una spiegazione dell'accesso mancante. Nell'app del pannello 1.0.7, se la modalità **Protetta** è attiva e apri l'indirizzo web del pannello da un altro dispositivo, approva **Limita**, **Limita tutte le app consigliate** o **Riabilita** sul pannello stesso.

## Sicurezza

- **Reversibile.** Usa **Riabilita** per annullare la modifica. Il pacchetto rimane installato e conserva i dati dell'app. Gli aggiornamenti dell'app o del firmware possono cambiare i pacchetti presenti. Se l'app del pannello conserva le impostazioni, conserva anche le tue selezioni.
- **I pacchetti critici vengono rifiutati.** L'app protegge l'interfaccia di sistema, Impostazioni, la telefonia, il framework Android e Panel Assistant stesso. Anche l'helper root rifiuta di arrestare o disabilitare questi pacchetti.
- **Il ripristino conserva i permessi salvati.** Quando riabiliti un pacchetto limitato dall'app del pannello, l'app tenta di ripristinare il permesso di sovrapposizione registrato prima della limitazione. Se il ripristino non riesce, conserva il permesso registrato per riprovare. Se il pacchetto è stato disabilitato al di fuori dell'app del pannello e non ha un permesso di sovrapposizione salvato, **Riabilita** tenta solo di abilitarlo.

:::caution
Stai scegliendo pacchetti da disabilitare, quindi limitati al software del produttore che riconosci. Disabilitare un launcher del produttore che usi può rendere difficile utilizzare il pannello dal suo schermo. Se riesci ancora a raggiungere l'interfaccia web del pannello, usa **Riabilita** nella scheda **Pacchetti del produttore**. Nel dubbio, lascia stare il pacchetto.
:::
