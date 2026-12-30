---
title: Shelly Wall Display XL
description: Dati hardware di Shelly Wall Display XL, un pannello RK3566 da 10,1 pollici con Android 11, nome in codice Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 pollici
support: Non testato
root: Non accertato su questo modello
webview_ships_with: 'Google WebView 131.0.6778.105 sul firmware segnalato dal proprietario'
webview_can_reach: 'Non accertato — restano da verificare il firmatario della versione installata e la modalità di aggiornamento'
released: '2025-09 (stima)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantieni il firmware alla versione 2.8.5 o precedente]
**Per ora non aggiornare il firmware alla versione 2.8.6 o successiva.** Le versioni 2.8.6 e 2.8.7 sostituiscono la schermata Home che hai scelto con quella di Shelly. Questo accade ogni volta che si esegue l’app di Shelly o cambia l’app Home.

Non puoi annullare l’aggiornamento dal menu Impostazioni di Shelly perché l’opzione **Disinstalla tutti gli aggiornamenti** è stata rimossa. Vedi l’[avviso sul firmware](/it/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installare Panel Assistant

<a id="initial-debugging-access"></a>

### Accesso iniziale al debug

L’installazione richiede il debug USB, ma per il modello XL non è ancora stato confermato alcun metodo per attivarlo. Non è accertato neanche se sia possibile usare ADB in rete sulla porta TCP 5555 senza computer.

1. Chiedi a Shelly come attivare il debug USB per il tuo modello e la tua versione del firmware. La [procedura per X2i](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), un pannello Shelly più piccolo, è confermata solo su quel modello.
2. Quando il debug USB funziona tramite una connessione dati USB, usa il [programma di installazione USB](/it/install/install-over-usb/).

<a id="what-to-expect"></a>

## Cosa aspettarsi

Nessuno ha ancora confermato che sul modello XL funzionino le azioni dei pulsanti, la riattivazione all’avvicinamento o la commutazione del relè.

- **Pulsanti e riattivazione all’avvicinamento:** disponibili dalla versione 1.0.1 dell’app del pannello. Richiedono il [servizio di accessibilità](/it/install/installing-ha-paneld/#on-the-panel), che l’app attiva all’avvio.
- **Relè (l’interruttore integrato):** richiede la versione 1.1 dell’app del pannello. L’app lo rende disponibile solo se può leggere e scrivere il file del relè senza root. Il relè non funziona quando il pannello è alimentato via USB.
- **Schermo:** i [risultati su X2i](/it/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) includono lo spegnimento completo dello schermo senza root e i pulsanti Indietro e Home senza Recenti. Queste funzioni non sono state verificate su un XL.
- **Riavvio:** non è accertato se sia possibile riavviare il pannello da Panel Assistant senza root o un servizio ausiliario con privilegi elevati.
- **Browser per Home Assistant integrato da Shelly:** ha presentato [problemi di visualizzazione](https://github.com/home-assistant/frontend/issues/28755) con la versione 2025.12 del frontend di Home Assistant e una versione preliminare della 2026.1. Un’app che usava il WebView di sistema visualizzava correttamente il frontend.

<a id="specifications"></a>

## Specifiche

[Base di conoscenza di Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                 |                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC             | Rockchip **RK3566**, Cortex-A55                                                                                                                  |
| Schermo         | 10,1 pollici, 1280×800                                                                                                                           |
| Android         | 11                                                                                                                                               |
| ABI             | arm64-v8a                                                                                                                                        |
| WebView         | Google WebView 131.0.6778.105 sul firmware segnalato                                                                                             |
| Canale firmware | **WallDisplayV2**, con AppStore integrato                                                                                                        |
| Audio           | **Quattro microfoni** e due **altoparlanti** da 2 W documentati. Nessun test vocale registrato                                                   |
| Sensori         | Luce e prossimità per la riattivazione                                                                                                           |
| Relè            | 1 uscita                                                                                                                                         |
| Root            | Non accertato                                                                                                                                    |
| Uscita          | [Lancio in Europa intorno al 10 settembre 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Hardware segnalato dai proprietari

Dai [dati diagnostici e dalle registrazioni degli eventi di input forniti da un proprietario](https://github.com/panel-assistant/android/issues/165). Il pannello si identifica come **Shelly Blake**.

| Dispositivo di input | Eventi segnalati   | Cosa è stato accertato                                                   |
| -------------------- | ------------------ | ------------------------------------------------------------------------ |
| `adc-keys`           | `KEY_F1`–`KEY_F4`  | Quattro pulsanti frontali, dall’alto in basso                            |
| `rk805 pwrkey`       | `KEY_F10`          | Pulsante di accensione dello schermo                                     |
| `gpio_keys`          | `KEY_F5`, `KEY_F6` | Eventi di movimento. Si presume che F5 indichi vicinanza e F6 lontananza |

- **Sensore di luce:** fornisce letture senza richiedere autorizzazioni.
- **Sensore di prossimità:** presente nell’elenco, non richiede autorizzazioni. Le letture calibrate e il comportamento alla riattivazione non sono stati verificati.
- **File dei dati grezzi di prossimità:** `/sys/class/st_psensor/psensor_value` era assente.
- **File del relè:** `/sys/class/strelay/relay1`, con logica invertita (`0` attiva il relè).
