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
webview_ships_with: '131.0.6778.200 sul firmware 4.10.0 (segnalazione di un proprietario)'
webview_can_reach: '155.0.8059.39 con adb install (segnalazione di un proprietario)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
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
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

1. Attiva la **modalità sviluppatore di eWeLink** nell'app eWeLink sul telefono, non sul pannello. Segui la [procedura per il firmware 1.3.2 e versioni successive](/it/hardware/panels/sonoff/#gaining-adb-and-root-access), perché la posizione della porta USB del Gen2 non è documentata.
2. In questo modo si attivano **ADB di rete sulla porta TCP 5555** e il debug USB. Entrambi si riattivano dopo ogni riavvio.
3. [Installa tramite la rete](/it/install/installing-ha-paneld/#over-the-network).

La procedura di debug è stata confermata esaminando le versioni internazionali del firmware dalla `4.8.0` alla `4.9.6`, senza provarla su un pannello. Le uniche verifiche di questa procedura su pannelli reali sono state segnalate dai proprietari per le versioni `4.6.0` e `4.7.0`. Se il pannello si blocca, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Cosa funziona

- **Installazione:** un proprietario ha riferito di aver installato e usato l'app del pannello senza problemi prima della versione 1.0.5. Un proprietario ha anche installato la versione 1.0.6 su due pannelli.
- **Relè:** dalla versione 1.0.5, l'app del pannello di Panel Assistant riconosce il Gen2 e comanda entrambi i relè. Sono disponibili come `switch.<panel>_relay_1` e `_relay_2`.
- **Zigbee:** sul Gen2 l'app del pannello non offre controlli Zigbee. Manca quindi l'[interruttore del router Zigbee](/it/hardware/panels/sonoff/#zigbee-gateway) dell'86P, che permette di estendere una rete Zigbee.
- **Prossimità (riattivazione quando ti avvicini):** usa la versione 1.0.7 o successiva dell'app del pannello, poi avvia la [configurazione guidata](/it/manage/adaptive-proximity/#guided-setup). La versione 1.0.7 aggiunge i sensori di luce e prossimità al profilo Gen2 e può riutilizzare una calibrazione salvata compatibile.
- **Prossimità con la versione 1.0.6:** un proprietario non è riuscito a completare la configurazione su due pannelli dopo il passaggio dal profilo di prima generazione. Nessuna delle segnalazioni qui riportate riguarda la versione 1.0.7.

Se il tuo Gen2 si comporta diversamente, invia una [segnalazione di un problema o un report di supporto](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Specifiche

Venduto per la scatola a parete europea da 86 mm come NSPanel Pro Gen2, in nero (NSPanel86PB-Relay) e in bianco (NSPanel86PW-Relay). Il precedente 86P usa Android 8.1.

|                       |                                                                                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                   | Rockchip **RK3326-S**, 4× Cortex-A35 fino a 1,5 GHz, Mali-G31 (dati dichiarati)                                                                          |
| Schermo               | **Quadrato da 480×480**, 3,95 pollici (dati dichiarati)                                                                                                  |
| RAM                   | 2 GB (dato dichiarato)                                                                                                                                   |
| Archiviazione         | 32 GB eMMC (dato dichiarato)                                                                                                                             |
| Android               | **11** (API 30), build `userdebug` con `su`, SELinux in modalità permissiva (segnalazione del proprietario)                                              |
| Relè                  | **Due**, 5 A per canale, 10 A di carico resistivo totale (dati dichiarati)                                                                               |
| Connettività wireless | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, mentre l'[86P](/it/hardware/panels/sonoff/nspanel-pro-86p/) usa un MG21), Wi-Fi a doppia banda, Bluetooth LE |
| Audio                 | **Microfono** e **altoparlante** (dati dichiarati). Il microfono ha superato la verifica vocale su entrambe le unità di un proprietario                  |
| Sensori               | Luce e prossimità (dati dichiarati)                                                                                                                      |
| Fonte                 | [Pagina del prodotto Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                   |

<a id="reported-by-an-owner"></a>

## Segnalazione di un proprietario

Nella [segnalazione android n. 227](https://github.com/panel-assistant/android/issues/227), fxsml ha riportato questi dati rilevati su due unità.

|                                                           | Gen2 86 (entrambe le unità)                                                                                          |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` su una, `ns_relay_4.7.0` sull'altra                                                                 |
| Prodotto                                                  | `PX30_Android11`                                                                                                     |
| Luce e prossimità                                         | `2-0048`: `ls_stk3acx` e `ps_stk3acx` (Sensortek)                                                                    |
| Touch                                                     | `1-002e`: `chsc_cap_touch`                                                                                           |
| Segnale di prossimità                                     | Il sensore Android fornisce 0 o 1. Il valore grezzo in `/sys/class/st_psensor/psensor_value` può assumere più valori |
| [System WebView](/it/hardware/guides/update-the-webview/) | 131.0.6778.200 installata                                                                                            |

Il valore di prossimità a riposo varia tra le due unità, quindi conta solo lo scostamento dal valore a riposo.

Un altro proprietario, pete1, [segnala sul forum eWeLink](https://forum.ewelink.cc/t/209666) che il firmware `4.10.0` include WebView 131.0.6778.200. L'ha sostituita con la versione 155.0.8059.39 tramite `adb install` e l'app Home Assistant ha smesso di arrestarsi in modo anomalo.
