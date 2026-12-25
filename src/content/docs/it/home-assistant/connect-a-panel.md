---
title: Connetti un pannello
description: Come mostrare la tua plancia sul pannello e come appare l'hardware del pannello in Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Scegli la plancia

Per cambiare la plancia che hai scelto durante la configurazione:

1. In Home Assistant, apri **Impostazioni → Dispositivi e servizi → Panel Assistant** e scegli il dispositivo del pannello.
2. Seleziona **Visita**.
3. Apri la scheda **Configura**.
4. Scegli un'altra plancia in **Plancia principale**.

Se la plancia non si carica, consulta [Avvio e ripristino](/it/manage/built-in-renderer/#startup-and-recovery). Se è lenta, consulta [Prestazioni](/it/manage/performance/). Per cambiare l'account di Home Assistant usato dal pannello, consulta [Account del pannello](/it/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Usa l'hardware del pannello

Lo schermo, i LED, i pulsanti, i sensori e i relè presenti nel tuo modello appaiono come entità del dispositivo del pannello. Puoi usarli nelle automazioni. Le [pagine hardware](/it/hardware/) indicano di cosa dispone ciascun pannello.

<a id="open-the-status-page"></a>

## Apri la pagina di stato

**Visita** apre la pagina di stato nella barra laterale di Panel Assistant. La pagina mostra cosa sta facendo il pannello, il suo rapporto diagnostico e la scheda **Configura**.

Ogni pannello rende disponibile questa pagina anche sulla tua rete locale, per impostazione predefinita all'indirizzo `http://<panel>:8888/`. Sostituisci `<panel>` con l'indirizzo del pannello che trovi nell'elenco dei dispositivi del router. Quando Home Assistant non riesce a raggiungere il pannello, **Visita** rimanda invece a questa pagina locale.

La pagina è progettata per una [rete domestica fidata](/it/reference/security/). Tratta l'accesso a questa pagina come l'accesso al pannello stesso.
