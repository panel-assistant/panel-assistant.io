---
title: La gara di velocità
description: Due pannelli a parete identici, la stessa plancia, gli stessi tocchi nello stesso istante. Uno esegue l'app Home Assistant Companion sul motore web del firmware dei pannelli. L'altro esegue Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant ha completato i sette tocchi in circa metà del tempo impiegato dall'app Home Assistant Companion. Per la prova sono stati usati due pannelli Sonoff NSPanel Pro 86. Per misurare le prestazioni del tuo pannello quando esegue Panel Assistant, segui le istruzioni in [Prestazioni](/it/manage/performance/).

## Rendering

![Filmato A: il primo pannello con l'app Companion, il secondo con Panel Assistant, in gara nello stesso istante](/screenshots/drag-race-film-a.gif)

I sette tocchi comprendono tre cambi di pagina, un ritorno alla pagina iniziale e tre tocchi su una scheda luce. Ogni filmato mostra il tempo mediano di tre prove.

|                                                 | App Companion, motore web del firmware | Panel Assistant, motore web proprio |
| ----------------------------------------------- | -------------------------------------- | ----------------------------------- |
| Sette tocchi, mediana di tre prove              | 11,7 s                                 | 6,4 s                               |
| Sette tocchi, pannelli scambiati                | 14,3 s                                 | 6,1 s                               |
| CPU usata dai processi di disegno               | Da 1,3 a 1,5 core                      | Da 0,4 a 0,6 core                   |
| Frequenza dei fotogrammi della plancia a riposo | 5 fotogrammi al secondo                | 59 fotogrammi al secondo            |
| Entità monitorate dalla pagina                  | 4.118                                  | 54                                  |

Il [filtro delle entità](/it/manage/performance/) di Panel Assistant era attivo, quindi la pagina monitorava solo le entità che mostrava. Anche il motore web e il renderer della plancia erano diversi, quindi i tempi confrontano le configurazioni complete, non solo le app.

Per il secondo filmato, i pannelli si sono scambiati i ruoli.

![Filmato B: i pannelli scambiati, il secondo con l'app Companion, il primo con Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Il primo tocco

Quando un pannello reagisce lentamente, pensi di aver toccato nel punto sbagliato e tocchi di nuovo. Il pannello registra entrambi i tocchi, quindi la luce si accende e si spegne subito. Con Panel Assistant, in tutte e tre le prove la luce risultava accesa 0,3 s dopo un solo tocco.

![Il doppio tocco: lo stesso tocco sulla stessa luce su entrambi i pannelli, seguendo la regola intuitiva di toccare di nuovo dopo un secondo senza risposta](/screenshots/drag-race-double-press.gif)

Si tocca la stessa luce su entrambi i pannelli. Se dopo un secondo non è cambiato nulla, si tocca di nuovo, fino a un massimo di tre tocchi.

| Tempo prima che la luce risultasse accesa | App Companion                                                 | Panel Assistant      |
| ----------------------------------------- | ------------------------------------------------------------- | -------------------- |
| Prova filmata                             | 15,2 s, dopo tre tocchi                                       | 0,3 s, dopo un tocco |
| Altra prova                               | 7 s, dopo un tocco                                            | 0,3 s, dopo un tocco |
| Altra prova                               | Luce non accesa dopo tre tocchi, pagina ancora in caricamento | 0,3 s, dopo un tocco |

<a id="how-it-was-measured"></a>

## Come sono state effettuate le misure

- **Data:** 25 ottobre 2026.
- **Pannelli:** due Sonoff NSPanel Pro 86, con un Rockchip PX30 a quattro core e uno schermo da 480 × 480.
- **Home Assistant:** un sistema in produzione con circa 4.100 entità e circa 20 cambiamenti di stato al secondo.
- **Plancia:** due copie identiche tranne che per la luce associata a una scheda.
- **App Companion:** versione 2026.6.5 sul motore web del firmware, Chromium 107.
- **Panel Assistant:** un motore web compatibile, Chromium 138.
- **Cronometraggio:** dal tocco simultaneo su entrambi i pannelli fino a quando lo schermo smette di cambiare.
- **Elementi esclusi:** una scheda musicale che scaricava i testi delle canzoni da internet e la pagina della telecamera in diretta.
