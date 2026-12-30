---
title: Sonoff NSPanel Pro 86P
description: Dati hardware di Sonoff NSPanel Pro 86P, un pannello quadrato Rockchip PX30 da 480×480 con radio Zigbee integrata.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 pollici, 480 × 480, solo in verticale
support: Completo
root: userdebug, nessuna password adb; su per spegnere la retroilluminazione
webview_ships_with: 'Chromium 107 sui firmware 1.5.0 e 3.5.1; 131 sul 4.0.12'
webview_can_reach: 'Chromium 138 — installazione manuale verificata su firmware userdebug aperto; versione principale massima per Android 8/9'
released: '2022-09 (stima)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Attiva il debug

Per collegare un computer, segui la [procedura di debug di NSPanel Pro](/it/hardware/panels/sonoff/#gaining-adb-and-root-access) per il tuo firmware. Prova prima la procedura via rete, perché la porta USB si trova all’interno del dispositivo. Se il pannello non si connette via rete, segui la procedura USB.

La [pagina di NSPanel Pro](/it/hardware/panels/sonoff/) tratta anche l’aggiornamento di WebView, il LED, i sensori, Zigbee e le particolarità del firmware.

<a id="specifications"></a>

## Specifiche

|               |                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **PX30**                                                                                                                                                                                             |
| CPU           | 4× **Cortex-A35** fino a **1,512 GHz**                                                                                                                                                                        |
| GPU           | **Mali-G31**                                                                                                                                                                                                  |
| Schermo       | **Quadrato da 480×480** (1:1), circa 4 pollici, 160 dpi (mdpi, circa 170 ppi fisici), 60 Hz, superficie di **480×480 dp**                                                                                     |
| RAM           | **2 GB** (circa 1960 MB utilizzabili)                                                                                                                                                                         |
| Archiviazione | eMMC; `/data` circa 3,5 GB                                                                                                                                                                                    |
| Android       | 8.1 (API 27)                                                                                                                                                                                                  |
| ABI           | arm64-v8a                                                                                                                                                                                                     |
| Radio         | **Zigbee 3.0** ([coordinatore Silicon Labs EFR32](/it/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Niente NFC, IR, Ethernet o rete cellulare.                                                  |
| Audio         | **Microfono** e **altoparlante** integrati. Il microfono funziona con l’[assistente vocale](/it/manage/voice-assistant/)                                                                                      |
| Uscita        | L’inizio delle spedizioni era previsto per il 20 settembre 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Tra i pannelli pienamente supportati, la linea NSPanel Pro offre prestazioni di fascia base. Vedi il [confronto delle prestazioni](/it/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Verifica quale modello hai

L’**86P** è il modello quadrato di prima generazione di NSPanel Pro. Il nome deriva dalla scatola a parete europea da 86 mm. Il [120P](/it/hardware/panels/sonoff/nspanel-pro-120p/) è il modello più alto. Anche l’[NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/) è quadrato, ma ha due relè ed esegue Android 11.

- **86P o 120P, verifica via software:** esegui `adb shell getprop ro.product.version`. Un 86P mostra `NSPanel86P_x.y.z` oppure, con alcuni firmware, `s6_android_x.y.z`. Ignora `ro.product.model` e `ro.product.device`: entrambi i pannelli riportano `px30_evb`.
- **Codici modello Sonoff:** **NSPanel86PW** è bianco e **NSPanel86PB** è grigio scuro ([elenco dei modelli Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Venduto anche come:** NSPanel Pro 86 e NSPanel Pro Gen1. Anche il 120P è venduto come Gen1.
- **Altri nomi:** SN-RKPX30-NSP-01 e nspanel-pro. Alcuni annunci dell’86P riportano NSPanel120P, quindi verifica che lo schermo sia quadrato.

Le schede Tuya S6E e T6E hanno un hardware diverso. Dopo la sostituzione del firmware, anche un dispositivo ritenuto un S6E [ha mostrato `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).

## Firmware

Sono indicizzate le ROM complete fino alla versione **3.0.0** e per la versione **4.0.12**. Le altre versioni elencate nella [pagina del firmware](/it/hardware/firmware/nspanel-pro/) sono aggiornamenti differenziali o della sola app.

Il firmware **4.0.12** ha ripristinato sull’86P le [letture della distanza del sensore di prossimità](/it/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
