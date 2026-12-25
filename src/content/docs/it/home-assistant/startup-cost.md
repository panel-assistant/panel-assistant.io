---
title: Tempo aggiunto all'avvio
description: Quanto tempo aggiunge Panel Assistant all'avvio di Home Assistant e come verificarlo sul tuo sistema.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Nei test in cui tutti i pannelli rispondevano, Panel Assistant 1.1 ha richiesto da 0,3 a 0,4 s durante l'avvio di Home Assistant. Un pannello bloccato può ritardare la configurazione di circa 2,6 s, o di 11,7 s nella versione 1.0. Aggiungere pannelli incide pochissimo.

<a id="see-your-own-setup-time"></a>

## Verifica il tempo di configurazione sul tuo sistema

Serve Panel Assistant 1.1. Aggiungi questo blocco a `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Riavvia Home Assistant. Apri **Impostazioni → Sistema → Registri** e scegli **Mostra registri grezzi** nel menu. La riga che contiene `Panel Assistant set up in` indica:

- il tempo di configurazione di Panel Assistant
- il numero di pannelli
- il tempo di configurazione del pannello più lento
- quanti pannelli non hanno risposto in tempo

<a id="what-it-costs"></a>

## Quanto tempo si aggiunge

| Pannelli | Tutti i pannelli rispondono | I pannelli sono accesi, ma l'app non è in esecuzione | I pannelli sono bloccati |
| -------- | --------------------------- | ---------------------------------------------------- | ------------------------ |
| 1        | 0,3 s                       | 0,1 s                                                | 2,6 s                    |
| 10       | 0,3 s                       | 0,1 s                                                | 2,6 s                    |
| 30       | 0,4 s                       | 0,2 s                                                | 2,6 s                    |

Questi dati si riferiscono a Panel Assistant 1.1 con pannelli simulati. Ogni valore è la mediana dei tempi misurati in tre avvii di una nuova installazione di Home Assistant.

Non sono stati misurati i tempi con i pannelli spenti. In questo caso, prevedi un'attesa fino a 2,5 s, come per un pannello bloccato.

Su una grande installazione di Home Assistant, con circa 200 integrazioni e dieci pannelli, il tempo riportato è stato di 8,3 s mentre un pannello si stava riavviando. Si trattava di una build di sviluppo della versione 1.1, precedente agli interventi per ridurre il tempo di configurazione.

<a id="when-a-panel-does-not-answer"></a>

## Quando un pannello non risponde

Panel Assistant 1.1 attende al massimo 2,5 s la prima risposta di un pannello, poi prosegue senza di essa. Le entità del pannello si aggiornano appena risponde.
