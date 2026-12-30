---
title: Shelly Wall Display X2
description: Dati hardware di Shelly Wall Display X2, un pannello SC7731E da 6,9 pollici con Android 8.1, nome in codice Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 pollici, 1440 × 720
support: Non testato
root: Non accertato su questo modello
webview_ships_with: 'Non accertato'
webview_can_reach: 'Non accertato — nessuna procedura verificata per aggiornare il provider su questo modello'
released: '2025-01 (stima)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nessuna unità di questo modello è stata testata.** Chiedi a Shelly come attivare il debug USB per il tuo modello e la tua versione del firmware. Una volta attivato, usa il [programma di installazione USB](/it/install/install-over-usb/) con un cavo dati USB.

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

La [procedura di sblocco dell’X2i](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) è confermata solo sull’X2i. Non è accertato che sull’X2 si possa eseguire l’installazione senza computer tramite ADB di rete sulla porta TCP 5555.

<a id="panel-profile"></a>

## Profilo del pannello

A partire dalla versione 1.0.10 dell’app per pannelli, l’X2 ha un profilo dedicato, basato sul firmware di Shelly e non ancora confermato su un pannello reale. L’app lo seleziona in base al nome in codice o al numero di modello riportati di seguito. Ai pannelli che comunicano solo il nome della scheda, `e500_7731e`, viene assegnato il profilo Shelly legacy condiviso.

<a id="specifications"></a>

## Specifiche

|                     |                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Numero di modello   | SAWD-2A1XX10EU1                                                                                                     |
| Nome in codice      | Pegasus                                                                                                             |
| ID dispositivo      | e500_7731e_32u_o                                                                                                    |
| SoC                 | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                            |
| Schermo             | **1440×720**, 6,9 pollici                                                                                           |
| Android             | 8.1                                                                                                                 |
| ABI                 | armeabi-v7a                                                                                                         |
| Audio               | **Microfono** e **altoparlante** da 0,8 W documentati. Funzioni vocali non testate                                  |
| Sensori             | Temperatura, umidità, luce ambientale e prossimità documentate. Non è verificato se le app possano leggere i valori |
| Relè                | 1 uscita. Vedi [controllo del relè](/it/hardware/panels/shelly/#built-in-sensors-and-relay)                         |
| Root                | Non accertato                                                                                                       |
| Canale del firmware | **WallDisplay** (legacy)                                                                                            |
| Uscita              | Gennaio 2025 (stima)                                                                                                |

Per gli aggiornamenti del firmware e l’accesso, vedi la [famiglia Wall Display](/it/hardware/panels/shelly/).

<a id="source"></a>

## Fonte

- [Base di conoscenza di Shelly X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Pagina stampa di Shelly per il CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
