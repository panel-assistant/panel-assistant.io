---
title: Dimensioni dello schermo
description: Regola la densità e le dimensioni del testo per far corrispondere le dimensioni di una plancia di Home Assistant sul pannello a quelle nel browser desktop.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se le schede sul pannello sono troppo grandi, tagliate o troppo piccole, modifica la densità e le dimensioni del testo.

1. Apri la stessa plancia in un browser desktop.
2. In Home Assistant, scegli il pannello nella barra laterale di Panel Assistant. Apri **Installa**, poi **Dimensioni dello schermo**.
3. Modifica **Densità logica (dpi)** finché la disposizione corrisponde a quella nel browser. Una densità più alta ingrandisce tutto, una più bassa rimpicciolisce tutto.
4. Regola **Dimensioni del testo** finché anche il testo ha le stesse dimensioni. Questo controllo modifica il testo nella plancia, mentre la densità modifica l'intera disposizione.

Le modifiche si applicano in tempo reale e vengono mantenute dopo un riavvio. **Ripristina** riporta la densità al valore di base di fabbrica di Android e le dimensioni del testo a 1.0.

<a id="if-display-sizing-is-locked"></a>

## Se la funzione Dimensioni dello schermo è bloccata

Al momento l'app non può modificare queste impostazioni su questo pannello. Se il pannello usa il [motore di rendering integrato](/it/manage/built-in-renderer/), modifica invece **Zoom (%)** nella scheda **Configura**.

Per modificare le dimensioni dello schermo di solito serve l'accesso root del produttore (`su`) o l'[helper root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Anche senza questi due strumenti, la funzione può funzionare se il firmware del pannello lo consente.

<a id="recommended-values"></a>

## Valori consigliati

Alcuni modelli supportati includono una densità consigliata e, nella maggior parte di questi casi, anche una dimensione del testo. Se un pannello privo sia di `su` sia dell'helper root comunica questi valori, Panel Assistant prova ad applicarli durante la configurazione tramite ADB. Prova a ripristinare i valori precedenti quando [rimuove l'app](/it/manage/removal-risks/).
