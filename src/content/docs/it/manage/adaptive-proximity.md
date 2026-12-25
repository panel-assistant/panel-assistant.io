---
title: Prossimità adattiva e riattivazione con un gesto della mano
description: Configura il sensore di prossimità del pannello, riattiva lo schermo con un gesto della mano e scegli quando si spegne.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Per riattivare lo schermo con un gesto della mano, apri **Configura** nell'[interfaccia web del pannello](/it/home-assistant/custom-integration/). Apri **Comportamento** e attiva **Riattivazione con un gesto della mano**. Per impostazione predefinita è disattivata.

Serve un sensore di prossimità funzionante di cui il pannello abbia appreso il comportamento. Se l'interfaccia web non lo indica come pronto, avvia la configurazione guidata.

Alcuni pannelli si riattivano quando avvicini una mano. Per altri devi passare la mano due volte. Il gesto da usare dipende dal profilo del sensore o dalla configurazione guidata.

<a id="guided-setup"></a>

## Configurazione guidata

1. Apri **Configura**, poi **Presenza e riattivazione**.
2. Se disponibile, scegli **Configura la prossimità sul pannello**.
3. Segui le istruzioni sullo schermo del pannello stesso.
4. Esamina il risultato e salvalo sul pannello.

![Passaggio 3 di 7 della configurazione guidata della prossimità sul pannello. Durante il conto alla rovescia, ti viene chiesto di avvicinarti al pannello camminando come fai di solito](/screenshots/proximity-setup-screen-480.gif)

La configurazione è facoltativa quando **Presenza** è impostata su **Automatica** e il sensore riporta una distanza. Un sensore che indica solo vicino o lontano richiede la configurazione, a meno che il suo profilo non disponga di valori predefiniti.

**Ripristina valori predefiniti del profilo** sostituisce la calibrazione salvata con i valori predefiniti del profilo del sensore, se disponibili.

<a id="screen-sleep"></a>

## Sospensione dello schermo

In **Configura**, cerca la scheda **Sospensione automatica**. Con **Sospensione automatica** attiva, il pannello spegne lo schermo quando non c'è nessuno. L'impostazione **Presenza** determina come il pannello rileva se c'è qualcuno:

- **Automatica** apprende il comportamento del sensore di distanza dai tuoi tocchi. Per gli altri sensori usa i valori predefiniti del profilo o la configurazione guidata.
- **Dispositivo Home Assistant** usa i dispositivi di presenza nell'area del pannello.
- **Manuale** usa le misurazioni della configurazione guidata.
- **Ibrida** parte da quelle misurazioni e continua ad apprendere.

Quando usa un sensore di presenza, il pannello attende almeno 10 minuti dall'ultima presenza rilevata o dall'ultimo tocco. Può imparare ad attendere più a lungo, fino a un'ora.

Se Presenza è impostata su **Disattivata** o **Dispositivo Home Assistant** non ha dispositivi utilizzabili, lo schermo si spegne una volta trascorso il **Ritardo dopo l'ultimo tocco**. Il valore predefinito è di 30 secondi senza alcun tocco.

<a id="room-lights"></a>

### Luci della stanza

L'opzione **Le luci della stanza contano come presenza** richiede Panel Assistant 1.1 e la versione 1.1 dell'app del pannello. Per impostazione predefinita è disattivata. Funziona in tutte le modalità di Presenza, solo quando la Sospensione automatica è attiva.

L'opzione tiene conto delle luci nell'area del pannello o di quelle che scegli. L'accensione di una di queste luci riattiva lo schermo. Una luce che rimane accesa conta come presenza.

Quando tutte le luci sono spente e non viene rilevata alcuna presenza, lo schermo si spegne al termine dell'attesa indicata sopra.

<a id="home-assistant-entities"></a>

## Entità di Home Assistant

Se il sensore di prossimità funziona e il pannello ne ha appreso il comportamento, il pannello aggiunge:

- `binary_sensor.<panel>_proximity`: vicino o lontano.
- `sensor.<panel>_proximity_level`: da 0 (lontano) a 100 (vicino). Un sensore che indica solo vicino o lontano restituisce solo 0 o 100.

Mentre il pannello è connesso, entrambe le entità mostrano **Sconosciuto** se i dati sono insufficienti o il sensore non funziona correttamente.

Panel Assistant 1.1 aggiunge anche un'entità numerica denominata Ritardo dopo l'ultimo tocco, disabilitata al momento della creazione.
