---
title: Sostituire un pannello guasto
description: Sostituisci un pannello a parete che non funziona più e conserva gli ID entità, la cronologia e la maggior parte delle automazioni.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Il nuovo pannello può usare gli stessi ID entità del vecchio. Così le tue plance e la maggior parte delle automazioni continuano a funzionare e la cronologia viene mantenuta.

:::caution
Non eliminare ancora il vecchio pannello. In Panel Assistant 1.0, eliminando il pannello elimini anche i suoi backup.
:::

Hai dubbi che sia davvero guasto? Prova prima a [recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Far subentrare il nuovo pannello

Da Panel Assistant 1.1.0-rc2, un nuovo pannello può ereditare il nome, l’area, le entità, la cronologia e le automazioni del vecchio pannello.

1. Spegni il vecchio pannello. Se è collegato direttamente alla rete elettrica, disinserisci l’interruttore automatico prima di sostituire il pannello.
2. Attendi che il vecchio pannello risulti non disponibile in Home Assistant.
3. [Aggiungi il nuovo pannello](/it/install/installing-ha-paneld/) tramite la rete. Alla domanda **Questo pannello ne sostituisce un altro?**, scegli il vecchio pannello e conferma.
4. Nella barra laterale di Panel Assistant, apri **Tutti i pannelli**, **Backup**. Nella scheda del pannello, ripristina un backup precedente alla sostituzione. Il [passaggio 6](#6-restore-the-settings) indica quando saltare questo passaggio.

Se Home Assistant non pone questa domanda o se esegui l’installazione tramite USB, segui invece le sezioni numerate qui sotto.

<a id="1-write-down-its-details"></a>

## 1. Annota i dati del pannello

In Home Assistant, apri la pagina del dispositivo del vecchio pannello e annota:

- il nome, l'area e gli ID entità che usi. Trovi gli ID nelle impostazioni di ciascuna entità
- le automazioni, gli script e le scene elencati nella pagina
- le entità che hai rinominato, nascosto o attivato, i relè visualizzati come luce, serratura o ventilatore e gli aiutanti

Hai già eliminato il pannello? Apri in modalità di modifica le automazioni, gli script e le schede delle plance per trovare i suoi ID entità. Prendi nota di quelli che mostrano un dispositivo sconosciuto.

<a id="2-save-its-last-backup"></a>

## 2. Salva l'ultimo backup

In Panel Assistant 1.1, salta questo passaggio. I backup vengono conservati per 30 giorni dopo l'eliminazione del pannello.

Nella versione 1.0, copia sul computer la cartella `panel_assistant/backups` dalla cartella di configurazione di Home Assistant. Puoi usare un'app di condivisione file disponibile in **Impostazioni**, **App**. Mantieni privata la copia perché contiene le credenziali di accesso.

Non hai un backup? Puoi riconfigurare le impostazioni a mano.

<a id="3-delete-the-old-panel"></a>

## 3. Elimina il vecchio pannello

Vai in **Impostazioni**, **Dispositivi e servizi**, **Panel Assistant**. Apri il menu con i tre puntini del vecchio pannello e scegli **Elimina**.

<a id="4-add-the-new-panel"></a>

## 4. Aggiungi il nuovo pannello

Se il pannello è collegato alla rete elettrica, disattiva l'interruttore automatico prima di sostituirlo. Poi [aggiungi il nuovo pannello](/it/install/installing-ha-paneld/). Nella procedura guidata di configurazione:

- **Nome descrittivo:** usa il nome presente nei vecchi ID entità. In `sensor.hallway_wall_panel_temperature` l'area è Hallway e il nome è Wall Panel.
- **Area:** scegli la vecchia area solo se nei vecchi ID compare prima del nome completo. In `sensor.porch_panel_temperature` il nome è Porch Panel e non c'è alcuna area. Altrimenti lascia vuoto il campo sia qui sia nella finestra finale di Home Assistant e imposta l'area dopo il passaggio 6.

<a id="5-check-the-entity-ids"></a>

## 5. Controlla gli ID entità

Se gli ID sono diversi da quelli che hai annotato, apri la pagina del dispositivo del nuovo pannello:

1. Imposta l'area se manca, a meno che il passaggio 4 non indichi di lasciarla vuota.
2. Apri il menu con i tre puntini e scegli **Ricrea gli ID entità**. Vedrai i nuovi ID prima che venga apportata qualsiasi modifica.
3. Se così recuperi un maggior numero di vecchi ID, scegli **Aggiorna**. In caso contrario, scegli **Annulla**.
4. Modifica gli ID ancora diversi nelle impostazioni delle rispettive entità.

<a id="6-restore-the-settings"></a>

## 6. Ripristina le impostazioni

Salta questo passaggio se il nuovo pannello è di un modello diverso e hai selezionato a mano il profilo hardware del vecchio pannello.

- **1.1:** nella barra laterale di Panel Assistant, apri **Tutti i pannelli**, **Backup**. Nella scheda del nuovo pannello, scegli **Ripristina da un altro pannello**. Se manca questa opzione o il vecchio pannello, configura le impostazioni a mano.
- **1.0:** seleziona il nuovo pannello nella barra laterale di Panel Assistant, poi scegli **Installa**. In **Backup e ripristino**, seleziona il file più recente la cui anteprima mostra il vecchio pannello, poi scegli **Ripristina ora questo pacchetto**.

<a id="7-redo-the-rest"></a>

## 7. Riconfigura il resto

Quando elimini il vecchio pannello, Home Assistant elimina anche:

- i nomi, le icone e le etichette che hai assegnato alle sue entità e le impostazioni che indicano quali hai nascosto o attivato
- le tue scelte su ciò che Assist può usare, quindi verifica che nulla di privato sia di nuovo accessibile
- la configurazione dei relè visualizzati come luce, serratura o ventilatore e alcuni aiutanti

Anche le automazioni e gli script che usano il pannello come dispositivo smettono di funzionare, in alcuni casi **senza alcun avviso**. Apri ciascuna automazione e ciascuno script, seleziona il nuovo pannello e salva.
