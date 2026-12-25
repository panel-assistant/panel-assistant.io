---
title: Parole di attivazione personalizzate
description: Importa un modello microWakeWord sui tuoi pannelli, provalo, regolalo o addestra un modello tutto tuo.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ti servono due file. Uno è il manifesto, un piccolo file `.json` che descrive il modello. L'altro è il corrispondente modello [microWakeWord](https://github.com/kahrendt/microWakeWord) quantizzato e in streaming, un file `.tflite`.

Scarica una coppia di file corrispondenti da una fonte di cui ti fidi, come `models/v2/` nel [repository dei modelli per parole di attivazione di ESPHome](https://github.com/esphome/micro-wake-word-models). Oppure [addestra un modello tutto tuo](#training-a-model).

<a id="importing-the-model"></a>

## Importare il modello

Su un pannello con microfono, apri **Configura**. Se nella scheda **Voce** compare **Modifica in “Tutti i pannelli”**, importa il modello per tutti i pannelli. Altrimenti, importalo su un solo pannello.

<a id="on-all-panels-panel-assistant-11"></a>

### Su tutti i pannelli (Panel Assistant 1.1)

1. Nella barra laterale di Panel Assistant, apri **Tutti i pannelli → Impostazioni**.
2. Espandi le impostazioni avanzate della scheda **Assistente vocale**. Sotto **Aggiungi una parola di attivazione**, scegli **Importa una parola di attivazione addestrata…** e premi **Aggiungi**.
3. Seleziona insieme i file `.json` e `.tflite`.
4. Verifica che la nuova parola sia selezionata in **Parole di attivazione**, poi scegli la sua [pipeline](/it/manage/voice-assistant/#wake-words-and-pipelines) in **Avvia** nella stessa scheda.

Panel Assistant invia il modello ai pannelli compatibili con microfono che seguono le impostazioni vocali condivise man mano che si connettono.

L'ID della parola di attivazione deriva dal nome del file `.json`. Se a quell'ID sono già associati file diversi, segui le istruzioni in [Sostituire una parola di attivazione condivisa](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Su un solo pannello

L'importazione dalla barra laterale di Panel Assistant condivide il modello anche con gli altri pannelli compatibili con microfono. Può sostituire un modello condiviso con lo stesso ID. Per importare il modello solo su questo pannello, apri il pannello direttamente all'indirizzo `http://<panel>:8888`.

1. Nella pagina **Configura** del pannello, cerca **Importa parola di attivazione addestrata** nelle impostazioni avanzate della scheda **Voce**.
2. Seleziona insieme i file `.json` e `.tflite`, poi premi **Importa**. Se hai aperto direttamente da un altro dispositivo un pannello in modalità protetta, approva l'importazione sul pannello stesso.
3. Seleziona la parola in **Parole di attivazione** e scegli la sua pipeline in **Pipeline per parole di attivazione**. Nella versione 1.0, ripeti l'operazione su ogni pannello che deve usarla.

Qui l'ID deriva dal nome del file `.tflite`. Deve iniziare con una lettera e non può coincidere con l'ID di una parola di attivazione inclusa. Una nuova importazione con lo stesso ID sostituisce la copia precedente, tranne quando il pannello non può eseguire il nuovo modello.

Il limite è di 16 KiB per il manifesto e di 2 MiB per il modello.

<a id="if-a-panel-does-not-take-the-model"></a>

### Se un pannello non accetta il modello

Nella sezione Riparazioni di Home Assistant, cerca [Parola di attivazione conservata](/it/home-assistant/repairs/#wake-word-kept) o [Parola di attivazione rifiutata](/it/home-assistant/repairs/#wake-word-refused). Per un pannello non connesso potrebbe non comparire alcuna riparazione.

<a id="replacing-a-shared-wake-word"></a>

### Sostituire una parola di attivazione condivisa

In Panel Assistant 1.1:

1. Rinomina il file `.json`. Non basta rinominare solo il file `.tflite`.
2. Apri **Tutti i pannelli → Impostazioni**, poi importa entrambi i file nelle impostazioni avanzate della scheda **Assistente vocale**.
3. In **Avvia**, scegli per la nuova parola la stessa opzione della vecchia, poi deseleziona la vecchia. Se entrambe hanno lo stesso nome, la vecchia compare sopra la nuova.
4. Quando la nuova parola funziona sui tuoi pannelli, scegli **Rimuovi** per la vecchia. Verrà rimossa da tutti i pannelli. Se la nuova non funziona, seleziona di nuovo la vecchia e reimposta la sua opzione in **Avvia**.

<a id="testing-and-tuning"></a>

## Test e regolazione

1. In Panel Assistant 1.1, apri **Tutti i pannelli → Registri** e filtra i registri per mostrare solo quello dell'**App** del pannello. Nella versione 1.0, apri `http://<panel>:8888/logs`.
2. Mostra i messaggi **Info**, poi pronuncia la parola di attivazione mentre l'assistente vocale è in ascolto.
3. Cerca un tentativo di riconoscimento con un punteggio appena sotto la soglia. Un esempio è `wake word my_wake_word heard at 0.86, short of its cutoff`.

**I punteggi sono spesso appena sotto la soglia:** aumenta la **Sensibilità di attivazione** nella scheda **Voce**. Oppure abbassa leggermente `probability_cutoff` nel manifesto.

**L'assistente si attiva per errore:** riduci la **Sensibilità di attivazione** o aumenta `probability_cutoff`. In Panel Assistant 1.1, usa le [clip di attivazione](/it/manage/voice-assistant/#wake-clips) per ascoltare cosa ha causato l'attivazione.

**Non compaiono punteggi appena sotto la soglia:** controlla che il microfono funzioni e che la parola di attivazione sia selezionata. I punteggi molto bassi non vengono registrati.

**Il riconoscimento resta scarso:** ripeti l'addestramento con campioni più vari.

Dopo aver modificato il manifesto o il modello, importa di nuovo entrambi i file. Per una parola di attivazione condivisa nella versione 1.1, segui le istruzioni in [Sostituire una parola di attivazione condivisa](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Addestrare un modello

Segui il [notebook di addestramento di microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) di Kevin Ahrendt. Imposti la frase e il notebook genera campioni vocali, addestra il modello ed esporta un file `.tflite`. Poi [scrivi il manifesto](#writing-the-manifest).

Il notebook indica che i modelli addestrati con i suoi dataset di esempio sono adatti all'uso personale e non commerciale.

<a id="writing-the-manifest"></a>

## Scrivere il manifesto

Adatta al tuo modello questo esempio, il manifesto di Hey Jarvis incluso:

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

| Campo                 | Valore                                                                                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                         |
| `model`               | Il nome del file `.tflite`, senza il percorso della cartella                                                                                                                    |
| `probability_cutoff`  | Da 0 a 1. Un valore più alto riduce le false attivazioni ma aumenta quelle mancate. I modelli inclusi usano valori da `0.9` a `0.97`.                                           |
| `feature_step_size`   | Un numero intero di millisecondi, da 1 a 30 nella versione 1.1. I modelli inclusi usano 10.                                                                                     |
| `sliding_window_size` | Il numero di punteggi di cui si calcola la media, da 1 a 1.000 nella versione 1.1. Un valore più basso rende la risposta più rapida. Uno più alto filtra meglio i rumori brevi. |
| `wake_word`           | Facoltativo. Il nome mostrato nelle impostazioni. Il valore predefinito è l'ID.                                                                                                 |
| `tensor_arena_size`   | Facoltativo, fino a 1 MiB                                                                                                                                                       |

Anche `author`, `website`, `trained_languages` e `version` sono facoltativi. `minimum_esphome_version` è un metadato di ESPHome. Parti dai valori di soglia e di dimensione della finestra suggeriti dalla documentazione del modello o dall'esecuzione del notebook.
