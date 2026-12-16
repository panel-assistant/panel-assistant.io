---
title: Sonoff NSPanel Pro Gen2 86
description: Dati hardware di Sonoff NSPanel Pro Gen2 86, il modello a due relè basato sulla stessa piattaforma Rockchip e sulla stessa linea firmware dell'86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 pollici, 480 × 480
support: Solo segnalazioni di un proprietario
root: Sì, build userdebug con su (segnalazione del proprietario)
webview_ships_with: '131.0.6778.200 su due unità di un proprietario. Non è accertato se sia la versione di fabbrica'
webview_can_reach: 'Dato non accertato per questo modello'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (due relè)
    firmware:
      build: ns_relay_4.6.0 e ns_relay_4.7.0 (due unità), prodotto PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: La segnalazione riguarda l'hardware e la prossimità. Non descrive la plancia.
      - behavior: proximity
        outcome: fails
        notes: Con il profilo NSPanel Pro di prima generazione, funzionava come sensore binario Android. Dopo che la versione 1.0.6 ha assegnato il profilo Gen2 a entrambe le unità, la calibrazione salvata non veniva più applicata ed era impossibile completare la configurazione guidata. Il valore grezzo in /sys/class/st_psensor/psensor_value varia con la distanza.
    limitations:
      - All'avvio l'app del pannello di Sonoff rimuoveva il servizio di accessibilità di Panel Assistant. Per questo il proprietario tiene disabilitata l'app Sonoff.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Venduto come nuovo prodotto sulla stessa piattaforma.** Gen2 86 è il modello a due relè della [linea NSPanel Pro](/it/hardware/panels/sonoff/). Segue la stessa linea di versioni firmware dell'[86P](/it/hardware/panels/sonoff/nspanel-pro-86p/), con Android 11 al posto di Android 8.1. Dalla versione 1.0.5 dell'app del pannello ha un profilo NSPanel Pro Gen2 dedicato, che riconosce il prodotto `PX30_Android11` di Gen2 e comanda i due relè. Il proprietario fxsml ha installato Panel Assistant 1.0.6 su due unità Gen2 e ha segnalato i dati riportati qui sotto. Grazie, fxsml. Se il tuo Gen2 si comporta diversamente, puoi inviare una [segnalazione di un problema o un report di supporto](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff propone NSPanel Pro Gen2 86 come un nuovo pannello per la scatola a parete europea da 86 mm, in nero (NSPanel86PB-Relay) e in bianco (NSPanel86PW-Relay). Rispetto all'86P cambia l'hardware attorno alla stessa piattaforma, con due relè, una radio Zigbee più recente e la variante RK3326-S del chip Rockchip. Per informazioni su root, aggiornamenti WebView e gateway Zigbee, parti dalla [pagina della famiglia](/it/hardware/panels/sonoff/). Segnala le eventuali differenze che riscontri sul Gen2.

## Accesso iniziale al debug

Le versioni internazionali del firmware esaminate (dalla `4.8.0` alla `4.9.6`) usano la stessa procedura per attivare la modalità sviluppatore in eWeLink dei [modelli originali 86P e 120P con firmware 4.x](/it/hardware/panels/sonoff/#ottenere-accesso-adb-e-root). La modalità sviluppatore attiva **ADB di rete sulla porta TCP 5555** e il debug USB. Il firmware salva questa impostazione in `vendor_storage` di Rockchip e la riapplica a ogni riavvio.

Le verifiche su dispositivi in funzione continuano a basarsi sulle segnalazioni di un proprietario con le versioni `4.6.0` e `4.7.0`. Il comportamento dalla `4.8.0` alla `4.9.6` è stato verificato esaminando il firmware, senza prove al banco. Se il pannello si blocca, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Venduto anche come

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, pannello di controllo per la casa intelligente NSPanel Pro Gen2 con relè a due canali, formato 86.

|                       |                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                   | Rockchip **RK3326-S**, 4× Cortex-A35 fino a 1,5 GHz, Mali-G31 (dati dichiarati)                                                                   |
| Schermo               | **Quadrato da 480×480**, 3,95 pollici (dati dichiarati)                                                                                           |
| RAM                   | 2 GB (dato dichiarato)                                                                                                                            |
| Archiviazione         | 32 GB eMMC (dato dichiarato)                                                                                                                      |
| Android               | **11** (API 30), build `userdebug` con `su`, SELinux in modalità permissiva (segnalazione del proprietario)                                       |
| Relè                  | **Due**, 5 A per canale, 10 A di carico resistivo totale (dati dichiarati). Il profilo Gen2 li comanda dalla versione 1.0.5 dell'app del pannello |
| Connettività wireless | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, mentre l'86P usa MG21), Wi-Fi a doppia banda, Bluetooth LE                                            |
| Sensori               | Sensori di luce e prossimità, altoparlante e microfono (dati dichiarati)                                                                          |
| Fonte                 | [Pagina del prodotto Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Segnalazione di un proprietario

Nella [segnalazione android n. 227](https://github.com/panel-assistant/android/issues/227), fxsml ha riportato questi dati su due unità Gen2 86 con relè, una con firmware `ns_relay_4.6.0` e l'altra con `ns_relay_4.7.0`. I dati coincidono sulle due unità e presentano diverse differenze rispetto all'[NSPanel Pro originale](/it/hardware/panels/sonoff/).

|                       | Gen2 86 (entrambe le unità)                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Firmware              | `ns_relay_4.6.0` e `ns_relay_4.7.0`                                                                                   |
| Android               | 11 (API 30), `userdebug`, `su` disponibile, SELinux in modalità permissiva                                            |
| Prodotto              | `PX30_Android11`                                                                                                      |
| Luce e prossimità     | `2-0048`, `ls_stk3acx` e `ps_stk3acx` (Sensortek). I pannelli originali usano `2-0046` `stk3a5x`                      |
| Touch                 | `1-002e`, `chsc_cap_touch`                                                                                            |
| Segnale di prossimità | Il sensore Android fornisce 0 o 1. Il valore grezzo in `/sys/class/st_psensor/psensor_value` varia su un intervallo   |
| WebView di sistema    | È installata la versione 131.0.6778.200. Non è accertato se sia quella di fabbrica o il risultato di un aggiornamento |

Come sui pannelli originali, il valore di base della prossimità varia tra le due unità. Conta solo lo scostamento dal valore a riposo. Sull'unità con firmware 4.7.0 il valore grezzo era circa 5.780 senza nessuno davanti, circa 7.950 con una persona a distanza d'uso e tra 28.000 e 36.000 con una mano a circa 10 cm.

Con la versione 1.0.6 non è stato possibile completare la configurazione guidata della prossimità su nessuna delle due unità dopo il passaggio dal profilo NSPanel Pro di prima generazione al profilo Gen2. La versione 1.0.7 dell'app del pannello include la revisione 1.0.2 del profilo Gen2, che dichiara il microfono e i sensori di luce e prossimità. L'app può anche riutilizzare una calibrazione di prossimità compatibile salvata per lo stesso sensore con il profilo precedente. La segnalazione sulle due unità è precedente a queste modifiche.

<a id="what-carries-over-from-the-86p"></a>

## Cosa resta in comune con l'86P

Sonoff usa un'unica linea di versioni firmware per Gen2 e i pannelli originali. La versione 4.7.0 copre entrambi. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Dalla versione 1.0.5 Gen2 ha un proprio profilo, che aggiunge il controllo dei relè. La versione di Android, il chip dei sensori e il controller touch differiscono dall'86P come indicato sopra.
