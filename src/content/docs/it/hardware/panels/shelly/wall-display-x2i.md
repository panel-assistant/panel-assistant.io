---
title: Shelly Wall Display X2i
description: Configura Shelly Wall Display X2i con Panel Assistant e scopri cosa funziona su questo pannello da 6,9 pollici con Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 pollici, 1440 × 720
support: Completo
root: 'Non servono i privilegi di root; la configurazione richiede il debug USB, il cui sblocco dipende dal firmware'
webview_ships_with: 'Chromium 131.0.6778.200 sul firmware 2.5.4'
webview_can_reach: 'Chromium 131 — nei test precedenti al firmware 2.8.5 era disponibile solo la WebView del produttore. Non era disponibile un provider più recente firmato da Shelly. La versione 2.8.5 consente al proprietario di scegliere la WebView. I relativi provider non sono stati verificati su questo X2i. Chromium 131 non riceve più correzioni di sicurezza dal progetto Chromium'
released: '2025-12 (stima)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Mantieni il firmware alla versione 2.8.5 o precedente]
**Per ora non aggiornare il tuo X2i al firmware 2.8.6 o successivo.** Con le versioni 2.8.6 e 2.8.7, il launcher di Shelly, l’app di Shelly per la schermata Home, sostituisce Panel Assistant come schermata Home. Non puoi annullare questi aggiornamenti dalle Impostazioni e l’X2i rifiuta l’installazione di versioni precedenti.

