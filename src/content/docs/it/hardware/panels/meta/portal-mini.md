---
title: Meta Portal Mini
description: Scopri come configurare Panel Assistant sul Meta Portal Mini da 8 pollici, ancora non testato, e consulta le sue caratteristiche hardware.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pollici, 1280 × 800
support: Non testato
root: Non serve l’accesso root. Dovrebbe bastare l’opzione ADB di Meta
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. Il firmware accetta solo la WebView di Meta, quindi solo Meta può aumentarne la versione. Lo indica l’analisi del firmware, ma manca ancora una verifica sul dispositivo'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Non testato.** Panel Assistant non è ancora stato eseguito su alcun Portal Mini.

Segui le istruzioni per il [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/). Dovrebbero funzionare anche su questo modello.

<a id="set-it-up"></a>

## Configurazione

1. Leggi [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#before-you-buy). Il tuo account Facebook deve restare connesso, altrimenti potresti non riuscire a riattivare ADB.
2. [Attiva ADB](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb) (debug USB). Per impostazione predefinita si disattiva al riavvio.
3. [Installa Panel Assistant](/it/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Sul Portal Mini il valore iniziale di **Zoom (%)** è 100, non 85. Modificalo solo se la dashboard non viene visualizzata correttamente.
4. Facoltativo: attiva l’impostazione **Mantieni attivo ADB via USB** nell’app del pannello. Dopo un riavvio può ripristinare il debug USB, ma non il debug di rete.

I normali [aggiornamenti](/it/hardware/panels/meta/portal-10-gen2/#updates) non richiedono né il debug USB né il debug di rete.

Consulta poi [cosa funziona](/it/hardware/panels/meta/portal-10-gen2/#what-works), le [limitazioni attuali](/it/hardware/panels/meta/portal-10-gen2/#current-limitations) e le informazioni sulla [privacy](/it/hardware/panels/meta/portal-10-gen2/#privacy).

Ricorri al [ripristino delle impostazioni di fabbrica](/it/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) solo come ultima risorsa. Cancella tutto, comprese l’app del pannello e le sue impostazioni. Per ripetere la configurazione devi accedere di nuovo a Meta.

Un proprietario riferisce che il Portal Mini si identifica come `omni` e riceve quindi il [profilo della famiglia Meta Portal](/it/hardware/panels/meta/#how-to-tell-which-model-you-have). Se ne possiedi uno, [segnala il nome in codice del dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|               | Portal Mini                                                       |
| ------------- | ----------------------------------------------------------------- |
| Schermo       | 8 pollici, 1280×800                                               |
| SoC           | Qualcomm QCS605                                                   |
| RAM           | 3 GB LPDDR4X                                                      |
| Archiviazione | 8 GB                                                              |
| Android       | 10                                                                |
| Audio         | Altoparlante, presenza di microfoni non confermata                |
| Connettività  | Wi-Fi 5, Bluetooth 5.0, USB-C dietro la griglia dell’altoparlante |
| Uscita        | 2019                                                              |

## Firmware

Trovi le build nel [catalogo firmware del Portal Mini](/it/hardware/firmware/builds/meta-portal-mini-8/).

Secondo le ricerche della community, l’exploit per [CVE-2026-43499](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) è stato testato sul firmware `3051355900018050`. Panel Assistant non ha bisogno di questo exploit e non lo ha testato.

<a id="sources"></a>

## Fonti

- [TechInsights, smontaggio del Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): il processore QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): schermo, memoria, archiviazione, versione di Android, connettività e anno di uscita.
