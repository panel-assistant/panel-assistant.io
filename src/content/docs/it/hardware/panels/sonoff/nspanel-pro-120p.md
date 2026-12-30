---
title: Sonoff NSPanel Pro 120P
description: Dati hardware di Sonoff NSPanel Pro 120P, un pannello verticale Rockchip RK3326-S da 750×1334 con radio Zigbee integrata.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 pollici, 750 × 1334, verticale, orizzontale disponibile
support: Completo
root: userdebug, nessuna password adb; su per spegnere la retroilluminazione
webview_ships_with: 'Chromium 129.0.6668.70 sul firmware 4.0.12; versione non accertata sugli altri firmware'
webview_can_reach: 'Chromium 138 — installazione manuale verificata sul firmware userdebug aperto; versione principale massima per Android 8/9'
released: '2024-08 (stima)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Il **120P** è la variante alta del [Sonoff NSPanel Pro](/it/hardware/panels/sonoff/) e prende il nome dalla scatola a parete europea da 120 mm. È pienamente supportato.

La [pagina di NSPanel Pro](/it/hardware/panels/sonoff/) tratta l’accesso root, l’aggiornamento di WebView e Zigbee. Per scegliere tra i due formati, [confrontalo con il modello quadrato 86P](/it/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Attiva il debug

Per installare le app dal computer, segui la [procedura adb per NSPanel Pro](/it/hardware/panels/sonoff/#gaining-adb-and-root-access). Prova prima la procedura via rete. La disponibilità di adb via rete (porta TCP 5555) dipende dal firmware installato.

:::caution
Su un 120P, l’alimentazione tramite porta USB ha avviato un aggiornamento di fabbrica che ha cancellato le app e le impostazioni del pannello. Usa la porta USB solo se l’accesso via rete non è disponibile e sei pronto a configurare di nuovo il pannello. La porta è nascosta all’interno dell’involucro.
:::

<a id="specification"></a>

## Specifiche

|               |                                                                                                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, device tree `rockchip,px30`)                                                                                                   |
| CPU           | 4× **Cortex-A35** fino a **1,512 GHz** (408 MHz a riposo)                                                                                                                         |
| GPU           | **Mali-G31**                                                                                                                                                                      |
| Schermo       | **750×1334** verticale, **240 dpi** (override 250); orizzontale disponibile; circa 1 cm più stretto e più lungo dell’[86P](/it/hardware/panels/sonoff/nspanel-pro-86p/)           |
| RAM           | **2 GB** (circa 1960 MB utilizzabili)                                                                                                                                             |
| Archiviazione | eMMC; `/data` circa 3,5 GB                                                                                                                                                        |
| Android       | 8.1 (API 27)                                                                                                                                                                      |
| ABI           | arm64-v8a                                                                                                                                                                         |
| Radio         | **Zigbee 3.0** (coordinatore Silicon Labs EFR32, vedi [Gateway Zigbee](/it/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Niente NFC, IR, Ethernet o rete cellulare. |
| Audio         | **Microfono** e **altoparlante** integrati; il microfono funziona con l’[assistente vocale](/it/manage/voice-assistant/)                                                          |
| Uscita        | Intorno al 14 agosto 2024 (stima, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                 |

La linea NSPanel Pro offre **prestazioni di fascia base** tra i pannelli pienamente supportati. Vedi [cosa aspettarti dalla tua dashboard](/it/hardware/panels/sonoff/#performance-expectations) e il [confronto delle prestazioni](/it/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Verifica quale modello hai

Esegui `adb shell getprop ro.product.version`. Su un 120P la risposta inizia con `NSPanel120P_`. Ignora `ro.product.model` e `ro.product.device`: anche l’86P restituisce `px30_evb`.

<a id="firmware-differences"></a>

## Differenze tra i firmware

- **Prossimità:** con il firmware 4.x il sensore segnala solo se un oggetto è vicino o lontano. Vedi [Sensori](/it/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **ROM completa:** nella [pagina del firmware](/it/hardware/firmware/nspanel-pro/) è elencata solo la versione **4.0.12** come ROM completa. Le altre versioni elencate sono aggiornamenti parziali (diff) o delle sole app.

<a id="also-sold-as"></a>

## Venduto anche come

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Anche l’86P è venduto come Gen1. L’[NSPanel Pro Gen2](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/) e le schede Tuya S6E e T6E hanno hardware diverso.
