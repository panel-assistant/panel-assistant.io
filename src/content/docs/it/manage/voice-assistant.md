---
title: Assistente vocale
description: Attiva l'assistente vocale del pannello per Assist di Home Assistant, scegli le parole di attivazione e le pipeline e risolvi i problemi più comuni.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Un pannello con microfono può ricevere comandi vocali per [Assist](https://www.home-assistant.io/voice_control/) di Home Assistant e pronunciare le risposte.

<a id="turn-it-on"></a>

## Attivazione

Serve una pipeline Assist con riconoscimento vocale e sintesi vocale. Home Assistant chiama le pipeline «assistenti» e quella che crea per te potrebbe non avere nessuna delle due funzioni. Per aggiungerle, segui la [documentazione di Home Assistant su Assist](https://www.home-assistant.io/voice_control/).

1. Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura**.
2. Nella scheda **Voce**, attiva **Assistente vocale**. Dopo una nuova installazione potrebbe essere già attivo.
3. Scegli le parole di attivazione:
   - **Se nella scheda Voce compare Modifica in Tutti i pannelli**, apri **Tutti i pannelli → Impostazioni** nella barra laterale di Panel Assistant. Seleziona le parole di attivazione nella scheda **Assistente vocale**.
   - **Altrimenti**, selezionale sotto **Parole di attivazione** nella scheda **Voce** del pannello.
4. Per assegnare a una parola di attivazione una pipeline dedicata, ad esempio per un'altra lingua, espandi le impostazioni avanzate della stessa scheda. Nella scheda **Voce** del pannello, usa **Pipeline per parole di attivazione**.

Se manca l'interruttore **Assistente vocale**, il pannello non segnala la presenza di un microfono. La [pagina dell'hardware](/it/hardware/) del pannello potrebbe indicare se dispone di microfono e altoparlante.

Disattiva **Assistente vocale** per interrompere l'ascolto della parola di attivazione. Un'altra funzione, come l'audio ambientale della telecamera, può ancora usare il microfono.

