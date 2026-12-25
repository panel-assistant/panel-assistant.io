---
title: Pacchetti del produttore
description: Impedisci a un'app del produttore di riavviarsi all'accensione e sovrapporsi alla plancia, in modo reversibile e solo per i pacchetti che scegli.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se un'app del produttore si avvia all'accensione o mostra un widget mobile sopra la plancia, puoi limitarla. Un esempio è `com.eWeLinkControlPanel` sul Sonoff NSPanel Pro 120 dopo un aggiornamento del firmware.

Il pannello richiede **l'accesso root o l'[helper root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. In assenza di entrambi, la scheda **Pacchetti del produttore** rimane bloccata e spiega quale accesso manca.

<a id="tame-a-package"></a>

## Limitare un pacchetto

:::caution
Limita solo il software del produttore che riconosci. Nel dubbio, lascia stare il pacchetto. Disabilitare un launcher del produttore (l'app della schermata iniziale) che usi può rendere difficile la navigazione sul pannello.

Se succede e riesci ancora ad aprire la scheda **Pacchetti del produttore**, usa **Riabilita** in quella scheda.
:::

Su un Tuya TPA10, [prima fai funzionare adb e sostituisci i pulsanti fisici](/it/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), altrimenti rischi di perdere l'accesso al pannello.

1. In Home Assistant, apri **Panel Assistant** nella barra laterale e scegli il pannello.
2. Apri **Installa** e cerca la scheda **Pacchetti del produttore**.
3. Premi **Trova un pacchetto…** e guarda prima in **Consigliati per questo pannello**. Una breve nota per ogni app spiega perché è nell'elenco.
4. Se l'app non c'è, cerca in **Altre app** o **Maggiore utilizzo della CPU**, oppure digita il nome del pacchetto.
5. Premi **Limita** accanto all'app. Se compare **Limita tutti i consigliati**, il pulsante agisce solo sulle app idonee con l'etichetta **consigliato**.

Le tue scelte vengono applicate al termine della configurazione iniziale. A ogni avvio, l'app del pannello le riapplica alle app idonee.

Limitare un'app significa arrestarla e impedirle di avviarsi all'accensione e di sovrapporsi alla plancia. L'app e i suoi dati rimangono sul pannello.

Non puoi limitare l'interfaccia di sistema, Impostazioni, la telefonia, il framework Android o Panel Assistant stesso.

<a id="undo-it"></a>

## Annullare la modifica

Premi **Riabilita** accanto all'app nella scheda **Pacchetti del produttore**. Il comando tenta anche di ripristinare l'eventuale permesso di sovrapporsi alla plancia che l'app aveva prima della modifica.

<a id="open-the-panels-address-directly"></a>

## Aprire direttamente l'indirizzo del pannello

Con la versione 1.0 dell'app del pannello puoi anche usare `http://<panel-ip>:8888/install` (porta predefinita). Se la modalità Protetta è attiva e usi un altro dispositivo, approva ogni modifica sul pannello.

Quando Panel Assistant 1.1 gestisce un pannello con la versione 1.1 dell'app, usa invece la barra laterale. Da un altro dispositivo, a quell'indirizzo non puoi elencare, limitare o riabilitare i pacchetti a meno che l'impostazione **API REST** del pannello non sia attiva.
