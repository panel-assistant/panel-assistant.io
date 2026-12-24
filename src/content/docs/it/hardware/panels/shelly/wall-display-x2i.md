---
title: Shelly Wall Display X2i
description: Dati hardware di Shelly Wall Display X2i, pannello RK3326-S da 6,9 pollici con Android 11, nome in codice Jenna, misurato su un’unità fisica.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 pollici, 1440 × 720
support: Completo
root: Non serve root; la configurazione richiede il debug USB, il cui sblocco dipende dal firmware
webview_ships_with: 'Chromium 131.0.6778.200 sul firmware 2.5.4'
webview_can_reach: 'Chromium 131 — solo del produttore nelle misure precedenti al firmware 2.8.5; non era disponibile un provider più recente firmato da Shelly. La 2.8.5 aggiunge una WebView selezionabile dal proprietario; i suoi provider non sono stati verificati su questo X2i. Chromium 131 non riceve più correzioni di sicurezza dal progetto Chromium'
released: '2025-12 (stima)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Mantieni il firmware alla versione 2.8.5 o precedente]
**Non aggiornare il tuo Shelly Wall Display X2i al firmware 2.8.6 o 2.8.7 finché non ne sarà verificata la compatibilità.** Il firmware 2.8.6 elimina l’eccezione per modello al blocco imposto dal proprietario del dispositivo e aggiunge un watchdog per `ACTION_PREFERRED_ACTIVITY_CHANGED`. Ogni volta che viene eseguita l’attività principale di Stargate o cambia l’app HOME, il watchdog imposta di nuovo incondizionatamente il launcher Stargate di Shelly come app HOME preferita permanente tramite il proprietario del dispositivo. Lo stesso vale per il firmware 2.8.7. Il firmware 2.8.6 rimuove inoltre **Disinstalla tutti gli aggiornamenti**, quindi non è possibile annullare un aggiornamento dalle Impostazioni. Vedi [avviso sul firmware della gamma Shelly Wall Display](/it/hardware/panels/shelly/#firmware-attuale-e-compatibilità).
:::

:::note
**Questo è l’unico Shelly Wall Display esaminato su hardware reale.** Le misure storiche provengono da un singolo esemplare commerciale sul firmware di fabbrica 2.5.4 e poi 2.7.4. Alcune operazioni sono state successivamente verificate su 2.8.2, 2.8.3, 2.8.4 e 2.8.5 durante lo sviluppo della versione 1.0; la [sezione firmware](#firmware-and-why-the-shipped-version-matters) ne registra i limiti. La tabella delle specifiche combina queste misure con i dati del prodotto forniti da Shelly. Ciò che X2i ci ha insegnato sul firmware Shelly orienta anche il supporto di [X1i](/it/hardware/panels/shelly/wall-display-x1i/) e [XL](/it/hardware/panels/shelly/wall-display-xl/), come spiega la [pagina della famiglia](/it/hardware/panels/shelly/#cosa-significa-x2i-per-il-resto-della-gamma); i dettagli hardware qui riportati appartengono soltanto a X2i.
:::

Wall Display X2i, nome in codice firmware **Jenna**, è un pannello da 6,9 pollici 1440×720 su Rockchip RK3326 (quattro Cortex-A35), Android 11, arm64-v8a. La specifica Shelly indica la variante RK3326-S; il chip stesso riporta soltanto la famiglia RK3326, coerentemente con tale indicazione. Usa il moderno canale OTA **WallDisplayV2** insieme a X1i, XL, Maverick e Dayna e può accedere all’AppStore integrato.

Panel Assistant vi funziona come una normale app Android. **La configurazione e i controlli quotidiani misurati funzionano senza root**: installazione, concessione dei propri permessi, sensori, luminosità, sostituzione della schermata Home, spegnimento completo dello schermo e successivo risveglio. Le [verifiche di sviluppo sulla 2.8.2](#firmware-and-why-the-shipped-version-matters) riguardano solo le operazioni elencate lì. Root consentirebbe ancora alcune funzioni privilegiate aggiuntive, elencate in [Cosa manca a questo firmware](#what-this-firmware-does-not-have). Questo rende X2i lo Shelly Wall Display meno restrittivo documentato qui e l’unico con una procedura di installazione confermata.

<span id="also-sold-as"></span>

## Venduto anche come

Shelly Wall Display X2i, nome in codice firmware Jenna.

|           |                                                                                                                                                                                                                                                                                                                                                                |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | RK3326-S secondo le specifiche Shelly; il chip riporta la famiglia RK3326, quattro Cortex-A35                                                                                                                                                                                                                                                                  |
| Schermo   | **1440×720**, 6,9 pollici, 240 dpi                                                                                                                                                                                                                                                                                                                             |
| Android   | 11 (API 30), arm64-v8a, build `user`                                                                                                                                                                                                                                                                                                                           |
| WebView   | Chromium **131.0.6778.200** di serie, sopra il minimo di Panel Assistant; solo del produttore prima della 2.8.5, senza un provider più recente firmato da Shelly; le implementazioni WebView selezionabili introdotte da Shelly nella 2.8.5 non sono state verificate su questo X2i. Chromium 131 non riceve più correzioni di sicurezza dal progetto Chromium |
| Sensori   | Prossimità e luce ambientale, entrambi normali sensori Android che non richiedono permessi; **nessun sensore di temperatura o umidità**                                                                                                                                                                                                                        |
| Microfono | Integrato; parola di attivazione e comandi vocali funzionano vicino al pannello, mentre la ricezione attraverso la stanza è debole                                                                                                                                                                                                                             |
| Relè      | Base intercambiabile: 1 uscita di serie, base opzionale a 2 uscite. Commutazione confermata senza root; il controllo diretto di Panel Assistant è disponibile dall’app del pannello 1.0.1; vedi [Relè](#relays)                                                                                                                                                |
| Root      | Non serve. La configurazione usa il debug USB; vedi lo [sblocco della modalità sviluppatore](#unlocking-developer-mode), dipendente dal firmware                                                                                                                                                                                                               |
| Uscita    | Circa dicembre 2025 (stima); Shelly ha lanciato discretamente X2i in Europa intorno al 22 dicembre 2025 ([notizia del lancio, Notebookcheck, dicembre 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                          |

<span id="unlocking-developer-mode"></span>

## Sbloccare la modalità sviluppatore

Lo sblocco nascosto seguente è stato confermato su un X2i con firmware precedente, inclusa la 2.5.4. La disponibilità dipende dal firmware: una [segnalazione di un proprietario sulla 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) riferisce che la sequenza in <span lang="en">About Device</span> non apre più la modalità sviluppatore. La segnalazione non dimostra una rimozione permanente o il comportamento di ogni modello. Se non è disponibile, prima di tentare l’installazione chiedi a Shelly la procedura supportata per la modalità sviluppatore del modello e firmware esatti.

Sul firmware confermato, apri **<span lang="en">Settings → General → About Device</span>** e tocca i **valori** a destra di queste due righe in quest’ordine:

> **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">Hardware Revision:</span>**

![La schermata About Device di X2i. Una scheda Hardware Information elenca numero di serie, ID dispositivo, ID dispositivo numerico e revisione hardware; in questa immagine i primi tre valori sono oscurati. Una scheda Software Information sotto elenca FW Version, FW Date, WebView e WebView Version. Nella riga Hardware Revision della scheda superiore e nella riga FW Version di quella inferiore, il valore a destra ha un contorno continuo e l’etichetta a sinistra un contorno tratteggiato. Sotto le schede ci sono un interruttore per le segnalazioni di arresto anomalo e un pulsante Check for update.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tocca i due valori con il contorno continuo. Se non si apre nulla, ripeti la stessa sequenza sulle due etichette con il contorno tratteggiato.** Abbiamo sbloccato due X2i. Uno rispondeva solo ai tocchi sui valori e l’altro solo ai tocchi sulle etichette. Entrambi usavano il firmware 2.5.4 e non sappiamo perché si comportino diversamente.

Toccare i titoli delle schede «<span lang="en">Hardware Information</span>» e «<span lang="en">Software Information</span>» non ha alcun effetto. Toccare i punti corretti non garantisce che lo sblocco sia disponibile sul tuo firmware.

Dopo alcuni secondi di inattività lo schermo torna alla vista Home, quindi tocca a ritmo costante senza fermarti a controllare tra un tocco e l’altro.

Sul firmware precedente misurato, comparivano poi le opzioni sviluppatore e il debug USB nelle Impostazioni. Un cavo da USB-A a USB-C collegava il pannello ad adb, **senza una richiesta di autorizzazione da accettare sullo schermo**. Queste osservazioni non dimostrano lo stesso comportamento di configurazione su firmware successivi.

Non è noto un modo per attivare ADB di rete su X2i senza computer; quindi, una volta disponibile il debug USB, installa via USB con il [programma di installazione nel browser](/it/install/install-over-usb/).

:::caution
Un cavo da USB-C a USB-C **non** alimenta il pannello né lo rende rilevabile come dispositivo USB. La porta USB è cablata per l’alimentazione da host tradizionale, quindi una sorgente USB-C non attiva mai l’alimentazione. Usa un cavo da USB-A a USB-C, come specificato dalla documentazione Shelly.

**Il tipo di cavo non è tutto, e questo problema può far perdere un pomeriggio.** Un cavo che alimenta perfettamente questo pannello potrebbe comunque non trasportare dati e lo schermo si accende in entrambi i casi. Qui sono serviti cinque cavi. Vedi [Collegare un pannello a un computer](/it/hardware/panels/shelly/#collegare-un-pannello-a-un-computer) nella pagina della famiglia.

Nota anche che **i morsetti dei relè sono inattivi quando il pannello è alimentato via USB**. Il comportamento dei relè può essere verificato solo alimentando il pannello dalla rete elettrica tramite la sua base.
:::

<span id="installing-panel-assistant"></span>

## Installare Panel Assistant

Il [programma di installazione nel browser](/it/install/install-over-usb/) ha completato l’installazione via USB su un’unità di fabbrica senza root: ha installato l’app e concesso tutti i permessi necessari, inclusi accessibilità, modifica delle impostazioni e visualizzazione in sovrapposizione. Da lì, Panel Assistant 1.0 completa la configurazione di X2i:

- **Concede il permesso aggiuntivo necessario allo spegnimento completo dello schermo.** Il firmware Shelly mantiene lo schermo acceso quando il pannello è alimentato; l’app deve poter rimuovere questo vincolo mentre lo schermo è spento e ripristinarlo dopo. Panel Assistant concede il permesso durante la configurazione e dopo ogni aggiornamento.
- **Imposta dimensioni dello schermo e del testo** adatte a questo display, così la plancia e le pagine del pannello hanno la scala corretta dal primo avvio.
- **Disattiva la sovrapposizione Shelly nell’angolo**, il piccolo comando Shelly che il firmware disegna altrimenti sopra ogni app, lasciando pulita la plancia. Con la barra di navigazione visibile e il launcher impostato su **<span lang="en">Auto</span>**, apri **<span lang="en">Launcher</span>** e scegli l’app Shelly se compare nell’elenco delle app, come sull’X2i misurato.
- **Ti guida nella configurazione della prossimità.** Alcuni movimenti della mano davanti al pannello gli insegnano a distinguere vicino e libero, consentendo a un gesto di riattivare lo schermo.

Prima di iniziare è utile conoscere due dettagli della configurazione:

- **Il Wi-Fi si collega sul pannello durante l’installazione.** Un pannello appena estratto dalla confezione non ha ancora una rete. Una volta installata l’app, il programma di installazione USB apre le impostazioni Wi-Fi sull’X2i tramite il cavo, attende mentre lo colleghi lì e prosegue poi direttamente con la configurazione nella stessa scheda del browser. Se salti questo passaggio, puoi collegare il Wi-Fi più tardi da **Impostazioni di rete** sullo schermo del pannello.
- **La configurazione tenta di impostare Panel Assistant come app Home e verifica il risultato.** Segui le eventuali istruzioni residue del selettore. Impostarlo come app Home funziona senza root e poi mantiene stabilmente questo ruolo. Il watchdog Shelly di ritorno alla Home non lo riprende.

<span id="screen-off-and-waking"></span>

## Spegnere e riattivare lo schermo

Da Panel Assistant **1.0**, l’app spegne completamente la retroilluminazione di X2i tramite l’API Stargate locale di Shelly senza root, mentre Android resta sveglio. Il primo gesto di risveglio viene consumato, così non aziona anche la plancia. Le versioni precedenti potevano solo attenuare lo schermo.

**Se la protezione tramite password di Shelly è attiva**, la sua API dello schermo richiede l’autenticazione Digest. Se l’API locale non riesce a spegnere lo schermo, l’app prova il timeout dello schermo Android, poi il blocco tramite amministratore del dispositivo se disponibile. Se nessuno funziona, può invece attenuare lo schermo. Home Assistant può richiedere l’accensione dopo la sospensione Android. Nella [verifica del firmware](#firmware-and-why-the-shipped-version-matters), lo schermo è tornato attivo dopo la rimozione della protezione tramite password Shelly.

I comandi di risveglio sono:

- **Tocco.** Un solo tocco riattiva il pannello; non serve un doppio tocco.
- **Un gesto o un avvicinamento.** Panel Assistant osserva il sensore di prossimità e riattiva il pannello quando qualcuno si avvicina. Richiede la calibrazione della prossimità durante la configurazione.
- **Home Assistant.** Accendi lo schermo del pannello manualmente o con un’automazione.

La calibrazione della prossimità consente anche di mantenerlo sveglio finché qualcuno rimane vicino. Queste capacità sono state stabilite nelle misure precedenti; le [verifiche di sviluppo sulla 2.8.2](#firmware-and-why-the-shipped-version-matters) coprono risvegli simulati e recupero da Home Assistant, mentre le verifiche fisiche di tocco e prossimità restano da eseguire. X2i non ha pulsanti fisici o schermata di blocco da superare dopo il risveglio.

<span id="sensors"></span>

## Sensori

Prossimità e luce ambientale sono entrambe esposte tramite l’API sensori Android standard e non richiedono permessi. Panel Assistant ha segnalato di leggere la prossimità tramite il proprio percorso Sensortek grezzo anziché il sensore Android, indicandolo nella diagnostica come `driver_raw16`, e la riporta come segnale graduato anziché come indicatore vicino o lontano. In entrambi i casi li legge come una normale app, senza privilegi. Il sensore di prossimità è registrato come sensore di risveglio e continua a segnalare quando lo schermo è completamente spento, consentendo il risveglio con un gesto. Entrambi i componenti sono dispositivi Sensortek STK3A5x allo stesso indirizzo I²C.

X2i **non ha pulsanti fisici**. La mappa dei pulsanti frontali F1–F4 di XL non si applica a questo modello.

X2i **non ha sensori di temperatura o umidità**, quindi il pannello stesso non fornisce misure del clima ambiente.

<span id="relays"></span>

## Relè

La base di alimentazione di X2i espone `/sys/class/strelay/relay1` e `relay2`, con permessi di lettura e scrittura per tutti. Scritture senza privilegi hanno commutato udibilmente i contatti sull’unità misurata. **Il controllo diretto dei relè da Panel Assistant è disponibile dall’app del pannello 1.0.1**, usando questi file come una normale app quando il profilo selezionato dichiara il percorso e l’app in esecuzione può leggerlo e scriverlo. Questo non dimostra il controllo dei relè su ogni modello Shelly.

Questo percorso misurato richiede due condizioni:

- I relè sono inattivi quando il pannello è alimentato via USB. Richiedono la rete elettrica tramite la base di alimentazione.
- Il firmware misurato è permissivo. Un aggiornamento firmware che impone una regola di negazione dell’accesso può bloccare l’app anche se i permessi dei file sembrano invariati.

I controlli dei relè compaiono in Home Assistant quando il profilo del pannello e il firmware in esecuzione li supportano.

<span id="what-this-firmware-does-not-have"></span>

## Cosa manca a questo firmware

- **Nessun controllo Recenti.** Il firmware ignora il tasto Recenti e anche l’azione Recenti dell’accessibilità Android non fa nulla, entrambi provati con una normale app e con Impostazioni in primo piano. Il motivo è a un livello inferiore: il sistema registra che la directory delle attività recenti non esiste, quindi nessun percorso può fornire un selettore delle attività. Panel Assistant offre Indietro e Home su questo pannello, senza un comando Recenti.
- **Nessuna fotocamera.** Il firmware dichiara funzioni fotocamera prive di hardware corrispondente e Android non elenca fotocamere. Nemmeno il profilo ne dichiara una, quindi Panel Assistant correttamente non ne offre.
- **Nessun root.** Non esiste `su` o un modo supportato di diventare root dalla shell originale. La configurazione e l’uso quotidiano non richiedono root e Panel Assistant installa e aggiorna l’app su questo pannello senza di esso. Riavviare dall’app del pannello richiede ancora root. La barra di navigazione può aprire l’interfaccia Shelly sul firmware misurato, come descritto in [Installare Panel Assistant](#installing-panel-assistant). Android 11 o successivo può anche fornire schermate e tocchi tramite il servizio Accessibilità attivo senza root. I tocchi remoti restano soggetti alle impostazioni di sicurezza. I relè integrati sono descritti sopra.

<span id="firmware-and-why-the-shipped-version-matters"></span>

## Firmware e importanza della versione di fabbrica

L’unità esaminata è arrivata nuova con **2.5.4** ed è stata poi aggiornata a **2.7.4**, **2.8.2** e **2.8.3**; le verifiche seguenti riguardano quelle versioni. È stata successivamente verificata su 2.8.4 e 2.8.5, come registrato nella [pagina della famiglia](/it/hardware/panels/shelly/#versioni-firmware-che-influiscono-sulle-app-di-terze-parti). L’aggiornamento osservato alla 2.7.4 ha cambiato il proprietario del dispositivo senza interrompere Panel Assistant:

- Sulla 2.5.4 **non esistono né un proprietario del dispositivo né un amministratore del dispositivo**.
- **La 2.7.4 installa il launcher Shelly come proprietario del dispositivo.** Sull’unità esaminata questo non ha sottratto nulla a Panel Assistant: è rimasto la schermata Home, ha continuato a funzionare e a essere online in Home Assistant, e il proprietario del dispositivo non impone restrizioni alle altre app. Dalla 2.7.4, il launcher Shelly è un pacchetto protetto e non può essere disattivato; la 2.5.4 di fabbrica si comportava diversamente, quindi non farvi affidamento.
- **La 2.8.3 mantiene lo stesso proprietario del dispositivo, ancora senza restrizioni.** I file di proprietà sono invariati rispetto alla 2.7.4 e il launcher Shelly non impedisce di installare altre app, usare adb o eseguire un servizio di accessibilità. Il **2026-10-15** una nuova installazione di una build di anteprima Panel Assistant 1.0 tramite il percorso di rete di Home Assistant è stata completata sulla 2.8.3 e il pannello ha poi mostrato la propria plancia Home Assistant.
- **Il pacchetto di sicurezza 2.8.5**, scaricabile separatamente dall’aggiornamento 2.8.5 standard, ha attivato l’autorizzazione delle chiavi adb sull’X2i provato: adb ha quindi richiesto di accettare la chiave sullo schermo. Questo non descrive il pacchetto standard, i firmware precedenti o altri modelli.

Alla verifica del **2026-10-12**, entrambi i canali firmware offrivano la **stabile 2.8.3**, build `20261012-141904/2.8.3-48174502c`, senza beta disponibili. Il **2026-10-13**, un X2i con **2.8.3**, build `20261012-141904/2.8.3-48174502c`, è stato verificato con una build firmata durante lo sviluppo di Panel Assistant **1.0**. L’aggiornamento del firmware del produttore ha conservato impostazioni dell’app, scelta della schermata Home e connessione Home Assistant. Le operazioni misurate sotto sono state verificate anche sulla 2.8.2, build `20261008-101206/2.8.2-7bb488885`:

- **Ripristino delle impostazioni:** ripristinate 84 impostazioni supportate, con soppressione del suono di avvio e ADB di rete esplicitamente non disponibili e saltati. Non sono stati segnalati errori di ripristino o annullamento del ripristino. Un ripristino reale è stato verificato sulla 2.8.3 dopo l’aggiornamento del produttore.
- **Aggiornamento tramite Panel Assistant, solo sulla 2.8.2:** un normale aggiornamento sul posto è stato completato tramite Home Assistant, accettando la conferma di installazione Android. L’app ha mantenuto le impostazioni ed è rimasta la schermata Home; Home Assistant l’ha poi segnalata in buono stato. Non sono serviti riavvio, reset o disinstallazione. Questo percorso non è stato qualificato sulla 2.8.3.
- **Luminosità all’avvio e al riavvio:** la luminosità richiesta è sopravvissuta all’avvio e al riavvio. Dopo lo spegnimento via API e un risveglio simulato, la luminosità era stabile a 5 e 30 secondi; quando i comandi di luminosità si sovrapponevano, prevaleva il più recente. Il primo gesto simulato veniva consumato invece di aprire il menu della plancia sottostante.
- **Controllo dello schermo:** lo spegnimento via API funzionava con autenticazione Shelly disattivata. Con la protezione tramite password attiva, la sospensione Android forniva l’alternativa e l’accensione da Home Assistant recuperava il pannello dopo la rimozione della protezione. Un tocco simulato non riattivava il pannello sospeso in quella prova; il risveglio con un tocco fisico e protezione tramite password rimane non qualificato.

Queste prove coprono solo quelle operazioni; le correzioni del controllo dello schermo sono state rilasciate nella 1.0. Non dimostrano la compatibilità completa con nessuno dei due firmware. Il tocco con un dito reale e le misure abbinate di prossimità vicino/lontano e luce ambientale restano da qualificare. Il driver di prossimità era in buono stato, ma richiedeva ancora calibrazione. Includi la versione firmware quando segnali un problema dopo un aggiornamento.

Dalla versione **2.8.0** alla **2.8.5** inclusa, i modelli moderni offrivano **<span lang="en">Uninstall all updates</span>** per tornare alla versione dell’app del produttore fornita di serie. **Il firmware 2.8.6 rimuove questa opzione** e aggiunge un blocco incondizionato di HOME applicato da Stargate in modalità Device Owner di Android su tutti i modelli WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` e `XL`), mantenuto nella 2.8.7. La prima generazione (`WallDisplay`) usa un `DeviceAdminBridge` privo di effetti. Mantieni il tuo X2i alla versione **2.8.5 o precedente** finché non sarà verificata la compatibilità della 2.8.6 e delle versioni successive. La 2.5.4 originale di questa unità è precedente alla 2.6.2, quindi Shelly afferma che l’operazione ripristina anche le impostazioni di fabbrica. Conserva prima backup separati delle impostazioni di Panel Assistant e Shelly; nessuno dei due è un’immagine completa di ripristino Android. La conservazione di Panel Assistant durante l’operazione non è stata verificata. Vedi le [note di recupero della famiglia](/it/hardware/panels/shelly/#tornare-alla-versione-di-fabbrica) per i limiti esatti.

Vedi la [pagina della famiglia Wall Display](/it/hardware/panels/shelly/) per gli endpoint OTA del canale `WallDisplayV2` e la cronologia delle versioni firmware.

<span id="lower-level-access"></span>

## Accesso di livello inferiore

Per completezza, non perché Panel Assistant ne abbia bisogno:

- `adb reboot loader` porta il pannello in modalità Loader Rockchip, in cui la tabella delle partizioni si legge correttamente. **Errore di lettura a partire da 32 MiB:** dal settore LBA assoluto `65536` incluso (`32.0 MiB`), le letture restituiscono in silenzio byte di riempimento `0xCC` pur terminando con codice 0. Il risultato tronca `boot` dopo 7 MiB e corrompe i dump di `recovery`, `super`, `stback` e `userdata`, quindi per questa via non si ottengono immagini affidabili di intere partizioni. Controlla i byte identificativi senza fidarti del codice di uscita e non scrivere mai `security` o `trust` di un’unità su un’altra.
- La modalità Maskrom rifiuta un loader non firmato: la ROM di avvio impone una firma.
- Il bootloader si dichiara sicuro e bloccato. Il metodo root della comunità modifica la partizione di avvio in uso e non esiste un’immagine di recupero verificata per ripristinare quella partizione sull’unità esaminata qui. Panel Assistant non usa tale modifica.

<span id="source"></span>

## Fonte

[Base di conoscenze Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
