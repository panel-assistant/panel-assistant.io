---
title: Guida di riferimento ai controlli e a Home Assistant
description: Le entità e i servizi di Home Assistant per automatizzare un pannello, le pagine del pannello e la deprecazione dell'API REST.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatizza e monitora un pannello con le sue entità e i servizi di Home Assistant. [L'API REST è deprecata](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatizzare un pannello da Home Assistant

- **Riprodurre audio o fare un annuncio.** Chiama `media_player.play_media` sull'entità Lettore multimediale con un URL o una sorgente multimediale. Imposta `announce: true` per sovrapporre l'annuncio a qualsiasi contenuto in riproduzione.
- **Controllare la riproduzione.** Usa `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` e `media_player.volume_mute`.
- **Impostare il volume.** Su un pannello con altoparlante, usa `media_player.volume_set`. Su un pannello senza altoparlante, usa `number.set_value` sull'entità numerica Volume.
- **Controllare schermo e plancia.** Usa la luce Schermo, le entità di testo Naviga e Plancia principale e il pulsante Ricarica plancia. Per aprire una plancia, chiama `text.set_value` su Naviga con il percorso della plancia, ad esempio `/lovelace/cameras`.
- **Monitorare un pannello.** Osserva il sensore Stato e i [sensori diagnostici](#diagnostic-sensors) anziché interrogare periodicamente il pannello da uno script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Per riprodurre l'audio su più pannelli, elenca tutte le entità Lettore multimediale sotto `entity_id`.

Un indirizzo audio HTTPS richiede un certificato che corrisponda all'indirizzo e che Android sul pannello consideri attendibile. Un certificato autofirmato viene rifiutato a meno che sul pannello non sia installata la relativa autorità di certificazione (CA). Per le sorgenti fidate della tua rete puoi usare HTTP in chiaro.

Con Panel Assistant 1.1 e l'app del pannello 1.1, il pannello considera attendibile anche il certificato della tua istanza di Home Assistant.

<a id="home-assistant-entities"></a>

## Entità di Home Assistant

Il pannello non ha entità per i componenti hardware che il profilo del dispositivo dichiara assenti.

La maggior parte delle entità di configurazione viene creata disabilitata. Abilita quelle che ti interessano nella pagina del pannello in Home Assistant. Nella pagina Configura del pannello puoi condividere o nascondere le letture di molti sensori.

Gli ID seguenti si riferiscono a Home Assistant in inglese e `<panel>` è il nome del pannello in Home Assistant. Se il pannello è assegnato a un'area, il nome dell'area precede quello del pannello. Le entità aggiunte in precedenza mantengono i propri ID, quindi verifica ogni ID prima di usarlo.

| Entità                                                             | Funzione                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Accensione, spegnimento e luminosità dello schermo (da `0` a `255`) con lo schema JSON delle luci di Home Assistant. A seconda del profilo, lo spegnimento disattiva la retroilluminazione, mette Android in sospensione (come su Meta Portal) o attenua la luminosità dello schermo. Al risveglio potrebbe essere necessario sbloccare un pannello protetto da PIN, sequenza o password. In questo caso, un profilo che usa il percorso `keyevent` attenua la luminosità anziché mettere il pannello in sospensione. |
| `light.<panel>_led`                                                | LED del pannello RGB o con la sola luminosità regolabile. Su alcuni pannelli sono disponibili anche effetti.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `light.<panel>_button_backlight`                                   | Retroilluminazione dei pulsanti con luminosità regolabile, se dichiarata dal profilo.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Da `light.<panel>_button_led_1` a `button_led_4`                   | LED dei pulsanti, se dichiarati dal profilo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Da `switch.<panel>_relay_1` a `relay_4`                            | Relè, se dichiarati dal profilo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `text.<panel>_navigate`                                            | Invia il percorso di una plancia al renderer attivo, che può essere quello integrato o un'app separata per la plancia. L'app separata riceve il percorso come collegamento diretto.                                                                                                                                                                                                                                                                                                                                   |
| `text.<panel>_home_dashboard`                                      | Percorso usato dalle azioni di ritorno alla plancia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `number.<panel>_volume`                                            | Volume degli annunci da `0` a `100` percento sul flusso audio musicale di Android, solo sui pannelli senza altoparlante.                                                                                                                                                                                                                                                                                                                                                                                              |
| `event.<panel>_button`                                             | Eventi dei pulsanti fisici, se è attiva l'acquisizione tramite le funzioni di accessibilità di Android o se il profilo dichiara un percorso verificato per i pulsanti.                                                                                                                                                                                                                                                                                                                                                |
| `sensor.<panel>_illuminance`                                       | Illuminamento ambientale in lux, rilevato da un sensore di luce Android standard.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Letture climatiche di un sensore messo a disposizione da Android.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Sostituiscono le due entità precedenti se il profilo dichiara un sensore climatico integrato.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `binary_sensor.<panel>_proximity`                                  | Rilevamento della presenza in base alle soglie calibrate di vicinanza e lontananza. Lo stato è sconosciuto finché la calibrazione del pannello non è affidabile.                                                                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_proximity_level`                                   | Prossimità da `0` (riferimento lontano calibrato) a `100` (riferimento vicino calibrato).                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_zigbee_gateway_health`                             | Stato del gateway e attributi diagnostici con dati sensibili oscurati, sui pannelli che supportano Zigbee.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_storage_health`                                    | Stato dello spazio di archiviazione e di SQLite, con attributi relativi allo spazio libero, alla crescita del database e alla sua integrità.                                                                                                                                                                                                                                                                                                                                                                          |
| `camera.<panel>_camera`                                            | Vista in diretta e immagini fisse tramite RTSP. Disattivata per impostazione predefinita. L'attivazione da Home Assistant richiede l'approvazione sul pannello, la disattivazione no. Servono l'autorizzazione di Android per la fotocamera e un indicatore funzionante di fotocamera in uso.                                                                                                                                                                                                                         |
| `button.<panel>_reload_dashboard`                                  | Ricarica il renderer integrato o riavvia l'app selezionata per la plancia.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `button.<panel>_reboot`                                            | Riavvia il pannello se l'app dispone di un percorso privilegiato. Rifiuta il riavvio sui pannelli protetti da PIN, sequenza o password perché l'app non potrebbe riavviarsi finché qualcuno non sblocca il pannello.                                                                                                                                                                                                                                                                                                  |
| `media_player.<panel>_media_player`                                | Altoparlante del pannello. Consente di riprodurre audio, fare annunci, mettere in pausa, riprendere o interrompere la riproduzione, regolare il volume o disattivare l'audio.                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_status`                                            | Stato del pannello, con i valori elencati di seguito. Gli attributi sono `reachable`, `connected`, `build`, `config_hash` e `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                                                   |
| `assist_satellite.<panel>`                                         | [Assistente vocale](/it/manage/voice-assistant/) sui pannelli con microfono. L'entità è disabilitata quando l'assistente vocale è disattivato. Se la abiliti mentre il pannello è connesso, si attiva l'assistente vocale. Se la disabiliti manualmente, rimane disabilitata finché non la riabiliti.                                                                                                                                                                                                                 |

<a id="status-values"></a>

### Valori di stato

- `online`
- `connected`: la sessione è attiva, ma l'indirizzo memorizzato del pannello non risponde.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: il pannello ha effettuato l'accesso a un'altra istanza di Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: a partire da Panel Assistant 1.1, indica che il pannello non considera attendibile il certificato di Home Assistant.

<a id="diagnostic-sensors"></a>

### Sensori diagnostici

Questi sensori vengono creati disabilitati. Abilita il sensore che ti interessa nella pagina del pannello in Home Assistant. Poi seleziona l'icona accanto al sensore nella pagina Configura del pannello per condividerne le letture.

Tra questi sensori trovi:

- Ora dell'ultimo avvio
- Utilizzo CPU, Utilizzo memoria e Temperatura SoC
- Indirizzo IP, Rete Wi-Fi, Potenza del segnale Wi-Fi e Interruzioni Wi-Fi (24 h)

Panel Assistant 1.1, con la versione 1.1 dell’app del pannello, ne aggiunge altri due. Le relative icone si trovano in **Diagnostica** nella pagina Configura, se sono visibili le impostazioni avanzate.

- **Ora di avvio dell’app** cambia a ogni avvio dell’app del pannello. Se **Ora dell’ultimo avvio** rimane invariata, Android ha continuato a funzionare.
- **Motivo dell’ultima chiusura dell’app** richiede Android 11 o versioni successive. Può indicare **Arresto anomalo**, **Memoria insufficiente** o **Nessuna risposta** e, su Android 14 o versioni successive, **Aggiornamento dell’app**. **Sconosciuto** indica che la registrazione manca, è ambigua o non corrisponde a nessuno dei motivi previsti.

<a id="added-in-panel-assistant-11"></a>

### Novità di Panel Assistant 1.1

Queste entità richiedono anche l'app del pannello 1.1.

| Entità                                                                                                                   | Funzione                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Disattiva microfono**                                                                                                  | Interruttore pubblicato per impostazione predefinita sui pannelli con microfono. Vedi [Assistente vocale](/it/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                     |
| **Livello di rumore nella stanza**                                                                                       | Sensore pubblicato per impostazione predefinita. Invia le letture solo quando **Sensore di rumore ambientale** è attivo.                                                                                                                                                                                                                                                                                                                             |
| **Sensore di rumore ambientale**, **Volume vocale adattivo**                                                             | Interruttori creati disabilitati.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Volume adattivo in una stanza silenziosa**                                                                             | Entità numerica creata disabilitata.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Livello della batteria**, **Stato della batteria**, **Temperatura della batteria**, **Stato di salute della batteria** | Sensori disponibili solo in presenza di una batteria effettiva.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Alimentazione esterna collegata**                                                                                      | Sensore binario disponibile solo in presenza di una batteria effettiva.                                                                                                                                                                                                                                                                                                                                                                              |
| **Spazio libero del pannello**                                                                                           | Sensore diagnostico dello spazio libero nell'archivio dati. Gli attributi mostrano cosa occupa lo spazio.                                                                                                                                                                                                                                                                                                                                            |
| **Scritto nella memoria al giorno**                                                                                      | Sensore diagnostico che indica, in MiB, la quantità di dati scritti dal pannello nella memoria di archiviazione nelle ultime 24 ore. Compare dopo un giorno, solo sui pannelli in grado di fornire questo dato. Vedi [Scritture nella memoria di archiviazione del pannello](/it/home-assistant/repairs/#panel-storage-writes).                                                                                                                      |
| **Identifica**                                                                                                           | Pulsante che mostra brevemente il nome del pannello a schermo intero e fa lampeggiare il LED. Basta un tocco per interrompere l'identificazione.                                                                                                                                                                                                                                                                                                     |
| **Gesto**                                                                                                                | Entità evento per i gesti la cui azione viene eseguita in Home Assistant. Vedi il [renderer integrato](/it/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                                               |
| **Proxy Bluetooth**                                                                                                      | Interruttore creato disabilitato e disattivato per impostazione predefinita, disponibile anche nella pagina Configura. Inoltra gli annunci Bluetooth ricevuti dal pannello all’integrazione Bluetooth di Home Assistant. Dalla versione 1.1.0-rc2, Home Assistant può anche connettersi ai dispositivi vicini al pannello, tranne quelli che richiedono prima l’associazione. Disattivando il proxy o rimuovendo il pannello, si rimuove lo scanner. |
| **Nascondi barre di sistema Android**                                                                                    | Interruttore di configurazione creato disabilitato.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Ritardo dopo l'ultimo tocco**                                                                                          | Entità numerica di configurazione in secondi, creata disabilitata.                                                                                                                                                                                                                                                                                                                                                                                   |
| **Screenshot**, **Pagina corrente**                                                                                      | Dalla versione 1.1.0-rc2, una fotocamera con un’immagine dello schermo del pannello e un sensore che indica la pagina aperta della plancia. Entrambe le entità vengono create disabilitate. Chiunque possa vedere Screenshot può vedere lo schermo del pannello.                                                                                                                                                                                     |
| **Zoom della plancia**, **Luminosità automatica massima**                                                                | Dalla versione 1.1.0-rc2, entità numeriche di configurazione espresse in percentuale, create disabilitate. Per regolare la luminosità automatica in base alla luce ambientale, la seconda richiede un sensore di luminosità.                                                                                                                                                                                                                         |
| **Riavvia l’app della plancia**                                                                                          | Dalla versione 1.1.0-rc2, un pulsante creato disabilitato. Consulta i [requisiti](/it/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                                   |

<a id="the-panels-own-pages-and-endpoints"></a>

## Pagine ed endpoint del pannello

Seleziona **Visita** nella pagina del pannello in Home Assistant per aprire il pannello nella barra laterale. Se Home Assistant non riesce a raggiungere il pannello, **Visita** rimanda all'indirizzo del pannello stesso.

Puoi anche inserire l'indirizzo del pannello in un browser, ad esempio `http://<panel>:8888/`. La porta predefinita è `8888`.

| Percorso                     | Scopo                                                                                                                                                                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                          | Stato, funzionalità, diagnostica e anteprima della plancia. Il campo `configuration_url` del dispositivo rimanda a questa pagina solo quando Home Assistant non riesce a raggiungere il pannello.                                                                                         |
| `/setup`                     | Passaggi per il primo avvio e la reimpostazione del pannello, tra cui identità, connessione, renderer, Plancia principale e filtro entità.                                                                                                                                                |
| `/configure`                 | Impostazioni del renderer e del comportamento del pannello.                                                                                                                                                                                                                               |
| `/profiles`                  | Nell'app del pannello 1.0 permette di selezionare ed esaminare i profili del dispositivo e di scriverli in YAML. Nell'app del pannello 1.1, una richiesta diretta che raggiunge la pagina riceve `404`. In Panel Assistant 1.1, usa **Tutti i pannelli** → **Profili** in Home Assistant. |
| `/entities`                  | Apprendimento delle entità, regole e forzature del renderer integrato. Restituisce `410` quando Panel Assistant 1.1 gestisce il filtro. Usa **Tutti i pannelli** → **Filtro entità** in Home Assistant.                                                                                   |
| `/install`                   | Azioni per la gestione del software, il backup, il ripristino e la manutenzione.                                                                                                                                                                                                          |
| `/logs`                      | Nell'app del pannello 1.0 mostra i log applicativi in diretta con i dati sensibili oscurati. In Panel Assistant 1.1, usa **Tutti i pannelli** → **Log** in Home Assistant.                                                                                                                |
| `/health` e `/api/v1/health` | [Rapporto di stato](#the-health-line) su una riga.                                                                                                                                                                                                                                        |
| `/diag` e `/api/v1/diag`     | Rapporto diagnostico in testo semplice. Esaminalo prima di condividerlo.                                                                                                                                                                                                                  |
| `/ui`                        | Il socket usato dalle pagine del pannello. Non è un'interfaccia per script e può cambiare tra versioni.                                                                                                                                                                                   |

Mantieni il servizio HTTP del pannello su una rete fidata e non esporlo direttamente a Internet. Vedi il [riferimento sulla sicurezza](/it/reference/security/).

Apri il collegamento di accesso della pagina Configura in una finestra privata del browser per evitare di digitare le credenziali di Home Assistant sul pannello. La procedura di accesso deve tornare allo stesso indirizzo del pannello entro dieci minuti.

<a id="the-health-line"></a>

### La riga di stato

| Campo                                | Significato                                                                                                                                                                                                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` o `connection_lost`. `connection_lost` indica che la connessione è caduta senza un avviso di arresto.                                                                                                               |
| `ha_reason=<reason>`                 | Inviato sempre insieme a `ha`. I valori possibili sono `restart`, `host_reboot`, `core_update` o `unknown`.                                                                                                                                                              |
| `ha_net=<verdict>`                   | Valutazione della connessione a Home Assistant in base alle misurazioni: normale, avviso o grave. Nei primi tre minuti dopo l'avvio dell'app viene riportato solo `ha_net=settling`.                                                                                     |
| `ha_resp=<healthy\|warning\|severe>` | Velocità di risposta di Home Assistant. Il livello di avviso indica che più del 5% delle risposte, e almeno due, hanno richiesto oltre 250 ms. Per il livello grave vale la stessa regola con una soglia di 1.000 ms. Questo campo non attiva mai l'avviso del pannello. |
| `ha_net_p95=<ms>`                    | 95º percentile del tempo di andata e ritorno delle sonde WebSocket, oppure `-1` se nessuna ha ricevuto risposta.                                                                                                                                                         |
| `ha_net_n=<count>`                   | Numero di sonde nell'intervallo di misurazione.                                                                                                                                                                                                                          |
| `ha_net_miss=<count>`                | Numero di sonde senza risposta.                                                                                                                                                                                                                                          |
| `ha_net_age=<ms>`                    | Tempo trascorso dall'ultima sonda che ha ricevuto risposta, oppure `-1` se nessuna ha ricevuto risposta.                                                                                                                                                                 |

I campi `ha_net` e `ha_resp` compaiono dopo che il pannello ha effettuato l'accesso a Home Assistant e rimangono visibili durante la riconnessione. Sono assenti quando nessuna funzione del pannello richiede la connessione o quando il pannello ha rinunciato a connettersi.

`ha_net` usa le sei sequenze più recenti di richieste echo ICMP (ping), tenendo conto della latenza e della perdita di pacchetti. Se il ping non è supportato o non ha mai ricevuto risposta, usa invece le sonde WebSocket degli ultimi cinque minuti:

- **Avviso:** più del 5% delle sonde senza risposta, con almeno due mancate risposte.
- **Grave:** due mancate risposte consecutive.

Gli errori causati da Home Assistant, ad esempio per un riavvio o perché il server è occupato, non vengono conteggiati come perdite.

<a id="network-lines-in-the-diagnostics-report"></a>

### Righe relative alla rete nel rapporto diagnostico

| Riga                                         | Significato                                                                                                                                                                                                                     |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                               | Le valutazioni di `ha_net` e `ha_resp`, senza l'indirizzo di Home Assistant, il nome della rete o i singoli campioni.                                                                                                           |
| `[ha-path-probe]`                            | Risultato del ping. `state=unsupported` indica che Android non consente all'app di eseguire il ping. `state=unproven` indica che nessun ping ha ancora ricevuto risposta. Questa situazione non viene conteggiata come perdita. |
| `family=ipv4`, `family=ipv6` o `family=none` | Campo di `[ha-path-probe]` che indica la famiglia di indirizzi della connessione a Home Assistant. `none` indica che la famiglia è sconosciuta.                                                                                 |

<a id="the-rest-api-is-deprecated"></a>

## L'API REST è deprecata

L'API REST sotto `/api/v1` è deprecata. Se uno script contatta il pannello a questi indirizzi, usa invece le [entità e i servizi di Home Assistant](#automating-a-panel-from-home-assistant) del pannello.

| Risposta | `error` JSON   | Quando                                     |
| -------- | -------------- | ------------------------------------------ |
| `410`    | `gone`         | Il percorso è stato ritirato.              |
| `403`    | `rest_api_off` | L'impostazione **API REST** è disattivata. |

Con l'app del pannello 1.1, **API REST** è disattivata per impostazione predefinita quando Panel Assistant 1.1 assume la gestione del pannello. Lo stato e la diagnostica restano disponibili, con i rispettivi controlli. Lo stesso vale per le richieste provenienti dal pannello stesso e per le letture consentite a Panel Assistant.

Quando **API REST** è disattivata, le pagine integrate sono accessibili in sola lettura da un altro dispositivo. Apporta le modifiche sul pannello stesso o nella barra laterale di Panel Assistant.

Se il ripristino di un backup non viene completato, si attiva **API REST**. Se viene completato, l'impostazione rimane invariata. Vedi [Se un ripristino non viene completato](/it/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Associazione e rilevamento

Il pannello annuncia `_ha-paneld._tcp.local.` sulla tua rete con versione, funzionalità, percorso e nome descrittivo. La diagnostica mostra un avviso se l'annuncio scompare e i nuovi tentativi falliscono.
