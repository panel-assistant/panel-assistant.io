---
title: Meta Portal 10" (2ª gen.)
description: Dati hardware e consigli per l'acquisto del Meta Portal da 10 pollici (2ª gen.), modello WD50JM, uno smart display con Qualcomm QCS605 e Android 10. Le misurazioni sono state effettuate su un dispositivo fisico con Panel Assistant senza root.
vendor: Meta
model: Portal 10" (2ª gen.), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 pollici, 1280 × 800
support: Preliminare
root: Senza root; l'interruttore ADB di Meta basta per la configurazione
webview_ships_with: 'WebView di Meta, Chromium 131.0.6778.39 sul firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — solo tramite Meta, che ha aggiornato la WebView a 16.0.1 a novembre 2026. Non viene accettato alcun altro provider. Questa versione principale non riceve più correzioni di sicurezza di Chromium'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2ª gen.)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Il Portal 10" (2ª gen.), modello **WD50JM**, funziona come pannello per Home Assistant senza root. Accedi con Facebook, poi [attiva ADB](#enabling-adb) per consentire al computer di installare l'app. Quindi [installa l'app tramite USB](#installing-panel-assistant).

Il supporto per Portal richiede la versione 1.0 o successiva dell'app del pannello.

:::caution
**Mantieni connesso l'account Meta e non disabilitare l'app di configurazione di Meta (`com.facebook.alohaapps.devicesetup`).** Senza l'account connesso e l'app di configurazione attiva, sul Portal che abbiamo provato non erano più disponibili né l'interruttore ADB né il ripristino delle impostazioni di fabbrica dalla schermata di Meta. Solo il [reset hardware](#recovery-factory-reset) ha permesso di recuperarlo, ma cancella tutto.
:::

<a id="enabling-adb"></a>

## Attivare ADB

Servono un computer con Chrome, Edge o un altro browser basato su Chromium e un cavo dati USB-C.

1. Durante la configurazione di Meta, accedi con Facebook. Se possibile, rifiuta il download del firmware. Meta non indica come tornare a una versione precedente.
2. Sul Portal, apri **Impostazioni › Debug**.
3. Tocca **ADB attivato** una volta. Quando richiesto, inserisci il PIN dell'account Meta con cui hai effettuato l'accesso.
4. Collega il Portal al computer tramite USB-C.
5. La prima volta, tocca **Consenti** sul Portal. Se usi il programma di installazione USB, il messaggio appare dopo aver premuto **Trova il mio pannello**.

**La voce ADB attivato ha lo stesso aspetto sia con ADB attivo sia con ADB disattivato e ogni tocco ne cambia lo stato.** Per verificarlo, avvia il [programma di installazione USB](/it/install/install-over-usb/) e premi **Trova il mio pannello**. Se il Portal non compare nell'elenco, tocca di nuovo **ADB attivato** una sola volta e ricontrolla.

Se l'app del pannello è già installata, sostituisci i passaggi 2 e 3. Tocca **Launcher** nel menu di navigazione dell'app, apri **Opzioni sviluppatore** e attiva **Debug USB**.

Non esiste un metodo verificato per attivare il debug di rete (ADB sulla tua rete) senza un computer.

<a id="installing-panel-assistant"></a>

## Installare Panel Assistant

1. Avvia il [programma di installazione USB](/it/install/install-over-usb/) da Home Assistant.
2. Quando sul Portal appare la schermata di configurazione della plancia, [aggiungi il pannello](/it/install/installing-ha-paneld/) in Panel Assistant.

Il programma di installazione imposta l'app del pannello come schermata iniziale e concede le autorizzazioni per il microfono e la fotocamera. Disattiva anche il salvaschermo e la barra di Meta per il gesto di scorrimento verso l'alto.

Prova inoltre a disattivare il sistema di verifica dei pacchetti di Android. Se ci riesce, il Portal smette di controllare che le nuove app siano firmate da Meta.

