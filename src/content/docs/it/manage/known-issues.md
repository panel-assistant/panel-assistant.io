---
title: Problemi noti
description: Limitazioni note di Panel Assistant e dell'app del pannello e come affrontarle.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Segnala qualsiasi altro problema nel [registro delle segnalazioni](https://github.com/panel-assistant/ha-integration/issues), indicando il modello del pannello e cosa hai osservato.

<a id="voice-can-start-switched-on"></a>

## La voce può essere attiva all'avvio

Se non vuoi che il pannello ascolti una parola di attivazione, apri la [pagina **Configura**](/it/manage/voice-assistant/#turn-it-on) del pannello e disattiva **Assistente vocale** sotto **Voce**. La voce è attiva all'avvio se Panel Assistant sa già che il pannello ha un microfono, a meno che tu non l'abbia già disattivata.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Il pannello potrebbe chiedere il PIN al risveglio

Rimuovi il PIN di blocco schermo se il pannello deve tornare direttamente alla propria plancia al risveglio. Alcuni pannelli possono bloccarsi quando lo schermo si spegne.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Un pannello senza root può saltare alcune impostazioni durante il ripristino

Controlla il risultato del ripristino per individuare impostazioni saltate o errori. Il backup di un pannello con root può contenere impostazioni che un [pannello senza root](/it/hardware/guides/root-access/#routes-by-panel) non può applicare. Il ripristino elenca le impostazioni che salta e applica quelle supportate.