Consulta l’[avviso sul firmware](/it/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installare Panel Assistant

1. [Sblocca la modalità sviluppatore](#unlocking-developer-mode) e attiva il debug USB. Se lavori su una scrivania, il cavo USB del passaggio 2 può alimentare il pannello, quindi non serve collegarlo alla rete elettrica.
2. Collega il pannello al computer con un cavo **da USB-A a USB-C** che trasmetta dati. Un cavo da USB-C a USB-C non funziona.
3. Avvia il [programma di installazione via USB](/it/install/install-over-usb/) da Home Assistant. Se il pannello ti chiede di accettare una chiave del computer, accettala.
4. Collegati al Wi-Fi quando il programma di installazione apre le impostazioni Wi-Fi sul pannello. Se non le apre o se salti questo passaggio, usa **Impostazioni di rete** sul pannello in un secondo momento.
5. Se il pannello ti chiede di scegliere un’app Home, segui le istruzioni sullo schermo.
6. Esegui i movimenti della mano richiesti durante la configurazione. Servono a insegnare al pannello a rilevare la presenza di qualcuno nelle vicinanze.

Se il programma di installazione non trova il pannello, [prova un altro cavo](/it/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Dalla versione 1.0, Panel Assistant imposta le dimensioni dello schermo e del testo. Disattiva anche il piccolo comando Shelly che compare sopra ogni app.

Per aprire l’app di Shelly, mostra la barra di navigazione e nella schermata **Configura** lascia **App launcher** impostata sulla selezione automatica. Poi apri **Launcher** e seleziona l’app di Shelly se compare nell’elenco.

<a id="unlocking-developer-mode"></a>

## Sbloccare la modalità sviluppatore

Questa procedura nascosta di sblocco funzionava sulle versioni precedenti del firmware, inclusa la 2.5.4. Un [proprietario segnala che non funziona più sulla 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Apri **Impostazioni → Generali → Informazioni sul dispositivo**.
2. Tocca i **valori** a destra di queste due righe nell’ordine indicato sotto. Mantieni un ritmo costante perché dopo qualche secondo senza tocchi lo schermo torna alla schermata Home.

   > **Versione FW:**, **Revisione hardware:**, **Versione FW:**, **Versione FW:**, **Revisione hardware:**, **Versione FW:**, **Revisione hardware:**, **Revisione hardware:**

   ![La schermata Informazioni sul dispositivo di X2i. La scheda Informazioni hardware elenca numero di serie, ID dispositivo, ID dispositivo numerico e revisione hardware. In questa immagine i primi tre valori sono oscurati. La scheda Informazioni software sottostante elenca versione FW, data FW, WebView e versione WebView. Nella riga Revisione hardware della scheda superiore e nella riga Versione FW di quella inferiore, il valore a destra ha un contorno continuo e l’etichetta a sinistra un contorno tratteggiato. Sotto le schede ci sono un interruttore per le segnalazioni di arresto anomalo e il pulsante Verifica aggiornamenti.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Se non si apre nulla, ripeti la stessa sequenza sulle due **etichette** con il contorno tratteggiato.
4. Attiva il debug USB in **Opzioni sviluppatore**, ora disponibili nelle Impostazioni.

Se lo sblocco non funziona, chiedi a Shelly la procedura per attivare la modalità sviluppatore sul tuo modello e sulla tua versione esatta del firmware. Non conosciamo un modo per attivare ADB di rete senza computer, quindi la prima installazione richiede una connessione USB.

<a id="screen-off-and-waking"></a>

## Spegnere e riattivare lo schermo

Da Panel Assistant 1.0, l’app del pannello può spegnere completamente la retroilluminazione senza root. Per riattivare lo schermo:

- **Tocco:** tocca lo schermo una volta.
- **Avvicinamento:** agita la mano o avvicinati al pannello. Questa funzione richiede i movimenti della mano eseguiti durante la configurazione.
- **Home Assistant:** accendi lo schermo manualmente o con un’automazione.

Dalla versione 1.1.0-rc2, se la protezione tramite password di Shelly è attiva, il pannello usa invece il timeout dello schermo o il blocco schermo di Android. Se nessuno dei due funziona, può solo ridurre la luminosità dello schermo.

Con una password Shelly impostata, un tocco simulato non ha riattivato il nostro pannello. Non abbiamo provato un tocco reale. Dopo la rimozione della password, Home Assistant ha riacceso lo schermo.

<a id="relays"></a>

## Relè

Dalla versione 1.0.1 dell’app del pannello, Panel Assistant può commutare i relè della base di alimentazione senza root. La commutazione ha funzionato sull’X2i che abbiamo provato. I comandi compaiono in Home Assistant quando il profilo e il firmware del pannello li supportano.

- **I relè non funzionano quando il pannello è alimentato via USB.** Richiedono il collegamento alla rete elettrica tramite la base di alimentazione.
- Un aggiornamento del firmware Shelly può bloccare il controllo dei relè.
- Dalla versione 1.1.0-rc2, un pulsante collegato al morsetto SW attiva o disattiva il relè 1 anche senza Home Assistant. Con il firmware Shelly 2.8.6 o successivo, funziona solo quando lo schermo è acceso. Non è possibile disattivare questa funzione.

<a id="what-this-panel-does-not-have"></a>

## Cosa manca a questo pannello

- **App recenti:** il firmware non dispone di un selettore delle attività.
- **Hardware:** mancano la fotocamera, i sensori di temperatura e umidità e i pulsanti fisici.
- **Root:** il firmware originale non offre un metodo supportato per ottenere i privilegi di root. Il riavvio dall’app del pannello richiede root.

L’acquisizione di schermate e i tocchi remoti possono funzionare senza root tramite il servizio Accessibilità. I tocchi remoti dipendono anche dalle impostazioni di sicurezza.

Il metodo proposto dalla comunità per ottenere i privilegi di root modifica la partizione di avvio e non abbiamo un’immagine verificata per ripristinarla. Non scrivere mai la partizione `security` o `trust` di un’altra unità sul tuo pannello. Prima di copiare qualsiasi partizione, leggi le [note sul backup del firmware dei pannelli Shelly](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware e importanza della versione di fabbrica

Questi risultati provengono da un solo X2i, fornito con il firmware 2.5.4.

| Firmware                     | Cosa abbiamo riscontrato su quel pannello                                                                                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                        | Nessun proprietario né amministratore del dispositivo                                                                                                                                                                                                         |
| 2.7.4                        | Il launcher di Shelly assume il ruolo di «proprietario del dispositivo» di Android e non può più essere disattivato. Non ha imposto restrizioni alle altre app. Panel Assistant è rimasto la schermata Home e ha continuato a funzionare                      |
| 2.8.2                        | Un aggiornamento dell’app tramite Home Assistant ha conservato le impostazioni e la schermata Home                                                                                                                                                            |
| 2.8.3                        | Una nuova installazione via rete è stata completata. Su questa versione non abbiamo provato gli aggiornamenti dell’app tramite Home Assistant                                                                                                                 |
| 2.8.2 e 2.8.3                | Hanno funzionato il ripristino delle impostazioni, il mantenimento della luminosità dopo un riavvio e lo spegnimento dello schermo (senza password Shelly impostata). Il ripristino salta le impostazioni per disattivare il suono di avvio e per ADB di rete |
| 2.8.4 e 2.8.5                | Verifiche parziali. Vedi la [pagina della famiglia](/it/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                                                           |
| Pacchetto di sicurezza 2.8.5 | Solo questo pacchetto scaricabile separatamente, e non l’aggiornamento standard 2.8.5, ha fatto comparire sullo schermo del pannello la richiesta di accettare la chiave del computer                                                                         |

Sulle versioni 2.8.2 e 2.8.3 non abbiamo provato a riattivare lo schermo con un dito né effettuato misurazioni con i sensori di prossimità e luce.

Dalla versione 2.8.0 alla 2.8.5, il firmware offre l’opzione **Disinstalla tutti gli aggiornamenti**, che riporta l’app di Shelly alla versione di fabbrica. **Se il pannello è stato fornito con un firmware precedente alla versione 2.6.2, questa operazione ripristina anche le impostazioni di fabbrica del pannello.** Non abbiamo verificato se Panel Assistant rimanga installato dopo questa operazione.

Salva prima due backup separati delle impostazioni di Panel Assistant e di Shelly. Nessuno dei due è un backup completo di Android. Poi leggi le [note sul ripristino](/it/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specifiche

Il nome in codice del firmware è **Jenna** e il canale di aggiornamento è **WallDisplayV2**. Il pannello può usare l’AppStore integrato di Shelly.

|              |                                                                                                                                                                                                                                                                                                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | RK3326-S secondo le specifiche Shelly. Il chip indica la famiglia RK3326 e quattro core Cortex-A35                                                                                                                                                                                                                                                         |
| Schermo      | **1440×720**, 6,9 pollici, 240 dpi                                                                                                                                                                                                                                                                                                                         |
| Android      | 11 (API 30), arm64-v8a, build `user`                                                                                                                                                                                                                                                                                                                       |
| WebView      | Chromium **131.0.6778.200** di serie sul firmware 2.5.4, superiore alla versione minima richiesta da Panel Assistant. Prima della 2.8.5 era disponibile solo la WebView del produttore. Il firmware 2.8.5 ha introdotto una WebView selezionabile, non verificata su questo X2i. Chromium 131 non riceve più correzioni di sicurezza dal progetto Chromium |
| Sensori      | Prossimità e luce ambientale (Sensortek STK3A5x). Nessuno dei due richiede permessi                                                                                                                                                                                                                                                                        |
| Microfono    | Integrato. La voce viene rilevata vicino al pannello, ma la ricezione è debole dall’altra parte della stanza                                                                                                                                                                                                                                               |
| Altoparlante | Integrato                                                                                                                                                                                                                                                                                                                                                  |
| Relè         | Base intercambiabile con 1 uscita di serie, base opzionale a 2 uscite                                                                                                                                                                                                                                                                                      |
| Uscita       | Intorno al 22 dicembre 2025 in Europa (stima, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                                                    |

Fonte: [Base di conoscenze Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
