---
title: Come funziona
description: Cosa porta Panel Assistant su un pannello e cosa rimane in Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant ha due parti: un’integrazione in Home Assistant e un’app su ogni pannello. L’integrazione installa l’app per te. Per iniziare, segui la guida [Primi passi](/it/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## In Home Assistant: l’integrazione

Su Home Assistant 2026.11 o versioni successive, installa l’integrazione dal Marketplace. Dalla versione 2026.8.3 alla 2026.10, [usa HACS](/it/home-assistant/custom-integration/).

Fornisci all’integrazione l’indirizzo di rete di un nuovo pannello oppure collega il pannello al tuo portatile. L’integrazione controlla il pannello, installa l’app, la avvia e poi crea il dispositivo.

Se sul pannello è già in esecuzione l’app, l’integrazione aggiunge il pannello senza reinstallarla.

Ogni pannello appare come un dispositivo con il proprio stato e la propria diagnostica. Gli amministratori possono anche aprire l’interfaccia web di ciascun pannello dalla barra laterale di Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Sul pannello: l’app

- **Visualizza la tua plancia Home Assistant esistente.** Con il filtro delle entità, che potrebbe esserti proposto durante la configurazione, richiede solo le entità usate dalla plancia. Su un pannello economico, è soprattutto questo a fare la differenza tra una risposta lenta e una senza ritardi.
- **Gestisce l’hardware.** Lo schermo, i LED, i pulsanti, i relè e i sensori presenti sul tuo modello appaiono in Home Assistant come entità. Le funzioni mancanti vengono omesse o indicate come non disponibili, con il motivo.
- **Gestisce la schermata iniziale.** L’app sostituisce la schermata iniziale del produttore, che la procedura di [rimozione](/it/manage/removal-risks/#what-removal-does) tenta di ripristinare. Aggiunge la navigazione su schermo ai pannelli senza pulsanti e rende disponibile una pagina di stato sulla tua rete.
- **Si ripristina autonomamente** quando qualcosa va storto.

Alcuni modelli hanno un proprio [profilo hardware](/it/reference/profiles/), un file di testo semplice che puoi modificare nel browser.

Un [pannello compatibile](/it/install/supported-panels/#what-a-panel-needs) senza un profilo specifico si avvia con il profilo Generic. Questo profilo supporta la plancia, la luminosità, l’audio, la navigazione e i sensori Android standard, come quelli di luce e di prossimità. Per i LED, i pulsanti e i relè serve un profilo specifico per il tuo modello, che puoi [richiedere o scrivere](/it/install/supported-panels/#every-other-android-panel).

In alcune pagine di questo sito l’app è chiamata ha-paneld. È la stessa app, quindi non devi installare altro.

<a id="where-the-pieces-live"></a>

## Dove si trovano le parti

L’[integrazione](https://github.com/panel-assistant/ha-integration) e l’[app](https://github.com/panel-assistant/android) sono gratuite e open source e non contengono codice del produttore.

<a id="what-it-is-not"></a>

## Cosa non è

Panel Assistant è pensato per pannelli a parete dedicati e alimentati dalla rete elettrica. Tablet e telefoni possono eseguirlo, ma non è progettato per questi dispositivi. Visualizza le plance che hai già e non ne crea di nuove.

Panel Assistant non è ancora finito e il supporto hardware varia a seconda del modello. Verifica il tuo modello in [Il mio pannello è supportato?](/it/install/supported-panels/)