Se la plancia non ha le dimensioni corrette, modifica **Zoom (%)** nelle impostazioni del [renderer integrato](/it/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Prima dell'acquisto

- **Serve un account Facebook.** Va bene anche un account nuovo creato per il pannello. Nelle nostre prove, l'accesso con WhatsApp non ha funzionato.
- **L'account deve rimanere connesso.** Senza di esso non abbiamo trovato un modo per riattivare ADB.
- **ADB non rimane attivo.** Secondo le segnalazioni, si disattiva a ogni riavvio. Nelle nostre prove, il debug di rete si è disattivato a ogni riavvio. Per i normali [aggiornamenti](#updates) non serve nessuno dei due.
- **Meta sta dismettendo Portal.** I suoi servizi e forse anche i metodi di accesso potrebbero smettere di funzionare.

Se vuoi che il debug USB si riattivi dopo ogni riavvio, attiva **Mantieni attivo ADB tramite USB**. Trovi questa opzione nella pagina **Configura** del pannello, nelle impostazioni avanzate di **Sistema**.

<a id="what-works"></a>

## Cosa funziona

Abbiamo provato un Portal acquistato al dettaglio, senza root, con firmware `QKQ1.210213.001.3051355900018050` (patch di sicurezza 2020-08-05). Da allora si è aggiornato al firmware `3051392000021050` e l’app continua a funzionare.

- **Plancia:** funziona in modo fluido.
- **Fotocamera:** disattivata per impostazione predefinita. Attivala dalla scheda **Fotocamera** in Configura.
- **Voce:** i microfoni, la parola di attivazione e le risposte vocali funzionano con l'[assistente vocale](/it/manage/voice-assistant/).
- **Luce ambientale:** luminosità e colore.
- **Spegnimento dello schermo:** la retroilluminazione si spegne completamente.
- **Riattivazione:** tocca due volte lo schermo. Anche il movimento nelle vicinanze lo riattiva.

<a id="current-limitations"></a>

## Limitazioni attuali

- **Lascia disattivata la sospensione automatica, come da impostazione predefinita.** Lo schermo può spegnersi e riattivarsi ripetutamente mentre ti trovi davanti al pannello.
- **La prima risposta vocale potrebbe non sentirsi.** Il volume multimediale può essere inizialmente a zero. Regolalo tramite l'entità **Lettore multimediale** del pannello in Home Assistant.
- **L'app Impostazioni di Meta nasconde quella di Android.** Per aprire quella di Android, tocca **Launcher** nel menu di navigazione dell'app del pannello, poi **Impostazioni**.
- **Nelle versioni dell’app del pannello precedenti alla 1.1.0-rc2, non è possibile disattivare l’indicatore della fotocamera che l’app mostra sullo schermo.**

<a id="updates"></a>

## Aggiornamenti

Avvia l'aggiornamento da Home Assistant. Se la richiesta di installazione di Android rimane sullo schermo del Portal, tocca **Installa**. Dalla versione 1.0, gli aggiornamenti funzionano anche dopo un riavvio, senza root né debug di rete.

Se l’app del pannello non è autorizzata a installare aggiornamenti, Home Assistant mostra una Riparazione dopo il riavvio del Portal. Dalla versione 1.1.0-rc2, compare una Riparazione anche se il verificatore dei pacchetti di Android rifiuta un aggiornamento. In entrambi i casi:

1. Attiva [ADB](#enabling-adb) e collega il Portal al computer tramite USB.
2. Avvia il programma di installazione USB da Home Assistant, come descritto in [un pannello che non può essere aggiornato](/it/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Il programma riattiva il debug di rete per consentire l'aggiornamento.
3. Avvia di nuovo l'aggiornamento, poi controlla che il Portal apra ancora la plancia come schermata iniziale.

## Privacy

Il Portal continua a eseguire il software di Meta. Non abbiamo effettuato una verifica completa.

- **Meta analizza le immagini della fotocamera senza accendere la spia verde.** Il sistema di rilevamento del movimento e della presenza monitora continuamente la stanza tramite un flusso separato e ridotto.
- **La spia verde è accesa ogni volta che l'app del pannello usa la fotocamera.** L'app non può accedere al flusso di Meta.
- **Le app di Meta si collegano a Meta.** Dopo un ripristino delle impostazioni di fabbrica, hanno inviato circa 3 MB in circa 25 minuti. Non abbiamo osservato alcun invio di video, ma la prova è stata troppo breve per escluderlo.
- **Meta registra le attività,** inclusi l'uso del cursore per la privacy e lo stato della spia della fotocamera.
- **Il cursore per la privacy funziona con l'app del pannello.** Quando è coperta, la fotocamera non fornisce immagini all'app. Con il cursore nella posizione che disattiva il microfono, l'assistente vocale non ha sentito nulla.
- **Dalla versione 1.0, in quella posizione l'app segnala che il microfono è disattivato.** Non lo abbiamo verificato in Home Assistant.
- **Il flusso della fotocamera dell'app del pannello è disponibile sulla rete locale quando la fotocamera è attiva.** Include l'audio ambientale se è consentito l'accesso al microfono.

<a id="recovery-factory-reset"></a>

## Recupero: ripristino delle impostazioni di fabbrica

Il ripristino cancella tutto, comprese l'app del pannello e le sue impostazioni. Funziona anche senza le app di Meta, uno schermo funzionante o ADB. Per ripetere la configurazione serve l'accesso a Meta, quindi non ripristinare un Portal funzionante.

1. Scollega l'alimentazione e **tutti i cavi USB che collegano il Portal a un computer**.
2. Tieni premuti **entrambi i pulsanti del volume** e ricollega l'alimentazione. Continua a tenerli premuti finché il Portal non indica che la cancellazione è in corso.
3. Ripeti la configurazione di Meta, [attiva ADB](#enabling-adb) e [installa Panel Assistant](#installing-panel-assistant).

Se il Portal compare sul computer come dispositivo USB Qualcomm, il ripristino non è iniziato. Non è cambiato nulla. Ricomincia dal passaggio 1.

<a id="specifications"></a>

## Specifiche

Venduto anche come Meta Portal, Facebook Portal, Portal (2ª gen.) e Portal 10". Android indica come modello `Portal` e come dispositivo `omni`.

|            |                                                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 core                                                                                           |
| RAM        | Circa **3 GB**                                                                                                        |
| Memoria    | 6,7 GB per app e dati, circa 3,9 GB liberi dopo la configurazione. Nessuno slot per schede di memoria                 |
| Schermo    | **1280×800** orizzontale, 10,1 pollici                                                                                |
| Android    | 10 (API 29), arm64-v8a                                                                                                |
| Sensori    | Accelerometro e sensore di inclinazione, luce ambientale con rilevamento del colore. **Nessun sensore di prossimità** |
| Fotocamera | **13 MP**. Le app possono usare una risoluzione di 1280×720                                                           |
| Audio      | Due microfoni, un altoparlante                                                                                        |
| Privacy    | Cursore a tre posizioni: tutto attivo, fotocamera coperta, fotocamera coperta e microfoni spenti                      |
| Pulsanti   | Solo volume. Nessun pulsante di accensione                                                                            |
| Radio      | Wi-Fi, Bluetooth con Bluetooth Low Energy                                                                             |
| Root       | Assente. Nessun metodo noto per sbloccare il bootloader                                                               |

## Firmware

Il [catalogo firmware](/it/hardware/firmware/builds/meta-portal-10-gen2/) elenca le build e i relativi download. Il bootloader è bloccato, quindi non puoi scrivere un'immagine del firmware sul dispositivo. Per le ricerche della comunità su questo firmware, vedi [CVE-2026-43499](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant non ha effettuato prove in merito.
