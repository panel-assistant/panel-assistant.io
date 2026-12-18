---
title: Parole di attivazione personalizzate
description: Addestrare la tua parola di attivazione con microWakeWord, importarla su un pannello, distribuirla a più pannelli e regolarla.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Le quattro parole di attivazione incluse sono modelli [microWakeWord](https://github.com/kahrendt/microWakeWord). L'[assistente vocale](/it/manage/voice-assistant/) del pannello può usare anche modelli microWakeWord compatibili, quantizzati e in streaming. Questa pagina descrive l'addestramento, il manifesto, l'importazione dei file e il test.

## Addestrare un modello

microWakeWord è un progetto open source separato di Kevin Ahrendt con licenza Apache-2.0; il suo [notebook di addestramento](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) descrive l'intero processo ed è il riferimento autorevole. In sintesi:

1. **Scegli una frase e genera campioni sintetici.** Imposti la frase desiderata e il notebook usa [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) per sintetizzare fino a 1.000 esempi pronunciati con voci diverse.
2. **Arricchisci i campioni.** Il notebook applica effetti all'audio sintetico (equalizzazione, distorsione, variazione dell'altezza, convoluzione con risposte all'impulso ambientali e aggiunta di rumore di fondo e musica da dataset audio di esempio), così il modello non impara a riconoscere soltanto una registrazione pulita.
3. **Addestra.** Il modello viene addestrato per un numero configurabile di passaggi, poi viene convertito da un modello non streaming alla forma streaming effettivamente eseguita dal pannello. Il notebook stesso indica che l'addestramento in Google Colab è fattibile ma sensibilmente più lento rispetto a una GPU locale.
4. **Esporta.** Il modello addestrato viene esportato come file TensorFlow Lite quantizzato e streaming. Questo è il file `.tflite` da importare.

Se un modello già pronto copre la tua frase, scarica il manifesto JSON e il modello corrispondente da una fonte di cui ti fidi. Il [repository dei modelli per parole di attivazione di ESPHome](https://github.com/esphome/micro-wake-word-models), con licenza Apache-2.0, pubblica coppie di file in `models/v2/`. Il pannello controlla comunque che il suo motore possa eseguire il modello. Il notebook indica che i modelli addestrati su questi dataset di esempio sono adatti all'uso personale e non commerciale.

## Scrivere il manifesto

A ogni parola di attivazione serve un piccolo manifesto JSON insieme al suo file `.tflite`. Parti dal formato microWakeWord versione 2 di ESPHome. Anche un manifesto in questo formato deve rispettare i limiti del pannello.

- `"type"`: sempre `"micro"`.
- `"model"`: il nome del file `.tflite` (senza barre).
- `"micro"` contiene `probability_cutoff` (da 0 a 1), `feature_step_size` (un intero positivo in millisecondi) e `sliding_window_size` (un intero positivo). L'app del pannello e l'integrazione in versione 1.1 impongono agli ultimi due parametri rispettivamente un intervallo tra 1 e 30 ms e tra 1 e 1.000 punteggi. I modelli inclusi usano un passo di 10 ms.

Campi facoltativi: `wake_word` (la frase mostrata nell'interfaccia; se omessa, viene usato l'ID della parola di attivazione), `author`, `website`, `trained_languages`, `version` e `micro.tensor_arena_size` (fino a 1 MiB). Nell'esempio, `minimum_esphome_version` è un metadato di ESPHome.

Questo è il manifesto Hey Jarvis incluso, come esempio della struttura:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

### Scegliere `probability_cutoff` e `sliding_window_size`

Entrambi bilanciano false attivazioni e attivazioni mancate, e nessuno dei due ha un unico valore corretto per ogni modello:

- **`probability_cutoff`** è la soglia di confidenza che il modello deve superare per segnalare un rilevamento. Aumentandola, il pannello si attiva meno spesso per suoni solo simili alla tua frase, ma diventa anche più probabile perdere una pronuncia reale più bassa o più informale. Abbassala per il compromesso opposto. I modelli inclusi si attestano intorno a `0.97`; il consiglio del notebook di addestramento è regolare la soglia dopo aver osservato le prestazioni effettive del modello addestrato, invece di presumere che un numero sia adatto.
- **`sliding_window_size`** controlla quanti punteggi consecutivi del modello vengono mediati prima che il pannello confermi un'attivazione. Una finestra più piccola reagisce più velocemente ma risente maggiormente di un singolo picco di rumore; una più grande lo attenua, al costo di un'attivazione leggermente più lenta.

Parti dai valori suggeriti dalla documentazione del modello o dall'esecuzione del notebook, importalo e poi regolalo usando il registro dei quasi rilevamenti del pannello descritto in [Test e regolazione](#test-e-regolazione).

## Importare il modello

### Dalla pagina Configura del pannello

Usa questa procedura su un pannello con microfono di cui gestisci localmente le parole di attivazione. Apri **Configura** e cerca **Importa parola di attivazione addestrata** nella scheda **Voce**. Espandi le impostazioni avanzate, se sono chiuse. Se in **Configura** compare **Modifica in “All panels”**, esegui l'importazione da **Tutti i pannelli → Impostazioni**. Seleziona insieme il manifesto `.json` e il file `.tflite`, poi premi **Importa**. Con la versione 1.0.7 dell'app del pannello, un'importazione aperta da remoto direttamente su un pannello in modalità protetta richiede approvazione sul pannello stesso. Il pannello convalida il modello con il proprio motore. Se la convalida fallisce, l'eventuale copia importata in precedenza con lo stesso ID rimane al suo posto. Il limite è di 16 KiB per il manifesto e di 2 MiB per il modello.

Questa procedura ricava l'ID dal nome del file `.tflite`. Prende il nome senza estensione in minuscolo, sostituisce con trattini bassi i gruppi di caratteri diversi da a–z e 0–9, rimuove i trattini bassi iniziali e finali e usa fino a 64 caratteri. L'ID deve iniziare con una lettera. Non può riutilizzare un ID incluso. Se l'importazione con lo stesso ID riesce, sostituisce la copia importata in precedenza sul pannello.

L'importazione locale rende la parola di attivazione selezionabile. Per usarla, selezionala in **Parole di attivazione** e scegli la sua pipeline in **Pipeline per parole di attivazione**. Quando Home Assistant riceve la configurazione vocale aggiornata del pannello, il modello compare anche nel selettore delle parole di attivazione dell’entità Assist del pannello.

### Su più pannelli

**Con l'integrazione alla versione 1.1 e app del pannello compatibili.** Nella barra laterale di Panel Assistant, apri **Tutti i pannelli → Impostazioni** e cerca la scheda **Assistente vocale**. Espandi le impostazioni avanzate. Sotto **Aggiungi una parola di attivazione**, scegli **Importa un modello già addestrato per una parola di attivazione…**, premi **Aggiungi** e seleziona insieme i file `.json` e `.tflite`. Questa procedura ricava l'ID dal nome del file `.json`. Assegna ai due file lo stesso nome prima dell'estensione se usi anche l'importazione locale.

Panel Assistant controlla i file caricati e conserva la copia condivisa in Home Assistant. Invia il modello quando si connettono i pannelli compatibili con microfono che seguono le impostazioni vocali condivise. Ogni pannello controlla il modello con il proprio motore. Panel Assistant seleziona anche la parola di attivazione a livello centrale se c'è ancora posto nella selezione. Verifica che sia selezionata in **Parole di attivazione** e scegli la sua pipeline nella stessa scheda. Se Panel Assistant conserva già file diversi con lo stesso ID, rimuovi prima la parola di attivazione condivisa oppure importa una coppia di file con un nuovo ID.

**Con l'app del pannello e l'integrazione alla versione 1.0.7.** Un'importazione eseguita direttamente su un pannello rimane su quel pannello. Per condividere il modello, seleziona un pannello nella barra laterale di Panel Assistant e apri **Configura**. Dopo che il pannello ha convalidato il modello, Panel Assistant conserva una copia condivisa e la invia agli altri pannelli compatibili con microfono. Un'importazione più recente dalla barra laterale con lo stesso ID può sostituire una copia condivisa in precedenza. Seleziona la parola di attivazione e la pipeline su ciascun pannello per usarle.

Se Panel Assistant trova un modello diverso con l'ID condiviso e non lo riconosce come copia condivisa in precedenza, lo conserva e segnala la [riparazione per la parola di attivazione conservata](/it/home-assistant/repairs/#parola-di-attivazione-conservata). Se il pannello rifiuta il modello durante l'installazione, cerca la [riparazione per la parola di attivazione rifiutata](/it/home-assistant/repairs/#parola-di-attivazione-rifiutata) e leggi il motivo. Se manca la connessione o il comando di installazione non è supportato, può comparire solo un avviso.

## Test e regolazione

Usa **Visita** nella pagina del dispositivo del pannello in Home Assistant e apri **Registri**. Se puoi raggiungere il pannello direttamente sulla porta predefinita, usa `http://<panel>:8888/logs`. In Panel Assistant 1.1 puoi anche aprire **Tutti i pannelli → Registri** e filtrare per pannello e per sorgente **App**. Assicurati che il registro mostri i messaggi **Info**. Pronuncia una parola di attivazione selezionata mentre l'assistente vocale è in ascolto. L'app può registrare un quasi rilevamento, per esempio `wake word my_wake_word heard at 0.86, short of its cutoff`, con il punteggio medio più alto del tentativo. Se i punteggi sono ripetutamente poco sotto la soglia, prova un `probability_cutoff` leggermente più basso nel manifesto o aumenta la **Sensibilità di attivazione** nella scheda **Voce** del pannello. Se non compare alcun quasi rilevamento, controlla che il microfono funzioni e che la parola sia selezionata. I punteggi inferiori alla soglia diagnostica non producono una riga di quasi rilevamento. Se il riconoscimento resta scarso, prova campioni di addestramento più vari. In Panel Assistant 1.1, le [clip di attivazione](/it/manage/voice-assistant/#clip-di-attivazione) permettono di ascoltare l'audio che ha preceduto un'attivazione e di scaricare le clip in formato WAV con la parola di attivazione e il punteggio.
