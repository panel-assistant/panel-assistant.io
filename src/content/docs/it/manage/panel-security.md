---
title: Account del pannello e sicurezza della rete
description: Scegli l'account Home Assistant usato dal pannello e pianifica il suo accesso alla rete.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## Quale account Home Assistant usa il pannello?

Quando aggiungi un nuovo pannello da Panel Assistant, l’accesso dal browser del pannello inizia normalmente con l’account Home Assistant già connesso sul computer. Quell’account può caricare le plance e comunicare con Home Assistant in base alle sue autorizzazioni.

Durante una prima installazione tramite rete con Panel Assistant 1.1 e un’app del pannello compatibile, il pannello può passare all’account condiviso di Panel Assistant, utilizzabile solo in locale. Devi eseguire la configurazione come amministratore di Home Assistant e il pannello deve connettersi a Home Assistant tramite una connessione HTTPS considerata attendibile dal pannello. Panel Assistant crea questo utente non amministratore quando serve. Le installazioni tramite USB e i pannelli che usano HTTP conservano l’accesso usato nella configurazione. I pannelli esistenti mantengono l’accesso attuale finché non scegli di cambiarlo. Puoi usare un utente non amministratore separato e già esistente se vuoi consentire l’accesso alle plance senza consentire l’accesso alle impostazioni di Home Assistant.

Home Assistant salva inoltre una plancia e un tema predefiniti per ciascun utente. Un utente del pannello può avere una plancia a parete e un aspetto propri senza modificare le scelte sul telefono o sul computer. Il renderer integrato usa la plancia predefinita quando **Plancia principale** è impostata su **Auto**. Una plancia selezionata nelle impostazioni del pannello ha la precedenza. L’impostazione **Tema della plancia** consente di scegliere **Segui Home Assistant**, **Chiaro** o **Scuro** per questo pannello senza cambiare la modalità chiara o scura salvata nel profilo Home Assistant. Un tema di Home Assistant con un nome e una sola modalità continua a usare la propria modalità.

Puoi assegnare all'utente del pannello voci e ordine della barra laterale, lingua, fuso orario e formati di numeri, date e ore propri in **Home Assistant → Profilo utente → Generale**. Le preferenze della barra laterale contano quando la barra è visibile; il renderer integrato nasconde la barra laterale ancorata al primo avvio. Nascondere una voce della barra laterale non ne limita l'accesso. Vedi la [guida al profilo utente di Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/) per queste impostazioni dell'account.

### Cambiare l'accesso del pannello

In Home Assistant, apri **Panel Assistant**, seleziona il pannello, poi apri la sua scheda **Configura**. In **Accesso dal browser**, scegli **Riconnetti** e **Copia link**. Apri quel link in una finestra privata del browser, accedi a Home Assistant come l'utente esistente che vuoi far usare al pannello e lascia che il browser ritorni al pannello. Una finestra privata aiuta quando il browser abituale è già connesso come amministratore. Puoi anche aprire **Configura** direttamente sul pannello e avviare lì l'accesso tramite browser. Se Home Assistant segnala poi una mancata corrispondenza dell'utente del pannello in **Impostazioni → Riparazioni**, conferma che il nuovo utente indicato sia quello che hai scelto.

Per completare l'accesso, il browser deve poter raggiungere sia Home Assistant sia l'indirizzo locale del pannello. Anche il pannello deve poter raggiungere Home Assistant. Se hai aperto Configura da remoto tramite Home Assistant ma il browser non può raggiungere l'indirizzo locale del pannello, completa l'accesso mentre sei connesso alla rete del pannello oppure direttamente sul pannello.

## Mettere il pannello su una rete separata

Un pannello può usare una VLAN senza accesso a internet se il firewall continua a consentire al pannello e a Home Assistant di raggiungersi a vicenda e un browser sulla tua rete può raggiungere il pannello quando qualcuno deve accedere. Il pannello usa l'indirizzo locale di Home Assistant per l'accesso e per la plancia. Anche Home Assistant deve poter raggiungere il pannello per la gestione e gli aggiornamenti.

Panel Assistant può scaricare un aggiornamento verificato dell’app del pannello sulla macchina di Home Assistant e inviarlo al pannello tramite la rete locale. Home Assistant deve comunque poter accedere alla fonte degli aggiornamenti. Sui pannelli supportati, Panel Assistant può anche scaricare un aggiornamento verificato di WebView e inviarlo tramite la connessione autenticata del pannello, anche durante un aggiornamento dell’app del pannello. Questa modalità funziona anche se il pannello non ha accesso a Internet. Se Home Assistant non può fornire il file WebView, il pannello tenta di scaricarlo direttamente. Anche durante la prima installazione tramite rete, la fase gestita di aggiornamento di WebView scarica il file direttamente sul pannello. Questi download diretti richiedono l’accesso a Internet sul pannello. Pianifica anche il [percorso di aggiornamento di WebView](/it/hardware/guides/update-the-webview/) supportato dal tuo pannello.

La separazione della rete limita quali dispositivi possono raggiungere l'interfaccia web e l'API del pannello. Non riduce i diritti di un account Home Assistant già connesso sul pannello. Se il pannello usa un account amministratore, quell'accesso rimane un accesso amministratore anche su una VLAN isolata. Scegli l'account e le regole del firewall in base a ciò di cui ti fidi sulla parete e sulla rete locale.

L'interfaccia web del pannello e i controlli ordinari presuppongono una rete locale fidata. Il [riferimento sulla sicurezza](/it/reference/security/) descrive il modello di fiducia.
