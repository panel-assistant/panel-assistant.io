---
title: Smatek S9E
description: Collega uno Smatek S9E, pannello da incasso da 10,1 pollici con Rockchip RK3566, due relè di rete, quattro pulsanti retroilluminati, Zigbee, Ethernet e RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 pollici, 1920 × 1200
support: Provato dalla comunità
root: Relè, LED dei pulsanti, prossimità (secondo una segnalazione, su funziona dall’app)
webview_ships_with: 'Chromium 83 sul firmware 2024-07; 131 sul firmware 2025-12'
webview_can_reach: 'Non accertato — root e userdebug da soli non confermano che la sostituzione funzioni'
released: 'non prima del 2021 (stima, SoC RK3566)'
sold_as_note: 'Versione Zigbee (Tuya) con due relè di rete, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versione Android senza gateway Zigbee: RS485, quattro pulsanti, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Come S9E-NZ, alimentato tramite Ethernet (PoE) o DC 9-24 V anziché dalla rete elettrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

1. Collega il pannello al Wi-Fi o a Ethernet.
2. Leggi il suo indirizzo IP nelle Impostazioni di Android.
3. In [Panel Assistant](/it/install/installing-ha-paneld/#over-the-network), scegli **Aggiungi un pannello sulla tua rete** e inserisci l’indirizzo senza specificare la porta.

I firmware 1.0.2 e 1.1.0 attivano automaticamente ADB di rete sulla porta TCP 5555 a ogni avvio. Panel Assistant prova questa porta automaticamente.

Se la connessione di rete non riesce, prova con USB. L’accesso USB non è stato confermato su un S9E reale e la posizione della porta USB non è documentata.

1. Apri **Impostazioni → Informazioni sul tablet** e tocca **Numero build** sette volte.
2. Attiva **Sistema → Opzioni sviluppatore → Debug USB**.
3. Scollega l’alimentazione di rete prima di collegare un computer. Non è documentato se la sola connessione USB alimenti il pannello.
4. Collega un cavo che supporti il trasferimento dati e segui le istruzioni del [programma di installazione USB](/it/install/install-over-usb/).

Se il pannello smette di rispondere, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Cosa funziona in Home Assistant

Un proprietario ha azionato i relè e i LED dei pulsanti da Home Assistant sul firmware 1.1.0. Un proprietario segnala anche che il sensore di luce e il segnale grezzo di prossimità funzionano.

Il profilo S9E dell’app è sperimentale e il supporto non è confermato per tutti i pannelli S9E o per tutte le versioni del firmware.

I relè commutano **carichi alimentati dalla rete elettrica**. Provali sul tuo S9E prima di farvi affidamento. Il loro funzionamento non è stato verificato su un pannello reale con firmware 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Comando                        | In Home Assistant                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| Relè                           | `switch.<panel>_relay_1` e `_relay_2`                                                      |
| Pulsanti da F1 a F4            | `event.<panel>_button`: da `KEYCODE_F1` a `KEYCODE_F4`, ciascuno con un evento `_RELEASED` |
| LED dei pulsanti               | Da `light.<panel>_button_led_1` a `_button_led_4`, accesi o spenti                         |
| Prossimità                     | `binary_sensor.<panel>_proximity` e `sensor.<panel>_proximity_level`                       |
| Luce                           | `sensor.<panel>_illuminance`                                                               |
| Temperatura e umidità ambiente | `sensor.<panel>_room_temperature` e `_room_humidity`, lette dall’helper root               |
| Spegnimento dello schermo      | La retroilluminazione si spegne, Android resta attivo                                      |

- Tutte queste funzioni tranne il sensore di luce usano l’accesso root.
- I pulsanti richiedono la versione 1.0.0 o successiva dell’app del pannello.
- Per la prossimità, completa prima la [configurazione guidata](/it/manage/adaptive-proximity/#guided-setup).
- L’app non espone il LED di stato RGB, il motore di vibrazione né i LED di attività Ethernet.

## Hardware

|                     |                                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **RK3566** (quattro core Cortex-A55)                                                                              |
| RAM e archiviazione | **2 GB** di RAM, **16 GB** di eMMC                                                                                         |
| Schermo             | **10,1 pollici**, **1920×1200** multi-touch                                                                                |
| Android             | 11                                                                                                                         |
| Connettività        | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485**                                                                 |
| Sensori             | **Radar** di prossimità, **luce** ambientale, **temperatura e umidità**                                                    |
| Audio               | **Quattro microfoni** e due **altoparlanti** da 2 W ciascuno. Non risultano prove vocali                                   |
| Root                | Un proprietario segnala che `su` funziona dall’app sul firmware 1.1.0. Il funzionamento non è verificato su altri firmware |

Le specifiche provengono dall’inserzione di Smatek.

<a id="dashboard-looks-broken"></a>

## La dashboard non viene visualizzata correttamente

Controlla la WebView, che visualizza la dashboard. Il firmware 1.0.2 include Chromium 83 e il firmware 1.1.0 include Chromium 131. Non è stata verificata alcuna sostituzione della WebView su questo modello. Vedi [Aggiornare la WebView di sistema](/it/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Venduto anche come

Smatek S9, S9E-NZ (senza gateway Zigbee), S9PE e S9PE-NZ (PoE). Android riporta `Build.MODEL` `S9` e `Build.DEVICE` `rk3566_r`.

<a id="firmware-versions"></a>

## Versioni firmware

Non sono state trovate note di rilascio del firmware del produttore per queste due versioni. Per vedere la tua versione, esegui `adb shell getprop ro.product.version`.

| Immagine                           | `ro.product.version` | Build                        | Classe dei relè       |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Entrambe le immagini contengono lo stesso driver dei relè e una funzione di ripristino dello stato dei relè all’accensione. Nessuno dei due è stato provato su un pannello reale con firmware 1.0.2. L’app verifica entrambi i nomi della classe dei relè.

I collegamenti originali di Smatek per il download non funzionano più. Per ottenere una copia, contatta l’assistenza Smatek o [il proprietario che ha condiviso le immagini](https://github.com/panel-assistant/android/issues/3).

:::caution
Il firmware 1.1.0 può cancellare i dati del pannello. Cancella `/data` se lo spazio libero su questa partizione scende sotto 100 MB e l’avvio non si conclude entro 180 secondi.
:::

Il firmware 1.0.2 attiva il recupero dopo cinque avvii interrotti. La versione 1.1.0 elimina questo meccanismo. Per nessuna delle due versioni è documentata una combinazione dei tasti di accensione e volume per il recupero. Leggi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes) prima di intervenire sulle partizioni.

<a id="sources"></a>

## Fonti

- [La segnalazione sullo Smatek S9E su GitHub](https://github.com/panel-assistant/android/issues/3): le due immagini firmware.
- [Relè e LED dei pulsanti funzionanti sul firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) e [prossimità tramite GPIO 18](https://github.com/panel-assistant/android/issues/5): segnalazioni dei proprietari.
- [seaky/nspanel_pro_tools_apk, segnalazione 98, «Aggiungere il supporto per Smatek S9E»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): percorsi di controllo.
- [Comunità Home Assistant: «Pannello touch Smatek S9E»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Pagina prodotto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Variante Smatek S9E-NZ alimentata dalla rete elettrica](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Variante PoE Smatek S9PE-NZ](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Scheda tecnica Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
