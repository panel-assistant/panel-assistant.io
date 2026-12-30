---
title: Shelly Wall Display X1i
description: Dati hardware di Shelly Wall Display X1i, un pannello RK3326-S da 4 pollici con Android 11, nome in codice Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 pollici, 720 × 720
support: Non testato
root: Non accertato su questo modello
webview_ships_with: 'Non accertato'
webview_can_reach: 'Non accertato — nessuna procedura verificata per aggiornare il provider su questo modello'
released: '2026-07 (stima)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantieni il firmware alla versione 2.8.5 o precedente]
**Per ora non aggiornare il firmware alla versione 2.8.6 o successiva.**

Le versioni 2.8.6 e 2.8.7 sostituiscono Panel Assistant con la schermata Home di Shelly. Questo accade ogni volta che si avvia il launcher di Shelly o cambia l’app Home. Rimuovono anche l’opzione **Disinstalla tutti gli aggiornamenti**, quindi non puoi tornare alla versione precedente dalle impostazioni di Shelly.

Vedi [Firmware attuale e compatibilità](/it/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Nessuna unità di questo modello è stata testata.**

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

La procedura per attivare il debug USB sull’X1i non è stata verificata.

1. Chiedi a Shelly come attivare il debug USB per il tuo modello e la tua versione del firmware. La [procedura di sblocco dell’X2i](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) è confermata solo sull’X2i.
2. Quando il debug USB e la connessione dati USB funzionano, usa il [programma di installazione USB](/it/install/install-over-usb/).

**ADB di rete sulla porta TCP 5555 senza computer: non accertato.**

<a id="what-to-expect"></a>

## Cosa aspettarsi

Dalla versione 1.0.10 dell’app per il pannello, l’X1i ha un profilo dedicato basato su quello dell’[X2i](/it/hardware/panels/shelly/wall-display-x2i/). Nessuna delle seguenti funzionalità è stata confermata su un X1i:

- Lo schermo può spegnersi completamente senza root.
- Indietro e Home funzionano. Non c’è il pulsante Recenti.
- Sono disponibili fino a due relè (uscite commutate) se l’app può leggere e scrivere i file dei relè senza root. Altrimenti, usa l’[integrazione Shelly di Home Assistant](/it/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                             |                                                                                                                                           |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Nome in codice del firmware | **Cally**                                                                                                                                 |
| SoC                         | Rockchip **RK3326-S**, Cortex-A35                                                                                                         |
| Schermo                     | **Quadrato, 720×720**, 4 pollici                                                                                                          |
| Android                     | 11                                                                                                                                        |
| ABI                         | arm64-v8a                                                                                                                                 |
| Canale del firmware         | **WallDisplayV2**, con AppStore integrato                                                                                                 |
| Audio                       | **Microfono** e **altoparlante** da 1 W documentati. Funzioni vocali non testate                                                          |
| Sensori                     | Sensori di luce ambientale e prossimità documentati. Non è verificato se le app possano leggerli. Nessun sensore di temperatura o umidità |
| Relè                        | Base intercambiabile: 1 uscita di serie, base opzionale con 2 uscite                                                                      |
| Root                        | Non accertato                                                                                                                             |

<a id="source"></a>

## Fonte

[Knowledge base di Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
