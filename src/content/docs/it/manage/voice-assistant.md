---
title: Assistente vocale
description: Trasformare il microfono di un pannello in un assistente vocale per Assist in Home Assistant, parole di attivazione, pipeline, annunci e risoluzione dei problemi.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Un pannello con microfono può fungere da assistente vocale per [Assist](https://www.home-assistant.io/voice_control/) in Home Assistant. Ascolta una parola di attivazione, trasmette il tuo comando a Home Assistant e riproduce la risposta tramite l'altoparlante del pannello. Non c'è un dispositivo separato da aggiungere: l'assistente vocale è un'entità `assist_satellite.<panel>` sul dispositivo Home Assistant già esistente del pannello, e l'audio viaggia sulla stessa connessione già usata dal pannello.

:::note
La scheda Voce viene proposta quando il profilo del dispositivo dichiara un microfono, oppure quando Android segnala un microfono integrato su un pannello il cui profilo non lo specifica. Un microfono non verificato deve superare il controllo di acquisizione del pannello prima che inizi l'ascolto. Un profilo che dichiara esplicitamente l'assenza del microfono non propone Voce.
:::

## Attivazione

La voce è attiva per impostazione predefinita su una nuova installazione quando il profilo del dispositivo del pannello dichiara un microfono. Le impostazioni salvate esistenti vengono conservate. Sugli altri pannelli dove viene proposta la scheda Voce, attiva **Assistente vocale** per usarla. Disattivala se non vuoi che il pannello ascolti una parola di attivazione.

1. Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura** (ad esempio, `http://<panel>:8888/` con la porta predefinita).
2. Nella scheda **Voce**, attiva **Assistente vocale**.
3. Seleziona ogni parola di attivazione che vuoi far ascoltare al pannello sotto **Parole di attivazione**.
4. Sotto **Pipeline per parole di attivazione**, scegli quale pipeline Assist deve usare ogni parola selezionata.

Quando è disattivato, l'assistente vocale rilascia l'accesso al microfono. Quando un pannello connesso e compatibile segnala che l'assistente vocale è disattivato, l'integrazione Panel Assistant disabilita la relativa entità Assist in Home Assistant. Un'altra funzione attiva, come l'audio ambientale della fotocamera, può ancora usare il microfono.

## Parole di attivazione e pipeline

Il pannello include quattro parole di attivazione: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** e **Alexa**. Puoi averne diverse attive contemporaneamente, e ciascuna può puntare a una pipeline Assist diversa: una parola di attivazione può quindi rispondere in una lingua diversa, o passare a un agente di conversazione diverso, rispetto a un'altra. Lasciare una parola di attivazione sul valore predefinito usa la pipeline che Home Assistant considera attualmente preferita. Se una pipeline assegnata viene successivamente eliminata, anche quella parola di attivazione ripiega sulla pipeline preferita.

Puoi cambiare le parole di attivazione attive anche da Home Assistant stesso: le impostazioni dell’entità Assist, sotto **Impostazioni > Assistenti vocali** o nella pagina del dispositivo del pannello, mostrano lo stesso elenco e riportano le modifiche al pannello. La pipeline usata da ogni parola di attivazione viene impostata nella pagina Configura del pannello.

Il rilevamento della parola di attivazione avviene sul pannello, non nel cloud o sul server Home Assistant. Il pannello inizia a inviare audio a Home Assistant solo quando sente una parola di attivazione, e solo finché il riconoscimento vocale sta ancora ricevendo il tuo comando; smette di inviare non appena Home Assistant segnala che il comando è terminato. Quando **Conserva le clip di attivazione** è attivo, il pannello invia anche i 3 secondi di audio che precedono ogni attivazione che avvia una conversazione. Puoi così ascoltare cosa l'ha fatta scattare. Vedi [Clip di attivazione](#clip-di-attivazione).

Vuoi una parola di attivazione che non è in questo elenco? Vedi [Parole di attivazione personalizzate](/it/manage/custom-wake-words/).

## Cosa mostra il pannello

Un breve suono e un'onda indicano il momento in cui il pannello sente una parola di attivazione. Mentre ascolta, elabora o risponde, i bordi dello schermo assumono una tenue tonalità che pulsa lentamente. Il colore identifica la pipeline che risponde: Panel Assistant assegna un colore a ogni pipeline la prima volta che un qualsiasi pannello la usa e conserva quell'abbinamento, così la stessa pipeline appare uguale su ogni pannello della casa. Non c'è nulla da configurare qui.

Se l'agente di conversazione della pipeline pone una domanda successiva, il pannello ricomincia ad ascoltare da solo, senza dover ripetere la parola di attivazione.

In Panel Assistant 1.1, quando Home Assistant trasmette la risposta vocale in streaming, il pannello può iniziare a parlare appena riceve il primo audio, senza aspettare la risposta completa. Se l'agente fa un'altra domanda, il pannello torna in ascolto una volta terminata la risposta.

## Annunci e avvio di una conversazione

Una volta attivo l'assistente vocale, `assist_satellite.announce` pronuncia un messaggio sul pannello da qualsiasi automazione o script, facoltativamente preceduto da un breve suono. `assist_satellite.start_conversation` pronuncia una richiesta e poi ascolta la risposta; Home Assistant lo consente solo con un agente di conversazione che supporti l'avvio autonomo di una conversazione, cosa che l'agente integrato Home Assistant non supporta. Entrambi i servizi richiedono che l'assistente vocale sia attivo. Su un pannello senza microfono o con l'assistente vocale disattivato, usa il lettore multimediale del pannello con la voce di sintesi che preferisci. Vedi [Sintesi vocale](/it/manage/text-to-speech/#usa-una-voce-di-sintesi-vocale).

## Altri lettori nella stanza

In Panel Assistant 1.1, nelle opzioni del pannello in Home Assistant, il passaggio **Voce** include **Abbassa il volume degli altri lettori in quest'area mentre il pannello ascolta**, attivo per impostazione predefinita. L'audio dei lettori multimediali di qualsiasi integrazione in riproduzione nell'area del pannello viene abbassato o silenziato durante la conversazione, poi ripristinato. Solo il pannello scelto per rispondere alla parola di attivazione abbassa il volume nella stanza.

## Più assistenti nella stessa stanza

Se due dispositivi segnalano la stessa parola di attivazione ad Assist sulla stessa istanza Home Assistant entro due secondi l’una dall’altra, Assist ignora la seconda segnalazione. Questo vale anche se i dispositivi sono in aree diverse. Assegna loro parole di attivazione diverse per scegliere con la voce quale dispositivo risponde.

<a id="the-dashboards-own-assist-button"></a>

## Il pulsante Assist della dashboard

Dalla versione 1.1 dell'app del pannello, toccando il pulsante Assist di Home Assistant puoi avviare l'assistente vocale del pannello via HTTP o HTTPS, se **Assistente vocale** è attivo e il microfono è utilizzabile. Se il pannello non offre Assist nativo, Home Assistant apre la propria finestra di dialogo di Assist.

Per registrare dal browser, Home Assistant deve essere caricato via HTTPS. Solo le pagine che hanno la stessa origine di Home Assistant possono usare il microfono. I siti di altre origini non possono quindi registrare, nemmeno se incorporati nella dashboard. Quando una pagina registra l'audio, il rilevamento della parola di attivazione si sospende e riprende al termine della registrazione.

Per impedire al browser di registrare, disattiva **Microfono della dashboard** in Configura → Dashboard. Questa impostazione riguarda solo la registrazione dal browser.

## Impostazioni

La scheda Voce offre alcune opzioni di regolazione oltre all'elenco delle parole di attivazione:

- **Sensibilità di attivazione:** Bassa, Normale o Alta. Alta abbassa la soglia del modello della parola di attivazione: il pannello si attiva quindi più facilmente, ma è anche più probabile un'attivazione errata; Bassa richiede una corrispondenza più chiara prima dell'attivazione.
- **Guadagno del microfono (dB):** amplifica solo l'audio inviato a Home Assistant per la trascrizione, mai l'audio analizzato dal rilevatore della parola di attivazione stesso. Aumentalo se la parola di attivazione viene rilevata in modo affidabile ma i comandi pronunciati dall'altro lato della stanza vengono persi o capiti male.
- **Sorgente audio:** la sorgente audio Android usata per acquisire il microfono. Lasciala al valore predefinito (`voice_recognition`) salvo indicazioni diverse.

Panel Assistant 1.1 e l'app del pannello 1.1 aggiungono queste impostazioni alla scheda Voce.

- **Disattiva microfono** interrompe ogni ascolto sul pannello, compresi il rilevamento della parola di attivazione, Assist, l'audio ambientale della telecamera e l'ascolto da parte delle pagine della plancia. Una chiamata in corso sulla plancia, per esempio tramite una scheda citofono, rimane connessa e trasmette solo silenzio. Android può quindi continuare a segnalare che il microfono è in uso. L'impostazione è disponibile anche come interruttore sul dispositivo del pannello in Home Assistant, così puoi disattivare il microfono con un'automazione. L'eventuale comando di Android per disattivare il microfono è indipendente.
- **Sensore di rumore ambientale** (disattivato per impostazione predefinita) comunica a Home Assistant il **Livello di rumore nella stanza**, in decibel sopra il livello di riferimento del pannello in condizioni di silenzio. Dal pannello esce solo il valore numerico. L'audio non viene registrato né trasmesso. Se l'assistente vocale è disattivato, questa impostazione apre il microfono solo per la misurazione.
- **Volume vocale adattivo** (disattivato per impostazione predefinita) usa questa misura per abbassare il volume delle risposte e degli annunci in una stanza silenziosa. In una stanza rumorosa risale al volume del pannello. Richiede che il sensore di rumore ambientale sia attivo. Musica e altri contenuti multimediali restano al volume del pannello. **Volume adattivo in una stanza silenziosa (%)** imposta il livello in condizioni di silenzio, pari al 40% del volume del pannello per impostazione predefinita.

## Clip di attivazione

**Conserva le clip di attivazione** salva i 3 secondi di audio che precedono ogni attivazione che avvia una conversazione e li invia a Home Assistant. Puoi così ascoltare cosa l'ha fatta scattare, per esempio in caso di attivazione involontaria o mentre [addestri una parola di attivazione](/it/manage/custom-wake-words/#test-e-regolazione). Richiede Panel Assistant 1.1 e l'app del pannello 1.1 ed è disponibile solo quando il pannello è connesso a Panel Assistant.

Nella scheda Voce, imposta quando terminerà la raccolta scegliendo 1 ora, 1 giorno o 7 giorni. La raccolta si interrompe automaticamente alla scadenza. Home Assistant elimina ogni clip 30 giorni dopo la registrazione. Le clip sono escluse dai backup di Home Assistant. Nella pagina Configura del pannello in Panel Assistant puoi ascoltare o eliminare ogni clip, oppure scaricarle o eliminarle tutte. Ogni clip indica la parola di attivazione, il punteggio e se è seguito un comando. Solo il proprietario del pannello può avviare la raccolta. Panel Assistant, i profili e le impostazioni importate non possono attivarla.

## Risoluzione dei problemi

**Il pannello non si attiva mai.** Verifica che **Assistente vocale** sia attivo e che la parola di attivazione che pronunci sia selezionata sotto **Parole di attivazione**. Prova **Sensibilità di attivazione: Alta** e parla dal punto in cui useresti normalmente il pannello, non vicino al microfono.

**Si attiva ma non capisce il comando.** Aumenta leggermente **Guadagno del microfono (dB)** e riprova; influisce solo sull'audio inviato per la trascrizione, quindi da solo non renderà più facile l'attivazione del pannello. Se stai addestrando la tua parola di attivazione, il registro del pannello registra anche i quasi rilevamenti con il punteggio raggiunto: è il modo più diretto per capire se una parola di attivazione mancata era vicina alla soglia oppure lontana. Vedi [Parole di attivazione personalizzate](/it/manage/custom-wake-words/#test-e-regolazione).

**L'entità Assist non è disponibile o è disabilitata.** Verifica che il pannello sia connesso a Home Assistant e che **Assistente vocale** sia attivo. Con la versione 1.0.0 o successiva sia dell'app del pannello sia dell'integrazione, riabilitare l'entità Assist in Home Assistant può attivare l'assistente vocale su un pannello connesso e compatibile. Questo funziona quando l'integrazione ha disabilitato l'entità perché l'assistente vocale era disattivato. Puoi anche attivare **Assistente vocale** dalla pagina **Configura** del pannello, se l'opzione è disponibile.
