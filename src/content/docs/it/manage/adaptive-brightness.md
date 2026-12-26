---
title: Luminosità adattiva
description: Lascia che il pannello impari a conoscere le condizioni di luce della stanza e regoli da solo la luminosità dello schermo, senza automazioni di Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

La luminosità adattiva apprende l'andamento abituale della luce intorno al pannello e regola di conseguenza la luminosità dello schermo. È disattivata per impostazione predefinita.

<a id="turn-it-on"></a>

## Attivala

1. Seleziona **Visita** nella pagina del dispositivo del pannello in Home Assistant, poi apri **Configura**.
2. Trova il riquadro **Schermo**. Se non vedi **Fonte luce ambientale**, scegli **Avanzate** in cima alla pagina.
3. Lascia vuoto il campo **Fonte luce ambientale** per usare il sensore di luce del pannello. Se il sensore manca, non è adatto o ce n'è uno in una posizione migliore, seleziona in Home Assistant l'entità di illuminamento di un altro sensore.
4. Attiva **Luminosità auto**.

Senza una sorgente di luce funzionante, la luminosità adattiva non è disponibile. Per modificare la luminosità dello schermo non serve il root, ma la possibilità di leggere il sensore di luce del pannello può dipendere dal modello.

![La scheda Configura dell'interfaccia web del pannello, con il riquadro Schermo che mostra la sorgente di luce ambientale, Luminosità auto, Livello minimo, Livello massimo, Sensibilità e il grafico dell'apprendimento giornaliero della luce ambientale](/screenshots/ui-configure-dark.png)

Il pannello apprende l'illuminazione abituale per ogni momento della giornata usando fino a sette giorni di letture. Con un'entità di Home Assistant, può partire da un massimo di sette giorni di cronologia registrata per quell'entità.

<a id="tune-it"></a>

## Regolala

Queste impostazioni avanzate compaiono quando attivi **Luminosità auto**. Se non le vedi, scegli **Avanzate** in cima alla pagina.

- **Livello minimo** imposta il livello più basso che il controllo automatico può scegliere, dal 4% al 99%. Aumentalo se lo schermo diventa troppo scuro.
- **Livello massimo** fissa il limite superiore della luminosità automatica, dal 5% al 100%, al di sopra del minimo selezionato. Abbassalo se lo schermo diventa troppo luminoso.
- **Sensibilità**, con un valore predefinito del 50%, determina quanto lo schermo reagisce a una variazione persistente o brusca rispetto alla luce abituale. Riducila se la luminosità dello schermo cambia di colpo quando accendi una lampada. Allo 0% lo schermo segue solo l'andamento appreso.

Nessuno dei due livelli limita la luminosità manuale. Durante la fase iniziale di apprendimento, lo schermo segue la luce misurata indipendentemente dalla **Sensibilità**.

Il grafico di sette giorni mostra l'intervallo osservato, il livello di riferimento appreso e il livello proposto.

<a id="change-brightness-by-hand"></a>

## Modifica la luminosità manualmente

Dopo una modifica manuale, il controllo automatico ha inizialmente un effetto limitato e torna gradualmente alla piena efficacia nell'arco di quattro ore. Seleziona **Riprendi modalità del tutto automatica** in **Configura** per ripristinarlo subito.

<a id="start-learning-again"></a>

## Riavvia l'apprendimento

Dopo aver spostato il pannello, seleziona **Reimposta cronologia appresa**, accanto a **Riprendi modalità del tutto automatica**. Fai lo stesso quando l'ultima settimana non rispecchia più le condizioni della stanza.

Dopo la conferma, vengono eliminati i sette giorni di cronologia della luce ambientale per la sorgente di luce, la posizione e il fuso orario attuali. La sorgente di luce e l'impostazione **Luminosità auto** restano invariate.

Se cambi la sorgente di luce, inizia una cronologia separata. Lo stesso accade se la posizione o il fuso orario in Home Assistant cambiano in modo significativo.

<a id="use-it-from-home-assistant"></a>

## Usala da Home Assistant

Se disponibile sul pannello, `switch.<panel>_auto_brightness` attiva e disattiva la luminosità adattiva. Una modifica a `light.<panel>_screen` viene considerata manuale.