Per interrompere ogni ascolto, usa [**Disattiva microfono**](#settings) (Panel Assistant 1.1 con l'app del pannello 1.1). Con l'app del pannello 1.0, disattiva **Assistente vocale** e, se presente, **Telecamera** nella pagina **Configura**.

<a id="wake-words-and-pipelines"></a>

## Parole di attivazione e pipeline

Il pannello include **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** e **Alexa**. Puoi usarne diverse contemporaneamente oppure aggiungere e [regolare](/it/manage/custom-wake-words/#testing-and-tuning) [parole di attivazione personalizzate](/it/manage/custom-wake-words/). Ogni parola di attivazione usa la pipeline preferita di Home Assistant, a meno che tu non ne scelga un'altra.

- **Panel Assistant 1.1 con l'app del pannello 1.1:** i pannelli con microfono condividono un unico elenco di parole di attivazione e pipeline. L'elenco iniziale comprende le parole già usate da questi pannelli, quindi un pannello potrebbe iniziare ad ascoltare una nuova parola. Una volta creato l'elenco, non puoi più modificare le parole di attivazione dalle impostazioni dell'entità Assist.
- **App del pannello 1.0:** ogni pannello mantiene le proprie parole di attivazione e pipeline nella pagina Configura.
- **Panel Assistant 1.0:** puoi modificare le parole di attivazione anche in **Impostazioni > Assistenti vocali**, ma non le relative pipeline.

Il pannello rileva autonomamente le parole di attivazione. Mentre l'assistente vocale ne attende una, il pannello non invia audio a Home Assistant.

Dopo l'attivazione, invia l'audio fino al termine del comando. Se l'opzione [**Conserva le clip di attivazione**](#wake-clips) è attiva, invia anche i 3 secondi di audio che precedono l'attivazione.

Dalla versione 1.1.0-rc2, anche **Voce di nuova generazione** in Home Assistant Labs fa sì che il pannello invii quei 3 secondi. In questo caso, pronuncia la parola di attivazione e il comando senza pause, perché il pannello non emette alcun suono di attivazione.

Le domande successive, le conversazioni avviate da un'automazione e il pulsante Assist della dashboard non richiedono una parola di attivazione. Anche la registrazione dalla dashboard e l'audio ambientale della telecamera possono usare il microfono.

<a id="during-a-conversation"></a>

## Durante una conversazione

Quando sente una parola di attivazione, il pannello emette un breve suono e mostra un'onda. I bordi dello schermo pulsano con un colore che identifica la pipeline. Se l'agente pone un'altra domanda, il pannello torna in ascolto senza che tu debba ripetere la parola di attivazione. Una luce arancione fissa lungo i bordi dello schermo indica che è in corso la riproduzione di un annuncio o che sta squillando una chiamata.

In Panel Assistant 1.1, il volume dei lettori multimediali in riproduzione nell'area del pannello viene abbassato o azzerato, poi ripristinato al termine della conversazione. Per impedirlo, apri il passaggio **Voce** nelle opzioni del pannello in Home Assistant. Disattiva **Abbassa il volume degli altri lettori in quest'area mentre il pannello ascolta**.

Se due dispositivi segnalano la stessa parola di attivazione entro due secondi l’uno dall’altro, risponde un solo dispositivo, anche se si trovano in aree diverse. Tra i pannelli della stessa area con la versione 1.1.0-rc2 dell’app del pannello, risponde quello che ha sentito meglio la parola di attivazione.

Per scegliere quale dispositivo deve rispondere, assegna loro parole di attivazione diverse. Se condividono l’elenco **Tutti i pannelli**, disattiva **Assistente vocale** sul pannello che non deve rispondere.

<a id="announcements-and-starting-a-conversation"></a>

## Annunci e avvio di una conversazione

Queste azioni richiedono che **Assistente vocale** sia attivo:

- **`assist_satellite.announce`** pronuncia un messaggio, facoltativamente preceduto da un breve suono.
- **`assist_satellite.start_conversation`** pronuncia una richiesta, poi ascolta la risposta. L'agente di conversazione deve supportare questa funzione e quello integrato in Home Assistant non la supporta.

Senza microfono o assistente vocale, usa la [sintesi vocale](/it/manage/text-to-speech/#use-a-text-to-speech-voice).

Dalla versione 1.1.0-rc2, la scheda **Panel Assistant Annuncio** consente di trasmettere annunci ai pannelli o di chiamarli. Per farlo da un telefono o da un computer, devi aprire Home Assistant tramite HTTPS, anche a casa. La plancia del pannello non richiede HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Il pulsante Assist della dashboard

Dalla versione 1.1 dell'app del pannello, il pulsante Assist di Home Assistant può avviare l'assistente vocale del pannello via HTTP o HTTPS. **Assistente vocale** deve essere attivo e il microfono deve essere utilizzabile. In caso contrario, Home Assistant apre la propria finestra di dialogo di Assist. Se il microfono è disattivato, il pannello avvisa che non può ascoltare.

Dalla versione 1.1 dell'app del pannello, una pagina della dashboard può registrare se Home Assistant è caricato via HTTPS. Il rilevamento della parola di attivazione si sospende mentre una pagina registra. Per impedire la registrazione dalla dashboard, disattiva **Microfono della dashboard** in Configura → Dashboard.

<a id="settings"></a>

## Impostazioni

Espandi le impostazioni avanzate della scheda **Voce** per vedere queste opzioni:

- **Sensibilità di attivazione:** Bassa, Normale o Alta. Con la sensibilità alta, il pannello si attiva più facilmente, ma anche più spesso per errore.
- **Guadagno del microfono (dB):** aumentalo se il pannello si attiva ma capisce male i comandi pronunciati dall'altro lato della stanza.
- **Sorgente audio:** lascia **Riconoscimento vocale** salvo indicazioni diverse.

Panel Assistant 1.1 e l'app del pannello 1.1 aggiungono queste impostazioni alla scheda Voce:

- **Disattiva microfono:** interrompe ogni ascolto sul pannello, compresi il rilevamento della parola di attivazione, Assist, l'audio ambientale della telecamera e l'ascolto da parte delle pagine della dashboard. È disponibile anche come interruttore sul dispositivo del pannello in Home Assistant.
- **Sensore di rumore ambientale** (disattivato per impostazione predefinita): rende disponibile il sensore Livello di rumore nella stanza, che misura i decibel al di sopra del livello di riferimento del pannello in condizioni di silenzio. L'audio non viene registrato né trasmesso. Il sensore usa il microfono anche quando l'assistente vocale è disattivato.
- **Volume vocale adattivo** (disattivato per impostazione predefinita): abbassa il volume delle risposte e degli annunci in una stanza silenziosa. Richiede che il sensore di rumore ambientale sia attivo. **Volume adattivo con poco rumore (%)** imposta il volume ridotto, pari al 70% del volume del pannello per impostazione predefinita.

<a id="wake-clips"></a>

## Clip di attivazione

**Conserva le clip di attivazione** ti permette di ascoltare cosa ha attivato il pannello. Invia a Home Assistant i 3 secondi di audio che precedono ogni attivazione che avvia una conversazione.

Richiede Panel Assistant 1.1 e l'app del pannello 1.1. Compare solo quando il pannello è connesso a Panel Assistant.

1. Sul pannello stesso o nella sua pagina Configura in Panel Assistant, espandi le impostazioni avanzate della scheda **Voce**.
2. Scegli se raccogliere le clip per 1 ora, 1 giorno o 7 giorni. Alla scadenza, la raccolta si interrompe automaticamente.
3. Nella pagina Configura in Panel Assistant, riproduci, scarica o elimina le clip.

Home Assistant elimina ogni clip circa 30 giorni dopo averla ricevuta. Le clip sono escluse dai backup di Home Assistant.

<a id="troubleshooting"></a>

## Risoluzione dei problemi

**Il pannello non si attiva mai.** Verifica che **Assistente vocale** sia attivo e che la tua parola di attivazione sia selezionata. Poi imposta [**Sensibilità di attivazione**](#settings) su Alta.

**Il pannello si attiva ma non capisce oppure mostra «Non ho capito».** Verifica che la pipeline della parola di attivazione disponga sia del riconoscimento vocale sia della sintesi vocale. Poi aumenta leggermente il [**Guadagno del microfono (dB)**](#settings).

**L'entità Assist non è disponibile o è disabilitata.** Verifica che il pannello sia connesso a Home Assistant e che **Assistente vocale** sia attivo. Panel Assistant disabilita l'entità quando un pannello connesso e compatibile segnala che l'assistente vocale è disattivato.
