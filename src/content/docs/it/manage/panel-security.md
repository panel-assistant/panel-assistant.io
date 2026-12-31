---
title: Account del pannello e sicurezza della rete
description: Scegli l'account Home Assistant usato dal pannello e pianifica il suo accesso alla rete.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Per dare al pannello accesso alle plance ma non alle impostazioni di Home Assistant, accedi sul pannello come utente non amministratore. Se necessario, [crea prima questo utente](https://www.home-assistant.io/docs/configuration/user-configuration/). Nascondere una voce della barra laterale non ne limita l'accesso.

<a id="change-the-panels-sign-in"></a>

## Cambiare l'accesso del pannello

1. In Home Assistant, apri **Panel Assistant**, seleziona il pannello, poi apri la sua scheda **Configura**.
2. In **Connessione a Home Assistant**, scegli **Riconnetti** e **Copia link**.
3. Apri il link in una finestra privata del browser.
4. Accedi con l'account Home Assistant esistente che vuoi far usare al pannello. Lascia che il browser torni al pannello.
5. Se in **Impostazioni → Sistema → Riparazioni** compare **Conferma l'utente Home Assistant per &lt;pannello&gt;**, scegli **Controlla e conferma**. Invia la conferma solo se l'utente indicato è quello che hai scelto.

Se il browser non riesce a raggiungere il pannello, connettiti alla rete del pannello. Se il pannello non è connesso a Home Assistant, accedi direttamente dal suo schermo. Apri **Configura**, quindi **Connessione a Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Quale account usa un nuovo pannello

Di norma, un nuovo pannello usa inizialmente l'account Home Assistant già connesso sul computer, con le relative autorizzazioni. Le installazioni tramite USB e i pannelli che usano HTTP mantengono l'accesso con l'account usato durante la configurazione. I pannelli esistenti mantengono il proprio account finché non lo cambi.

Un nuovo pannello può passare all'account condiviso di Panel Assistant, senza privilegi di amministratore e utilizzabile solo in locale, se sono soddisfatte tutte queste condizioni:

- esegui l'installazione tramite rete con Panel Assistant 1.1 e un'app del pannello compatibile;
- configuri il pannello usando un account amministratore di Home Assistant;
- il pannello si connette a Home Assistant tramite una connessione HTTPS che considera attendibile.

<a id="give-the-panel-its-own-dashboard"></a>

## Assegnare al pannello una plancia dedicata

Home Assistant salva una plancia e un tema predefiniti per ciascun utente. Se il pannello ha un utente dedicato, puoi cambiarli senza influire sul telefono.

Con il [renderer integrato](/it/manage/built-in-renderer/), puoi anche impostarli per questo pannello nella sua scheda **Configura**:

- **Plancia principale**: seleziona una plancia oppure scegli **Auto** per usare quella predefinita dell'utente del pannello.
- **Tema della plancia**: scegli **Chiaro**, **Scuro** o **Segui Home Assistant**. Un tema con una sola modalità [mantiene quella modalità](/it/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Mettere il pannello su una rete separata

Un pannello può usare una VLAN senza accesso a Internet se il firewall continua a consentire:

- al pannello e a Home Assistant di raggiungersi a vicenda;
- a un browser sulla tua rete di raggiungere il pannello per effettuare l'accesso;
- a Home Assistant di raggiungere la fonte degli aggiornamenti.

Il riferimento sulla sicurezza elenca le [porte che il pannello può aprire](/it/reference/security/#what-the-panel-opens).

Con questi permessi di rete, Panel Assistant può inviare gli aggiornamenti dell'app del pannello e, sui pannelli supportati, quelli di WebView.

Il pannello deve avere accesso a Internet per scaricare WebView durante la prima installazione tramite rete o quando Home Assistant [non può fornirlo](/it/hardware/guides/update-the-webview/).

Una rete separata non riduce i diritti dell'account del pannello. L'interfaccia web del pannello e i controlli ordinari presuppongono una [rete locale fidata](/it/reference/security/).
