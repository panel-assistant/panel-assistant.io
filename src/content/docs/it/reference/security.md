---
title: Sicurezza del pannello
description: Come limitare l'accesso al pannello, quali servizi l'app del pannello rende accessibili sulla rete e come viene protetto ciascun componente.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Mantieni il pannello su una rete fidata e usa il router o il firewall per [limitare l'accesso ai soli dispositivi autorizzati](/it/manage/panel-security/#put-the-panel-on-a-separate-network).

Il servizio web del pannello usa HTTP in chiaro. Un dispositivo sulla tua rete può raggiungerlo senza autenticazione.

Controlla quindi queste impostazioni:

- **[API REST precedente](/it/reference/api/#the-rest-api-is-deprecated)**: disattivata per impostazione predefinita con l'app del pannello 1.1 e il pannello gestito da Panel Assistant 1.1.
- **Abilita l'installazione di APK su questo pannello**: attiva per impostazione predefinita. Deselezionala per disattivare **Installa un APK**.
- **ADB di rete**: questa impostazione è disattivata per impostazione predefinita, ma una nuova installazione tramite USB tenta di aprire ADB sulla porta 5555. Se il firmware del pannello apre ADB, questo rimane aperto.
- **[Assistente vocale](/it/manage/voice-assistant/#turn-it-on)**: su molti pannelli con microfono è attivo fin dall'avvio e resta in ascolto di una parola di attivazione.
- **Mantieni ADB disattivato**: opzione disattivata per impostazione predefinita, disponibile sui pannelli supportati con root. Chiude ADB mentre il pannello è connesso a Home Assistant. ADB può riaprirsi se la connessione si interrompe.

<a id="who-the-panel-trusts"></a>

## Di chi si fida il pannello

- **Panel Assistant**: le richieste usano la connessione autenticata del pannello a Home Assistant e richiedono i permessi di amministratore in Home Assistant.
- **La tua rete locale**: il servizio web non ha un token API né un elenco di dispositivi consentiti. L'elenco degli indirizzi IP consentiti e `ip_ban` di Home Assistant non si applicano al servizio.
- **Software sul pannello**: le app già presenti sono considerate fidate. La protezione dagli aggressori con accesso root o ai file e la cifratura delle credenziali memorizzate esulano dall'ambito di questa protezione.

<a id="what-the-panel-opens"></a>

## Cosa rende accessibile il pannello

| Superficie                                                | Esposizione                                                                                                                                                                                                                                                                                                                                                                                                             | Limiti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Servizio web** (porta predefinita `:8888`)              | Tutte le interfacce (`::`, IPv4 e IPv6), HTTP in chiaro senza autenticazione                                                                                                                                                                                                                                                                                                                                            | Vedi i [controlli sulle richieste del browser](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Debug remoto di WebView** (relay DevTools, CDP) `:9222` | Disattivato finché non lo avvii dalle pagine del pannello, poi in ascolto su `0.0.0.0` senza autenticazione                                                                                                                                                                                                                                                                                                             | Accesso completo alla sessione della plancia finché è attivo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **RTSP della fotocamera** `:8554`                         | Su tutte le interfacce, senza autenticazione. La porta è aperta quando la fotocamera è attiva. Per impostazione predefinita, la fotocamera è disattivata. Dalla versione 1.1.0-rc2, un pannello dotato di altoparlante apre la porta anche per le chiamate una volta connesso a Panel Assistant, indipendentemente dall’impostazione Fotocamera, e la mantiene aperta finché non rimuovi il pannello da Panel Assistant | Video H.264 e audio ambiente facoltativo dove è consentito l’accesso al microfono. L’acquisizione richiede un indicatore visibile di fotocamera in uso. L’attivazione dell’entità fotocamera di Home Assistant richiede l’approvazione sul pannello. Puoi attivare la fotocamera anche tramite **Configura**. Quando la fotocamera è disattivata, non viene mostrata alcuna immagine. Durante le chiamate, il pannello riproduce la voce ricevuta e trasmette l’audio ambiente solo dopo che qualcuno preme **Rispondi** sul pannello. |
| **ADB di rete** `5555`                                    | Impostazione disattivata per impostazione predefinita, ma una nuova installazione tramite USB tenta di aprire ADB. Quando è attivo, è accessibile dalla rete locale                                                                                                                                                                                                                                                     | Android può anche aprire il Debug wireless con associazione su una porta TLS dinamica.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Helper root** (socket UNIX astratto `@hapaneld-helper`) | Solo l'app ha-paneld e root                                                                                                                                                                                                                                                                                                                                                                                             | Vedi [helper root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Servizio di accessibilità**                             | L'app lo attiva a ogni avvio                                                                                                                                                                                                                                                                                                                                                                                            | Legge il contenuto delle finestre, intercetta i tasti e invia tocchi. Acquisisce schermate su Android 11 o successivo. Gestisce la selezione limitata di HOME e la conferma dell'aggiornamento dell'app stessa.                                                                                                                                                                                                                                                                                                                        |
| **Chiamate a `su`**                                       | All'interno dell'app                                                                                                                                                                                                                                                                                                                                                                                                    | Il governor della CPU viene verificato rispetto a un modello e il ruolo Zigbee rispetto a un elenco di valori consentiti.                                                                                                                                                                                                                                                                                                                                                                                                              |

<a id="what-the-web-service-can-do"></a>

## Cosa può fare il servizio web

Quando l'**API REST** è disattivata, da un altro dispositivo puoi accedere alle pagine web solo in lettura.

- **Cambiare l'indirizzo di Home Assistant**: cancella la credenziale memorizzata, a meno che tu non ne fornisca una nuova nello stesso salvataggio. Può interrompere la connessione.
- **Riprodurre contenuti multimediali**: qualsiasi URL HTTP o HTTPS. HTTPS usa l'archivio dei certificati attendibili della piattaforma e i normali controlli del nome host. Con Panel Assistant 1.1 e l'app del pannello 1.1, il pannello considera attendibile anche il certificato della tua istanza di Home Assistant.
- **Cambiare il profilo**: il salvataggio, l'attivazione o il ripristino di una revisione precedente possono modificare i driver hardware e le funzionalità dopo il riavvio del servizio.
- **Fornire dati diagnostici**: `GET /diag` restituisce informazioni sul dispositivo e sulle sue funzionalità.
- **Visualizzare e controllare lo schermo**: tramite root, l'helper o il servizio di accessibilità. L'acquisizione di schermate tramite il servizio di accessibilità richiede Android 11 o successivo.
- **Installare componenti**: build di ha-paneld o dell'app mobile minimale di Home Assistant con firmatario prestabilito.
- **Installa un APK**: altre app, da un file caricato o da un link `https`. Richiede root o l'helper. Queste app non hanno un firmatario prestabilito, quindi controlla il firmatario indicato prima di installarle.
- **Eseguire backup e ripristini**: un backup completo può contenere segreti di configurazione. Con root o l'helper può includere anche i dati di accesso dell'app mobile di Home Assistant se selezioni questa opzione. Usa il formato cifrato `.hpb`.

<a id="browser-checks"></a>

## Controlli sulle richieste del browser

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) protegge dalle richieste tra siti (CSRF) e dal DNS rebinding.

- **Modifiche** (`POST`, `PUT`, `PATCH`, `DELETE`): l'intestazione `Origin` non vuota, o in alternativa `Referer`, deve corrispondere all'`Host` della richiesta. Se viene inviata una delle due intestazioni, la richiesta viene rifiutata se manca `Host` o se l'origine è illeggibile. Le richieste prive di entrambe le intestazioni superano il controllo, come quelle di curl e di `rest_command` di Home Assistant.
- **Controllo dell'host**: si applica a tutti i metodi HTTP. Le richieste senza intestazione `Host` superano il controllo, così come quelle con i nomi seguenti. Gli altri nomi vengono rifiutati, quindi in questi casi usa l'indirizzo IP del pannello.
  - Indirizzi IP, `localhost` e `*.local` (mDNS).
  - Il nome host e il nome del dispositivo del pannello, da soli o con il dominio di ricerca della tua rete.
  - I nomi elencati in `http_allowed_hosts`.
- **Richieste `GET` attive** (acquisizione, avvio di un sottoprocesso, campionamento o aggiornamento della rete): la richiesta viene rifiutata se `Sec-Fetch-Site` ha valore `cross-site` o `same-site`.
  - Negli altri casi, se è presente `Origin` o `Referer`, deve corrispondere all'host.
  - Le richieste riconducibili a un browser prive di tutte queste intestazioni vengono rifiutate. Le richieste delle automazioni senza intestazioni superano il controllo.
- **Richieste `GET` ordinarie**: si applica solo il controllo dell'host.

<a id="root-helper"></a>

## Helper root

- **Chiamanti**: entrambe le parti verificano gli ID utente (`SO_PEERCRED`). Il server deve essere root e il client deve essere ha-paneld o root. Una normale shell ADB viene rifiutata.
- **Comandi**: i comandi ordinari sono limitati a un elenco di comandi consentiti e i caratteri non ammessi vengono filtrati. Un comando amministrativo, disponibile solo per questi chiamanti, esegue qualsiasi programma come root entro limiti di tempo e di quantità di dati in uscita.
- **Dati di accesso dell'app mobile di Home Assistant**: il backup e il ripristino sono limitati a un pacchetto espressamente consentito e a file prestabiliti.

<a id="downloads"></a>

## Download

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) scarica gli APK solo tramite HTTPS, anche a ogni reindirizzamento. Un successivo controllo del firmatario e del pacchetto blocca gli APK sostituiti, tranne quando usi **Installa un APK**.

Per gli aggiornamenti di WebView, l'URL HTTPS, la versione, la somma di controllo e l'hash del firmatario sono incorporati nell'app in fase di compilazione. Quando avvii un aggiornamento, questo viene eseguito solo se il provider installato, il firmatario, la versione di Android, l'ABI e il metodo di installazione sono compatibili.

<a id="profiles"></a>

## Profili

I file dei profili sono trattati come dati non fidati. Possono selezionare solo driver compilati in ha-paneld. Non possono concedere privilegi né contenere comandi shell, comandi dell'helper, codice nativo o script.

- **Panel Assistant 1.1**: **Verifica** convalida il file ma non segnala le impostazioni rischiose. [Controlla se ce ne sono](/it/reference/profiles/architecture/#before-you-save-or-activate) prima di salvare, perché il salvataggio può aggiornare tutti i pannelli che seguono il profilo.
- **Pagina Profilo della versione 1.0**: l'anteprima evidenzia le dichiarazioni rischiose. Il contenuto YAML da salvare deve corrispondere esattamente a quello visualizzato in anteprima e viene memorizzato come revisione immutabile. Attivi quindi quella precisa revisione con il relativo hash.
- **Avvio**: in caso di problemi, l'app torna all'ultima revisione nota come funzionante.
- **Hardware**: ogni driver convalida i propri parametri rilevanti per la sicurezza. Le dichiarazioni non sostituiscono mai le verifiche effettive di root, dell'helper o dell'hardware.

Vedi l'[architettura dei profili](/it/reference/profiles/architecture/).
